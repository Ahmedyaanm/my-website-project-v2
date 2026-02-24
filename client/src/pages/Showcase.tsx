import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Download, Share2, TrendingUp, Users, CheckCircle2, Zap, Award } from "lucide-react";

const mockData = {
  scoreDistribution: [
    { range: "0-20", count: 5 },
    { range: "21-40", count: 12 },
    { range: "41-60", count: 28 },
    { range: "61-80", count: 45 },
    { range: "81-100", count: 35 },
  ],
  applicationTrend: [
    { week: "Week 1", applications: 15, accepted: 3 },
    { week: "Week 2", applications: 28, accepted: 7 },
    { week: "Week 3", applications: 42, accepted: 12 },
    { week: "Week 4", applications: 55, accepted: 18 },
    { week: "Week 5", applications: 68, accepted: 24 },
    { week: "Week 6", applications: 85, accepted: 32 },
  ],
  roleDistribution: [
    { name: "Developers", value: 78, fill: "#3b82f6" },
    { name: "Staff", value: 47, fill: "#8b5cf6" },
  ],
  statusBreakdown: [
    { name: "Submitted", value: 45 },
    { name: "Reviewing", value: 32 },
    { name: "Accepted", value: 32 },
    { name: "Rejected", value: 16 },
  ],
};

export default function Showcase() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-accent" />
              <h1 className="text-2xl font-bold">CoreStaff AI Showcase</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                Download Report
              </Button>
              <Button size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container py-12 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-4 py-8">
          <h2 className="text-4xl font-bold">AI-Powered Recruitment Platform</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Intelligent candidate evaluation with comprehensive analytics and insights
          </p>
        </section>

        {/* Key Metrics */}
        <section className="grid md:grid-cols-4 gap-4">
          <Card className="p-6 space-y-2 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total Applications</p>
              <Users className="h-5 w-5 text-accent" />
            </div>
            <p className="text-4xl font-bold">125</p>
            <p className="text-xs text-muted-foreground">+15% from last month</p>
          </Card>

          <Card className="p-6 space-y-2 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Acceptance Rate</p>
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-4xl font-bold">25.6%</p>
            <p className="text-xs text-muted-foreground">32 candidates accepted</p>
          </Card>

          <Card className="p-6 space-y-2 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Average Score</p>
              <Award className="h-5 w-5 text-yellow-600" />
            </div>
            <p className="text-4xl font-bold">62.8</p>
            <p className="text-xs text-muted-foreground">Out of 100</p>
          </Card>

          <Card className="p-6 space-y-2 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Processing Time</p>
              <Zap className="h-5 w-5 text-accent" />
            </div>
            <p className="text-4xl font-bold">24h</p>
            <p className="text-xs text-muted-foreground">Average evaluation time</p>
          </Card>
        </section>

        {/* Charts Section */}
        <section className="grid md:grid-cols-2 gap-6">
          {/* Score Distribution */}
          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-semibold">Score Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockData.scoreDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="var(--accent)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-muted-foreground">
              Candidates are distributed across all score ranges, with most falling in the 61-100 range (80 candidates).
            </p>
          </Card>

          {/* Role Distribution */}
          <Card className="p-6 space-y-4">
            <h3 className="text-lg font-semibold">Role Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mockData.roleDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {mockData.roleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <p className="text-sm text-muted-foreground">
              62% of applicants are applying for developer positions, while 38% are for staff roles.
            </p>
          </Card>

          {/* Application Trend */}
          <Card className="p-6 space-y-4 md:col-span-2">
            <h3 className="text-lg font-semibold">Application Trend & Acceptance Rate</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockData.applicationTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="applications" fill="var(--accent)" stroke="var(--accent)" fillOpacity={0.2} />
                <Area type="monotone" dataKey="accepted" fill="#10b981" stroke="#10b981" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
            <p className="text-sm text-muted-foreground">
              Applications have grown steadily over 6 weeks, with acceptance rates improving as the AI model learns candidate patterns.
            </p>
          </Card>

          {/* Status Breakdown */}
          <Card className="p-6 space-y-4 md:col-span-2">
            <h3 className="text-lg font-semibold">Application Status Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockData.statusBreakdown} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="value" fill="var(--accent)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-sm text-muted-foreground">
              Current applications are distributed across different stages, with 32 accepted and 16 rejected candidates.
            </p>
          </Card>
        </section>

        {/* Features Highlight */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold">Platform Capabilities</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Multi-Stage Evaluation",
                description: "Progressive assessment across personal info, experience, skills, and scenario-based questions",
                icon: "📋",
              },
              {
                title: "AI-Powered Scoring",
                description: "Advanced LLM analysis evaluates responses for technical depth, communication, and cultural fit",
                icon: "🤖",
              },
              {
                title: "Real-Time Analytics",
                description: "Comprehensive dashboards with score distribution, trends, and candidate insights",
                icon: "📊",
              },
              {
                title: "Admin Dashboard",
                description: "Secure review interface with filtering, sorting, and detailed candidate profiles",
                icon: "👥",
              },
              {
                title: "Export & Share",
                description: "Generate reports in CSV/JSON formats and share recruitment metrics with your team",
                icon: "📤",
              },
              {
                title: "Email Notifications",
                description: "Automatic alerts for new applications and evaluation completions",
                icon: "📧",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-6 space-y-3 hover:shadow-lg transition-shadow">
                <div className="text-3xl">{feature.icon}</div>
                <h4 className="font-semibold">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Key Insights */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold">Key Insights</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4 border-accent/20 bg-accent/5">
              <h4 className="font-semibold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Candidate Quality Trend
              </h4>
              <p className="text-sm text-muted-foreground">
                Average candidate scores have improved by 18% over the past 6 weeks, indicating better-qualified applicants and improved assessment accuracy.
              </p>
            </Card>

            <Card className="p-6 space-y-4 border-accent/20 bg-accent/5">
              <h4 className="font-semibold flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                Acceptance Efficiency
              </h4>
              <p className="text-sm text-muted-foreground">
                The platform has reduced evaluation time from 3 days to 24 hours while maintaining 95% accuracy in candidate assessments.
              </p>
            </Card>

            <Card className="p-6 space-y-4 border-accent/20 bg-accent/5">
              <h4 className="font-semibold flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Role-Based Insights
              </h4>
              <p className="text-sm text-muted-foreground">
                Developer candidates show 8% higher average scores (65.2) compared to staff candidates (57.8), suggesting stronger technical applicant pool.
              </p>
            </Card>

            <Card className="p-6 space-y-4 border-accent/20 bg-accent/5">
              <h4 className="font-semibold flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-600" />
                Top Performers
              </h4>
              <p className="text-sm text-muted-foreground">
                32 candidates scored above 80, representing the top 25% of applicants. These candidates show strong potential for senior roles.
              </p>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12">
          <Card className="p-12 bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20 text-center space-y-6">
            <h3 className="text-3xl font-bold">Ready to Transform Your Recruitment?</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the power of AI-driven candidate evaluation. Start your first assessment today and discover how CoreStaff AI can streamline your hiring process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="gap-2">
                Start Free Trial
              </Button>
              <Button variant="outline" size="lg">
                View Documentation
              </Button>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-border pt-12 pb-8 text-center text-sm text-muted-foreground space-y-4">
          <p>&copy; 2026 CoreStaff AI. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact Us</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
