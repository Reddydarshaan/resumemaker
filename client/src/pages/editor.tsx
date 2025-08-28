import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Eye, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { generatePDF } from "@/lib/pdfGenerator";
import PersonalInfoForm from "@/components/forms/PersonalInfoForm";
import ExperienceForm from "@/components/forms/ExperienceForm";
import EducationForm from "@/components/forms/EducationForm";
import SkillsForm from "@/components/forms/SkillsForm";
import ResumePreview from "@/components/ResumePreview";
import type { Resume, UpdateResume, PersonalInfo, Experience, Education, Skills } from "@shared/schema";

export default function Editor() {
  const { id } = useParams();
  const [, navigate] = useLocation();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("personal");
  const [resumeTitle, setResumeTitle] = useState("");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: resume, isLoading } = useQuery<Resume>({
    queryKey: ["/api/resumes", id],
    enabled: !!id && isAuthenticated,
  });

  const updateResumeMutation = useMutation({
    mutationFn: async (data: Partial<UpdateResume>) => {
      const response = await apiRequest("PUT", `/api/resumes/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/resumes", id] });
      queryClient.invalidateQueries({ queryKey: ["/api/resumes"] });
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to save changes. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (resume) {
      setResumeTitle(resume.title);
    }
  }, [resume]);

  const handleUpdateResume = (data: Partial<UpdateResume>) => {
    updateResumeMutation.mutate(data);
  };

  const handleTitleChange = () => {
    if (resumeTitle !== resume?.title) {
      handleUpdateResume({ title: resumeTitle });
    }
  };

  const handleDownloadPDF = async () => {
    if (!resume) return;
    
    try {
      toast({
        title: "Generating PDF...",
        description: "This may take a few moments",
      });
      
      await generatePDF(resume);
      
      toast({
        title: "Success",
        description: "PDF downloaded successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading resume...</p>
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Resume not found</h1>
          <Button onClick={() => navigate("/")}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "personal", label: "Personal Info" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-background sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => navigate("/")} data-testid="button-back-dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
            <div className="h-6 w-px bg-border"></div>
            <div>
              <Input
                value={resumeTitle}
                onChange={(e) => setResumeTitle(e.target.value)}
                onBlur={handleTitleChange}
                onKeyPress={(e) => e.key === "Enter" && handleTitleChange()}
                className="text-lg font-semibold bg-transparent border-none p-0 h-auto focus:ring-0"
                data-testid="input-resume-title"
              />
              <p className="text-xs text-muted-foreground">
                Auto-saved {new Date(resume.updatedAt!).toLocaleTimeString()}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" data-testid="button-preview">
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
            <Button onClick={handleDownloadPDF} disabled={updateResumeMutation.isPending} data-testid="button-download-pdf">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>
      </header>

      {/* Editor Content */}
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Form Panel */}
        <div className="w-1/2 border-r bg-background overflow-y-auto">
          {/* Tab Navigation */}
          <div className="border-b">
            <div className="flex px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-sm font-medium border-b-2 ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="form-section">
            {activeTab === "personal" && (
              <PersonalInfoForm
                data={resume.personalInfo as PersonalInfo}
                onUpdate={(personalInfo) => handleUpdateResume({ personalInfo })}
              />
            )}
            {activeTab === "experience" && (
              <ExperienceForm
                data={(resume.experience as Experience[]) || []}
                onUpdate={(experience) => handleUpdateResume({ experience })}
              />
            )}
            {activeTab === "education" && (
              <EducationForm
                data={(resume.education as Education[]) || []}
                onUpdate={(education) => handleUpdateResume({ education })}
              />
            )}
            {activeTab === "skills" && (
              <SkillsForm
                data={resume.skills as Skills}
                onUpdate={(skills) => handleUpdateResume({ skills })}
              />
            )}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="w-1/2 bg-muted/30 overflow-y-auto">
          <div className="p-6">
            <ResumePreview resume={resume} />
          </div>
        </div>
      </div>
    </div>
  );
}
