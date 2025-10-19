import { useState } from "react";
import { useLocation } from "wouter";
import { DocumentUpload } from "@/components/DocumentUpload";
import { useToast } from "@/hooks/use-toast";
import { uploadDocument } from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function Upload() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setIsUploading(true);
    try {
      await uploadDocument(file);
      toast({
        title: "Document uploaded",
        description: `${file.name} has been uploaded successfully`,
      });
      
      // Navigate to documents after successful upload
      setTimeout(() => {
        setLocation("/documents");
      }, 1000);
    } catch (error: any) {
      toast({
        title: "Upload failed",
        description: error.message || "Failed to upload document",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Upload Document</h1>
        <p className="text-muted-foreground">
          Upload a document to sign with blockchain verification
        </p>
      </div>

      {isUploading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-muted-foreground">Uploading...</div>
        </div>
      ) : (
        <DocumentUpload onUpload={handleUpload} />
      )}

      <div className="border-t pt-6">
        <h2 className="text-lg font-semibold mb-4">Supported File Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded-md">
            <p className="font-medium">PDF</p>
            <p className="text-sm text-muted-foreground">Portable Document Format</p>
          </div>
          <div className="p-4 border rounded-md">
            <p className="font-medium">DOCX</p>
            <p className="text-sm text-muted-foreground">Microsoft Word Document</p>
          </div>
          <div className="p-4 border rounded-md">
            <p className="font-medium">TXT</p>
            <p className="text-sm text-muted-foreground">Plain Text File</p>
          </div>
        </div>
      </div>
    </div>
  );
}
