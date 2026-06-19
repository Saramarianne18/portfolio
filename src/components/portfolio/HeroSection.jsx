import { motion } from "framer-motion";
import { ArrowRight, Mail, Activity } from "lucide-react";

const stats = [
  { value: "10+", label: "End-to-end analytics & data science projects delivered" },
  { value: "541K+", label: "Records analyzed across e-commerce, fraud, and content datasets" },
  { value: "£10.6M", label: "Revenue analyzed through e-commerce sales intelligence" },
  { value: "284K+", label: "Financial transactions processed in fraud detection system" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] },
});

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 md:px-10 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left content */}
        <div>
          <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 mb-8">
            <Activity className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">DATA ANALYTICS & BI PORTFOLIO</span>
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="font-heading font-bold tracking-tight leading-[0.95]">
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl block text-foreground">Data Analyst.</span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl block mt-2 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Business Intelligence.
            </span>
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl block text-foreground mt-2">IT Support.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.4)} className="mt-8 text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
            Combining analytics, business intelligence, and technical support experience to solve problems, improve processes, and drive data-informed decisions.
          </motion.p>

          <motion.div {...fadeUp(0.5)} className="flex flex-wrap items-center gap-4 mt-10">
            <a href="#projects" className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300">
              <Mail className="w-4 h-4" />
              Contact
            </a>
          </motion.div>
        </div>

        {/* Right — Analytics Profile Card */}
        <motion.div {...fadeUp(0.6)} className="relative">
          <div className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-6 shadow-2xl shadow-primary/5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-primary">Analytics Profile</p>
                <p className="text-lg font-semibold text-foreground mt-1">Analytics + BI + Technology</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium border border-emerald-500/20">Open to Work</span>
            </div>

            {/* Faux chart */}
            <div className="rounded-xl bg-secondary/60 p-4 mb-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Signal Growth</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Live View</span>
              </div>
              <div className="flex items-end gap-1.5 h-20">
                {[40, 55, 35, 65, 50, 75, 60, 80, 70, 90, 65, 85, 55, 95, 80, 70, 88, 60, 78, 92].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-gradient-to-t from-primary/60 to-primary"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Data Analysis", value: "Python + SQL" },
                { label: "Business Intelligence", value: "Power BI" },
                { label: "IT Operations", value: "User Support" },
              ].map((item) => (
                <div key={item.label} className="rounded-lg bg-secondary/60 p-3">
                  <p className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div {...fadeUp(0.8)} className="max-w-7xl mx-auto w-full mt-16 lg:mt-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.value} className="rounded-xl border border-border bg-card/50 p-5 hover:border-primary/30 transition-all duration-300">
              <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}