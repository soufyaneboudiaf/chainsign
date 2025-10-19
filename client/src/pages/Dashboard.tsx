import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DocumentCard } from "@/components/DocumentCard";
import { SignatureModal } from "@/components/SignatureModal";
import { BlockchainModal } from "@/components/BlockchainModal";
import { EmptyState } from "@/components/EmptyState";
import { FileText, CheckCircle2, Clock, Shield } from "lucide-react";
import emptyDocsImage from "@assets/generated_images/Empty_documents_state_illustration_3e1aad0e.png";

// Mock data - TODO: remove mock functionality
const mockDocuments = [
  {
    id: "1",
    name: "Contract Agreement 2025.pdf",
    uploadDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: "blockchain" as const,
    fileType: "PDF",
    transactionHash: "0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385",
    blockNumber: "12345678",
    walletAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    signatureHash: "0x9f3b98ec8a44d4af3614d1c2eb7b11a91385c5c067e67681b2b6813fec231e2a",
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
];

export default function Dashboard() {
  const [documents] = useState(mockDocuments);
  const [signatureModalOpen, setSignatureModalOpen] = useState(false);
  const [blockchainModalOpen, setBlockchainModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<typeof mockDocuments[0] | null>(null);

  const stats = [
    {
      title: "Total Documents",
      value: documents.length.toString(),
      icon: FileText,
      color: "text-primary",
    },
    {
      title: "Signed",
      value: documents.filter((d) => d.status === "signed").length.toString(),
      icon: CheckCircle2,
      color: "text-chart-3",
    },
    {
      title: "On Blockchain",
      value: documents.filter((d) => d.status === "blockchain").length.toString(),
      icon: Shield,
      color: "text-chart-2",
    },
    {
      title: "Pending",
      value: documents.filter((d) => d.status === "unsigned").length.toString(),
      icon: Clock,
      color: "text-muted-foreground",
    },
  ];

  const handleSign = (doc: typeof mockDocuments[0]) => {
    setSelectedDocument(doc);
    setSignatureModalOpen(true);
  };

  const handleViewDetails = (doc: typeof mockDocuments[0]) => {
    setSelectedDocument(doc);
    setBlockchainModalOpen(true);
  };

  const handleSignatureConfirm = (signature: string) => {
    console.log("Signature created:", signature);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your documents and blockchain signatures
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Recent Documents</h2>
        {documents.length === 0 ? (
          <EmptyState
            image={emptyDocsImage}
            title="No documents yet"
            description="Upload your first document to get started with blockchain-verified signatures"
            actionLabel="Upload Document"
            onAction={() => console.log("Navigate to upload")}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc) => (
              <DocumentCard
                key={doc.id}
                {...doc}
                onSign={() => handleSign(doc)}
                onViewDetails={() => handleViewDetails(doc)}
                onView={() => console.log("View document:", doc.id)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedDocument && (
        <>
          <SignatureModal
            open={signatureModalOpen}
            onClose={() => setSignatureModalOpen(false)}
            onConfirm={handleSignatureConfirm}
            documentName={selectedDocument.name}
          />
          {selectedDocument.status === "blockchain" && (
            <BlockchainModal
              open={blockchainModalOpen}
              onClose={() => setBlockchainModalOpen(false)}
              documentName={selectedDocument.name}
              transactionHash={selectedDocument.transactionHash || ""}
              blockNumber={selectedDocument.blockNumber || ""}
              timestamp={selectedDocument.uploadDate}
              walletAddress={selectedDocument.walletAddress || ""}
              signatureHash={selectedDocument.signatureHash || ""}
            />
          )}
        </>
      )}
    </div>
  );
}
