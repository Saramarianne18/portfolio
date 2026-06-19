import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Linkedin, Github, ArrowUpRight } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "saramarianne16@gmail.com",
    href: "mailto:saramarianne16@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect Professionally",
    href: "https://www.linkedin.com/in/marianne-ongondi-57b13a260/ ",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Portfolio Repository",
    href: "https://github.com/Saramarianne18",
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary mb-4">Contact</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground max-w-3xl leading-tight">
            Let's build analytics that move decisions faster.
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Open to opportunities in Data Analytics, Business Intelligence, IT Support, Administration and AI/ML-driven environments.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 mt-16">
          {contactLinks.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.76, 0, 0.24, 1] }}
              className="group rounded-2xl border border-border bg-card/50 p-7 hover:border-primary/30 hover:bg-card/80 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <link.icon className="w-5 h-5 text-primary" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm font-semibold text-foreground">{link.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{link.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="flex flex-wrap items-center gap-4 mt-12"
        >
          <a
            href="mailto:saramarianne16@gmail.com"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Start a Conversation
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a
            href="https://www.linkedin.com/in/marianne-ongondi-57b13a260/ "
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300"
          >
            Visit LinkedIn
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}