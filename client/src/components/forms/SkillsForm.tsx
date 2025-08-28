import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, X } from "lucide-react";
import type { Skills } from "@shared/schema";

interface SkillsFormProps {
  data?: Skills;
  onUpdate: (data: Skills) => void;
}

export default function SkillsForm({ data, onUpdate }: SkillsFormProps) {
  const [skills, setSkills] = useState<Skills>({
    technical: [],
    languages: [],
  });
  const [newSkill, setNewSkill] = useState("");
  const [newLanguage, setNewLanguage] = useState("");

  useEffect(() => {
    if (data) {
      setSkills(data);
    }
  }, [data]);

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      const updated = {
        ...skills,
        technical: [...skills.technical, newSkill.trim()],
      };
      setSkills(updated);
      onUpdate(updated);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    const updated = {
      ...skills,
      technical: skills.technical.filter(skill => skill !== skillToRemove),
    };
    setSkills(updated);
    onUpdate(updated);
  };

  const handleAddLanguage = () => {
    if (newLanguage.trim()) {
      const updated = {
        ...skills,
        languages: [...skills.languages, { language: newLanguage.trim(), proficiency: 'Intermediate' as const }],
      };
      setSkills(updated);
      onUpdate(updated);
      setNewLanguage("");
    }
  };

  const handleRemoveLanguage = (languageToRemove: string) => {
    const updated = {
      ...skills,
      languages: skills.languages.filter(lang => lang.language !== languageToRemove),
    };
    setSkills(updated);
    onUpdate(updated);
  };

  const handleUpdateLanguageProficiency = (language: string, proficiency: 'Basic' | 'Intermediate' | 'Fluent' | 'Native') => {
    const updated = {
      ...skills,
      languages: skills.languages.map(lang => 
        lang.language === language ? { ...lang, proficiency } : lang
      ),
    };
    setSkills(updated);
    onUpdate(updated);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Skills</h2>
      <div className="space-y-6">
        {/* Technical Skills */}
        <div>
          <Label className="block text-sm font-medium mb-3">Technical Skills</Label>
          <div className="flex flex-wrap gap-2 mb-3">
            {skills.technical.map((skill) => (
              <Badge 
                key={skill} 
                variant="secondary" 
                className="flex items-center"
                data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {skill}
                <button
                  onClick={() => handleRemoveSkill(skill)}
                  className="ml-2 hover:text-destructive"
                  data-testid={`button-remove-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddSkill()}
              placeholder="Add a skill and press Enter"
              className="flex-1"
              data-testid="input-new-skill"
            />
            <Button onClick={handleAddSkill} variant="secondary" data-testid="button-add-skill">
              Add
            </Button>
          </div>
        </div>
        
        {/* Languages */}
        <div>
          <Label className="block text-sm font-medium mb-3">Languages</Label>
          <div className="space-y-3">
            {skills.languages.map((lang) => (
              <div 
                key={lang.language}
                className="flex items-center justify-between p-3 border rounded-lg"
                data-testid={`language-${lang.language.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <span>{lang.language}</span>
                <div className="flex items-center gap-2">
                  <Select
                    value={lang.proficiency}
                    onValueChange={(value) => handleUpdateLanguageProficiency(lang.language, value as any)}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Basic">Basic</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Fluent">Fluent</SelectItem>
                      <SelectItem value="Native">Native</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveLanguage(lang.language)}
                    className="text-muted-foreground hover:text-destructive"
                    data-testid={`button-remove-language-${lang.language.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex gap-2 mt-3">
            <Input
              value={newLanguage}
              onChange={(e) => setNewLanguage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAddLanguage()}
              placeholder="Add a language"
              className="flex-1"
              data-testid="input-new-language"
            />
            <Button onClick={handleAddLanguage} variant="secondary" data-testid="button-add-language">
              <Plus className="mr-2 h-4 w-4" />
              Add Language
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
