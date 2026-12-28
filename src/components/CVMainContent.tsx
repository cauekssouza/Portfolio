import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Briefcase, Code, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

const CVMainContent = () => {
  return (
    <div className="bg-cv-main text-cv-text p-8 min-h-screen">
      {/* Sobre Mim */}
      <Card className="p-6 mb-8 border-cv-border">
        <div className="flex items-center gap-3 mb-4">
          <Code className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-bold text-cv-text">Sobre Mim</h2>
        </div>
        <p className="text-cv-text-muted leading-relaxed">{profile.summary}</p>
      </Card>

      {/* Experiência Profissional */}
      <Card className="p-6 mb-8 border-cv-border">
        <div className="flex items-center gap-3 mb-4">
          <Briefcase className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-bold text-cv-text">Experiência Profissional</h2>
        </div>
        <div className="space-y-6">
          {profile.experiences.map((exp) => (
            <div key={`${exp.company}-${exp.role}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <h3 className="text-lg font-semibold text-cv-text">{exp.role}</h3>
                <Badge variant="secondary">{exp.period}</Badge>
              </div>
              <p className="text-accent font-medium mb-3">
                {exp.company} • {exp.location}
              </p>
              <ul className="list-disc pl-5 space-y-2 text-cv-text-muted">
                {exp.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {/* Destaques & Stack */}
      <Card className="p-6 mb-8 border-cv-border">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-bold text-cv-text">Destaques & Stack</h2>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {profile.highlights.map((item) => (
            <Badge key={item} className="bg-accent text-accent-foreground">
              {item}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.skillCategories.map((category) => (
            <div key={category.title}>
              <h4 className="font-semibold text-cv-text mb-2">{category.title}</h4>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Certificações */}
      <Card className="p-6 border-cv-border">
        <div className="flex items-center gap-3 mb-4">
          <Award className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-bold text-cv-text">Certificações</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.certifications.map((cert) => (
            <Badge key={cert} variant="outline" className="border-accent text-accent">
              {cert}
            </Badge>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default CVMainContent;
