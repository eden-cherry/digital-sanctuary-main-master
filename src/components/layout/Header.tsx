import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import rccgLogo from "@/assets/rccg-logo-generated.png";

const mainNavLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Sermons", path: "/sermons" },
  { name: "Events", path: "/events" },
  { name: "Blog", path: "/blog" },
];

const encounterLinks = [
  { name: "Prayer Request", path: "/prayer-request" },
  { name: "Testimony", path: "/testimony" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="container-church mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={rccgLogo}
              alt="RCCGTFV Logo"
              className="h-12 w-12 rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="hidden sm:block">
              <p className={`font-display text-lg font-bold leading-tight transition-colors ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
                RCCGTFV
              </p>
              <p className={`text-xs leading-tight transition-colors ${scrolled ? "text-muted-foreground" : "text-primary-foreground/80"}`}>
                Redeemed Christian Church of God
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {mainNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? scrolled
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary-foreground/20 text-primary-foreground"
                    : scrolled
                      ? "text-foreground hover:bg-muted hover:text-primary"
                      : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Encounter Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1 ${
                    scrolled
                      ? "text-foreground hover:bg-muted hover:text-primary"
                      : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  }`}
                >
                  Encounter
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {encounterLinks.map((link) => (
                  <DropdownMenuItem key={link.path} asChild>
                    <Link to={link.path} className="cursor-pointer">
                      {link.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Link
              to="/contact"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                location.pathname === "/contact"
                  ? scrolled
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary-foreground/20 text-primary-foreground"
                  : scrolled
                    ? "text-foreground hover:bg-muted hover:text-primary"
                    : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground"
              }`}
            >
              Contact
            </Link>
            
            <Link to="/give">
              <Button
                className="ml-3 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-lg transition-all duration-300 hover:scale-105"
              >
                Give / Donate
              </Button>
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-foreground hover:bg-muted" : "text-primary-foreground hover:bg-primary-foreground/10"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-background/95 backdrop-blur-md border-t border-border/50 px-4 py-4 space-y-1">
          {mainNavLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Encounter Section in Mobile */}
          <div className="border-t border-border/30 my-2 pt-2">
            <p className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-widest">Encounter</p>
            {encounterLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <Link
            to="/contact"
            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === "/contact"
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted"
            }`}
          >
            Contact
          </Link>
          
          <Link to="/give" className="block pt-2">
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
              Give / Donate
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
