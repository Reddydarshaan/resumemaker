import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { SiGoogle, SiGithub } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AuthModal({ open, onClose }: AuthModalProps) {
  const { toast } = useToast();

  const handleGoogleAuth = () => {
    toast({
      title: "Authenticating with Google...",
      description: "Redirecting to Google Sign-In",
    });
    window.location.href = "/api/login";
  };

  const handleGitHubAuth = () => {
    toast({
      title: "Authenticating with GitHub...",
      description: "Redirecting to GitHub Sign-In",
    });
    window.location.href = "/api/login";
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md w-full">
        <DialogHeader>
          <div className="text-center mb-6">
            <FileText className="text-4xl text-primary mb-4 mx-auto h-16 w-16" />
            <DialogTitle className="text-2xl font-bold">Welcome to AI Resume Builder</DialogTitle>
            <p className="text-muted-foreground">Sign in to start creating your professional resume</p>
          </div>
        </DialogHeader>
        
        <div className="space-y-4">
          <Button 
            variant="outline" 
            className="w-full h-12 text-left justify-start"
            onClick={handleGoogleAuth}
            data-testid="button-auth-google"
          >
            <SiGoogle className="text-red-500 mr-3 h-5 w-5" />
            Continue with Google
          </Button>
          <Button 
            variant="outline" 
            className="w-full h-12 text-left justify-start"
            onClick={handleGitHubAuth}
            data-testid="button-auth-github"
          >
            <SiGithub className="mr-3 h-5 w-5" />
            Continue with GitHub
          </Button>
        </div>
        
        <div className="mt-6 text-center">
          <Button variant="ghost" onClick={onClose} data-testid="button-cancel-auth">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
