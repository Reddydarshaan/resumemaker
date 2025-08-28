import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";
import { FileText, Plus, Download, MoreHorizontal, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Resume, User } from "@shared/schema";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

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

  const { data: resumes = [], isLoading } = useQuery<Resume[]>({
    queryKey: ["/api/resumes"],
    enabled: isAuthenticated,
  });

  const createResumeMutation = useMutation({
    mutationFn: async (title: string) => {
      const response = await apiRequest("POST", "/api/resumes", { title });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/resumes"] });
      toast({
        title: "Success",
        description: "New resume created successfully!",
      });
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
        description: "Failed to create resume. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreateResume = () => {
    createResumeMutation.mutate("Untitled Resume");
  };

  const getResumeStatus = (resume: Resume) => {
    const hasPersonalInfo = resume.personalInfo;
    const hasExperience = Array.isArray(resume.experience) && resume.experience.length > 0;
    const hasEducation = Array.isArray(resume.education) && resume.education.length > 0;
    
    if (hasPersonalInfo && hasExperience && hasEducation) return "Complete";
    if (hasPersonalInfo) return "In Progress";
    return "Draft";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Complete": return "bg-green-100 text-green-800";
      case "In Progress": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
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

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b bg-background sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FileText className="text-primary text-xl" />
              <span className="text-lg font-semibold">AI Resume Builder</span>
            </div>
            <span className="text-muted-foreground">Dashboard</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button onClick={handleCreateResume} disabled={createResumeMutation.isPending} data-testid="button-new-resume">
              <Plus className="mr-2 h-4 w-4" />
              New Resume
            </Button>
            <div className="flex items-center space-x-2">
              <img 
                src={(user as User)?.profileImageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=32&h=32"}
                alt="User avatar" 
                className="w-8 h-8 rounded-full object-cover" 
                data-testid="img-user-avatar"
              />
              <span className="text-sm font-medium" data-testid="text-user-name">
                {(user as User)?.firstName || (user as User)?.email || "User"}
              </span>
              <Button variant="ghost" size="sm" onClick={() => window.location.href = "/api/logout"} data-testid="button-logout">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Resumes</h1>
          <p className="text-muted-foreground">Create and manage your professional resumes</p>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Create New Resume Card */}
            <Card 
              className="border-dashed border-2 p-6 text-center hover:border-primary transition-colors cursor-pointer"
              onClick={handleCreateResume}
              data-testid="card-create-resume"
            >
              <Plus className="text-4xl text-muted-foreground mb-4 mx-auto h-16 w-16" />
              <h3 className="font-semibold mb-2">Create New Resume</h3>
              <p className="text-sm text-muted-foreground">Start building your professional resume</p>
            </Card>

            {/* Existing Resume Cards */}
            {resumes.map((resume) => {
              const status = getResumeStatus(resume);
              return (
                <Card 
                  key={resume.id}
                  className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  data-testid={`card-resume-${resume.id}`}
                >
                  <CardContent className="p-0">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="h-4 w-4 text-blue-600" />
                      </div>
                      <Button variant="ghost" size="sm" data-testid={`button-resume-menu-${resume.id}`}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <Link href={`/editor/${resume.id}`}>
                      <h3 className="font-semibold mb-2 hover:text-primary" data-testid={`text-resume-title-${resume.id}`}>
                        {resume.title}
                      </h3>
                    </Link>
                    
                    <p className="text-sm text-muted-foreground mb-4" data-testid={`text-resume-updated-${resume.id}`}>
                      Updated {new Date(resume.updatedAt!).toLocaleDateString()}
                    </p>
                    
                    <div className="flex justify-between items-center">
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(status)}`}>
                        {status}
                      </span>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm" data-testid={`button-preview-${resume.id}`}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" data-testid={`button-download-${resume.id}`}>
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Recent Activity */}
        {resumes.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-6">Recent Activity</h2>
            <Card>
              <CardContent className="p-6 space-y-4">
                {resumes.slice(0, 3).map((resume) => (
                  <div key={resume.id} className="flex items-center space-x-4" data-testid={`activity-${resume.id}`}>
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">{resume.title} was updated</span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      {new Date(resume.updatedAt!).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
