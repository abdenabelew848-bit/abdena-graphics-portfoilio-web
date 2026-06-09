import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import { ExternalLink } from "lucide-react";
import serviceGraphic from "@/assets/service-graphic.jpg";

const samplePortfolio = [
  { title: "Brand Identity Project", img: serviceGraphic },
  { title: "Creative Campaign Design", img: serviceGraphic },
  { title: "Visual Branding Set", img: serviceGraphic },
  { title: "Promotional Artwork", img: serviceGraphic },
  { title: "Brand Collateral", img: serviceGraphic },
  { title: "Custom Design Work", img: serviceGraphic },
];

const Portfolio = () => {
  return (
    <Layout>
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">My Work</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A selection of complete graphic design projects — full brand work created with creativity and precision.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {samplePortfolio.map((item, i) => (
            <motion.div
              key={item.title + i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="h-52 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">Graphic Design</p>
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
            Upload your full brand work here — connect a backend to manage your portfolio dynamically.
          </p>
        </div>
      </Section>
    </Layout>
  );
};

export default Portfolio;
