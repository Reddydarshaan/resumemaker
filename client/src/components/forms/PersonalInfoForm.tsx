import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Lightbulb } from "lucide-react";
import type { PersonalInfo } from "@shared/schema";

interface PersonalInfoFormProps {
  data?: PersonalInfo;
  onUpdate: (data: PersonalInfo) => void;
}

export default function PersonalInfoForm({ data, onUpdate }: PersonalInfoFormProps) {
  const [formData, setFormData] = useState<Partial<PersonalInfo>>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    jobTitle: "",
    summary: "",
  });

  useEffect(() => {
    if (data) {
      setFormData(data);
    }
  }, [data]);

  const handleChange = (field: keyof PersonalInfo) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const newData = { ...formData, [field]: e.target.value };
    setFormData(newData);
    onUpdate(newData as PersonalInfo);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Personal Information</h2>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name</Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={handleChange("firstName")}
              placeholder="John"
              data-testid="input-first-name"
            />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={handleChange("lastName")}
              placeholder="Doe"
              data-testid="input-last-name"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="jobTitle">Job Title</Label>
          <Input
            id="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange("jobTitle")}
            placeholder="Senior Software Engineer"
            data-testid="input-job-title"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange("email")}
              placeholder="john.doe@email.com"
              data-testid="input-email"
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange("phone")}
              placeholder="(555) 123-4567"
              data-testid="input-phone"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={handleChange("address")}
            placeholder="123 Main St, City, State 12345"
            data-testid="input-address"
          />
        </div>
        
        <div>
          <Label htmlFor="summary">Professional Summary</Label>
          <Textarea
            id="summary"
            value={formData.summary}
            onChange={handleChange("summary")}
            placeholder="Write a brief summary of your professional background and key achievements..."
            className="min-h-[100px] resize-none"
            data-testid="textarea-summary"
          />
          <p className="text-xs text-muted-foreground mt-1 flex items-center">
            <Lightbulb className="mr-1 h-3 w-3" />
            AI Tip: Keep it concise and highlight your most relevant achievements
          </p>
        </div>
      </div>
    </div>
  );
}
