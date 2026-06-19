import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
{
period: "06/2026 – Current",
role: "Data Analyst ",
company: "AnalystLab Africa · Remote",
bullets: [
"Conducting end-to-end data analytics projects using Python (Pandas, NumPy) and PostgreSQL to support accurate reporting and data-driven decision-making.",
"Performed Exploratory Data Analysis (EDA) to identify sales trends, customer behavior patterns, content distribution, and audience insights.",
"Created visualizations and analytical reports using Matplotlib and Seaborn to communicate key findings and recommendations.",
"Applied data cleaning, feature engineering, and SQL validation techniques to improve data quality and analytical accuracy.",
"Generated actionable business insights related to revenue performance, customer retention, inventory planning, content trends, and audience targeting.",
"Worked with real-world business datasets involving sales, customer behavior, and operational performance to deliver data-driven recommendations.",
"Documented end-to-end analytics projects using GitHub, showcasing practical experience in data cleaning, analysis, visualization, and reporting.",
],
},

{
period: "04/2026 – 06/2026",
role: "Data Analyst",
company: "EduTech Solutions · Remote",
bullets: [
"Collected, cleaned, validated, and analyzed large datasets to ensure data accuracy, completeness, and reliable reporting.",
"Built and maintained interactive Power BI dashboards, KPI reports, and data visualizations to support business decision-making.",
"Performed trend analysis on marketing and sales data to better understand customer behavior, operational performance, and growth opportunities.",
"Developed customer segmentation models using RFM analysis and K-Means clustering to support targeted engagement campaigns and customer retention strategies.",
"Conducted statistical analysis and forecasting using regression analysis, ARIMA forecasting, and A/B testing to evaluate business performance over time.",
"Improved data quality and reporting accuracy through data cleaning, validation, and quality assurance processes.",
"Built and delivered 5+ interactive dashboards that improved visibility of key business metrics and supported faster stakeholder decision-making.",
"Improved overall data accuracy by 25% through consistent data cleaning, validation, and quality assurance practices.",
"Identified customer behavior patterns and business growth opportunities through detailed analysis of marketing and sales datasets.",
"Delivered weekly and monthly analytical reports to support performance monitoring, trend analysis, and strategic planning.",
],
},

{
period: "04/2025 – 10/2025",
role: "IT Support Assistant & Customer Service Representative",
company: "United States International University-Africa (USIU) · Nairobi",
bullets: [
"Provided first-line technical support to over 100 students, faculty, and staff by assisting with hardware, software, and network-related issues.",
"Installed and configured computer systems and peripheral devices across Windows and macOS environments to maintain system functionality and reduce downtime.",
"Assisted with Active Directory user support tasks including password resets, account access management, user onboarding, and IT orientation support.",
"Helped troubleshoot Wi-Fi, VPN, and network connectivity issues while escalating complex incidents in line with helpdesk procedures.",
"Supported Microsoft 365 applications including Outlook, OneDrive, and productivity tools by assisting users with technical challenges.",
"Responded to support requests through email, phone, and walk-in channels while ensuring timely issue resolution and maintaining a positive customer experience.",
"Maintained accurate IT asset and inventory records to support equipment tracking, documentation, and audit processes.",
"Performed preventive maintenance on 50+ computers, printers, and AV equipment to improve reliability and reduce recurring issues.",
],
},

{
period: "01/2024 – 12/2024",
role: "Administrative & Records Assistant",
company: "Urembo Crafts · Nairobi",
bullets: [
"Maintained and updated over 200 physical and electronic records, ensuring data accuracy, completeness, proper filing, and easy retrieval.",
"Reviewed documents for completeness and accuracy while correcting inconsistencies to maintain documentation standards.",
"Prepared administrative, inventory, and operational reports to support daily business activities and management tracking.",
"Handled incoming and outgoing communication through email, phone, and WhatsApp while ensuring timely and professional responses.",
"Updated electronic records and databases to maintain data accuracy and support efficient administrative workflows.",
"Improved document retrieval processes through structured classification, indexing, and records management practices.",
"Supported inventory tracking, digital filing, and document management processes to improve operational efficiency.",
"Assisted with inventory record monitoring and digital filing tasks to help maintain organized operational records and improve day-to-day administrative efficiency.",
],
},
];


export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Experience</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
          Professional experience spanning data, technology, and operations.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Hands-on experience across data analytics, business intelligence, IT support, customer service, and administrative operations.
          </p>
        </motion.div>

        <div className="mt-16 space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.76, 0, 0.24, 1] }}
              className="group rounded-2xl border border-border bg-card/50 p-7 hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="md:w-48 flex-shrink-0">
                  <p className="text-xs font-mono text-muted-foreground">{exp.period}</p>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{exp.role}</h3>
                      <p className="text-sm text-primary">{exp.company}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}