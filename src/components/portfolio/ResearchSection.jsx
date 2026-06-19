import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, BookOpen } from "lucide-react";

const publications = [
  "Financial Fraud Detection System — ML-based credit card fraud identification with Power BI dashboards (2025)",
  "E-Commerce Sales Analytics — End-to-end analysis of 541K transactions across 38 countries (2025)",
  "Customer Segmentation using RFM and K-Means — identifying high-value customers and churn risks (2025)",
  "Walmart Sales Forecasting — Time series analysis with ARIMA and economic indicators (2025)",
];

export default function ResearchSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Research & Publications</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
            Academic credibility that strengthens the technical brand.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Most analytics portfolios stop at dashboards. This one includes research output and publications, which elevates the profile immediately for technical and advanced analytics roles.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          className="mt-16 rounded-2xl border border-border bg-card/50 p-8"
        >
          <div className="flex items-start gap-4 mb-8">
            <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">Publication Focus</p>
              <h3 className="text-lg font-semibold text-foreground">Synthetic data, AI systems, and applied analytics research</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                The research section highlights a rare combination of publication-backed work in synthetic data, generative AI, computer vision, and cybersecurity-oriented machine learning.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {publications.map((pub, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-secondary/40 hover:bg-secondary/60 transition-colors duration-300">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">{pub}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}