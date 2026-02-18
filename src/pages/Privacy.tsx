import Layout from "@/components/Layout";
import Section from "@/components/Section";

const Privacy = () => {
  return (
    <Layout>
      <Section>
        <div className="max-w-3xl mx-auto">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Legal</p>
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

          <div className="space-y-8 text-muted-foreground text-sm leading-relaxed">
            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">1. Information We Collect</h2>
              <p>When you use our contact form, we collect your name, email address, and any information you provide in your message. We may also collect basic analytics data such as page views and device type to improve our website.</p>
            </div>

            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">2. How We Use Your Information</h2>
              <p>The information you provide is used solely to respond to your inquiries, manage project communications, and improve our services. We will never sell or share your personal data with third parties for marketing purposes.</p>
            </div>

            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">3. Data Security</h2>
              <p>We take reasonable measures to protect your personal information from unauthorized access, alteration, or destruction. However, no method of transmission over the internet is 100% secure.</p>
            </div>

            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">4. Cookies</h2>
              <p>Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you use our site. You can disable cookies in your browser settings.</p>
            </div>

            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">5. Third-Party Services</h2>
              <p>We may use third-party services for analytics or hosting that have their own privacy policies. We encourage you to review their policies as well.</p>
            </div>

            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">6. Your Rights</h2>
              <p>You have the right to request access to, correction of, or deletion of your personal data. To exercise these rights, please contact us at abdenabelew848@gmail.com.</p>
            </div>

            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">7. Changes to This Policy</h2>
              <p>We may update this privacy policy from time to time. Any changes will be posted on this page with the updated date. Continued use of our website after changes constitutes acceptance of the revised policy.</p>
            </div>

            <div>
              <h2 className="text-foreground font-display font-semibold text-lg mb-2">8. Contact Us</h2>
              <p>If you have any questions about this privacy policy, please contact us at abdenabelew848@gmail.com or via Telegram @bi21619.</p>
            </div>

            <p className="text-xs text-muted-foreground pt-4 border-t border-border">
              Last updated: February 2026
            </p>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Privacy;
