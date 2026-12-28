import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, FolderGit2, Github } from "lucide-react";
import { profile } from "@/data/profile";

const ProjectsSection = () => {
  return (
    <section id="projetos" className="py-20 bg-muted/50">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Projetos em Destaque</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Projetos full-stack que combinam desenvolvimento web moderno, automação e inteligência artificial
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {profile.projects.map((project) => {
            const hasStack = project.stack.length > 0;
            const hasFooter = hasStack || Boolean(project.repositoryUrl);

            return (
              <Card
                key={project.title}
                className="p-6 md:p-8 flex flex-col justify-between transition-all hover:shadow-md"
              >
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-11 h-11 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                      <FolderGit2 className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold leading-snug pt-1.5">
                      {project.title}
                    </h3>
                  </div>

                  <p
                    className={`text-muted-foreground leading-relaxed${
                      hasFooter ? " mb-6" : ""
                    }`}
                  >
                    {project.description}
                  </p>
                </div>

                {hasFooter && (
                  <div>
                    {hasStack && (
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {project.repositoryUrl && (
                      <div
                        className={`${
                          hasStack ? "mt-6 " : ""
                        }pt-4 border-t border-border`}
                      >
                        <Button asChild variant="outline" size="sm">
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="w-4 h-4" />
                            <span>Ver Repositório</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                          </a>
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
