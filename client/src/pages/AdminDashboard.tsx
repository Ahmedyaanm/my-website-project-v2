import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { LogOut, Search, Filter, Eye, CheckCircle2, XCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [adminSession, setAdminSession] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedApp, setSelectedApp] = useState<any>(null);

  const applicationsQuery = trpc.applications.list.useQuery({
    status: (statusFilter || undefined) as any,
    role: (roleFilter || undefined) as any,
  });

  const statsQuery = trpc.applications.list.useQuery({});

  useEffect(() => {
    const session = localStorage.getItem("adminSession");
    if (!session) {
      setLocation("/admin/login");
    } else {
      setAdminSession(JSON.parse(session));
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("adminSession");
    setLocation("/admin/login");
    toast.success("Logged out successfully");
  };

  const filteredApplications = (applicationsQuery.data?.applications || [])?.filter((app: any) =>
    `${app.firstName} ${app.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.email.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const getScoreBadgeColor = (score: number | null) => {
    if (!score) return "bg-gray-100 text-gray-800";
    if (score >= 80) return "bg-green-100 text-green-800";
    if (score >= 60) return "bg-blue-100 text-blue-800";
    if (score >= 40) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      submitted: "bg-blue-100 text-blue-800",
      reviewing: "bg-purple-100 text-purple-800",
      accepted: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800",
      shortlisted: "bg-amber-100 text-amber-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  if (!adminSession) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in duration-500">
        <div className="container flex items-center justify-between py-4">
          <div className="animate-in slide-in-from-left duration-700">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome, {adminSession.username}</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2 transition-all duration-300 hover:shadow-lg transform hover:scale-105 active:scale-95 animate-in slide-in-from-right duration-700">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-5 gap-4 animate-in fade-in slide-in-from-top duration-700">
          {["Total Applications", "Accepted", "Rejected", "Developers", "Avg Score"].map((label, idx) => (
            <Card key={idx} className={`p-6 space-y-2 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 animate-in fade-in slide-in-from-top delay-${idx * 100} duration-700`}>
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className={`text-3xl font-bold ${
                label === "Accepted" ? "text-green-600" :
                label === "Rejected" ? "text-red-600" : ""
              }`}>
                {label === "Total Applications" ? (statsQuery.data?.applications?.length || 0) :
                 label === "Accepted" ? (statsQuery.data?.applications?.filter((a: any) => a.status === "accepted").length || 0) :
                 label === "Rejected" ? (statsQuery.data?.applications?.filter((a: any) => a.status === "rejected").length || 0) :
                 label === "Developers" ? (statsQuery.data?.applications?.filter((a: any) => a.role === "developer").length || 0) :
                 statsQuery.data?.applications ? (statsQuery.data.applications.reduce((sum: number, a: any) => sum + (parseFloat(a.aiScore?.toString() || "0") || 0), 0) / (statsQuery.data.applications.length || 1)).toFixed(1) : "0"}
              </p>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6 space-y-4 animate-in fade-in slide-in-from-bottom duration-700 delay-200 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold">Filters</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 transition-all duration-300 focus:shadow-lg focus:scale-105"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All statuses</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="reviewing">Reviewing</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="shortlisted">Shortlisted</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All roles</SelectItem>
                  <SelectItem value="developer">Developer</SelectItem>
                  <SelectItem value="staff">Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setStatusFilter("");
                  setRoleFilter("");
                  setSearchTerm("");
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </Card>

        {/* Applications List */}
        <Card className="overflow-hidden animate-in fade-in slide-in-from-bottom duration-700 delay-300 hover:shadow-lg transition-shadow duration-300">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Candidate</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Role</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">AI Score</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Submitted</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {applicationsQuery.isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      Loading applications...
                    </td>
                  </tr>
                ) : filteredApplications.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      No applications found
                    </td>
                  </tr>
                ) : (
                  filteredApplications.map((app: any, idx: any) => (
                    <tr key={app.id} className={`hover:bg-muted/50 transition-all duration-300 transform hover:scale-[1.01] animate-in fade-in slide-in-from-bottom delay-${idx * 100} duration-700`}>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium">{app.firstName} {app.lastName}</p>
                          <p className="text-sm text-muted-foreground">{app.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className="capitalize">
                          {app.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={getScoreBadgeColor(app.aiScore ? parseFloat(app.aiScore.toString()) : 0)}>
                          {app.aiScore ? parseFloat(app.aiScore.toString()).toFixed(1) : "N/A"}/100
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={getStatusBadge(app.status)}>
                          {app.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(app.submittedAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 transition-all duration-300 hover:shadow-lg transform hover:scale-105 active:scale-95"
                          onClick={() => setSelectedApp(app)}
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Application Detail Modal */}
        {selectedApp && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">
                    {selectedApp.firstName} {selectedApp.lastName}
                  </h2>
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedApp(null)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedApp.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedApp.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Role</p>
                    <p className="font-medium capitalize">{selectedApp.role}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">AI Score</p>
                    <p className="font-medium text-lg">
                      {selectedApp.aiScore ? parseFloat(selectedApp.aiScore.toString()).toFixed(1) : "N/A"}/100
                    </p>
                  </div>
                </div>

                {selectedApp.aiAnalysis && (
                  <div>
                    <p className="text-sm font-semibold mb-2">AI Analysis</p>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                      {typeof selectedApp.aiAnalysis === "string"
                        ? JSON.parse(selectedApp.aiAnalysis).analysis
                        : "N/A"}
                    </p>
                  </div>
                )}

                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    className="flex-1 gap-2 bg-green-600 hover:bg-green-700"
                    onClick={() => {
                      toast.success("Application accepted!");
                      setSelectedApp(null);
                    }}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Accept
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1 gap-2"
                    onClick={() => {
                      toast.success("Application rejected!");
                      setSelectedApp(null);
                    }}
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
