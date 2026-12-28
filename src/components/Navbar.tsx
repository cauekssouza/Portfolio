import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { profileBase, profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { language, setLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const t = profileData[language].nav;

  const navItems = [
    { href: "#sobre", label: t.about },
    { href: "#skills", label: t.skills },
    { href: "#experiencia", label: t.experience },
    { href: "#projetos", label: t.projects },
    { href: "#contato", label: t.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLightHeader = isScrolled || isMobileMenuOpen;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow,color] duration-300",
        isLightHeader
          ? "bg-background/90 backdrop-blur-md border-b border-border/80 shadow-sm text-foreground"
          : "bg-transparent text-white"
      )}
    >
      <div className="container mx-auto px-6 md:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className={cn(
            "font-bold text-lg tracking-tight transition-colors",
            isLightHeader
              ? "text-foreground hover:text-accent"
              : "text-white hover:text-white/85"
          )}
        >
          {profileBase.shortName}
        </a>

        <nav
          aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors",
                isLightHeader
                  ? "text-muted-foreground hover:text-accent"
                  : "text-white/85 hover:text-white"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t.languageSwitcherLabel}
            className={cn(
              "inline-flex items-center rounded-full p-1 text-xs font-semibold border transition-colors",
              isLightHeader
                ? "bg-muted/80 border-border text-muted-foreground"
                : "bg-white/10 border-white/25 text-white/80 backdrop-blur-sm"
            )}
          >
            <Globe
              aria-hidden="true"
              className="w-3.5 h-3.5 ml-1.5 mr-1 opacity-80 hidden sm:block"
            />
            <button
              type="button"
              onClick={() => setLanguage("pt")}
              aria-pressed={language === "pt"}
              className={cn(
                "px-2.5 py-1 rounded-full transition-[background-color,color,transform] duration-200",
                language === "pt"
                  ? isLightHeader
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "bg-white text-primary shadow-sm"
                  : isLightHeader
                    ? "hover:text-foreground"
                    : "hover:text-white"
              )}
            >
              PT
            </button>
            <span aria-hidden="true" className="opacity-40 select-none px-0.5">
              |
            </span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              className={cn(
                "px-2.5 py-1 rounded-full transition-[background-color,color,transform] duration-200",
                language === "en"
                  ? isLightHeader
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "bg-white text-primary shadow-sm"
                  : isLightHeader
                    ? "hover:text-foreground"
                    : "hover:text-white"
              )}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={t.menuLabel}
            aria-expanded={isMobileMenuOpen}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              isLightHeader
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            )}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          aria-label={language === "pt" ? "Navegação móvel" : "Mobile navigation"}
          className="md:hidden border-t border-border/80 bg-background/95 backdrop-blur-md px-6 py-4"
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-medium text-foreground/85 hover:text-accent py-1 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
