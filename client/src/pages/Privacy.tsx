import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Shield } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card/50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in duration-500">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2 hover:bg-accent/20 transition-all duration-300 transform hover:scale-105 active:scale-95">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold gradient-text">Privacy Policy</h1>
          <div className="w-24" />
        </div>
      </header>

      <div className="container max-w-4xl py-12">
        <Card className="p-8 space-y-8 neon-border animate-in fade-in slide-in-from-bottom duration-700 delay-200">
          {/* Title Section */}
          <div className="flex items-center gap-3 mb-8">
            <Shield className="h-8 w-8 text-accent" />
            <div>
              <h2 className="text-3xl font-bold">Privacy Policy</h2>
              <p className="text-muted-foreground">Last updated: February 2026</p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">1. Introduction</h3>
              <p>
                CoreStaff AI Recruiter ("we", "our", or "us") is operated by GayarCraft.Mc. We are committed to protecting your privacy and ensuring you have a positive experience on our platform.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">2. Information We Collect</h3>
              <p>We collect information you provide directly to us, including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Personal identification information (name, email, phone)</li>
                <li>Discord username and gaming credentials</li>
                <li>Professional information (skills, experience, portfolio links)</li>
                <li>Assessment responses and interview data</li>
                <li>File uploads (resume, portfolio, video links)</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">3. How We Use Your Information</h3>
              <p>Your information is used to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Process your application for recruitment positions</li>
                <li>Evaluate your qualifications using AI-powered analysis</li>
                <li>Communicate with you about your application status</li>
                <li>Improve our recruitment platform and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">4. Data Security</h3>
              <p>
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. Your data is encrypted in transit and at rest using industry-standard protocols.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">5. Data Retention</h3>
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy. Application data is typically retained for 12 months unless you request deletion or applicable law requires a different retention period.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">6. Third-Party Sharing</h3>
              <p>
                We do not sell or share your personal information with third parties except as necessary to provide our services or comply with legal requirements. We may share information with:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>GayarCraft.Mc team members involved in recruitment</li>
                <li>Cloud service providers (for secure data storage)</li>
                <li>Legal authorities when required by law</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">7. Your Rights</h3>
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of communications</li>
                <li>Request a copy of your data in a portable format</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">8. Cookies and Tracking</h3>
              <p>
                Our platform uses cookies and similar technologies to enhance your experience. You can control cookie preferences through your browser settings. We use cookies for authentication, preferences, and analytics.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">9. Contact Us</h3>
              <p>
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-card/50 border border-border/50 rounded-lg p-4 space-y-2">
                <p><strong>GayarCraft.Mc</strong></p>
                <p>Email: privacy@gayarcraft.mc</p>
                <p>Discord: GayarCraft Community Server</p>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">10. Policy Changes</h3>
              <p>
                We may update this Privacy Policy periodically. We will notify you of significant changes by posting the updated policy on our website with an updated "Last updated" date.
              </p>
            </section>
          </div>

          {/* Footer */}
          <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2026 GayarCraft.Mc. All rights reserved.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
