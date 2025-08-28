import { useState } from "react";
import { FileText, Rocket, WandSparkles, Smartphone, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthModal from "@/components/AuthModal";

export default function Landing() {
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="text-primary text-2xl" />
            <span className="text-xl font-bold">AI Resume Builder</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" data-testid="button-features">Features</Button>
            <Button variant="ghost" data-testid="button-templates">Templates</Button>
            <Button variant="outline" data-testid="button-signin">Sign In</Button>
            <Button onClick={() => setShowAuthModal(true)} data-testid="button-get-started">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Build Professional Resumes with AI
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create stunning, ATS-friendly resumes in minutes. Our AI-powered platform helps you craft the perfect resume that gets you noticed by employers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-3 h-12"
              onClick={() => setShowAuthModal(true)}
              data-testid="button-start-building"
            >
              <Rocket className="mr-2" />
              Start Building Now
            </Button>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="mt-16 max-w-4xl mx-auto">
          <img 
            src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600" 
            alt="Professional workspace with resume documents" 
            className="rounded-xl shadow-2xl w-full h-auto"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Resume Builder?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-6 text-center border rounded-lg shadow-sm">
              <WandSparkles className="text-4xl text-primary mb-4 mx-auto h-16 w-16" />
              <h3 className="text-xl font-semibold mb-3">AI-Powered Content</h3>
              <p className="text-muted-foreground">Smart suggestions and content optimization to make your resume stand out</p>
            </div>
            <div className="card p-6 text-center border rounded-lg shadow-sm">
              <Smartphone className="text-4xl text-primary mb-4 mx-auto h-16 w-16" />
              <h3 className="text-xl font-semibold mb-3">Responsive Design</h3>
              <p className="text-muted-foreground">Works perfectly on desktop, tablet, and mobile devices</p>
            </div>
            <div className="card p-6 text-center border rounded-lg shadow-sm">
              <Download className="text-4xl text-primary mb-4 mx-auto h-16 w-16" />
              <h3 className="text-xl font-semibold mb-3">PDF Export</h3>
              <p className="text-muted-foreground">Download your resume as a professional PDF in one click</p>
            </div>
          </div>
        </div>
      </section>

      <AuthModal open={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}
