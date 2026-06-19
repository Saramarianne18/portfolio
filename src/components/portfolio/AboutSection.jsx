import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Beaker, Wrench, BarChart3, Monitor } from "lucide-react";

const highlights = [
  {
    icon: BarChart3,
    title: "Data Analytics & Insights",
    desc: "Leveraging Python, SQL, Power BI, and Excel to analyze data, uncover trends, and deliver actionable insights through reporting, visualization, and business-focused analytics.",
  },
  {
    icon: Monitor,
    title: "IT Support & Technical Operations",
    desc: "Experienced in providing technical support, troubleshooting hardware and software issues, managing user accounts, supporting Microsoft 365 environments, and maintaining reliable technology services for end-users.",
  },
  {
    icon: GraduationCap,
    title: "Business-Focused Analytics",
    desc: "Committed to expanding expertise in data analytics, visualization, cloud technologies, and emerging digital tools through hands-on projects, professional development, and practical problem-solving.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">About</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
            Building a Career at the Intersection of Data and Technology.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          >
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">MY JOURNEY</p>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>I didn't start in data. I started by solving technology problems.</p>
              <p>
                My background in ICT Support taught me how to think critically, troubleshoot efficiently, and find the root cause behind complex challenges. While supporting users and systems at USIU-Africa, I became increasingly interested in the data behind everyday operations and the stories it could tell.
              </p>
              <p>
                That curiosity led me into data analytics. Since then, I have developed skills in Python, SQL, Excel, and Power BI while working on projects involving customer segmentation, sales prediction, e-commerce analysis, dashboard development, and exploratory data analysis.
              </p>
              <p>
                With a Bachelor of Science in Information Technology from Mount Kenya University and continued training in data analytics and visualization at Strathmore University, I bring together technical expertise, analytical thinking, and a passion for turning data into actionable insights.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="space-y-6"
          >
            {highlights.map((h, i) => (
              <div key={i} className="group rounded-xl border border-border bg-card/50 p-6 hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <h.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{h.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{h.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}