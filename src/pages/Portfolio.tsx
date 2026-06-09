import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";

import logoVertical from "@/assets/avp/logo-vertical.png.asset.json";
import flyer1 from "@/assets/avp/flyer-1.png.asset.json";
import flyer2 from "@/assets/avp/flyer-2.png.asset.json";
import studioMockup from "@/assets/avp/studio-mockup.jpg.asset.json";
import social1 from "@/assets/avp/social-1.png.asset.json";
import social2 from "@/assets/avp/social-2.png.asset.json";
import logoIcon from "@/assets/avp/logo-icon.png.asset.json";
import cardFront from "@/assets/avp/card-front.png.asset.json";
import cardBack from "@/assets/avp/card-back.png.asset.json";
import tshirtMockup from "@/assets/avp/tshirt-mockup.jpg.asset.json";

const project = {
  client: "Africa Video Production",
  tagline: "Your Vision, Our Lens — full brand identity package",
  items: [
    { title: "Vertical Logo Layout", category: "Logo Design", img: logoVertical.url },
    { title: "Flyer Poster — Edition 1", category: "Flyer / Poster", img: flyer1.url },
    { title: "Flyer Poster — Edition 2", category: "Flyer / Poster", img: flyer2.url },
    { title: "Studio Mockup Presentation", category: "Brand Mockup", img: studioMockup.url },
    { title: "Social Media Post — Instagram / TikTok / Facebook", category: "Social Media", img: social1.url },
    { title: "Social Media Post — Alt Version", category: "Social Media", img: social2.url },
    { title: "Icon-only Logo Mark", category: "Logo Design", img: logoIcon.url },
    { title: "Business Card — Front", category: "Business Card", img: cardFront.url },
    { title: "Business Card — Back", category: "Business Card", img: cardBack.url },
    { title: "Branded T-Shirt Mockup", category: "Apparel Mockup", img: tshirtMockup.url },
  ],
};

const Portfolio = () => {
  return (
    <Layout>
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">My Work</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A complete brand package designed and delivered — every asset crafted with consistency and intent.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-2xl p-6 sm:p-8 mb-10"
        >
          <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-2">Featured Project</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{project.client}</h2>
          <p className="text-muted-foreground mt-2">{project.tagline}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="aspect-square overflow-hidden bg-background">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 border-t border-border">
                <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">{item.category}</p>
                <h3 className="font-display font-semibold text-sm">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </Layout>
  );
};

export default Portfolio;
