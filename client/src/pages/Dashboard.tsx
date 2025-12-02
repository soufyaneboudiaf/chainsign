import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DocumentCard } from "@/components/DocumentCard";
import { SignatureModal } from "@/components/SignatureModal";
import { BlockchainModal } from "@/components/BlockchainModal";
import { EmptyState } from "@/components/EmptyState";
import { FileText, CheckCircle2, Clock, Shield } from "lucide-react";
import { getDocuments, createSignature, storeOnBlockchain } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";
import emptyDocsImage from "@assets/generated_images/Empty_documents_state_illustration_3e1aad0e.png";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { data: documents = [], isLoading } = useQuery({
    queryKey: ["/api/documents"],
    queryFn: getDocuments,
  });
  const [signatureModalOpen, setSignatureModalOpen] = useState(false);
  const [blockchainModalOpen, setBlockchainModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const { toast } = useToast();

  const stats = [
    {
      title: "Total Documents",
      value: documents.length.toString(),
      icon: FileText,
      color: "text-primary",
    },
    {
      title: "Signed",
      value: documents.filter((d: any) => d.status === "signed").length.toString(),
      icon: CheckCircle2,
      color: "text-chart-3",
    },
    {
      title: "On Blockchain",
      value: documents.filter((d: any) => d.status === "blockchain").length.toString(),
      icon: Shield,
      color: "text-chart-2",
    },
    {
      title: "Pending",
      value: documents.filter((d: any) => d.status === "unsigned").length.toString(),
      icon: Clock,
      color: "text-muted-foreground",
    },
  ];

  const handleSign = (doc: any) => {
    setSelectedDocument(doc);
    setSignatureModalOpen(true);
  };

  const handleViewDetails = (doc: any) => {
    setSelectedDocument(doc);
    setBlockchainModalOpen(true);
  };

  const handleSignatureConfirm = async (signatureData: string) => {
    try {
      await createSignature(selectedDocument.id, signatureData, "typed");
      
      toast({
        title: "Document signed",
        description: "Your signature has been created successfully",
      });

      // Prompt for wallet connection to store on blockchain
      const mockWallet = "0x" + Math.random().toString(16).substring(2, 10);
      setWalletAddress(mockWallet);

      // Store on blockchain
      await storeOnBlockchain(selectedDocument.id, mockWallet);
      
      toast({
        title: "Stored on blockchain",
        description: "Your signature has been verified on the blockchain",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to sign document",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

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
            onAction={() => setLocation("/upload")}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc: any) => (
              <DocumentCard
                key={doc.id}
                id={doc.id}
                name={doc.name}
                uploadDate={new Date(doc.uploadDate)}
                status={doc.status}
                fileType={doc.fileType}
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
          {selectedDocument.blockchainRecord && (
            <BlockchainModal
              open={blockchainModalOpen}
              onClose={() => setBlockchainModalOpen(false)}
              documentName={selectedDocument.name}
              transactionHash={selectedDocument.blockchainRecord.transactionHash}
              blockNumber={selectedDocument.blockchainRecord.blockNumber}
              timestamp={new Date(selectedDocument.blockchainRecord.timestamp)}
              walletAddress={selectedDocument.blockchainRecord.walletAddress}
              signatureHash={selectedDocument.blockchainRecord.signatureHash}
            />
          )}
        </>
      )}
    </div>
  );
}
