import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import aboutImg from "@/assets/abdena-about.png";
import aboutImg2 from "@/assets/abdena-about2.png";
import certificateAsset from "@/assets/certificate-amen-creative.png.asset.json";
import graduationPhoto from "@/assets/portfolio-extra/graduation-photo.png.asset.json";
import { Palette, Target, BookOpen, Rocket, Brush, Layers, Award } from "lucide-react";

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
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a Computer Science student at Haramaya University and a passionate graphic designer specializing in visual communication and brand identity.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I am dedicated to creating visually engaging designs — from bold posters and social media content to complete brand identities and eye-catching thumbnails. My journey began with a strong curiosity for visual arts and technology, which has grown into practical experience through continuous learning and personal projects.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Over time, I've developed solid skills in visual communication, color theory, typography, and layout design. I am committed to continuous progress and aim to become a highly skilled and impactful graphic design professional.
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
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Journey</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Graduation Moment</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A memorable moment from Haramaya University that reflects my academic and creative journey.
          </p>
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
              alt="Abdena presenting at Haramaya University during a graduation-related event"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>
        </motion.div>
      </Section>

      {/* Skills */}
      <Section className="bg-card">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold">What I Bring to the Table</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Palette, title: "Graphic Design", desc: "Adobe suite, Canva, visual branding, social media design" },
            { icon: Brush, title: "Illustration", desc: "Custom illustrations, vector art, and creative visual elements" },
            { icon: Layers, title: "Brand Identity", desc: "Logo design, color systems, typography, brand guidelines" },
            { icon: Target, title: "Visual Communication", desc: "Brand identity, typography, color theory, layout design" },
            { icon: BookOpen, title: "Continuous Learning", desc: "Always expanding skills through courses and projects" },
            { icon: Rocket, title: "Project Delivery", desc: "Delivering quality work on time with clear communication" },
          ].map((skill, i) => (
            <motion.div key={skill.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-background border border-border rounded-xl p-6">
              <skill.icon className="text-primary mb-3" size={28} />
              <h3 className="font-display font-semibold mb-2">{skill.title}</h3>
              <p className="text-muted-foreground text-sm">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Vision */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <img src={aboutImg2} alt="Abdena working" className="rounded-2xl w-full max-w-md mx-auto" />
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">My Vision</p>
            <h2 className="text-3xl font-bold mb-4">Building a Creative Future</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Currently, I'm focused on improving my professional design skills, expanding my portfolio, and working on real-world projects that reflect my growth and creativity.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe great design has the power to transform businesses and connect people. Every project I take on is an opportunity to push creative boundaries and deliver work that makes a lasting impact.
            </p>
          </div>
        </div>
      </Section>

      {/* Certifications */}
      <Section className="bg-card">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3 flex items-center justify-center gap-2">
            <Award size={16} /> Certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Recognized & Certified</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Certificate of Completion — Amen Creative Graphics Design Course, held at Haramaya University.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-background border border-border rounded-2xl p-3 sm:p-5 glow-sm">
            <img
              src={certificateAsset.url}
              alt="Certificate of Completion — Amen Creative Graphics Design Course at Haramaya University"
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
    </Layout>
  );
};

export default About;

