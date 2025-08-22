import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Calendar, DollarSign, Users, GraduationCap, Star, Award, ExternalLink } from 'lucide-react';
import { Link, Route, Routes } from 'react-router-dom';
import { Button } from './ui/button';
import ApplicationForm from './ApplicationForm';


interface UniversityDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  university: any;
}

const UniversityDetailsDialog = ({ isOpen, onClose, university }: UniversityDetailsDialogProps) => {
  if (!university) return null;

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              {university.name}
              <Badge>
                {university.category || 'University'}
              </Badge>
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {/* Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Location</h4>
                  <p className="text-lg">{university.location}</p>
                </div>
                {university.country && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Country</h4>
                    <p className="text-lg">{university.country}</p>
                  </div>
                )}
                {university.field && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Field of Study</h4>
                    <p className="text-lg">{university.field}</p>
                  </div>
                )}
                {university.type && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Type</h4>
                    <p className="text-lg">{university.type}</p>
                  </div>
                )}
                {university.website && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Website</h4>
                    <a 
                      href={university.website} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-blue-600 hover:underline flex items-center gap-2"
                    >
                      {university.website}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                )}
                {university.description && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Description</h4>
                    <p className="text-gray-700">{university.description}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Numbers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Key Figures
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-card rounded-lg border">
                  <Users className="h-6 w-6 mx-auto mb-2 text-primary-500" />
                  <div className="text-xl font-bold">{university.studentCount != null ? Number(university.studentCount).toLocaleString() : 'N/A'}</div>
                  <div className="text-xs text-muted-foreground">Students</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg border">
                  <Calendar className="h-6 w-6 mx-auto mb-2 text-primary-500" />
                  <div className="text-xl font-bold">{university.establishedYear || 'N/A'}</div>
                  <div className="text-xs text-muted-foreground">Founded</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg border">
                  <Award className="h-6 w-6 mx-auto mb-2 text-primary-500" />
                  <div className="text-xl font-bold">#{university.ranking || 'N/A'}</div>
                  <div className="text-xs text-muted-foreground">World Rank</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg border">
                  <Star className="h-6 w-6 mx-auto mb-2 text-primary-500" />
                  <div className="text-xl font-bold">{university.fitScore != null ? `${university.fitScore}%` : 'N/A'}</div>
                  <div className="text-xs text-muted-foreground">Fit Score</div>
                </div>
              </CardContent>
            </Card>

            {/* Costs & Dates */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Costs & Dates
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Application Deadline</h4>
                  <p className="text-lg">{university.deadline || 'N/A'}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Application Fee</h4>
                  <p className="text-lg">{university.applicationFee != null ? `$${Number(university.applicationFee).toLocaleString()}` : 'N/A'}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Annual Tuition</h4>
                  <p className="text-lg">{university.tuitionFee != null ? `$${Number(university.tuitionFee).toLocaleString()}` : 'N/A'}</p>
                </div>
                {university.amount && (
                  <div>
                    <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Scholarship Amount</h4>
                    <p className="text-lg">{university.amount}</p>
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wide">Acceptance Rate</h4>
                  <p className="text-lg">{university.acceptanceRate != null ? `${university.acceptanceRate}%` : 'N/A'}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end mt-6">
            <Link to="/application-form">
              <Button id="btnStart" className="bg-blue-600 hover:bg-blue-700 text-white">
                START APPLICATION
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default UniversityDetailsDialog;

