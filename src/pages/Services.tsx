import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { ArrowRight, CheckCircle, Palette } from "lucide-react";
import serviceGraphic from "@/assets/service-graphic.jpg";

const includedItems = [
  "Complete Brand Identity Design",
  "Logo & Visual System",
  "Posters, Flyers & Promotional Materials",
  "Social Media Content & Templates",
  "Thumbnails & Cover Art",
  "Business Cards & Stationery",
  "Print-Ready & Digital Files",
  "Custom Illustrations & Graphics",
];

const Services = () => {
  return (
    <Layout>
      <Section>
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Service</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Graphic Design</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            One complete creative service — designing your full brand with precision, creativity, and a commitment to excellence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img src={serviceGraphic} alt="Graphic Design" className="rounded-xl w-full glow-sm" />
          </motion.div>
          <div>
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
              <Palette className="text-primary" size={28} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Full Brand Graphic Design</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I provide a complete graphic design service that covers your entire brand — from identity systems and logos to social content, posters, and every creative asset in between. One designer, one cohesive vision, one polished result.
            </p>
            <Link
              to="/contact"
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Start Your Project <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-2xl p-8 sm:p-12 mt-16"
        >
          <h3 className="font-display text-xl font-semibold mb-6 text-center">What's Included</h3>
          <ul className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {includedItems.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <CheckCircle size={16} className="text-primary flex-shrink-0" />
                <span className="text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </Section>
    </Layout>
  );
};

export default Services;
