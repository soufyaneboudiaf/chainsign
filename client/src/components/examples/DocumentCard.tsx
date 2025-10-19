import { DocumentCard } from "../DocumentCard";

export default function DocumentCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <DocumentCard
        id="1"
        name="Contract Agreement 2025.pdf"
        uploadDate={new Date()}
        status="blockchain"
        fileType="PDF"
        onView={() => console.log("View clicked")}
        onSign={() => console.log("Sign clicked")}
        onViewDetails={() => console.log("Details clicked")}
      />
    </div>
  );
}
