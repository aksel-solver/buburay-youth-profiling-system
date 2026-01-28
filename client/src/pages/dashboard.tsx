import Layout from "@/components/layout";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Users, 
  Briefcase, 
  GraduationCap, 
  UserX,
  TrendingUp,
  Activity
} from "lucide-react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: youths, isLoading } = useQuery({
    queryKey: ["youths"],
    queryFn: api.getYouths,
  });

  if (isLoading) {
    return (
        <Layout>
            <div className="space-y-6">
                <div>
                    <Skeleton className="h-10 w-48 mb-2" />
                    <Skeleton className="h-4 w-96" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-32 w-full rounded-xl" />
                    ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Skeleton className="h-[400px] rounded-xl" />
                    <Skeleton className="h-[400px] rounded-xl" />
                </div>
            </div>
        </Layout>
    );
  }

  const totalYouth = youths?.length || 0;
  const employed = youths?.filter(y => y.employmentStatus === "Employed").length || 0;
  const students = youths?.filter(y => y.employmentStatus === "Student").length || 0;
  const unemployed = youths?.filter(y => y.employmentStatus === "Unemployed").length || 0;

  const stats = [
    { 
        title: "Total Youth", 
        value: totalYouth, 
        icon: Users, 
        color: "text-primary", 
        bg: "bg-primary/10",
        desc: "Registered in system"
    },
    { 
        title: "Employed", 
        value: employed, 
        icon: Briefcase, 
        color: "text-emerald-600", 
        bg: "bg-emerald-100",
        desc: "Currently working"
    },
    { 
        title: "Students", 
        value: students, 
        icon: GraduationCap, 
        color: "text-blue-600", 
        bg: "bg-blue-100",
        desc: "Enrolled in school"
    },
    { 
        title: "Unemployed", 
        value: unemployed, 
        icon: UserX, 
        color: "text-rose-600", 
        bg: "bg-rose-100",
        desc: "Looking for work"
    },
  ];

  const employmentData = [
    { name: "Employed", value: employed, color: "hsl(var(--primary))" },
    { name: "Student", value: students, color: "hsl(215 25% 45%)" },
    { name: "Unemployed", value: unemployed, color: "hsl(0 84.2% 60.2%)" },
    { name: "Self-Employed", value: youths?.filter(y => y.employmentStatus === "Self-Employed").length || 0, color: "hsl(38 92% 50%)" },
  ];

  // Age distribution mock logic
  const ageGroups = {
    "15-17": 0,
    "18-21": 0,
    "22-24": 0,
    "25-30": 0
  };

  youths?.forEach(y => {
    if (y.age >= 15 && y.age <= 17) ageGroups["15-17"]++;
    else if (y.age >= 18 && y.age <= 21) ageGroups["18-21"]++;
    else if (y.age >= 22 && y.age <= 24) ageGroups["22-24"]++;
    else if (y.age >= 25 && y.age <= 30) ageGroups["25-30"]++;
  });

  const ageData = Object.entries(ageGroups).map(([name, value]) => ({ name, value }));

  return (
    <Layout>
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-foreground font-heading">Dashboard</h2>
        <p className="text-muted-foreground">Overview of youth demographics and employment status.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-full ${stat.bg}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.desc}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-heading">Employment Status</CardTitle>
            <CardDescription>Distribution of youth engagement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={employmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {employmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-heading">Age Distribution</CardTitle>
            <CardDescription>Registered youth by age group</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ageData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6b7280' }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#6b7280' }} 
                  />
                  <Tooltip 
                    cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}