import { Button } from "@/components/ui/button";
import { ArrowDown, Cloud, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-primary text-white relative py-20">
      <div className="container mx-auto px-8 text-center">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">
            {profile.name}
          </h1>
          <h2 className="text-xl md:text-2xl font-medium mb-5 text-white/95 max-w-4xl mx-auto leading-snug">
            {profile.headline}
          </h2>
          <p className="inline-flex items-center gap-2 text-sm md:text-base text-white/80 mb-6">
            <MapPin className="w-4 h-4" />
            <span>{profile.location}</span>
          </p>
          <p className="text-base md:text-lg text-white/85 max-w-3xl mx-auto leading-relaxed">
            Desenvolvedor Full Stack e Engenheiro de Software atuando em funcionalidades web,
            integrações de APIs REST, PostgreSQL, automações com n8n, agentes de IA e Cloud AWS.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90 px-8 py-3"
          >
            <a href="#experiencia">Ver Experiência</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white hover:text-primary px-8 py-3"
          >
            <a href="#contato">Entrar em Contato</a>
          </Button>
        </div>

        <div className="flex justify-center items-center space-x-6">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="text-white/75 hover:text-white transition-colors"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="text-white/75 hover:text-white transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href={profile.links.awsBuilder}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AWS Builder"
            title="AWS Builder"
            className="text-white/75 hover:text-white transition-colors"
          >
            <Cloud className="w-6 h-6" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="E-mail"
            title="E-mail"
            className="text-white/75 hover:text-white transition-colors"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Ir para Sobre Mim"
        className="absolute bottom-8 animate-bounce text-white/70 hover:text-white transition-colors"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  );
};

export default HeroSection;
