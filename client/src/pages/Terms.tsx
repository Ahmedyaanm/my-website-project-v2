import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, FileText } from "lucide-react";

export default function Terms() {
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
          <h1 className="text-2xl font-bold gradient-text">Terms of Service</h1>
          <div className="w-24" />
        </div>
      </header>

      <div className="container max-w-4xl py-12">
        <Card className="p-8 space-y-8 neon-border animate-in fade-in slide-in-from-bottom duration-700 delay-200">
          {/* Title Section */}
          <div className="flex items-center gap-3 mb-8">
            <FileText className="h-8 w-8 text-accent" />
            <div>
              <h2 className="text-3xl font-bold">Terms of Service</h2>
              <p className="text-muted-foreground">Last updated: February 2026</p>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 text-foreground/90 leading-relaxed">
            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">1. Agreement to Terms</h3>
              <p>
                By accessing and using the CoreStaff AI Recruiter platform ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">2. Use License</h3>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on CoreStaff AI Recruiter for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the platform</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">3. Disclaimer</h3>
              <p>
                The materials on CoreStaff AI Recruiter are provided on an 'as is' basis. GayarCraft.Mc makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">4. Limitations</h3>
              <p>
                In no event shall GayarCraft.Mc or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on CoreStaff AI Recruiter, even if GayarCraft.Mc or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">5. Accuracy of Materials</h3>
              <p>
                The materials appearing on CoreStaff AI Recruiter could include technical, typographical, or photographic errors. GayarCraft.Mc does not warrant that any of the materials on the platform are accurate, complete, or current. GayarCraft.Mc may make changes to the materials contained on the platform at any time without notice.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">6. Links</h3>
              <p>
                GayarCraft.Mc has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by GayarCraft.Mc of the site. Use of any such linked website is at the user's own risk.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">7. Modifications</h3>
              <p>
                GayarCraft.Mc may revise these terms of service for the platform at any time without notice. By using this platform, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">8. Governing Law</h3>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which GayarCraft.Mc operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">9. User Conduct</h3>
              <p>
                Users agree not to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Submit false or misleading information in applications</li>
                <li>Attempt to gain unauthorized access to the platform</li>
                <li>Engage in harassment or abusive behavior</li>
                <li>Violate any applicable laws or regulations</li>
                <li>Interfere with the operation of the platform</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">10. Termination</h3>
              <p>
                GayarCraft.Mc reserves the right to terminate or suspend your access to the platform at any time, for any reason, without notice or liability.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-xl font-bold text-accent">11. Contact Information</h3>
              <p>
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="bg-card/50 border border-border/50 rounded-lg p-4 space-y-2">
                <p><strong>GayarCraft.Mc</strong></p>
                <p>Email: support@gayarcraft.mc</p>
                <p>Discord: GayarCraft Community Server</p>
              </div>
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
