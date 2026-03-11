import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import * as db from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  portfolio: router({
    getAll: publicProcedure
      .input(z.object({ category: z.string().optional() }).optional())
      .query(async ({ input }) => {
        return db.getPortfolioItems(input?.category);
      }),
    getFeatured: publicProcedure.query(async () => {
      return db.getFeaturedPortfolioItems();
    }),
  }),

  testimonials: router({
    getAll: publicProcedure.query(async () => {
      return db.getTestimonials();
    }),
  }),

  projects: router({
    getMyProjects: protectedProcedure.query(async ({ ctx }) => {
      return db.getProjectRequestsByUserId(ctx.user.id);
    }),
    create: protectedProcedure
      .input(z.object({
        projectTitle: z.string().min(1),
        serviceType: z.string().min(1),
        description: z.string().optional(),
        budget: z.string().optional(),
        deadline: z.string().optional(),
        fileUrl: z.string().optional(),
        fileName: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.createProjectRequest({
          userId: ctx.user.id,
          ...input,
        });
        return { success: true };
      }),
  }),

  admin: router({
    getAllProjects: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== 'admin') {
        throw new TRPCError({ code: 'FORBIDDEN' });
      }
      return db.getAllProjectRequests();
    }),
    updateProjectStatus: protectedProcedure
      .input(z.object({
        projectId: z.number(),
        status: z.enum(['pending', 'approved', 'rejected', 'completed']),
        adminNotes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        if (ctx.user.role !== 'admin') {
          throw new TRPCError({ code: 'FORBIDDEN' });
        }
        await db.updateProjectRequest(input.projectId, {
          status: input.status,
          adminNotes: input.adminNotes,
        });
        return { success: true };
      }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        subject: z.string().min(1),
        message: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        await db.createContactSubmission(input);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
