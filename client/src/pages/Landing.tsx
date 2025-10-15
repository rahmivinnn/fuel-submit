import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Fuel } from "lucide-react";
import { SiGoogle } from "react-icons/si";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
            <Fuel className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Fuel Friend</h1>
          <p className="text-muted-foreground">Your trusted delivery partner</p>
        </div>

        <div className="space-y-4">
          <Link href="/login">
            <Button 
              className="w-full h-12 text-base font-semibold rounded-lg"
              data-testid="button-login"
            >
              Log In
            </Button>
          </Link>

          <Link href="/register">
            <Button 
              variant="outline" 
              className="w-full h-12 text-base font-semibold rounded-lg"
              data-testid="button-signup"
            >
              Sign up
            </Button>
          </Link>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-muted-foreground">Or</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full h-12 text-base font-semibold rounded-lg flex items-center justify-center gap-2"
            data-testid="button-google-signin"
          >
            <SiGoogle className="w-5 h-5" />
            Continue with Google
          </Button>
        </div>
      </div>
    </div>
  );
}
