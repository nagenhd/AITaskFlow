import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SignupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SignupModal({ open, onOpenChange }: SignupModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    company: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate inputs
    if (!formData.name.trim() || formData.name.length < 2) {
      toast({
        variant: "destructive",
        title: "Invalid Name",
        description: "Please enter a valid name (at least 2 characters).",
      });
      return;
    }

    const ageNum = parseInt(formData.age);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 100) {
      toast({
        variant: "destructive",
        title: "Invalid Age",
        description: "Please enter a valid age between 18 and 100.",
      });
      return;
    }

    if (!formData.company.trim() || formData.company.length < 2) {
      toast({
        variant: "destructive",
        title: "Invalid Organization",
        description: "Please enter a valid organization name.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        variant: "destructive",
        title: "Invalid Email",
        description: "Please enter a valid email address.",
      });
      return;
    }

    // Store in localStorage
    const signupData = {
      ...formData,
      timestamp: new Date().toISOString(),
    };
    
    try {
      const existingSignups = JSON.parse(localStorage.getItem('taskflow_signups') || '[]');
      existingSignups.push(signupData);
      localStorage.setItem('taskflow_signups', JSON.stringify(existingSignups));
      
      console.log("Signup stored:", signupData);
      
      // Show success state
      setShowSuccess(true);
      
      // Reset form and close modal after delay
      setTimeout(() => {
        setFormData({ name: "", age: "", email: "", company: "" });
        setShowSuccess(false);
        onOpenChange(false);
      }, 3000);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to save signup. Please try again.",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid="dialog-signup">
        {!showSuccess ? (
          <>
            <DialogHeader>
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              <DialogTitle className="text-center text-2xl">
                Start Your Free Trial
              </DialogTitle>
              <DialogDescription className="text-center">
                Join 10,000+ teams already using TaskFlow AI to boost productivity
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  data-testid="input-signup-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="25"
                  min="18"
                  max="100"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  required
                  data-testid="input-signup-age"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Organization Name</Label>
                <Input
                  id="company"
                  placeholder="Acme Inc."
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  required
                  data-testid="input-signup-company"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  data-testid="input-signup-email"
                />
              </div>
              <Button type="submit" className="w-full" size="lg" data-testid="button-signup-submit">
                Start Free Trial
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                No credit card required • 14-day free trial
              </p>
            </form>
          </>
        ) : (
          <div className="py-8 text-center" data-testid="success-message">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl mb-4">
              Welcome to TaskFlow AI!
            </DialogTitle>
            <DialogDescription className="text-center text-base">
              Thanks for joining TaskFlow AI! We'll be in touch soon.
            </DialogDescription>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
