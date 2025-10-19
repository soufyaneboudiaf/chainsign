import { useState } from "react";
import { SignatureModal } from "../SignatureModal";
import { Button } from "@/components/ui/button";

export default function SignatureModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Signature Modal</Button>
      <SignatureModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={(sig) => console.log("Signature:", sig)}
        documentName="Contract Agreement.pdf"
      />
    </div>
  );
}
