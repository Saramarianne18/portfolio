import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Database,
  BarChart3,
  BrainCircuit,
  MonitorCog,
} from "lucide-react";

const capabilities = [
  {
    icon: Database,
    title: "Data Analytics & Insights",
    desc: "Transforming raw data into actionable insights through data cleaning, exploratory analysis, visualization, and business-focused reporting.",
    bullets: [
      "End-to-end analytics using Python, SQL, Excel, and Power BI",
      "Data cleaning, validation, and quality assurance workflows",
      "Customer behavior, sales, operational, and content analytics",
    ],
  },
  {
    icon: BarChart3,
    title: "Business Intelligence & Reporting",
    desc: "Building dashboards and reports that help stakeholders monitor performance and make informed decisions.",
    bullets: [
      "Power BI dashboards and KPI reporting",
      "DAX measures and Power Query transformations",
      "Executive reporting and data storytelling",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning & Statistical Analysis",
    desc: "Applying predictive modeling and statistical techniques to uncover patterns and support business decision-making.",
    bullets: [
      "Linear Regression, ARIMA Forecasting, and Hypothesis Testing",
      "Customer Segmentation using RFM and K-Means Clustering",
      "Fraud Detection and Feature Engineering workflows",
    ],
  },
  {
    icon: MonitorCog,
    title: "IT Support & Operations",
    desc: "Providing technical support, troubleshooting systems, and improving operational efficiency across academic and business environments.",
    bullets: [
      "Active Directory, account management, and user support",
      "Hardware, software, VPN, Outlook, and network troubleshooting",
      "Documentation, asset management, and operational support",
    ],
  },
];

export default function CapabilitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="capabilities" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Capabilities</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
             Skills that bridge data, technology, and business.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Analytics, business intelligence, IT support, and operational problem-solving.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {capabilities.map((cap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.76, 0, 0.24, 1] }}
              className="group rounded-2xl border border-border bg-card/50 p-7 hover:border-primary/30 hover:bg-card/80 transition-all duration-500"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/15 to-accent/10 flex items-center justify-center mb-5">
                <cap.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{cap.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{cap.desc}</p>
              <ul className="mt-5 space-y-2">
                {cap.bullets.map((b, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}