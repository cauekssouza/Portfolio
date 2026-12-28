import { Card } from "@/components/ui/card";
import Reveal from "@/components/Reveal";
import { Briefcase, Globe, GraduationCap, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import {
  profileBase,
  profileData,
  type ProfileHighlightCard,
} from "@/data/profile";

const highlightIconMap: Record<
  ProfileHighlightCard["key"],
  typeof GraduationCap
> = {
  education: GraduationCap,
  experience: Briefcase,
  security: ShieldCheck,
  languages: Globe,
};

const AboutSection = () => {
  const { language } = useLanguage();
  const profile = profileData[language];

  return (
    <section id="sobre" className="py-20 bg-background scroll-mt-16">
      <div className="container mx-auto px-8">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">{profile.about.heading}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {profile.about.subheading}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal delay={80}>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-2">
              {profileBase.fullName}
            </p>
            <h3 className="text-2xl font-semibold mb-6">
              {profile.about.trajectoryHeading}
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed text-base">
              {profile.summary}
            </p>
            <p className="text-muted-foreground leading-relaxed text-base">
              {profile.about.secondaryParagraph}
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {profile.about.highlights.map((item, index) => {
              const Icon = highlightIconMap[item.key];
              return (
                <Reveal
                  key={item.key}
                  delay={120 + index * 80}
                  className="h-full"
                >
                  <Card className="h-full p-6 text-center transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
                    <Icon className="w-8 h-8 text-accent mx-auto mb-3" />
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {item.line1}
                      <br />
                      {item.line2}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
