import Layout from "@/components/layout";
import { useRoute, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DocumentsTab } from "@/components/documents-tab";
import { 
  ArrowLeft, 
  Edit, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  Briefcase, 
  GraduationCap,
  User
} from "lucide-react";
import { format } from "date-fns";

export default function YouthDetails() {
  const [, params] = useRoute("/youth/:id");
  const [, setLocation] = useLocation();

  const { data: youth, isLoading } = useQuery({
    queryKey: ["youth", params?.id],
    queryFn: () => api.getYouth(params!.id),
    enabled: !!params?.id,
  });

  if (isLoading) {
    return (
        <Layout>
            <div className="space-y-6">
                <Skeleton className="h-8 w-64" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Skeleton className="h-64 md:col-span-2" />
                    <Skeleton className="h-64" />
                </div>
            </div>
        </Layout>
    );
  }

  if (!youth) {
    return (
        <Layout>
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold">Profile Not Found</h2>
                <Button onClick={() => setLocation("/youth")} className="mt-4">Back to List</Button>
            </div>
        </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => setLocation("/youth")}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h2 className="text-3xl font-bold font-heading">{youth.firstName} {youth.lastName}</h2>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <span className="font-mono text-sm">ID: {youth.id.substring(0, 8)}</span>
                        <span>•</span>
                        <span>Registered on {format(new Date(youth.registeredAt), 'PPP')}</span>
                    </div>
                </div>
            </div>
            <Button onClick={() => setLocation(`/youth/${youth.id}/edit`)} className="gap-2">
                <Edit className="h-4 w-4" />
                Edit Profile
            </Button>
        </div>

        <Tabs defaultValue="info" className="w-full">
            <TabsList className="grid w-full max-w-[400px] grid-cols-2 mb-8">
                <TabsTrigger value="info">Profile Information</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>
            
            <TabsContent value="info" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Info */}
                    <Card className="lg:col-span-2 border-none shadow-sm">
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                                <div className="space-y-1">
                                    <span className="text-sm font-medium text-muted-foreground">Full Name</span>
                                    <p className="text-lg font-medium">{youth.firstName} {youth.middleName ? youth.middleName + ' ' : ''}{youth.lastName}</p>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-sm font-medium text-muted-foreground">Gender</span>
                                    <p className="text-lg">{youth.gender}</p>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-sm font-medium text-muted-foreground">Birthdate</span>
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-primary" />
                                        <p className="text-lg">{format(new Date(youth.birthdate), 'MMMM d, yyyy')} ({youth.age} y/o)</p>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-sm font-medium text-muted-foreground">Contact Number</span>
                                    <div className="flex items-center gap-2">
                                        <Phone className="h-4 w-4 text-primary" />
                                        <p className="text-lg">{youth.contactNumber}</p>
                                    </div>
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <span className="text-sm font-medium text-muted-foreground">Email Address</span>
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-primary" />
                                        <p className="text-lg">{youth.email}</p>
                                    </div>
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <span className="text-sm font-medium text-muted-foreground">Address</span>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-primary" />
                                        <p className="text-lg">{youth.address}</p>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div>
                                <h3 className="text-lg font-semibold mb-4">Skills & Interests</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <span className="text-sm font-medium text-muted-foreground block mb-2">Skills</span>
                                        <div className="flex flex-wrap gap-2">
                                            {youth.skills.map((skill, i) => (
                                                <Badge key={i} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <span className="text-sm font-medium text-muted-foreground block mb-2">Interests</span>
                                        <div className="flex flex-wrap gap-2">
                                            {youth.interests.map((interest, i) => (
                                                <Badge key={i} variant="outline">
                                                    {interest}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Side Stats */}
                    <div className="space-y-6">
                        <Card className="border-none shadow-sm bg-primary/5 border-primary/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Briefcase className="h-5 w-5 text-primary" />
                                    Employment Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Badge className={`text-base px-4 py-1 ${
                                    youth.employmentStatus === 'Employed' ? 'bg-emerald-500 hover:bg-emerald-600' : 
                                    youth.employmentStatus === 'Unemployed' ? 'bg-rose-500 hover:bg-rose-600' : 
                                    youth.employmentStatus === 'Student' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-amber-500 hover:bg-amber-600'
                                }`}>
                                    {youth.employmentStatus}
                                </Badge>
                            </CardContent>
                        </Card>

                        <Card className="border-none shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <GraduationCap className="h-5 w-5 text-primary" />
                                    Education
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-xl font-semibold">{youth.educationLevel}</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </TabsContent>
            
            <TabsContent value="documents">
                <DocumentsTab youthId={youth.id} />
            </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}