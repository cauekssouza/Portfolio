import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Cloud, Github, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";

const CVSidebar = () => {
  const allSkills = profile.skillCategories.flatMap((category) => category.skills);

  return (
    <div className="bg-cv-sidebar text-cv-sidebar-foreground p-8 min-h-screen">
      <div className="mb-8">
        <div className="w-24 h-24 bg-accent rounded-full mb-4 flex items-center justify-center text-3xl font-bold text-accent-foreground">
          CS
        </div>
        <h1 className="text-2xl font-bold mb-2">{profile.name}</h1>
        <p className="text-sm opacity-90 leading-relaxed">{profile.headline}</p>
      </div>

      {/* Contato */}
      <Card className="bg-transparent border-cv-sidebar-foreground/20 p-4 mb-6">
        <h2 className="text-xl font-bold mb-4 text-cv-sidebar-foreground">Contato</h2>
        <div className="space-y-3 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 hover:underline"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{profile.email}</span>
          </a>
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{profile.location}</span>
          </div>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:underline"
          >
            <Linkedin className="w-4 h-4 shrink-0" />
            <span>linkedin.com/in/cauekssouza</span>
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:underline"
          >
            <Github className="w-4 h-4 shrink-0" />
            <span>github.com/cauekssouza</span>
          </a>
          <a
            href={profile.links.awsBuilder}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 hover:underline"
          >
            <Cloud className="w-4 h-4 shrink-0" />
            <span>builder.aws.com</span>
          </a>
        </div>
      </Card>

      {/* Formação Acadêmica */}
      <Card className="bg-transparent border-cv-sidebar-foreground/20 p-4 mb-6">
        <h2 className="text-xl font-bold mb-4 text-cv-sidebar-foreground">Formação Acadêmica</h2>
        <div className="space-y-4">
          {profile.education.map((edu) => (
            <div key={edu.institution}>
              <h3 className="font-semibold text-cv-sidebar-foreground">{edu.institution}</h3>
              <p className="text-sm opacity-90">{edu.degree}</p>
              <div className="flex items-center gap-2 mt-1">
                <Calendar className="w-3 h-3" />
                <span className="text-xs opacity-80">{edu.period}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <GraduationCap className="w-3 h-3" />
                <span className="text-xs opacity-80">Bacharelado</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Principais Competências */}
      <Card className="bg-transparent border-cv-sidebar-foreground/20 p-4 mb-6">
        <h2 className="text-xl font-bold mb-4 text-cv-sidebar-foreground">
          Competências & Stack
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {allSkills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="text-xs bg-accent text-accent-foreground"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </Card>

      {/* Idiomas */}
      <Card className="bg-transparent border-cv-sidebar-foreground/20 p-4">
        <h2 className="text-xl font-bold mb-4 text-cv-sidebar-foreground">Idiomas</h2>
        <div className="space-y-2">
          {profile.languages.map((lang) => (
            <div key={lang.name} className="flex justify-between items-center">
              <span className="text-sm">{lang.name}</span>
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                {lang.level}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default CVSidebar;
