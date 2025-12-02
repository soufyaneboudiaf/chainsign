import { DocumentUpload } from "../DocumentUpload";

export default function DocumentUploadExample() {
  return (
    <div className="p-4 max-w-2xl">
      <DocumentUpload onUpload={(file) => console.log("File uploaded:", file)} />
    </div>
  );
}
