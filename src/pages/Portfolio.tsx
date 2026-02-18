import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { ExternalLink } from "lucide-react";
import serviceGraphic from "@/assets/service-graphic.jpg";
import serviceWeb from "@/assets/service-web.jpg";
import serviceVideo from "@/assets/service-video.jpg";

const categories = ["All", "Graphic Design", "Web Development", "Video Editing"] as const;

const samplePortfolio = [
  { title: "Brand Identity — TechCo", category: "Graphic Design", img: serviceGraphic },
  { title: "Portfolio Website", category: "Web Development", img: serviceWeb },
  { title: "Promo Video — Startup", category: "Video Editing", img: serviceVideo },
  { title: "Social Media Campaign", category: "Graphic Design", img: serviceGraphic },
  { title: "Business Landing Page", category: "Web Development", img: serviceWeb },
  { title: "YouTube Intro Package", category: "Video Editing", img: serviceVideo },
];

const Portfolio = () => {
  const [active, setActive] = useState<string>("All");
  const filtered = active === "All" ? samplePortfolio : samplePortfolio.filter((p) => p.category === active);

  return (
    <Layout>
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">My Work</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A selection of projects showcasing my skills across design, development, and video editing.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <motion.div
              key={item.title + i}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="h-52 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">{item.category}</p>
                <h3 className="font-display font-semibold">{item.title}</h3>
              </div>
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ExternalLink className="text-primary" size={28} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">
            Want to see more or add your own projects? Connect a backend to manage your portfolio dynamically.
          </p>
        </div>
      </Section>
    </Layout>
  );
};

export default Portfolio;
