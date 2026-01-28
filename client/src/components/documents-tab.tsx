import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, Document } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Upload, Trash2, Loader2, File, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export function DocumentsTab({ youthId }: { youthId: string }) {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    const [uploading, setUploading] = useState(false);

    const { data: documents, isLoading } = useQuery({
        queryKey: ["documents", youthId],
        queryFn: () => api.getDocuments(youthId),
    });

    const uploadMutation = useMutation({
        mutationFn: (file: File) => api.uploadDocument(youthId, {
            name: file.name,
            type: file.type || "application/octet-stream",
            size: file.size
        }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["documents", youthId] });
            toast({ title: "Document uploaded successfully" });
            setUploading(false);
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (docId: string) => api.deleteDocument(youthId, docId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["documents", youthId] });
            toast({ title: "Document deleted" });
        },
    });

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        
        setUploading(true);
        // Simulate upload delay for UI effect
        setTimeout(() => {
            uploadMutation.mutate(file);
        }, 500);
    };

    return (
        <Card className="border-none shadow-sm">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Documents</CardTitle>
                        <CardDescription>Manage files, IDs, and certificates.</CardDescription>
                    </div>
                    <div className="relative">
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={handleFileUpload}
                            disabled={uploading}
                        />
                        <Button asChild disabled={uploading} className="cursor-pointer">
                            <label htmlFor="file-upload">
                                {uploading ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Upload className="mr-2 h-4 w-4" />
                                )}
                                Upload Document
                            </label>
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Size</TableHead>
                                <TableHead>Uploaded</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">Loading...</TableCell>
                                </TableRow>
                            ) : documents?.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                        No documents uploaded yet.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                documents?.map((doc) => (
                                    <TableRow key={doc.id}>
                                        <TableCell className="font-medium flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-primary" />
                                            {doc.name}
                                        </TableCell>
                                        <TableCell>{doc.size}</TableCell>
                                        <TableCell>{format(new Date(doc.uploadedAt), 'MMM d, yyyy')}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast({ title: "Download simulation", description: "This is a mockup download." })}>
                                                <Download className="h-4 w-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => deleteMutation.mutate(doc.id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
                <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-dashed border-muted-foreground/20 text-center text-xs text-muted-foreground">
                    <p>Storage Limit: Mock Capacity (10,000 documents simulated)</p>
                </div>
            </CardContent>
        </Card>
    );
}