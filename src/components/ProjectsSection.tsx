import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/Reveal";
import { ExternalLink, FolderGit2, Github } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { profileData } from "@/data/profile";

const ProjectsSection = () => {
  const { language } = useLanguage();
  const profile = profileData[language];

  return (
    <section id="projetos" className="py-20 bg-muted/50 scroll-mt-16">
      <div className="container mx-auto px-8">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            {profile.projects.heading}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {profile.projects.subheading}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {profile.projects.map((project, index) => {
            const hasStack = project.stack.length > 0;
            const hasFooter = hasStack || Boolean(project.repositoryUrl);

            return (
              <Reveal
                key={index}
                delay={(index % 2) * 110}
                className="h-full"
              >
                <Card className="group h-full p-6 md:p-8 flex flex-col justify-between border border-border/80 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_30px_-10px_hsl(var(--accent)/0.25)]">
                  <div>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-11 h-11 bg-accent/10 rounded-lg flex items-center justify-center shrink-0 transition-[transform,background-color] duration-300 group-hover:scale-105 group-hover:bg-accent/15">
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
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="group/repo transition-[border-color,background-color,color] duration-200 hover:border-accent/50"
                          >
                            <a
                              href={project.repositoryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="w-4 h-4 transition-transform duration-200 group-hover/repo:scale-110" />
                              <span>{profile.projects.viewRepository}</span>
                              <ExternalLink className="w-3.5 h-3.5 opacity-70 transition-[transform,opacity] duration-200 group-hover/repo:opacity-100 group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5" />
                            </a>
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
