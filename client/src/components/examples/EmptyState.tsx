import { EmptyState } from "../EmptyState";
import { FileText } from "lucide-react";

export default function EmptyStateExample() {
  return (
    <div className="p-4">
      <EmptyState
        icon={FileText}
        title="No documents yet"
        description="Upload your first document to get started"
        actionLabel="Upload Document"
        onAction={() => console.log("Upload clicked")}
      />
    </div>
  );
}
