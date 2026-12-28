import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Languages,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="py-20 bg-background">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Experiência, Formação & Qualificações
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trajetória profissional, formação acadêmica, certificações e idiomas
          </p>
        </div>

        {/* Experiência Profissional */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-6 h-6 text-accent" />
            <h3 className="text-2xl font-semibold">Experiência Profissional</h3>
          </div>

          <div className="space-y-6">
            {profile.experiences.map((exp) => (
              <Card key={`${exp.company}-${exp.role}`} className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <h4 className="text-xl font-semibold">{exp.role}</h4>
                    <p className="text-accent font-medium text-lg">{exp.company}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="inline-flex items-center gap-1.5 px-3 py-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </Badge>
                    <Badge variant="outline" className="inline-flex items-center gap-1.5 px-3 py-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </Badge>
                  </div>
                </div>

                <ul className="space-y-3 mt-4">
                  {exp.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* Formação, Certificações e Idiomas */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Formação Acadêmica */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <GraduationCap className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-semibold">Formação Acadêmica</h3>
            </div>
            <div className="space-y-4">
              {profile.education.map((edu) => (
                <div key={edu.institution} className="space-y-2">
                  <h4 className="font-semibold text-base leading-snug">
                    {edu.institution}
                  </h4>
                  <p className="text-muted-foreground text-sm">{edu.degree}</p>
                  <Badge variant="secondary" className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Certificações */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <Award className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-semibold">Certificações</h3>
            </div>
            <div className="space-y-3">
              {profile.certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center justify-between p-3 rounded-md bg-muted/60"
                >
                  <span className="font-medium text-sm">{cert}</span>
                  <Badge variant="outline">Certificado</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Idiomas */}
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <Languages className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-semibold">Idiomas</h3>
            </div>
            <div className="space-y-3">
              {profile.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between p-3 rounded-md bg-muted/60"
                >
                  <span className="font-medium text-sm">{lang.name}</span>
                  <Badge variant="secondary">{lang.level}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
