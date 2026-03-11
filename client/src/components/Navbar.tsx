import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl text-primary hover:text-primary/80 transition-colors">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663417715743/EKttuphm5Vx234McTwWCDX/BTECHlogo_a0e83fd5.png"
                alt="BTECH STUDIOS Logo"
                className="h-10 w-auto"
              />
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className="text-foreground hover:text-primary transition-colors font-medium">
                  {link.label}
                </a>
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {user?.role === "admin" && (
                  <Link href="/admin">
                    <a>
                      <Button variant="outline" size="sm">
                        Admin Panel
                      </Button>
                    </a>
                  </Link>
                )}
                <Link href="/dashboard">
                  <a>
                    <Button variant="default" size="sm">
                      Dashboard
                    </Button>
                  </a>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    logout();
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href={getLoginUrl()}>
                  <a>
                    <Button variant="ghost" size="sm">
                      Login
                    </Button>
                  </a>
                </Link>
                <Link href={getLoginUrl()}>
                  <a>
                    <Button variant="default" size="sm">
                      Sign Up
                    </Button>
                  </a>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-secondary/20 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 space-y-3">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className="block text-foreground hover:text-primary transition-colors font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}

            <div className="pt-4 border-t border-border space-y-2">
              {isAuthenticated ? (
                <>
                  {user?.role === "admin" && (
                    <Link href="/admin">
                      <a onClick={() => setIsOpen(false)}>
                        <Button variant="outline" size="sm" className="w-full">
                          Admin Panel
                        </Button>
                      </a>
                    </Link>
                  )}
                  <Link href="/dashboard">
                    <a onClick={() => setIsOpen(false)}>
                      <Button variant="default" size="sm" className="w-full">
                        Dashboard
                      </Button>
                    </a>
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href={getLoginUrl()}>
                    <a onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" size="sm" className="w-full">
                        Login
                      </Button>
                    </a>
                  </Link>
                  <Link href={getLoginUrl()}>
                    <a onClick={() => setIsOpen(false)}>
                      <Button variant="default" size="sm" className="w-full">
                        Sign Up
                      </Button>
                    </a>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
