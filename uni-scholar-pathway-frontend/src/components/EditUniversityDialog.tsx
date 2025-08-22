import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface University {
  id: string;
  name: string;
  location: string;
  country?: string;
  type?: string;
  category?: string;
  field?: string;
  deadline?: string;
  amount?: string;
  applicationFee?: number;
  fitScore?: number;
  establishedYear?: number;
  studentCount?: number;
  acceptanceRate?: number;
  tuitionFee?: number;
  ranking?: number;
  website?: string;
  description?: string;
}

interface EditUniversityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  university: University | null;
  onSubmit: (data: any) => void;
}

export const EditUniversityDialog = ({ open, onOpenChange, university, onSubmit }: EditUniversityDialogProps) => {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    country: "",
    type: "",
    category: "University",
    field: "",
    deadline: "",
    amount: "",
    applicationFee: "",
    fitScore: "",
    establishedYear: "",
    studentCount: "",
    acceptanceRate: "",
    tuitionFee: "",
    description: "",
    website: "",
    ranking: "",

  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (university) {
      setFormData({
        name: university.name || "",
        location: university.location || "",
        country: university.country || "",
        type: university.type || "",
        category: university.category || "University",
        field: university.field || "",
        deadline: university.deadline || "",
        amount: university.amount || "",
        applicationFee: university.applicationFee?.toString() || "",
        fitScore: university.fitScore?.toString() || "",
        establishedYear: university.establishedYear?.toString() || "",
        studentCount: university.studentCount?.toString() || "",
        acceptanceRate: university.acceptanceRate?.toString() || "",
        tuitionFee: university.tuitionFee?.toString() || "",
        description: university.description || "",
        website: university.website || "",
        ranking: university.ranking?.toString() || "",
      });
    }
  }, [university]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const parsed = {
        ...formData,
        id: university?.id,
        category: "University",
        applicationFee: formData.applicationFee === "" ? 0 : Number(formData.applicationFee),
        fitScore: formData.fitScore === "" ? 0 : Number(formData.fitScore),
        establishedYear: formData.establishedYear === "" ? 0 : Number(formData.establishedYear),
        studentCount: formData.studentCount === "" ? 0 : Number(formData.studentCount),
        acceptanceRate: formData.acceptanceRate === "" ? 0 : Number(formData.acceptanceRate),
        tuitionFee: formData.tuitionFee === "" ? 0 : Number(formData.tuitionFee),
        ranking: formData.ranking === "" ? 0 : Number(formData.ranking),
      };
      await onSubmit(parsed);
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!university) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit University</DialogTitle>
          <DialogDescription>
            Update the university information
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">University Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Harvard University"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-location">Location</Label>
              <Input
                id="edit-location"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                placeholder="Cambridge, MA"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-country">Country</Label>
              <Input
                id="edit-country"
                value={formData.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                placeholder="United States"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-type">University Type</Label>
              <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-field">Field of Study</Label>
              <Input
                id="edit-field"
                value={formData.field}
                onChange={(e) => handleInputChange("field", e.target.value)}
                placeholder="Computer Science"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-deadline">Application Deadline</Label>
              <Input
                id="edit-deadline"
                value={formData.deadline}
                onChange={(e) => handleInputChange("deadline", e.target.value)}
                placeholder="Dec 15, 2024"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-amount">Scholarship Amount</Label>
              <Input
                id="edit-amount"
                value={formData.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
                placeholder="Full funding"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-applicationFee">Application Fee ($)</Label>
              <Input
                id="edit-applicationFee"
                type="number"
                value={formData.applicationFee}
                onChange={(e) => handleInputChange("applicationFee", e.target.value)}
                placeholder="75"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-fitScore">Fit Score (0-100)</Label>
              <Input
                id="edit-fitScore"
                type="number"
                value={formData.fitScore}
                onChange={(e) => handleInputChange("fitScore", e.target.value)}
                placeholder="90"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-establishedYear">Established Year</Label>
              <Input
                id="edit-establishedYear"
                type="number"
                value={formData.establishedYear}
                onChange={(e) => handleInputChange("establishedYear", e.target.value)}
                placeholder="1636"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-studentCount">Student Count</Label>
              <Input
                id="edit-studentCount"
                type="number"
                value={formData.studentCount}
                onChange={(e) => handleInputChange("studentCount", e.target.value)}
                placeholder="23000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-acceptanceRate">Acceptance Rate (%)</Label>
              <Input
                id="edit-acceptanceRate"
                type="number"
                step="0.1"
                value={formData.acceptanceRate}
                onChange={(e) => handleInputChange("acceptanceRate", e.target.value)}
                placeholder="5.2"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-tuitionFee">Annual Tuition ($)</Label>
              <Input
                id="edit-tuitionFee"
                type="number"
                value={formData.tuitionFee}
                onChange={(e) => handleInputChange("tuitionFee", e.target.value)}
                placeholder="50000"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-ranking">World Ranking</Label>
              <Input
                id="edit-ranking"
                type="number"
                value={formData.ranking}
                onChange={(e) => handleInputChange("ranking", e.target.value)}
                placeholder="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-website">Website</Label>
              <Input
                id="edit-website"
                type="url"
                value={formData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
                placeholder="https://www.harvard.edu"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Enter university description..."
              rows={4}
            />
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};