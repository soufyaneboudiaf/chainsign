import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SignatureCanvas } from "./SignatureCanvas";
import { Type, Pencil, Upload } from "lucide-react";

interface SignatureModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (signature: string) => void;
  documentName: string;
}

export function SignatureModal({
  open,
  onClose,
  onConfirm,
  documentName,
}: SignatureModalProps) {
  const [typedSignature, setTypedSignature] = useState("");
  const [drawnSignature, setDrawnSignature] = useState("");
  const [uploadedSignature, setUploadedSignature] = useState("");
  const [activeTab, setActiveTab] = useState("type");

  const handleConfirm = () => {
    let signature = "";
    if (activeTab === "type" && typedSignature) {
      signature = typedSignature;
    } else if (activeTab === "draw" && drawnSignature) {
      signature = drawnSignature;
    } else if (activeTab === "upload" && uploadedSignature) {
      signature = uploadedSignature;
    }

    if (signature) {
      onConfirm(signature);
      handleClose();
    }
  };

  const handleClose = () => {
    setTypedSignature("");
    setDrawnSignature("");
    setUploadedSignature("");
    setActiveTab("type");
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedSignature(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const isValid =
    (activeTab === "type" && typedSignature) ||
    (activeTab === "draw" && drawnSignature) ||
    (activeTab === "upload" && uploadedSignature);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Sign Document</DialogTitle>
          <DialogDescription>
            Create your signature for <span className="font-medium">{documentName}</span>
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="type" data-testid="tab-type-signature">
              <Type className="h-4 w-4 mr-2" />
              Type
            </TabsTrigger>
            <TabsTrigger value="draw" data-testid="tab-draw-signature">
              <Pencil className="h-4 w-4 mr-2" />
              Draw
            </TabsTrigger>
            <TabsTrigger value="upload" data-testid="tab-upload-signature">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </TabsTrigger>
          </TabsList>

          <TabsContent value="type" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="typed-signature">Your Name</Label>
              <Input
                id="typed-signature"
                placeholder="Enter your full name"
                value={typedSignature}
                onChange={(e) => setTypedSignature(e.target.value)}
                className="text-2xl font-serif"
                data-testid="input-typed-signature"
              />
            </div>
            {typedSignature && (
              <div className="border rounded-md p-6 bg-muted/50">
                <p className="text-4xl font-serif text-center">{typedSignature}</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="draw">
            <SignatureCanvas onSave={setDrawnSignature} />
          </TabsContent>

          <TabsContent value="upload" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signature-upload">Upload Signature Image</Label>
              <Input
                id="signature-upload"
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                data-testid="input-upload-signature"
              />
            </div>
            {uploadedSignature && (
              <div className="border rounded-md p-6 bg-muted/50">
                <img
                  src={uploadedSignature}
                  alt="Uploaded signature"
                  className="max-h-32 mx-auto"
                />
              </div>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} data-testid="button-cancel-signature">
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={!isValid} data-testid="button-confirm-signature">
            Confirm Signature
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
