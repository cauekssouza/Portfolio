import { Card } from "@/components/ui/card";
import Reveal from "@/components/Reveal";
import { Briefcase, Globe, GraduationCap, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";

const AboutSection = () => {
  const currentExperience = profile.experiences[0];
  const mainEducation = profile.education[0];

  const highlights = [
    {
      icon: GraduationCap,
      title: "Formação",
      line1: "Eng. de Software",
      line2: mainEducation.institution.includes("PUCPR")
        ? "PUCPR (2023–2026)"
        : mainEducation.period,
    },
    {
      icon: Briefcase,
      title: "Atuação Atual",
      line1: currentExperience.company,
      line2: "IA & Automação",
    },
    {
      icon: ShieldCheck,
      title: "Segurança em Escala",
      line1: "+450 Repositórios",
      line2: "SonarQube & IA",
    },
    {
      icon: Globe,
      title: "Idiomas",
      line1: "Inglês Profissional",
      line2: "Espanhol Básico",
    },
  ];

  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-8">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Sobre Mim</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Engenharia de Software, desenvolvimento Full Stack e automação inteligente com foco em impacto real.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal delay={80}>
            <h3 className="text-2xl font-semibold mb-6">Minha Trajetória</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed text-base">
              {profile.summary}
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              Atuo na construção de soluções ponta a ponta — da interface moderna ao back-end escalável,
              passando por modelagem de dados, automação de processos com agentes de IA e boas práticas
              de qualidade e segurança de código.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delay={120 + index * 80} className="h-full">
                <Card className="h-full p-6 text-center transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
                  <item.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <h4 className="font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {item.line1}
                    <br />
                    {item.line2}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
