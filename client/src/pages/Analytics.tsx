import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Download, Share2, TrendingUp } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Analytics() {
  const statsQuery = trpc.applications.list.useQuery({});
  const applicationsQuery = trpc.applications.list.useQuery({});

  // Prepare data for charts
  const scoreDistribution = useMemo(() => {
    if (!applicationsQuery.data) return [];

    const ranges = [
      { range: "0-20", min: 0, max: 20 },
      { range: "21-40", min: 21, max: 40 },
      { range: "41-60", min: 41, max: 60 },
      { range: "61-80", min: 61, max: 80 },
      { range: "81-100", min: 81, max: 100 },
    ];

    return ranges.map((r) => ({
      range: r.range,
      count: applicationsQuery.data?.applications?.filter((app) => {
        const score = app.aiScore ? parseFloat(app.aiScore.toString()) : 0;
        return score >= r.min && score <= r.max;
      }).length || 0,
    }));
  }, [applicationsQuery.data]);

  const roleDistribution = useMemo(() => {
    if (!applicationsQuery.data) return [];

    const devCount = applicationsQuery.data?.applications?.filter((app) => app.role === "developer").length || 0;
    const staffCount = applicationsQuery.data?.applications?.filter((app) => app.role === "staff").length || 0;

    return [
      { name: "Developers", value: devCount, fill: "#3b82f6" },
      { name: "Staff", value: staffCount, fill: "#8b5cf6" },
    ];
  }, [applicationsQuery.data]);

  const statusDistribution = useMemo(() => {
    if (!applicationsQuery.data) return [];

    const statuses = ["submitted", "reviewing", "accepted", "rejected", "shortlisted"];
    return statuses.map((status) => ({
      name: status.charAt(0).toUpperCase() + status.slice(1),
      value: applicationsQuery.data?.applications?.filter((app) => app.status === status).length || 0,
    }));
  }, [applicationsQuery.data]);

  const handleExport = (format: "csv" | "json") => {
    try {
      const data = applicationsQuery.data?.applications || [];

      if (format === "csv") {
        const headers = ["Name", "Email", "Role", "AI Score", "Status", "Submitted Date"];
        const rows = (data || []).map((app: any) => [
          `${app.firstName} ${app.lastName}`,
          app.email,
          app.role,
          app.aiScore ? parseFloat(app.aiScore.toString()).toFixed(1) : "N/A",
          app.status,
          new Date(app.submittedAt).toLocaleDateString(),
        ]);

        const csv = [headers, ...rows].map((row) => row.map((cell: any) => `"${cell}"`).join(",")).join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `applications-${new Date().toISOString().split("T")[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
      } else {
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: "application/json" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `applications-${new Date().toISOString().split("T")[0]}.json`;
        a.click();
        window.URL.revokeObjectURL(url);
      }

      toast.success(`Data exported as ${format.toUpperCase()}`);
    } catch (error) {
      toast.error("Failed to export data");
      console.error(error);
    }
  };

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-8">
      <div className="container space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
            <p className="text-muted-foreground mt-2">Recruitment metrics and insights</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2" onClick={() => handleExport("csv")}>
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button variant="outline" className="gap-2" onClick={() => handleExport("json")}>
              <Download className="h-4 w-4" />
              Export JSON
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Total Applications</p>
            <p className="text-4xl font-bold">{statsQuery.data?.applications?.length || 0 || 0}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              All time
            </p>
          </Card>

          <Card className="p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Acceptance Rate</p>
            <p className="text-4xl font-bold">
              {statsQuery.data?.applications && statsQuery.data.applications.length > 0
                ? Math.round(
                    ((statsQuery.data.applications.filter((a: any) => a.status === "accepted").length || 0) / (statsQuery.data.applications.length || 1)) * 100
                  )
                : 0}
              %
            </p>
            <p className="text-xs text-muted-foreground">
              {statsQuery.data?.applications?.filter((a: any) => a.status === "accepted").length || 0} accepted
            </p>
          </Card>

          <Card className="p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Average Score</p>
            <p className="text-4xl font-bold">{statsQuery.data?.applications && statsQuery.data.applications.length > 0 ? (statsQuery.data.applications.reduce((sum: number, a: any) => sum + (parseFloat(a.aiScore?.toString() || "0") || 0), 0) / statsQuery.data.applications.length).toFixed(1) : "0"}</p>
            <p className="text-xs text-muted-foreground">Out of 100</p>
          </Card>

          <Card className="p-6 space-y-2">
            <p className="text-sm text-muted-foreground">Completion Rate</p>
            <p className="text-4xl font-bold">
              {applicationsQuery.data?.applications
                ? Math.round(
                    ((applicationsQuery.data.applications.filter((app: any) => app.status !== "submitted").length || 0) /
                      (applicationsQuery.data.applications.length || 1)) *
                      100
                  ) || 0
                : 0}
              %
            </p>
            <p className="text-xs text-muted-foreground">Reviewed applications</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Score Distribution */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Score Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={scoreDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="var(--accent)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Role Distribution */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Role Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={roleDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Status Distribution */}
          <Card className="p-6 space-y-4 md:col-span-2">
            <h2 className="text-lg font-semibold">Application Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={statusDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="value" fill="var(--accent)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Recent Applications Table */}
        <Card className="p-6 space-y-4">
          <h2 className="text-lg font-semibold">Recent Applications</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-2 px-4">Candidate</th>
                  <th className="text-left py-2 px-4">Role</th>
                  <th className="text-left py-2 px-4">Score</th>
                  <th className="text-left py-2 px-4">Status</th>
                  <th className="text-left py-2 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(applicationsQuery.data?.applications || []).slice(0, 10).map((app: any) => (
                  <tr key={app.id} className="hover:bg-muted/50">
                    <td className="py-3 px-4">
                      <p className="font-medium">{app.firstName} {app.lastName}</p>
                      <p className="text-xs text-muted-foreground">{app.email}</p>
                    </td>
                    <td className="py-3 px-4 capitalize">{app.role}</td>
                    <td className="py-3 px-4">
                      <span className="font-semibold">
                        {app.aiScore ? parseFloat(app.aiScore.toString()).toFixed(1) : "N/A"}/100
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {new Date(app.submittedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Share Section */}
        <Card className="p-6 bg-accent/5 border-accent/20 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Share2 className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-semibold">Share Report</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Export and share recruitment analytics with your team
          </p>
          <div className="flex gap-2 flex-wrap">
            <Button className="gap-2">
              <Share2 className="h-4 w-4" />
              Generate Report
            </Button>
            <Button variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Share Link
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
