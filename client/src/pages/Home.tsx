import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { LoadingScreen } from "@/components/LoadingScreen";
import {
  Code2,
  Users,
  Zap,
  Brain,
  Shield,
  Rocket,
  ArrowRight,
  Github,
  Mail,
  Globe,
} from "lucide-react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: Code2,
      title: "For Developers",
      description: "Showcase your technical skills with code challenges and project links",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "For Staff",
      description: "Demonstrate leadership and conflict resolution abilities",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Brain,
      title: "AI-Powered Evaluation",
      description: "Advanced AI analyzes responses for fair and objective scoring",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is encrypted and protected with industry standards",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <>
      <LoadingScreen isVisible={isLoading} />

      <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/50">
        {/* Navigation */}
        <nav className="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in duration-500">
          <div className="container py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">CoreStaff AI</span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                Features
              </button>
              <button
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                How It Works
              </button>
              <Link href="/apply">
                <Button className="gap-2 bg-accent hover:bg-accent/90 neon-glow transform hover:scale-105 active:scale-95 transition-all duration-300">
                  Apply Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="md:hidden">
              <Link href="/apply">
                <Button size="sm" className="gap-2 bg-accent hover:bg-accent/90">
                  Apply <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="container py-20 md:py-32 space-y-8 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-sm text-accent font-semibold animate-in fade-in slide-in-from-top duration-500">
              🎮 AI-Powered Recruitment
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Join Our Elite Team
              <br />
              <span className="gradient-text">Through Intelligent Evaluation</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience a modern recruitment process powered by artificial intelligence. We evaluate your skills,
              experience, and potential with precision and fairness.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/apply">
                <Button
                  size="lg"
                  className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground neon-glow transform hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  Start Application <Rocket className="h-5 w-5" />
                </Button>
              </Link>
              <button
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-3 border border-border/50 rounded-lg hover:bg-card/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Hero Image/Graphic */}
          <div className="relative h-96 md:h-[500px] rounded-2xl border border-border/50 bg-card/30 overflow-hidden neon-border">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4">
                <Brain className="h-24 w-24 text-accent mx-auto animate-pulse" />
                <p className="text-muted-foreground">AI Evaluation Engine</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container py-20 space-y-12 animate-in fade-in slide-in-from-bottom duration-700 delay-500">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Why Choose CoreStaff AI?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with fair evaluation practices
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 border border-border/50 hover:border-accent/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 group neon-border animate-in fade-in slide-in-from-bottom duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="container py-20 space-y-12 animate-in fade-in slide-in-from-bottom duration-700 delay-700">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A streamlined 4-stage process designed for fairness and efficiency
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: 1, title: "Personal Info", desc: "Share your basic details" },
              { step: 2, title: "Experience", desc: "Tell us about your skills" },
              { step: 3, title: "Assessment", desc: "Answer evaluation questions" },
              { step: 4, title: "Results", desc: "Get AI-powered feedback" },
            ].map((item, index) => (
              <div
                key={index}
                className="relative animate-in fade-in slide-in-from-bottom duration-700"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Card className="p-6 border border-border/50 text-center space-y-3 hover:border-accent/50 transition-all duration-300 neon-border">
                  <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center mx-auto text-lg font-bold text-accent">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-accent to-transparent" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container py-20 space-y-8 animate-in fade-in slide-in-from-bottom duration-700 delay-1000">
          <Card className="p-12 bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/30 text-center space-y-6 neon-border">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Join Our Team?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start your application today and let our AI evaluate your potential
            </p>
            <Link href="/apply">
              <Button
                size="lg"
                className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground neon-glow transform hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Apply Now <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 bg-card/30 py-12 animate-in fade-in duration-700 delay-1200">
          <div className="container space-y-8">
            <div className="grid md:grid-cols-4 gap-8">
              {/* Brand */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-bold">CoreStaff AI</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Powered by GayarCraft.Mc | AI-Powered Recruitment Platform
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h4 className="font-bold">Platform</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/apply">
                      <span className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                        Apply Now
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/admin/login">
                      <span className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                        Admin Portal
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/analytics">
                      <span className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                        Analytics
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div className="space-y-4">
                <h4 className="font-bold">Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/privacy">
                      <span className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                        Privacy Policy
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms">
                      <span className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                        Terms of Service
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div className="space-y-4">
                <h4 className="font-bold">Contact</h4>
                <div className="flex gap-3">
                  <a
                    href="mailto:support@gayarcraft.mc"
                    className="w-10 h-10 rounded-lg bg-card border border-border/50 flex items-center justify-center hover:border-accent/50 transition-all duration-300 transform hover:scale-110"
                    title="Email"
                  >
                    <Mail className="h-5 w-5 text-accent" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-lg bg-card border border-border/50 flex items-center justify-center hover:border-accent/50 transition-all duration-300 transform hover:scale-110"
                    title="Discord"
                  >
                    <Globe className="h-5 w-5 text-accent" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-lg bg-card border border-border/50 flex items-center justify-center hover:border-accent/50 transition-all duration-300 transform hover:scale-110"
                    title="GitHub"
                  >
                    <Github className="h-5 w-5 text-accent" />
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground space-y-2">
              <p>© 2026 GayarCraft.Mc. All rights reserved.</p>
              <p>CoreStaff AI Recruiter | Powered by Artificial Intelligence</p>
              <p className="text-xs">Made with ❤️ for the gaming community</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
