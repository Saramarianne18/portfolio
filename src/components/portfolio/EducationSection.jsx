import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    period: "2022 – 2025",
    degree: "Bachelor of Science in Information Technology",
    institution: "Mount Kenya University",
    details: "Graduated with Second Class Upper Division. Built a strong foundation in software development, database management, networking, systems administration, cybersecurity, and data analytics. Completed a final-year Hospital Management System project using Flutter and Firebase.",
  },
  {
    period: "2026",
    degree: "Data Analytics & Visualization",
    institution: "Strathmore University | @iLabAfrica",
    details: "Advanced training in data analysis, data visualization, business intelligence, SQL, Python, Power BI, statistical analysis, and data storytelling. Applied these skills through real-world analytics projects including customer segmentation, fraud detection, sales forecasting, and dashboard development.",
  },
];

const certifications = [
  "Google Data Analytics Professional Certificate (In Progress) — Coursera",
  "Cybersecurity Fundamentals (In Progress) — IBM SkillsBuild",
  "AWS AI & ML Scholar Program — Amazon Web Services",
  "Data Visualisation: Empowering Business with Effective Insights — Tata Group (Forage)",
  "Artificial Intelligence Certification — Moringa School",
  "Getting Started with Generative AI — Cuvette Tech",
  "Google Project Management — Coursera",
  "Cisco Certified Network Associate (CCNA) — Mount Kenya University",
  "Virtual Assistant Program — ALX Africa",
];

export default function EducationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Education</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
            Academic foundation behind the analytics work.
          </h2>
        </motion.div>

        {/* Education */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
  className="mt-16"
>
  <div className="rounded-2xl border border-border bg-card/50 p-7">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
        <GraduationCap className="w-4 h-4 text-primary" />
      </div>
      <h3 className="text-base font-semibold text-foreground">
        Education & Learning
      </h3>
      <span className="ml-auto text-xs font-mono text-muted-foreground">
        {education.length} entries
      </span>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {education.map((edu, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.8,
            delay: 0.15 * i,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="group rounded-2xl border border-border bg-background/40 p-6 hover:border-primary/30 transition-all duration-500"
        >
          <p className="text-xs font-mono text-muted-foreground mb-4">
            {edu.period}
          </p>

          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-4 h-4 text-primary" />
            </div>

            <div>
              <h3 className="text-base font-semibold text-foreground leading-snug">
                {edu.degree}
              </h3>
              <p className="text-sm text-primary">{edu.institution}</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {edu.details}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
          className="mt-6"
        >
          <div className="rounded-2xl border border-border bg-card/50 p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <Award className="w-4 h-4 text-accent" />
              </div>
              <h3 className="text-base font-semibold text-foreground">Certifications & Programs</h3>
              <span className="ml-auto text-xs font-mono text-muted-foreground">{certifications.length} total</span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {certifications.map((cert, i) => {
                const inProgress = /in progress/i.test(cert);
                const [name, issuer] = cert.split("—").map((s) => s.trim());
                return (
                  <div
                    key={i}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4 hover:border-primary/30 transition-all duration-300"
                  >
                    <Award className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground leading-snug">
                        {name.replace(/\s*\(in progress\)/i, "")}
                        {inProgress && (
                          <span className="ml-2 inline-block px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono uppercase tracking-wider align-middle">
                            In Progress
                          </span>
                        )}
                      </p>
                      {issuer && <p className="text-xs text-muted-foreground mt-1">{issuer}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}