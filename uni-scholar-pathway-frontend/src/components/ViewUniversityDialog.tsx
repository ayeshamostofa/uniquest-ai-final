import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Users, Calendar, DollarSign, Award, ExternalLink } from "lucide-react";

interface University {
  id: string;
  name: string;
  location: string;
  category?: string;
  field?: string;
  deadline?: string;
  amount?: string;
  studentCount?: number;
  applications?: number;
  country?: string;
  type?: string;
  establishedYear?: number;
  acceptanceRate?: number;
  tuitionFee?: number;
  applicationFee?: number;
  fitScore?: number;
  ranking?: number;
  website?: string;
  description?: string;
}

interface ViewUniversityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  university: University | null;
}

export const ViewUniversityDialog = ({ open, onOpenChange, university }: ViewUniversityDialogProps) => {
  if (!university) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{university.name}</DialogTitle>
          <DialogDescription className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {university.location}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-card rounded-lg border">
              <Users className="h-6 w-6 mx-auto mb-2 text-primary-500" />
              <div className="text-2xl font-bold">{university.studentCount != null ? Number(university.studentCount).toLocaleString() : 'N/A'}</div>
              <div className="text-sm text-muted-foreground">Students</div>
            </div>
            
            <div className="text-center p-4 bg-card rounded-lg border">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-primary-500" />
              <div className="text-2xl font-bold">{university.establishedYear || 'N/A'}</div>
              <div className="text-sm text-muted-foreground">Founded</div>
            </div>
            
            <div className="text-center p-4 bg-card rounded-lg border">
              <Award className="h-6 w-6 mx-auto mb-2 text-primary-500" />
              <div className="text-2xl font-bold">#{university.ranking || 'N/A'}</div>
              <div className="text-sm text-muted-foreground">World Rank</div>
            </div>
            
            <div className="text-center p-4 bg-card rounded-lg border">
              <DollarSign className="h-6 w-6 mx-auto mb-2 text-primary-500" />
              <div className="text-2xl font-bold">{university.acceptanceRate != null ? university.acceptanceRate : 'N/A'}%</div>
              <div className="text-sm text-muted-foreground">Accept Rate</div>
            </div>
          </div>

          <Separator />

          {/* Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge>{university.category || 'University'}</Badge>
              {university.field && (
                <Badge variant="outline">{university.field}</Badge>
              )}
            </div>
            <div>
              <h3 className="font-semibold mb-2">University Type</h3>
              <Badge variant="secondary">{university.type || 'Not specified'}</Badge>
            </div>
            {(university.deadline || university.amount) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {university.deadline && (
                  <div>
                    <h3 className="font-semibold mb-2">Application Deadline</h3>
                    <p className="text-lg">{university.deadline}</p>
                  </div>
                )}
                {university.amount && (
                  <div>
                    <h3 className="font-semibold mb-2">Scholarship Amount</h3>
                    <p className="text-lg">{university.amount}</p>
                  </div>
                )}
              </div>
            )}

            {university.tuitionFee != null && (
              <div>
                <h3 className="font-semibold mb-2">Annual Tuition</h3>
                <p className="text-lg">${university.tuitionFee.toLocaleString()}</p>
              </div>
            )}

            {university.applicationFee != null && (
              <div>
                <h3 className="font-semibold mb-2">Application Fee</h3>
                <p className="text-lg">${Number(university.applicationFee).toLocaleString()}</p>
              </div>
            )}

            {university.fitScore != null && (
              <div>
                <h3 className="font-semibold mb-2">Fit Score</h3>
                <p className="text-lg">{university.fitScore}%</p>
              </div>
            )}

            {university.website && (
              <div>
                <h3 className="font-semibold mb-2">Website</h3>
                <a 
                  href={university.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-500 hover:underline flex items-center gap-2"
                >
                  {university.website}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}

            {university.description && (
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{university.description}</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};