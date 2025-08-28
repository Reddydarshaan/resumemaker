import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import type { Education } from "@shared/schema";

interface EducationFormProps {
  data: Education[];
  onUpdate: (data: Education[]) => void;
}

export default function EducationForm({ data, onUpdate }: EducationFormProps) {
  const [educations, setEducations] = useState<Education[]>(data || []);

  useEffect(() => {
    setEducations(data || []);
  }, [data]);

  const handleAddEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      university: "",
      degree: "",
      major: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    
    const updated = [...educations, newEducation];
    setEducations(updated);
    onUpdate(updated);
  };

  const handleRemoveEducation = (id: string) => {
    const updated = educations.filter(edu => edu.id !== id);
    setEducations(updated);
    onUpdate(updated);
  };

  const handleUpdateEducation = (id: string, field: keyof Education, value: any) => {
    const updated = educations.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    setEducations(updated);
    onUpdate(updated);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Education</h2>
        <Button onClick={handleAddEducation} size="sm" data-testid="button-add-education">
          <Plus className="mr-2 h-4 w-4" />
          Add Education
        </Button>
      </div>
      
      <div className="space-y-4">
        {educations.map((education, index) => (
          <Card key={education.id} className="p-4" data-testid={`card-education-${education.id}`}>
            <CardContent className="p-0">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium">Education {index + 1}</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleRemoveEducation(education.id)}
                  className="text-muted-foreground hover:text-destructive"
                  data-testid={`button-remove-education-${education.id}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label>University Name</Label>
                  <Input
                    value={education.university}
                    onChange={(e) => handleUpdateEducation(education.id, "university", e.target.value)}
                    placeholder="Stanford University"
                    data-testid={`input-education-university-${education.id}`}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Degree</Label>
                    <Input
                      value={education.degree}
                      onChange={(e) => handleUpdateEducation(education.id, "degree", e.target.value)}
                      placeholder="Bachelor of Science"
                      data-testid={`input-education-degree-${education.id}`}
                    />
                  </div>
                  <div>
                    <Label>Major</Label>
                    <Input
                      value={education.major}
                      onChange={(e) => handleUpdateEducation(education.id, "major", e.target.value)}
                      placeholder="Computer Science"
                      data-testid={`input-education-major-${education.id}`}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      type="month"
                      value={education.startDate}
                      onChange={(e) => handleUpdateEducation(education.id, "startDate", e.target.value)}
                      data-testid={`input-education-start-date-${education.id}`}
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={education.endDate}
                      onChange={(e) => handleUpdateEducation(education.id, "endDate", e.target.value)}
                      data-testid={`input-education-end-date-${education.id}`}
                    />
                  </div>
                </div>
                
                <div>
                  <Label>Description (Optional)</Label>
                  <Textarea
                    value={education.description || ""}
                    onChange={(e) => handleUpdateEducation(education.id, "description", e.target.value)}
                    placeholder="Relevant coursework, achievements, honors..."
                    className="min-h-[80px] resize-none"
                    data-testid={`textarea-education-description-${education.id}`}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {educations.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No education added yet.</p>
            <Button onClick={handleAddEducation} className="mt-2" data-testid="button-add-first-education">
              Add Your First Education
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
