import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function ProjectDetail() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" asChild>
              <Link to="/" className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Portfolio
              </Link>
            </Button>
            <h1 className="text-xl font-bold text-primary">Portfolio</h1>
          </div>
        </div>
      </nav>

      {/* Project Detail Placeholder */}
      <div className="container mx-auto px-6 py-16 max-w-4xl">
        <Card className="p-8 text-center">
          <CardContent className="space-y-6">
            <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
              <ExternalLink className="w-8 h-8 text-muted-foreground" />
            </div>
            
            <h1 className="text-2xl font-bold">Project Details Coming Soon</h1>
            
            <p className="text-muted-foreground max-w-2xl mx-auto">
              This project page for "{id}" is currently being developed. 
              Please check back soon for detailed information about this project, 
              including screenshots, technical details, and live demos.
            </p>
            
            <div className="flex items-center justify-center space-x-4 pt-4">
              <Button variant="outline" asChild>
                <Link to="/">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Return to Portfolio
                </Link>
              </Button>
              <Button disabled>
                <Github className="w-4 h-4 mr-2" />
                View Code (Coming Soon)
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
