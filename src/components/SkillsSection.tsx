import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/Reveal";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import {
  Bot,
  Code2,
  Database,
  Globe,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { profileData, type SkillCategory } from "@/data/profile";

const categoryConfig: Record<
  SkillCategory["key"],
  { icon: typeof Globe; color: string }
> = {
  languages: { icon: Code2, color: "text-amber-500" },
  frontend: { icon: Globe, color: "text-blue-500" },
  backend: { icon: Server, color: "text-green-500" },
  data: { icon: Database, color: "text-purple-500" },
  ai: { icon: Bot, color: "text-cyan-500" },
  tools: { icon: Wrench, color: "text-orange-500" },
};

const SkillsSection = () => {
  const { language } = useLanguage();
  const profile = profileData[language];
  const { ref: gridRef, isVisible: isGridVisible } =
    useScrollReveal<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="skills" className="py-20 bg-muted/50 scroll-mt-16">
      <div className="container mx-auto px-8">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{profile.skills.heading}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {profile.skills.subheading}
          </p>
        </Reveal>

        <Reveal delay={80} className="mb-10">
          <Card className="p-6 border-accent/30 transition-[transform,box-shadow,border-color] duration-300 hover:border-accent/50 hover:shadow-md">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-accent font-semibold">
                <Sparkles className="w-5 h-5" />
                <span>{profile.skills.topSkillsLabel}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {profile.highlights.map((item) => (
                  <Badge
                    key={item}
                    className="bg-accent text-accent-foreground hover:bg-accent/90 px-4 py-1 text-sm transition-transform duration-200 hover:scale-105"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.skillCategories.map((category, categoryIndex) => {
            const { icon: Icon, color } = categoryConfig[category.key];
            return (
              <div
                key={category.key}
                style={{ transitionDelay: `${categoryIndex * 90}ms` }}
                className={cn(
                  "h-full transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100",
                  isGridVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                )}
              >
                <Card className="h-full p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className={`w-6 h-6 ${color}`} />
                    <h3 className="text-lg font-semibold">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        style={{
                          transitionDelay: `${
                            categoryIndex * 90 + skillIndex * 45
                          }ms`,
                        }}
                        className={cn(
                          "inline-flex transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100",
                          isGridVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-2"
                        )}
                      >
                        <Badge
                          variant="secondary"
                          className="cursor-default border border-transparent transition-[transform,background-color,border-color,color] duration-200 hover:scale-105 hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                        >
                          {skill}
                        </Badge>
                      </span>
                    ))}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
