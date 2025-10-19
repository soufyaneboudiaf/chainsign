import { DocumentUpload } from "@/components/DocumentUpload";
import { useToast } from "@/hooks/use-toast";

export default function Upload() {
  const { toast } = useToast();

  const handleUpload = (file: File) => {
    toast({
      title: "Document uploaded",
      description: `${file.name} has been uploaded successfully`,
    });
    console.log("File uploaded:", file);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Upload Document</h1>
        <p className="text-muted-foreground">
          Upload a document to sign with blockchain verification
        </p>
      </div>

      <DocumentUpload onUpload={handleUpload} />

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
