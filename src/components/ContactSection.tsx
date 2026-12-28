import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Cloud, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { profile } from "@/data/profile";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "E-mail",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: MapPin,
      label: "Localização",
      value: profile.location,
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/cauekssouza",
      href: profile.links.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/cauekssouza",
      href: profile.links.github,
    },
    {
      icon: Cloud,
      label: "AWS Builder",
      value: "builder.aws.com",
      href: profile.links.awsBuilder,
    },
  ];

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Vamos Conversar?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Estou aberto a conexões, troca de ideias sobre engenharia de software, automação com IA e novos desafios técnicos.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-start">
          <div>
            <h3 className="text-2xl font-semibold mb-8">Contato & Links</h3>
            <div className="grid gap-4">
              {contactInfo.map((contact) => (
                <Card key={contact.label} className="p-5 transition-all hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                      <contact.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-muted-foreground">{contact.label}</p>
                      {contact.href ? (
                        <a
                          href={contact.href}
                          className="font-medium hover:text-accent transition-colors inline-flex items-center gap-1.5 break-all"
                          target={contact.href.startsWith("http") ? "_blank" : undefined}
                          rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          <span>{contact.value}</span>
                          {contact.href.startsWith("http") && (
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" />
                          )}
                        </a>
                      ) : (
                        <p className="font-medium">{contact.value}</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:mt-14">
            <Card className="p-8 bg-accent text-accent-foreground">
              <h4 className="text-2xl font-semibold mb-3">
                Conecte-se comigo
              </h4>
              <p className="mb-6 text-accent-foreground/90 leading-relaxed">
                Quer conversar sobre desenvolvimento Full Stack, integrações de APIs,
                automação com n8n, agentes de IA com LangGraph ou soluções em AWS?
                Envie um e-mail ou me chame no LinkedIn.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  variant="secondary"
                  className="bg-white text-accent hover:bg-white/90"
                  size="lg"
                >
                  <a href={`mailto:${profile.email}`}>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar E-mail
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white hover:text-accent"
                  size="lg"
                >
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="text-lg font-semibold mb-3">Áreas de Atuação</h4>
              <p className="text-muted-foreground leading-relaxed">
                Engenharia de Software Full Stack com foco em aplicações web modernas
                (React, Vue.js, Angular, TypeScript), back-end escalável (Python, Go, Node.js,
                Java/Spring Boot), bancos de dados relacionais e NoSQL, automação de processos
                com n8n, agentes de IA com LangGraph e infraestrutura em nuvem AWS.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
