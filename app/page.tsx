"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { CyberCard } from "@/components/ui/CyberCard";
import { Hero } from "@/components/Hero";
import { NewsletterSection } from "@/components/NewsletterSection";
import Link from "next/link";
import { Activity, Brain, Flame, Move, Moon, Database, BookOpen, Send, Thermometer, Zap } from "lucide-react";

export default function Home() {
  const features = [
    { title: "Circadian Rhythms", path: "/circadian", icon: Moon, desc: "Master your sleep-wake cycle." },
    { title: "Metabolic Health", path: "/metabolic", icon: Flame, desc: "Optimize fuel partitioning." },
    { title: "Functional Movement", path: "/movement", icon: Move, desc: "Biomechanics & durability." },
    { title: "Nervous System", path: "/nervous-system", icon: Brain, desc: "Autonomic control & breath." },
    { title: "Bio-Data", path: "/bio-data", icon: Activity, desc: "Quantified self metrics." },
    { title: "Hormetic Stress", path: "/hormetic", icon: Thermometer, desc: "Heat, cold, and resilience." },
    { title: "Glossary", path: "/glossary", icon: BookOpen, desc: "Technical terminology." },
    { title: "Research", path: "/research", icon: Database, desc: "Evidence-based protocols." },
  ];

  return (
    <div className="min-h-screen text-foreground">
      <Hero />

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <Link href={feature.path} key={feature.path}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <CyberCard className="h-full hover:border-neon-green/50 transition-colors group cursor-pointer">
                  <feature.icon className="w-8 h-8 text-neon-green mb-4 group-hover:drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]" />
                  <h3 className="text-xl font-mono text-neon-green mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </CyberCard>
              </motion.div>
            </Link>
          ))}
        </div>
      </Section>

      <NewsletterSection />
    </div>
  );
}
