import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
{
title: "Programming & Data Management",
skills: [
"Python",
"SQL",
"PostgreSQL",
"DAX",
"Data Modeling"
],
},

{
title: "Data Analytics & Statistics",
skills: [
"Exploratory Data Analysis",
"Data Cleaning",
"Data Validation",
"Feature Engineering",
"Hypothesis Testing",
"A/B Testing",
"Statistical Analysis",
"Regression Analysis",
"Forecasting",
"Customer Segmentation",
"RFM Analysis",
"KPI Reporting"
],
},

{
title: "Machine Learning & AI",
skills: [
"Pandas",
"NumPy",
"Scikit-learn",
"Statsmodels",
"SciPy",
"K-Means Clustering",
"Linear Regression",
"Predictive Modeling",
"Fraud Detection",
"Generative AI",
"Machine Learning Fundamentals"
],
},

{
title: "Business Intelligence & Visualization",
skills: [
"Power BI",
"Power Query",
"Excel",
"Pivot Tables",
"Matplotlib",
"Seaborn",
"Dashboard Development",
"Data Storytelling",
"Business Intelligence",
"Data Visualization"
],
},

{
title: "IT Support & Systems",
skills: [
"Technical Support",
"Active Directory",
"Microsoft 365",
"VPN Configuration",
"Remote Support",
"System Troubleshooting",
"Hardware Support",
"Software Installation",
"Windows Administration",
"Network Troubleshooting",
"Printer Configuration",
"User Account Management",
"System Maintenance"
],
},

{
title: "Business Operations & Administration",
skills: [
"Records Management",
"Documentation",
"Data Entry",
"Administrative Support",
"Customer Service",
"Email Management",
"Report Preparation",
"Process Improvement",
"Inventory Tracking",
"Stakeholder Communication",
"Problem Solving",
"Time Management"
],
},

{
title: "Platforms & Collaboration",
skills: [
"Jupyter Notebook",
"VS Code",
"Git",
"GitHub",
"Microsoft Excel",
"Microsoft Word",
"Microsoft PowerPoint",
"Microsoft Outlook",
"Google Workspace",
"Microsoft Teams"
],
},
];



export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Skills</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
            Tools, technologies, and skills used to solve real-world problems.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            From Python, Excel and SQL to Power BI, IT support and business operations applying the right tools to solve the right problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {skillGroups.map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.76, 0, 0.24, 1] }}
              className="rounded-2xl border border-border bg-card/50 p-7 hover:border-primary/30 transition-all duration-500"
            >
              <h3 className="text-base font-semibold text-foreground mb-5">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-secondary/60 text-xs font-mono text-muted-foreground border border-border hover:border-primary/30 hover:text-primary transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}