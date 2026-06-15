import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import PageNav from "@/components/PageNav";
import aboutImg from "@/assets/abdena-about.png";
import certificateAsset from "@/assets/certificate-amen-creative.png.asset.json";
import graduationPhoto from "@/assets/portfolio-extra/graduation-photo.png.asset.json";
import innovexaLogo from "@/assets/innovexa-logo.png.asset.json";
import { Award, Send } from "lucide-react";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="container-narrow px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">About Me</p>
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">
                Hi, I'm <span className="text-gradient">Abdena Belew</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Graphic Designer specializing in Logo Design, Brand Identity, Social Media Graphics, and YouTube Thumbnails. I help businesses create professional and memorable visual brands.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex justify-center">
              <img src={aboutImg} alt="Abdena Belew" className="rounded-2xl max-w-sm w-full glow" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Graduation Photo */}
      <Section className="bg-card">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Journey</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Graduation Moment</h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-background border border-border rounded-2xl p-3 sm:p-5 glow-sm">
            <img
              src={graduationPhoto.url}
              alt="Abdena at Haramaya University graduation"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>
        </motion.div>
      </Section>

      {/* Certifications */}
      <Section>
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
            <Award size={16} /> Certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Recognized & Certified</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Certificate of Completion — Amen Creative Graphics Design Course, Haramaya University.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-card border border-border rounded-2xl p-3 sm:p-5 glow-sm">
            <img
              src={certificateAsset.url}
              alt="Certificate of Completion — Amen Creative Graphics Design Course"
              className="w-full rounded-xl"
            />
          </div>
          <div className="text-center mt-6">
            <p className="font-display font-semibold">Amen Creative — Graphics Design Course (4th Round)</p>
            <p className="text-sm text-muted-foreground mt-1">
              Haramaya University · February 14 – April 05, 2026
            </p>
          </div>
        </motion.div>
      </Section>

      {/* Innovexa */}
      <Section className="bg-card">
        <div className="text-center mb-10">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Affiliation</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Innovexa</h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto bg-background border border-border rounded-2xl p-6 sm:p-8 text-center glow-sm"
        >
          <div className="flex justify-center mb-6">
            <img
              src={innovexaLogo.url}
              alt="Innovexa logo"
              className="w-48 h-48 object-contain rounded-xl bg-white p-3"
              loading="lazy"
            />
          </div>
          <p className="text-muted-foreground leading-relaxed mb-3">
            Innovexa is a new startup on its way to becoming a huge company. It empowers the next generation of creators and innovators through AI-driven technology and design education.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6 italic">
            Ai Design እና Tech ላይ እንዴት አድርገን እንደምንጠቀም የሚያስተምር team ነው — join it!
          </p>
          <a
            href="https://t.me/innovexateam"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            <Send size={18} /> Join Innovexa on Telegram
          </a>
        </motion.div>
      </Section>

      <Section>
        <PageNav />
      </Section>
    </Layout>
  );
};

export default About;
