
import Header from '@/components/Header';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Calendar, User, Search, Bell, ArrowUp, ChevronDown } from 'lucide-react';

const Dashboard = () => {
  const upcomingDeadlines = [
    { name: "Rajshahi University (RU)", date: "Aug 31,2025", days: 1, type: "University" },
    { name: "Ahsanullah University of Science and Technology (AUST)", date: "Sep 4, 2025", days: 3, type: "Scholarship" },
    { name: "Dhaka University(DU)", date: "Sep 6, 2025", days: 5, type: "University" },
  ];

  const applications = [
    { name: "Bangladesh University of Engineering and Technology(BUET)", status: "In Progress", progress: 75, type: "University" },
    { name: "Independent University, Bangladesh", status: "Submitted", progress: 100, type: "Scholarship" },
    { name: "Brac University (BRACU)", status: "Draft", progress: 25, type: "University" },
    { name: "North South University(NSU)", status: "In Progress", progress: 60, type: "Scholarship" },
  ];

  const recommendations = [
    { name: "Rajshahi University of Engineering & Technology (RUET)", fitScore: 94, field: "Computer Science", deadline: "Dec 31, 2025" },
    { name: "Jahangirnagar University", fitScore: 91, field: "Engineering", deadline: "Nov 15, 2025" },
    { name: "Chittagong University of Engineering & Technology (CUET)", fitScore: 89, field: "Engineering", deadline: "Oct 15, 2025" },
  ];

  const [user, setUser] = useState<{ name?: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back{user?.name ? `, ${user.name}` : ''}! 👋
          </h1>
          <p className="text-gray-600">
            Here's your personalized scholarship and university dashboard
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="rounded-2xl border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Applications</p>
                  <p className="text-2xl font-bold text-gray-900">4</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <User className="h-6 w-6 text-primary-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <ArrowUp className="h-4 w-4 text-success-600 mr-1" />
                <span className="text-success-600">12%</span>
                <span className="text-gray-600 ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Matches Found</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                </div>
                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
                  <Search className="h-6 w-6 text-accent-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <ArrowUp className="h-4 w-4 text-success-600 mr-1" />
                <span className="text-success-600">8%</span>
                <span className="text-gray-600 ml-1">new this week</span>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Upcoming Deadlines</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-red-600" />
                </div>
              </div>
              <div className="mt-4">
                <span className="text-sm text-red-600">Next: 5 days</span>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Profile Strength</p>
                  <p className="text-2xl font-bold text-gray-900">85%</p>
                </div>
                <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
                  <Bell className="h-6 w-6 text-success-600" />
                </div>
              </div>
              <div className="mt-4">
                <Progress value={85} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Application Status */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Application Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.map((app, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium text-gray-900">{app.name}</h4>
                          <Badge variant={app.type === 'University' ? 'default' : 'secondary'} className="text-xs">
                            {app.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge 
                            variant={
                              app.status === 'Submitted' ? 'default' : 
                              app.status === 'In Progress' ? 'secondary' : 'outline'
                            }
                            className="text-xs"
                          >
                            {app.status}
                          </Badge>
                          <div className="flex-1 max-w-32">
                            <Progress value={app.progress} className="h-2" />
                          </div>
                          <span className="text-sm text-gray-600">{app.progress}%</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* New Recommendations */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">New Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recommendations.map((rec, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-xl hover:border-primary-300 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-gray-900">{rec.name}</h4>
                          <p className="text-sm text-gray-600">{rec.field}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-success-600">{rec.fitScore}%</div>
                          <p className="text-xs text-gray-500">Match</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-accent-600">Deadline: {rec.deadline}</span>
                        <Button size="sm" className="bg-primary-600 hover:bg-primary-700">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Upcoming Deadlines */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingDeadlines.map((deadline, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{deadline.name}</h4>
                        <p className="text-sm text-gray-600">{deadline.date}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${
                          deadline.days <= 7 ? 'text-red-600' : 
                          deadline.days <= 14 ? 'text-accent-600' : 'text-gray-600'
                        }`}>
                          {deadline.days}d
                        </div>
                        <p className="text-xs text-gray-500">left</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 rounded-xl">
                  View All Deadlines
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="rounded-2xl border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start rounded-xl">
                  <Search className="mr-2 h-4 w-4" />
                  Find New Opportunities
                </Button>
                <Button variant="outline" className="w-full justify-start rounded-xl">
                  <User className="mr-2 h-4 w-4" />
                  Update Profile
                </Button>
                <Button variant="outline" className="w-full justify-start rounded-xl">
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Reminders
                </Button>
                <Button variant="outline" className="w-full justify-start rounded-xl">
                  <Bell className="mr-2 h-4 w-4" />
                  AI Assistant
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
