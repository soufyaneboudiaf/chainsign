import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Eye, FileSignature, Info } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { formatDistanceToNow } from "date-fns";

type DocumentStatus = "unsigned" | "signed" | "blockchain";

interface DocumentCardProps {
  id: string;
  name: string;
  uploadDate: Date;
  status: DocumentStatus;
  fileType: string;
  onView?: () => void;
  onSign?: () => void;
  onViewDetails?: () => void;
}

export function DocumentCard({
  id,
  name,
  uploadDate,
  status,
  fileType,
  onView,
  onSign,
  onViewDetails,
}: DocumentCardProps) {
  const getFileIcon = () => {
    return <FileText className="h-8 w-8 text-primary" />;
  };

  return (
    <Card className="hover-elevate" data-testid={`card-document-${id}`}>
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="mt-1">{getFileIcon()}</div>
          <div className="min-w-0">
            <h3 className="font-semibold truncate" data-testid={`text-document-name-${id}`}>
              {name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {formatDistanceToNow(uploadDate, { addSuffix: true })}
            </p>
          </div>
        </div>
        <StatusBadge status={status} />
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          File type: <span className="font-mono">{fileType}</span>
        </p>
      </CardContent>
      <CardFooter className="flex gap-2 flex-wrap">
        <Button
          size="sm"
          variant="outline"
          onClick={onView}
          data-testid={`button-view-${id}`}
        >
          <Eye className="h-4 w-4 mr-1" />
          View
        </Button>
        {status === "unsigned" && (
          <Button size="sm" onClick={onSign} data-testid={`button-sign-${id}`}>
            <FileSignature className="h-4 w-4 mr-1" />
            Sign
          </Button>
        )}
        {status === "blockchain" && (
          <Button
            size="sm"
            variant="outline"
            onClick={onViewDetails}
            data-testid={`button-details-${id}`}
          >
            <Info className="h-4 w-4 mr-1" />
            Blockchain
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
