import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AddUniversityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: any) => void;
  submitting?: boolean;
}

export const AddUniversityDialog = ({ open, onOpenChange, onSubmit, submitting = false }: AddUniversityDialogProps) => {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = {
      ...formData,
      category: "University",
      applicationFee: formData.applicationFee === "" ? 0 : Number(formData.applicationFee),
      fitScore: formData.fitScore === "" ? 0 : Number(formData.fitScore),
      establishedYear: formData.establishedYear === "" ? 0 : Number(formData.establishedYear),
      studentCount: formData.studentCount === "" ? 0 : Number(formData.studentCount),
      acceptanceRate: formData.acceptanceRate === "" ? 0 : Number(formData.acceptanceRate),
      tuitionFee: formData.tuitionFee === "" ? 0 : Number(formData.tuitionFee),
      ranking: formData.ranking === "" ? 0 : Number(formData.ranking),
    };
    onSubmit(parsed);
    setFormData({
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
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New University</DialogTitle>
          <DialogDescription>
            Enter the university details to add it to the database
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">University Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Harvard University"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                placeholder="Cambridge, MA"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                value={formData.country}
                onChange={(e) => handleInputChange("country", e.target.value)}
                placeholder="United States"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">University Type</Label>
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

            {/* Category is fixed to "University" and not editable */}

            <div className="space-y-2">
              <Label htmlFor="field">Field of Study</Label>
              <Input
                id="field"
                value={formData.field}
                onChange={(e) => handleInputChange("field", e.target.value)}
                placeholder="Computer Science"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deadline">Application Deadline</Label>
              <Input
                id="deadline"
                value={formData.deadline}
                onChange={(e) => handleInputChange("deadline", e.target.value)}
                placeholder="Dec 15, 2024"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Scholarship Amount</Label>
              <Input
                id="amount"
                value={formData.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
                placeholder="Full funding"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="applicationFee">Application Fee ($)</Label>
              <Input
                id="applicationFee"
                type="number"
                value={formData.applicationFee}
                onChange={(e) => handleInputChange("applicationFee", e.target.value)}
                placeholder="75"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fitScore">Fit Score (0-100)</Label>
              <Input
                id="fitScore"
                type="number"
                value={formData.fitScore}
                onChange={(e) => handleInputChange("fitScore", e.target.value)}
                placeholder="90"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="establishedYear">Established Year</Label>
              <Input
                id="establishedYear"
                type="number"
                value={formData.establishedYear}
                onChange={(e) => handleInputChange("establishedYear", e.target.value)}
                placeholder="1636"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="studentCount">Student Count</Label>
              <Input
                id="studentCount"
                type="number"
                value={formData.studentCount}
                onChange={(e) => handleInputChange("studentCount", e.target.value)}
                placeholder="23000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="acceptanceRate">Acceptance Rate (%)</Label>
              <Input
                id="acceptanceRate"
                type="number"
                step="0.1"
                value={formData.acceptanceRate}
                onChange={(e) => handleInputChange("acceptanceRate", e.target.value)}
                placeholder="5.2"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tuitionFee">Annual Tuition ($)</Label>
              <Input
                id="tuitionFee"
                type="number"
                value={formData.tuitionFee}
                onChange={(e) => handleInputChange("tuitionFee", e.target.value)}
                placeholder="50000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ranking">World Ranking</Label>
              <Input
                id="ranking"
                type="number"
                value={formData.ranking}
                onChange={(e) => handleInputChange("ranking", e.target.value)}
                placeholder="1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                type="url"
                value={formData.website}
                onChange={(e) => handleInputChange("website", e.target.value)}
                placeholder="https://www.harvard.edu"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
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
              {submitting ? 'Adding...' : 'Add University'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};