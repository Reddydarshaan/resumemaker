import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, WandSparkles } from "lucide-react";
import type { Experience } from "@shared/schema";

interface ExperienceFormProps {
  data: Experience[];
  onUpdate: (data: Experience[]) => void;
}

export default function ExperienceForm({ data, onUpdate }: ExperienceFormProps) {
  const [experiences, setExperiences] = useState<Experience[]>(data || []);

  useEffect(() => {
    setExperiences(data || []);
  }, [data]);

  const handleAddExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      title: "",
      company: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    };
    
    const updated = [...experiences, newExperience];
    setExperiences(updated);
    onUpdate(updated);
  };

  const handleRemoveExperience = (id: string) => {
    const updated = experiences.filter(exp => exp.id !== id);
    setExperiences(updated);
    onUpdate(updated);
  };

  const handleUpdateExperience = (id: string, field: keyof Experience, value: any) => {
    const updated = experiences.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    setExperiences(updated);
    onUpdate(updated);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Work Experience</h2>
        <Button onClick={handleAddExperience} size="sm" data-testid="button-add-experience">
          <Plus className="mr-2 h-4 w-4" />
          Add Experience
        </Button>
      </div>
      
      <div className="space-y-4">
        {experiences.map((experience, index) => (
          <Card key={experience.id} className="p-4" data-testid={`card-experience-${experience.id}`}>
            <CardContent className="p-0">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-medium">Experience {index + 1}</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleRemoveExperience(experience.id)}
                  className="text-muted-foreground hover:text-destructive"
                  data-testid={`button-remove-experience-${experience.id}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label>Job Title</Label>
                  <Input
                    value={experience.title}
                    onChange={(e) => handleUpdateExperience(experience.id, "title", e.target.value)}
                    placeholder="Senior Software Engineer"
                    data-testid={`input-experience-title-${experience.id}`}
                  />
                </div>
                
                <div>
                  <Label>Company Name</Label>
                  <Input
                    value={experience.company}
                    onChange={(e) => handleUpdateExperience(experience.id, "company", e.target.value)}
                    placeholder="Tech Company Inc."
                    data-testid={`input-experience-company-${experience.id}`}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      type="month"
                      value={experience.startDate}
                      onChange={(e) => handleUpdateExperience(experience.id, "startDate", e.target.value)}
                      data-testid={`input-experience-start-date-${experience.id}`}
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={experience.endDate || ""}
                      onChange={(e) => handleUpdateExperience(experience.id, "endDate", e.target.value)}
                      disabled={experience.current}
                      data-testid={`input-experience-end-date-${experience.id}`}
                    />
                    <div className="flex items-center space-x-2 mt-2">
                      <Checkbox
                        id={`current-${experience.id}`}
                        checked={experience.current}
                        onCheckedChange={(checked) => {
                          handleUpdateExperience(experience.id, "current", checked);
                          if (checked) {
                            handleUpdateExperience(experience.id, "endDate", "");
                          }
                        }}
                        data-testid={`checkbox-current-${experience.id}`}
                      />
                      <Label htmlFor={`current-${experience.id}`} className="text-sm">
                        I currently work here
                      </Label>
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={experience.description}
                    onChange={(e) => handleUpdateExperience(experience.id, "description", e.target.value)}
                    placeholder="• Led development of web applications using React and Node.js&#10;• Collaborated with cross-functional teams to deliver features on time&#10;• Mentored junior developers and conducted code reviews"
                    className="min-h-[100px] resize-none"
                    data-testid={`textarea-experience-description-${experience.id}`}
                  />
                  <p className="text-xs text-muted-foreground mt-1 flex items-center">
                    <WandSparkles className="mr-1 h-3 w-3" />
                    AI Suggestion: Use bullet points and start with action verbs
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {experiences.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No work experience added yet.</p>
            <Button onClick={handleAddExperience} className="mt-2" data-testid="button-add-first-experience">
              Add Your First Experience
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
