import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { GlobeScene } from "@/components/GlobeScene";
import { SkillsOrbit } from "@/components/SkillsOrbit";
import { AiChat } from "@/components/AiChat";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Terminal, Activity, Code, Database, BrainCircuit, ExternalLink, Download } from "lucide-react";

import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

function AnimatedSection({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={controls}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function MetricCounter({ value, label, suffix = "" }: { value: number, label: string, suffix?: string }) {
  // A simple counter effect could be added here, but for now we just show the static value with animation
  return (
    <motion.div variants={fadeUp} className="p-6 border border-primary/20 bg-background/50 backdrop-blur-sm rounded-xl text-center hover:border-primary/50 transition-colors">
      <div className="text-4xl font-mono font-bold text-primary mb-2">
        {value}{suffix}
      </div>
      <div className="text-sm text-muted-foreground font-mono uppercase tracking-wider">{label}</div>
    </motion.div>
  );
}

function ProjectCard({ title, category, description, tags }: any) {
  return (
    <motion.div variants={fadeUp}>
      <Card className="group h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden cursor-pointer relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="p-6 relative z-10 flex flex-col h-full">
          <div className="text-xs font-mono text-primary mb-4 tracking-widest">{category}</div>
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-sm text-muted-foreground mb-6 flex-1">{description}</p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag: string) => (
              <span key={tag} className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground font-mono">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <GlobeScene />
        
        <div className="container relative z-10 px-6 mx-auto">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={stagger}
            className="max-w-4xl"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6 text-primary">
              <Terminal className="w-5 h-5" />
              <span className="font-mono text-sm tracking-widest">SYSTEM_INITIALIZED // RAGIL.OS</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-none">
              DATA <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/50">INTELLIGENCE</span><br />
              COMMAND CENTER
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl font-light">
              Ragil Immanuvel. Data Analyst · Business Intelligence · Business Analyst · AI Solutions Builder.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Button size="lg" className="font-mono tracking-wider bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'})}>
                EXPLORE WORK <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="font-mono tracking-wider border-primary/30 hover:bg-primary/10">
                <Download className="w-4 h-4 mr-2" /> VIEW RESUME
              </Button>
            </motion.div>
          </motion.div>

          {/* Floating KPIs */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute right-6 top-1/4 hidden lg:flex flex-col gap-4"
          >
            {[
              { label: "Experience", value: "2 Years" },
              { label: "Efficiency", value: "+25%" },
              { label: "Dashboards", value: "15+" }
            ].map((kpi, i) => (
              <div key={i} className="bg-background/80 backdrop-blur-md border border-primary/20 p-4 rounded-lg flex flex-col items-end">
                <span className="text-xs font-mono text-muted-foreground uppercase">{kpi.label}</span>
                <span className="text-xl font-bold text-primary font-mono">{kpi.value}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ABOUT TIMELINE */}
      <AnimatedSection id="about" className="py-24 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-6">
          <motion.div variants={fadeUp} className="mb-16">
            <h2 className="text-3xl font-bold font-mono tracking-tight mb-4 flex items-center gap-3">
              <Activity className="text-primary" /> THE STORY BEHIND THE DATA
            </h2>
            <div className="w-20 h-1 bg-primary" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Engineering Foundation", desc: "Started with a strong engineering background, learning complex problem-solving and systems thinking." },
              { title: "Healthcare Analytics", desc: "Applied data skills at Neuberg Diagnostics, uncovering operational bottlenecks and optimizing processes." },
              { title: "Business Intelligence", desc: "Built 15+ dashboards, translating raw datasets into actionable executive insights." },
              { title: "Automation Focus", desc: "Automated manual reporting, achieving 80% reduction in reporting time and 50% faster refreshes." },
              { title: "AI Solutions", desc: "Pioneered AI implementations including YOLO-based CCTV analytics for attendance and productivity." },
              { title: "Agentic Future", desc: "Currently exploring LLM applications and Decision Intelligence frameworks to build next-gen tools." }
            ].map((node, i) => (
              <motion.div key={i} variants={fadeUp} className="p-6 border-l-2 border-primary/30 relative pl-8 hover:border-primary transition-colors">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-7" />
                <h3 className="text-xl font-bold mb-2">{node.title}</h3>
                <p className="text-muted-foreground text-sm">{node.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* IMPACT METRICS */}
      <AnimatedSection className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <MetricCounter value={25} suffix="%" label="Efficiency Up" />
            <MetricCounter value={80} suffix="%" label="Reporting Auto" />
            <MetricCounter value={50} suffix="%" label="Faster Refresh" />
            <MetricCounter value={15} suffix="+" label="Dashboards" />
            <MetricCounter value={10} suffix="+" label="Auto Solutions" />
            <MetricCounter value={100} suffix="k+" label="Daily Records" />
          </div>
        </div>
      </AnimatedSection>

      {/* PROJECTS */}
      <AnimatedSection id="projects" className="py-24 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-6">
          <motion.div variants={fadeUp} className="mb-16">
            <h2 className="text-3xl font-bold font-mono tracking-tight mb-4 flex items-center gap-3">
              <Code className="text-primary" /> EXPERIENCE CENTER
            </h2>
            <div className="w-20 h-1 bg-primary" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProjectCard 
              category="EXECUTIVE BI"
              title="Sales Performance Dashboard"
              description="Comprehensive executive dashboard tracking sales KPIs, regional performance, and forecasting metrics."
              tags={["Power BI", "SQL Server", "DAX"]}
            />
            <ProjectCard 
              category="CUSTOMER EXPERIENCE"
              title="NPS Management Platform"
              description="End-to-end sentiment analysis and tracking platform for continuous customer feedback loops."
              tags={["Python", "Pandas", "Tableau"]}
            />
            <ProjectCard 
              category="AI / COMPUTER VISION"
              title="CCTV Analytics"
              description="AI-powered attendance and productivity tracking using computer vision on existing security feeds."
              tags={["YOLO", "OpenCV", "TensorFlow"]}
            />
            <ProjectCard 
              category="OPERATIONS"
              title="Healthcare Intelligence"
              description="Real-time operational dashboard for diagnostic centers, tracking TAT and equipment utilization."
              tags={["Databricks", "Azure", "Power BI"]}
            />
          </div>
          <motion.div variants={fadeUp} className="mt-12 text-center">
            <Button variant="outline" className="font-mono tracking-widest border-primary/30">
              LOAD MORE ARCHIVES <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* SKILLS CONSTELLATION */}
      <AnimatedSection id="skills" className="py-24">
        <div className="container mx-auto px-6">
          <motion.div variants={fadeUp} className="mb-8">
            <h2 className="text-3xl font-bold font-mono tracking-tight mb-4 flex items-center gap-3">
              <Database className="text-primary" /> SKILLS CONSTELLATION
            </h2>
            <div className="w-20 h-1 bg-primary" />
          </motion.div>
          
          <motion.div variants={fadeUp} className="border border-border/50 rounded-2xl overflow-hidden bg-black/50">
            <SkillsOrbit />
          </motion.div>
        </div>
      </AnimatedSection>

      {/* AI CHAT & EXPLORING */}
      <AnimatedSection id="experience" className="py-24 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <div className="space-y-12">
              <motion.div variants={fadeUp}>
                <h2 className="text-3xl font-bold font-mono tracking-tight mb-4 flex items-center gap-3">
                  <BrainCircuit className="text-primary" /> ASK RAGIL.AI
                </h2>
                <div className="w-20 h-1 bg-primary mb-8" />
                <p className="text-muted-foreground mb-6">
                  Experience my resume interactively. This terminal is connected to an LLM trained exclusively on my professional background, projects, and methodologies.
                </p>
                <AiChat />
              </motion.div>
            </div>

            <div className="space-y-12">
              <motion.div variants={fadeUp}>
                <h2 className="text-3xl font-bold font-mono tracking-tight mb-4">INNOVATION LAB</h2>
                <div className="w-20 h-1 bg-primary mb-8" />
                <div className="space-y-6">
                  {[
                    { label: "Azure Data Engineering", progress: 85 },
                    { label: "AI Agents & LLM Applications", progress: 70 },
                    { label: "Decision Intelligence", progress: 60 },
                    { label: "Databricks Advanced", progress: 75 }
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm font-mono mb-2">
                        <span>{item.label}</span>
                        <span className="text-primary">{item.progress}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.progress}%` }}
                          transition={{ duration: 1.5, delay: 0.2 }}
                          className="h-full bg-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-16">
                <h2 className="text-3xl font-bold font-mono tracking-tight mb-4">BUSINESS MEETS TECH</h2>
                <div className="w-20 h-1 bg-primary mb-8" />
                <div className="flex flex-wrap gap-3">
                  {["Stakeholder Management", "Requirement Gathering", "Process Mapping", "Root Cause Analysis", "KPI Design", "UAT Testing", "SOP Documentation"].map(skill => (
                    <span key={skill} className="px-4 py-2 border border-primary/20 bg-background/50 rounded-lg text-sm font-medium hover:border-primary/60 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </AnimatedSection>

      {/* CONTACT */}
      <AnimatedSection id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black mb-6">
            LET'S BUILD SOMETHING <br/><span className="text-primary">DATA-DRIVEN</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-xl text-muted-foreground mb-10">
            Open to roles in Data Analytics, Business Intelligence, and AI Solutions.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="font-mono font-bold tracking-widest bg-primary text-primary-foreground hover:bg-primary/90">
              INITIATE CONTACT <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="font-mono font-bold tracking-widest border-primary/30 hover:bg-primary/10">
              LINKEDIN
            </Button>
          </motion.div>
        </div>
      </AnimatedSection>
      
      <footer className="py-6 border-t border-border/50 text-center text-xs font-mono text-muted-foreground">
        © {new Date().getFullYear()} RAGIL IMMANUVEL // RAGIL.OS SYSTEM v1.0.0
      </footer>
    </div>
  );
}
