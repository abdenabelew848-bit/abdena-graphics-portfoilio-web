import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import PageNav from "@/components/PageNav";
import { Mail, Phone, Send, MapPin, Music2, Linkedin, Github } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", telegram: "", country: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      toast({ title: "Missing fields", description: "Name, email, and message are required.", variant: "destructive" });
      return;
    }
    if (!emailRegex.test(email)) {
      toast({ title: "Invalid email", description: "Please enter a valid email address.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const subjectLine = form.subject.trim() ? `Subject: ${form.subject.trim()}\n\n` : "";
      const phoneLine = form.phone.trim() ? `Phone: ${form.phone.trim()}\n` : "";
      const telegramLine = form.telegram.trim() ? `Telegram: ${form.telegram.trim()}\n` : "";
      const countryLine = form.country.trim() ? `Country: ${form.country.trim()}\n` : "";
      const fullMessage = `${phoneLine}${telegramLine}${countryLine}${subjectLine}${message}`;
      const { data, error } = await supabase.functions.invoke("send-contact-telegram", {
        body: { name, email, message: fullMessage },
      });
      if (error || !data?.success) {
        throw new Error(data?.error || error?.message || "Failed to send");
      }
      toast({ title: "Message sent!", description: data.message });
      setForm({ name: "", email: "", phone: "", telegram: "", country: "", subject: "", message: "" });
    } catch (err) {
      toast({
        title: "Could not send message",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Contact</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Have a project in mind? Let's discuss how we can work together to bring your ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Mail, label: "Email", value: "abdenabelew848@gmail.com", href: "mailto:abdenabelew848@gmail.com" },
              { icon: Phone, label: "Phone", value: "0972803325", href: "tel:0972803325" },
              { icon: Send, label: "Telegram (Studio)", value: "@ABPixelstudio", href: "https://t.me/ABPixelstudio" },
              { icon: Send, label: "Telegram (Personal)", value: "@bi21619", href: "https://t.me/bi21619" },
              { icon: Send, label: "Telegram (Innovexa)", value: "t.me/innovexateam", href: "https://t.me/innovexateam" },
              { icon: Music2, label: "TikTok", value: "@abdena1216", href: "https://www.tiktok.com/@abdena1216" },
              { icon: Linkedin, label: "LinkedIn", value: "abdena-belew", href: "https://www.linkedin.com/in/abdena-belew-00192a401" },
              { icon: Github, label: "GitHub", value: "abdenabelew848-bit", href: "https://github.com/abdenabelew848-bit" },
              { icon: MapPin, label: "Location", value: "Ethiopia", href: undefined },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 bg-card border border-border rounded-xl p-5">
                <item.icon className="text-primary mt-0.5" size={20} />
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-sm font-medium hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 bg-card border border-border rounded-xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="Your email"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="Your phone number"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Telegram</label>
                <input
                  type="text"
                  value={form.telegram}
                  onChange={(e) => setForm({ ...form, telegram: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="@username"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Country</label>
                <input
                  type="text"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="Your country"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Subject</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  placeholder="Project subject"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
        <PageNav />
      </Section>
    </Layout>
  );
};

export default Contact;
