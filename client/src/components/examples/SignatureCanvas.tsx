import { SignatureCanvas } from "../SignatureCanvas";

export default function SignatureCanvasExample() {
  return (
    <div className="p-4 max-w-2xl">
      <SignatureCanvas onSave={(data) => console.log("Signature saved:", data)} />
    </div>
  );
}
