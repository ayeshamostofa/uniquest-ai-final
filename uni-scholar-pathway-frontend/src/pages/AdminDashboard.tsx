import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, GraduationCap, FileText, Settings, LogOut, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AddUniversityDialog } from "@/components/AddUniversityDialog";
import { ViewUniversityDialog } from "@/components/ViewUniversityDialog";
import { EditUniversityDialog } from "@/components/EditUniversityDialog";

type Uni = any;

type Stats = {
  totalUsers: number;
  totalUniversities: number;
  totalApplications: number;
  activeUsers: number;
  
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAddUniversityOpen, setIsAddUniversityOpen] = useState(false);
  const [isSubmittingUniversity, setIsSubmittingUniversity] = useState(false);
  const [selectedUniversity, setSelectedUniversity] = useState<any>(null);
  const [universities, setUniversities] = useState<Uni[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<Stats>({ totalUsers: 0, totalUniversities: 0, totalApplications: 0, activeUsers: 0 });

  const adminFetch = async (path: string, init: RequestInit = {}) => {
    const adminKey = localStorage.getItem('adminKey');
    if (!adminKey) throw new Error('no-admin-key');
    const res = await fetch(`http://localhost:3000${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey, ...(init.headers || {}) },
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      const message = body?.error || `Request failed (${res.status})`;
      throw new Error(message);
    }
    return res.json();
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const [uniList, userList, appList] = await Promise.all([
        adminFetch('/universities'),
        adminFetch('/users'),
        adminFetch('/applications'),
      ]);
      setUniversities(uniList);
      setUsers(userList);
      setApplications(appList);
      setStats({
        totalUsers: userList.length,
        totalUniversities: uniList.length,
        totalApplications: appList.length,
        activeUsers: Math.max(0, Math.round(userList.length * 0.15)),
      });
    } catch (e: any) {
      toast({ title: 'Failed to load data', description: e.message, variant: 'destructive' });
      if (String(e.message).toLowerCase().includes('unauthorized')) {
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const safeParseJson = async (res: Response) => {
    const text = await res.text();
    try { return text ? JSON.parse(text) : {}; } catch { return {}; }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      navigate("/admin/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("admin");
    localStorage.removeItem("adminKey");
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    });
    navigate("/");
  };

  const handleAddUniversity = async (data: any) => {
    try {
      setIsSubmittingUniversity(true);
      const adminKey = localStorage.getItem('adminKey');
      if (!adminKey) {
        toast({ title: 'Unauthorized', description: 'Please login as admin', variant: 'destructive' });
        navigate('/admin/login');
        return;
      }
      const response = await fetch('http://localhost:3000/universities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        let message = 'Failed to add university';
        try { const e = await safeParseJson(response); if (e?.error) message = e.error; } catch {}
        toast({ title: 'Error', description: message, variant: 'destructive' });
        return;
      }
      const created = await safeParseJson(response);
      toast({
        title: 'University added',
        description: `${created.name} has been added successfully`,
      });
      setIsAddUniversityOpen(false);
      setUniversities((prev) => [created, ...prev]);
    } catch (e) {
      toast({ title: 'Network error', description: 'Could not reach backend', variant: 'destructive' });
    } finally {
      setIsSubmittingUniversity(false);
    }
  };

  const handleEditUniversity = async (data: any) => {
    try {
      setIsSubmittingUniversity(true);
      const adminKey = localStorage.getItem('adminKey');
      if (!adminKey) {
        toast({ title: 'Unauthorized', description: 'Please login as admin', variant: 'destructive' });
        navigate('/admin/login');
        return;
      }
      const id = String(selectedUniversity?.id || data.id || '');
      if (!id) {
        toast({ title: 'Error', description: 'Missing university id', variant: 'destructive' });
        return;
      }
      const res = await fetch(`http://localhost:3000/universities/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await safeParseJson(res);
        throw new Error(body?.error || 'Failed to update university');
      }
      const updated = await safeParseJson(res);
      toast({ title: 'University updated', description: `${updated.name} updated successfully` });
      setIsEditDialogOpen(false);
      setSelectedUniversity(null);
      setUniversities((prev) => prev.map((u: any) => (u.id === updated.id ? updated : u)));
    } catch (e: any) {
      toast({ title: 'Error', description: e.message, variant: 'destructive' });
    } finally {
      setIsSubmittingUniversity(false);
    }
  };

  const handleViewUniversity = (university: any) => {
    setSelectedUniversity(university);
    setIsViewDialogOpen(true);
  };

  const handleEditUniversityClick = (university: any) => {
    setSelectedUniversity(university);
    setIsEditDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-6 w-6 text-primary-500" />
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +{stats.activeUsers} active this month
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Universities</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUniversities}</div>
              <p className="text-xs text-muted-foreground">
                Across 45 countries
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Applications</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalApplications.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +{Math.min(stats.totalApplications, 50)} this week
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeUsers}</div>
              <p className="text-xs text-muted-foreground">
                Online now
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="universities">Universities</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>
                  Manage all registered users and their activities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                   {users.map((user: any) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{user.name}</h3>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                         {user.createdAt && (
                           <p className="text-xs text-muted-foreground">Joined: {new Date(user.createdAt).toLocaleString()}</p>
                         )}
                      </div>
                      <div className="flex items-center space-x-2">
                         <Badge variant="secondary">user</Badge>
                         <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="universities" className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Universities</h2>
                <p className="text-muted-foreground">Manage university listings and information</p>
              </div>
              <Button onClick={() => setIsAddUniversityOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add University
              </Button>
            </div>
            
            <Card>
              <CardContent className="p-0">
                <div className="space-y-0">
                   {universities.map((university: any, index: number) => (
                    <div 
                      key={university.id} 
                      className={`flex items-center justify-between p-6 ${
                         index !== universities.length - 1 ? "border-b" : ""
                      }`}
                    >
                      <div>
                        <h3 className="font-medium text-lg">{university.name}</h3>
                        <p className="text-muted-foreground">{university.location}{university.country ? `, ${university.country}` : ''}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                          {university.field && (
                            <span>{university.field}</span>
                          )}
                          {university.studentCount != null && (
                            <span>{Number(university.studentCount).toLocaleString()} students</span>
                          )}
                          {university.acceptanceRate != null && (
                            <span>{university.acceptanceRate}% acceptance</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditUniversityClick(university)}
                        >
                          Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewUniversity(university)}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Application Overview</CardTitle>
                <CardDescription>
                  Monitor and manage all university applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                {applications.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No applications yet</h3>
                    <p className="text-muted-foreground">Applications submitted by users will appear here.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {applications.map((app: any) => (
                      <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h3 className="font-medium">{app.universityName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {app.applicant?.firstName} {app.applicant?.lastName} • {app.applicant?.email}
                          </p>
                          {app.createdAt && (
                            <p className="text-xs text-muted-foreground">Submitted: {new Date(app.createdAt).toLocaleString()}</p>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">GPA {app.applicant?.gpa || 'N/A'}</Badge>
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <AddUniversityDialog 
        open={isAddUniversityOpen}
        onOpenChange={setIsAddUniversityOpen}
        onSubmit={handleAddUniversity}
        submitting={isSubmittingUniversity}
      />

      <ViewUniversityDialog
        open={isViewDialogOpen}
        onOpenChange={setIsViewDialogOpen}
        university={selectedUniversity}
      />

      <EditUniversityDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        university={selectedUniversity}
        onSubmit={handleEditUniversity}
      />
    </div>
  );
};

export default AdminDashboard;