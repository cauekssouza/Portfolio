import { Button } from "@/components/ui/button";
import { ArrowDown, Cloud, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { profileBase, profileData } from "@/data/profile";

const HeroSection = () => {
  const { language } = useLanguage();
  const profile = profileData[language];

  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-primary text-white relative overflow-hidden pt-28 pb-20">
      {/* Subtle animated ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-ambient-float absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 70%)",
          }}
        />
        <div
          className="animate-ambient-float-reverse absolute -bottom-28 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(125,211,252,0.28) 0%, rgba(125,211,252,0) 70%)",
          }}
        />
        <div
          className="animate-ambient-float absolute top-1/3 right-1/4 h-72 w-72 rounded-full blur-3xl"
          style={{
            animationDelay: "3s",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 70%)",
          }}
        />
      </div>

      <div className="container mx-auto px-8 text-center relative z-10">
        <div className="mb-8">
          <div
            className="animate-hero-fade-up w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white/25 shadow-2xl transition-transform duration-300 hover:scale-[1.03]"
            style={{ animationDelay: "0ms" }}
          >
            <img
              src={profileBase.avatarUrl}
              alt={profileBase.fullName}
              className="w-full h-full object-cover"
            />
          </div>
          <h1
            className="animate-hero-fade-up text-5xl md:text-7xl font-bold mb-4"
            style={{ animationDelay: "100ms" }}
          >
            {profileBase.shortName}
          </h1>
          <h2
            className="animate-hero-fade-up text-xl md:text-2xl font-medium mb-5 text-white/95 max-w-4xl mx-auto leading-snug"
            style={{ animationDelay: "180ms" }}
          >
            {profile.hero.headline}
          </h2>
          <p
            className="animate-hero-fade-up inline-flex items-center gap-2 text-sm md:text-base text-white/80 mb-6"
            style={{ animationDelay: "250ms" }}
          >
            <MapPin className="w-4 h-4" />
            <span>{profile.location}</span>
          </p>
          <p
            className="animate-hero-fade-up text-base md:text-lg text-white/85 max-w-3xl mx-auto leading-relaxed"
            style={{ animationDelay: "320ms" }}
          >
            {profile.hero.summary}
          </p>
        </div>

        <div
          className="animate-hero-fade-up flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          style={{ animationDelay: "400ms" }}
        >
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/95 px-8 py-3 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
          >
            <a href="#experiencia">{profile.hero.ctaExperience}</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white hover:text-primary px-8 py-3 transition-[transform,background-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
          >
            <a href="#contato">{profile.hero.ctaContact}</a>
          </Button>
        </div>

        <div
          className="animate-hero-fade-up flex justify-center items-center space-x-3"
          style={{ animationDelay: "480ms" }}
        >
          <a
            href={profileBase.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-[transform,color,background-color] duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href={profileBase.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-[transform,color,background-color] duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href={profileBase.links.awsBuilder}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AWS Builder"
            title="AWS Builder"
            className="p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-[transform,color,background-color] duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95"
          >
            <Cloud className="w-6 h-6" />
          </a>
          <a
            href={`mailto:${profileBase.email}`}
            aria-label={profile.hero.emailLabel}
            title={profile.hero.emailLabel}
            className="p-2.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-[transform,color,background-color] duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label={profile.hero.scrollAriaLabel}
        className="absolute bottom-8 z-10 animate-bounce motion-reduce:animate-none text-white/70 hover:text-white transition-colors"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  );
};

export default HeroSection;
