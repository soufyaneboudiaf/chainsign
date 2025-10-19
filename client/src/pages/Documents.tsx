import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DocumentCard } from "@/components/DocumentCard";
import { EmptyState } from "@/components/EmptyState";
import { Search, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import emptyDocsImage from "@assets/generated_images/Empty_documents_state_illustration_3e1aad0e.png";

// Mock data - TODO: remove mock functionality
const allDocuments = [
  {
    id: "1",
    name: "Contract Agreement 2025.pdf",
    uploadDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: "blockchain" as const,
    fileType: "PDF",
  },
  {
    id: "2",
    name: "NDA Document.docx",
    uploadDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
    status: "signed" as const,
    fileType: "DOCX",
  },
  {
    id: "3",
    name: "Terms and Conditions.txt",
    uploadDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    status: "unsigned" as const,
    fileType: "TXT",
  },
  {
    id: "4",
    name: "Partnership Agreement.pdf",
    uploadDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    status: "blockchain" as const,
    fileType: "PDF",
  },
  {
    id: "5",
    name: "Employee Handbook.docx",
    uploadDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    status: "unsigned" as const,
    fileType: "DOCX",
  },
];

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredDocuments = allDocuments.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || doc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">All Documents</h1>
        <p className="text-muted-foreground">
          Search and filter your signed documents
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-documents"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-filter-status">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="unsigned">Unsigned</SelectItem>
            <SelectItem value="signed">Signed</SelectItem>
            <SelectItem value="blockchain">On Blockchain</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredDocuments.length === 0 ? (
        <EmptyState
          image={emptyDocsImage}
          title={searchQuery || statusFilter !== "all" ? "No documents found" : "No documents yet"}
          description={
            searchQuery || statusFilter !== "all"
              ? "Try adjusting your search or filter criteria"
              : "Upload your first document to get started"
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocuments.map((doc) => (
            <DocumentCard
              key={doc.id}
              {...doc}
              onSign={() => console.log("Sign:", doc.id)}
              onView={() => console.log("View:", doc.id)}
              onViewDetails={() => console.log("Details:", doc.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
