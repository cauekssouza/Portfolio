import { Card } from "@/components/ui/card";
import { Briefcase, Globe, GraduationCap, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";

const AboutSection = () => {
  const currentExperience = profile.experiences[0];
  const mainEducation = profile.education[0];

  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Sobre Mim</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Engenharia de Software, desenvolvimento Full Stack e automação inteligente com foco em impacto real.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Minha Trajetória</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed text-base">
              {profile.summary}
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              Atuo na construção de soluções ponta a ponta — da interface moderna ao back-end escalável,
              passando por modelagem de dados, automação de processos com agentes de IA e boas práticas
              de qualidade e segurança de código.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 text-center">
              <GraduationCap className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-semibold mb-1">Formação</h4>
              <p className="text-sm text-muted-foreground">
                Eng. de Software
                <br />
                {mainEducation.institution.includes("PUCPR") ? "PUCPR (2023–2026)" : mainEducation.period}
              </p>
            </Card>
            <Card className="p-6 text-center">
              <Briefcase className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-semibold mb-1">Atuação Atual</h4>
              <p className="text-sm text-muted-foreground">
                {currentExperience.company}
                <br />
                IA & Automação
              </p>
            </Card>
            <Card className="p-6 text-center">
              <ShieldCheck className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-semibold mb-1">Segurança em Escala</h4>
              <p className="text-sm text-muted-foreground">
                +450 Repositórios
                <br />
                SonarQube & IA
              </p>
            </Card>
            <Card className="p-6 text-center">
              <Globe className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-semibold mb-1">Idiomas</h4>
              <p className="text-sm text-muted-foreground">
                Inglês Profissional
                <br />
                Espanhol Básico
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
