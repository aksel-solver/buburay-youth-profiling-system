import Layout from "@/components/layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage,
  FormDescription 
} from "@/components/ui/form";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { useLocation, useRoute } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, ArrowLeft, Save } from "lucide-react";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Schema for the form fields (everything is a string or number/enum)
const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  middleName: z.string().optional(),
  age: z.coerce.number().min(15, "Age must be at least 15").max(35, "Age must be under 35"),
  gender: z.enum(["Male", "Female", "Other"]),
  birthdate: z.string().refine((date) => new Date(date).toString() !== 'Invalid Date', { message: "Valid date required" }),
  address: z.string().min(5, "Address is required"),
  contactNumber: z.string().min(11, "Valid contact number required"),
  email: z.string().email("Invalid email address"),
  educationLevel: z.enum(["Elementary", "High School", "College", "Vocational", "Out of School"]),
  employmentStatus: z.enum(["Employed", "Unemployed", "Student", "Self-Employed"]),
  skills: z.string(),
  interests: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export default function YouthForm() {
  const [, params] = useRoute("/youth/:id/edit");
  const isEditMode = !!params?.id;
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: existingYouth, isLoading: isLoadingYouth } = useQuery({
    queryKey: ["youth", params?.id],
    queryFn: () => api.getYouth(params!.id),
    enabled: isEditMode,
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      middleName: "",
      age: 18,
      gender: "Male",
      birthdate: "",
      address: "",
      contactNumber: "",
      email: "",
      educationLevel: "High School",
      employmentStatus: "Student",
      skills: "",
      interests: "",
    },
  });

  // Reset form when existing data loads
  useEffect(() => {
    if (existingYouth) {
      form.reset({
        ...existingYouth,
        skills: existingYouth.skills.join(", "),
        interests: existingYouth.interests.join(", "),
      });
    }
  }, [existingYouth, form]);

  const mutation = useMutation({
    mutationFn: (values: FormValues) => {
      // Transform strings to arrays for API
      const payload = {
        ...values,
        skills: values.skills.split(',').map(s => s.trim()).filter(Boolean),
        interests: values.interests.split(',').map(s => s.trim()).filter(Boolean),
      };
      
      if (isEditMode && params?.id) {
        return api.updateYouth(params.id, payload);
      } else {
        return api.createYouth(payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["youths"] });
      toast({
        title: isEditMode ? "Profile Updated" : "Profile Created",
        description: "The youth record has been successfully saved.",
      });
      setLocation("/youth");
    },
    onError: () => {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Something went wrong. Please try again.",
        });
    }
  });

  const onSubmit = (values: FormValues) => {
    mutation.mutate(values);
  };

  if (isEditMode && isLoadingYouth) {
    return (
        <Layout>
            <div className="flex items-center justify-center h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setLocation("/youth")}>
                <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
                <h2 className="text-2xl font-bold font-heading">{isEditMode ? "Edit Profile" : "New Registration"}</h2>
                <p className="text-muted-foreground">
                    {isEditMode ? "Update youth information details." : "Register a new youth profile into the system."}
                </p>
            </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card className="border-none shadow-sm">
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Basic details about the youth.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                                <Input placeholder="Juan" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                                <Input placeholder="Dela Cruz" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="middleName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Middle Name (Optional)</FormLabel>
                            <FormControl>
                                <Input placeholder="Rizal" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="age"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Age</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="gender"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Gender</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select gender" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="birthdate"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Birthdate</FormLabel>
                            <FormControl>
                                <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="contactNumber"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Contact Number</FormLabel>
                            <FormControl>
                                <Input placeholder="09123456789" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            
            <Card className="border-none shadow-sm">
                 <CardHeader>
                    <CardTitle>Additional Details</CardTitle>
                    <CardDescription>Education, employment, and contact info.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Complete Address</FormLabel>
                            <FormControl>
                                <Textarea placeholder="House No., Street, Barangay, City/Municipality" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Email Address</FormLabel>
                                <FormControl>
                                    <Input type="email" placeholder="juan@example.com" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="educationLevel"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Education Level</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select level" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="Elementary">Elementary</SelectItem>
                                    <SelectItem value="High School">High School</SelectItem>
                                    <SelectItem value="College">College</SelectItem>
                                    <SelectItem value="Vocational">Vocational</SelectItem>
                                    <SelectItem value="Out of School">Out of School</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="employmentStatus"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Employment Status</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="Employed">Employed</SelectItem>
                                    <SelectItem value="Unemployed">Unemployed</SelectItem>
                                    <SelectItem value="Student">Student</SelectItem>
                                    <SelectItem value="Self-Employed">Self-Employed</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <FormField
                        control={form.control}
                        name="skills"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Skills (Comma separated)</FormLabel>
                            <FormControl>
                                <Input placeholder="Programming, Cooking, Driving" {...field} />
                            </FormControl>
                            <FormDescription>Separate multiple skills with commas</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="interests"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Interests (Comma separated)</FormLabel>
                            <FormControl>
                                <Input placeholder="Sports, Music, Reading" {...field} />
                            </FormControl>
                            <FormDescription>Separate multiple interests with commas</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />

                </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => setLocation("/youth")}>Cancel</Button>
                <Button type="submit" disabled={mutation.isPending} className="min-w-[120px]">
                    {mutation.isPending ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="mr-2 h-4 w-4" />
                            Save Record
                        </>
                    )}
                </Button>
            </div>
          </form>
        </Form>
      </div>
    </Layout>
  );
}