import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Cloud, Code2, Database, Globe, Sparkles } from "lucide-react";
import { profile, type SkillCategory } from "@/data/profile";

const categoryConfig: Record<
  SkillCategory["key"],
  { icon: typeof Globe; color: string }
> = {
  frontend: { icon: Globe, color: "text-blue-500" },
  backend: { icon: Code2, color: "text-green-500" },
  data: { icon: Database, color: "text-purple-500" },
  ai: { icon: Bot, color: "text-cyan-500" },
  cloud: { icon: Cloud, color: "text-orange-500" },
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-muted/50">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Competências & Stack</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tecnologias e ferramentas que utilizo para construir aplicações web, APIs, bancos de dados e automações com IA
          </p>
        </div>

        <Card className="p-6 mb-10 border-accent/30">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center gap-2 text-accent font-semibold">
              <Sparkles className="w-5 h-5" />
              <span>Principais Destaques:</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {profile.highlights.map((item) => (
                <Badge
                  key={item}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 px-4 py-1 text-sm"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.skillCategories.map((category) => {
            const { icon: Icon, color } = categoryConfig[category.key];
            return (
              <Card key={category.title} className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className={`w-6 h-6 ${color}`} />
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
