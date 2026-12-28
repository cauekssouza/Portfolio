import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/Reveal";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Globe2,
  GraduationCap,
  Languages,
  MapPin,
  Users,
} from "lucide-react";
import { profileData } from "@/data/profile";

const ExperienceSection = () => {
  const { language } = useLanguage();
  const profile = profileData[language];
  const { ref: timelineRef, isVisible: isTimelineVisible } =
    useScrollReveal<HTMLDivElement>({ threshold: 0.12 });

  return (
    <section id="experiencia" className="py-20 bg-background scroll-mt-16">
      <div className="container mx-auto px-8">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            {profile.experience.heading}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {profile.experience.subheading}
          </p>
        </Reveal>

        {/* Experiência Profissional */}
        <div className="mb-12">
          <Reveal delay={60} className="flex items-center gap-3 mb-6">
            <Briefcase className="w-6 h-6 text-accent" />
            <h3 className="text-2xl font-semibold">
              {profile.experience.professionalHeading}
            </h3>
          </Reveal>

          <div ref={timelineRef} className="relative pl-7 md:pl-10 space-y-6">
            {/* Progressive vertical timeline rail */}
            <div
              aria-hidden="true"
              className={cn(
                "absolute left-2.5 md:left-3.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent via-accent/40 to-transparent origin-top transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:scale-y-100",
                isTimelineVisible ? "scale-y-100" : "scale-y-0"
              )}
            />

            {profile.experiences.map((exp, expIndex) => (
              <div key={expIndex} className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  style={{ transitionDelay: `${expIndex * 120 + 100}ms` }}
                  className={cn(
                    "absolute -left-[24px] md:-left-[32px] top-8 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-background shadow-sm transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-100 motion-reduce:opacity-100",
                    isTimelineVisible
                      ? "scale-100 opacity-100"
                      : "scale-0 opacity-0"
                  )}
                />

                <Reveal delay={expIndex * 120}>
                  <Card className="p-6 md:p-8 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:shadow-md hover:border-accent/40">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                      <div>
                        <h4 className="text-xl font-semibold">{exp.role}</h4>
                        <p className="text-accent font-medium text-lg">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="inline-flex items-center gap-1.5 px-3 py-1"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="inline-flex items-center gap-1.5 px-3 py-1"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </Badge>
                      </div>
                    </div>

                    <ul className="space-y-3 mt-4">
                      {exp.activities.map((activity, actIndex) => (
                        <li
                          key={actIndex}
                          style={{
                            transitionDelay: `${
                              expIndex * 120 + 180 + actIndex * 70
                            }ms`,
                          }}
                          className={cn(
                            "flex items-start gap-3 text-muted-foreground leading-relaxed transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100",
                            isTimelineVisible
                              ? "opacity-100 translate-y-0"
                              : "opacity-0 translate-y-3"
                          )}
                        >
                          <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              </div>
            ))}
          </div>
        </div>

        {/* Formação, Certificações, Liderança e Idiomas */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Formação Acadêmica */}
          <Reveal delay={0} className="h-full">
            <Card className="h-full p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
              <div className="flex items-center gap-3 mb-5">
                <GraduationCap className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-semibold">
                  {profile.experience.educationHeading}
                </h3>
              </div>
              <div className="space-y-4">
                {profile.education.map((edu) => (
                  <div key={edu.institution} className="space-y-2">
                    <h4 className="font-semibold text-base leading-snug">
                      {edu.institution}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {edu.degree}
                    </p>
                    <Badge
                      variant="secondary"
                      className="inline-flex items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Certificações & Cursos */}
          <Reveal delay={100} className="h-full">
            <Card className="h-full p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
              <div className="flex items-center gap-3 mb-5">
                <Award className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-semibold">
                  {profile.experience.certificationsHeading}
                </h3>
              </div>
              <div className="space-y-3">
                {profile.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-3 p-3 rounded-md bg-muted/60"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-sm leading-snug">
                        {cert.title}
                      </p>
                      {cert.issuer && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {cert.issuer}
                        </p>
                      )}
                    </div>
                    <Badge variant="outline" className="shrink-0">
                      {cert.workload ?? profile.experience.certificationBadge}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Liderança & Experiência Internacional */}
          <Reveal delay={140} className="h-full">
            <Card className="h-full p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
              <div className="flex items-center gap-3 mb-5">
                <Globe2 className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-semibold">
                  {profile.experience.leadershipHeading}
                </h3>
              </div>
              <div className="space-y-3">
                {profile.leadership.map((item) => {
                  const Icon = item.type === "leadership" ? Users : Globe2;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 p-3 rounded-md bg-muted/60"
                    >
                      <Icon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="font-medium text-sm leading-snug">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </Reveal>

          {/* Idiomas */}
          <Reveal delay={200} className="h-full">
            <Card className="h-full p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
              <div className="flex items-center gap-3 mb-5">
                <Languages className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-semibold">
                  {profile.experience.languagesHeading}
                </h3>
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
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
