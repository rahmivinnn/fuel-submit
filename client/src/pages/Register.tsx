import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationStep1Schema, registrationStep2Schema, type RegistrationStep1, type RegistrationStep2 } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { StepIndicator } from "@/components/StepIndicator";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [step1Data, setStep1Data] = useState<RegistrationStep1 | null>(null);
  const [step2Data, setStep2Data] = useState<RegistrationStep2 | null>(null);

  const form1 = useForm<RegistrationStep1>({
    resolver: zodResolver(registrationStep1Schema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
  });

  const form2 = useForm<RegistrationStep2>({
    resolver: zodResolver(registrationStep2Schema),
    defaultValues: {
      idCardNumber: "",
      address: "",
      workingHours: "",
      bankName: "",
      accountHolderName: "",
      accountNumber: "",
      preferredPaymentMethod: "",
      secondaryContactNumber: "",
    },
  });

  const onStep1Submit = (data: RegistrationStep1) => {
    setStep1Data(data);
    setCurrentStep(2);
  };

  const onStep2Submit = (data: RegistrationStep2) => {
    setStep2Data(data);
    setCurrentStep(3);
  };

  const handleCreateAccount = async () => {
    if (!step1Data || !step2Data) return;

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step1: step1Data, step2: step2Data }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to create account");
      }

      localStorage.setItem("driverId", result.driver.id);
      localStorage.setItem("driverEmail", result.driver.email);

      toast({
        title: "Success!",
        description: "Account created successfully",
      });
      setLocation("/email-verification");
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create account",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 pb-safe">
      <div className="w-full max-w-md mx-auto">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : setLocation("/")}
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        <h1 className="text-2xl font-bold text-center mb-6">Registration</h1>

        <StepIndicator currentStep={currentStep} totalSteps={3} />

        {currentStep === 1 && (
          <Form {...form1}>
            <form onSubmit={form1.handleSubmit(onStep1Submit)} className="space-y-4">
              <FormField
                control={form1.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Full Name</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-12 rounded-lg" data-testid="input-fullname" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form1.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Email address</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" className="h-12 rounded-lg" data-testid="input-email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form1.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Phone Number</FormLabel>
                    <FormControl>
                      <Input {...field} type="tel" className="h-12 rounded-lg" data-testid="input-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form1.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Password</FormLabel>
                    <FormControl>
                      <Input {...field} type="password" className="h-12 rounded-lg" data-testid="input-password" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form1.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Confirm Password</FormLabel>
                    <FormControl>
                      <Input {...field} type="password" className="h-12 rounded-lg" data-testid="input-confirm-password" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full h-12 text-base font-semibold rounded-lg" data-testid="button-next-step1">
                Next
              </Button>

              <div className="text-center mt-4">
                <span className="text-sm text-muted-foreground">Already have account? </span>
                <Button
                  variant="link"
                  className="text-primary p-0 h-auto text-sm font-semibold"
                  onClick={() => setLocation("/login")}
                  data-testid="link-signin"
                >
                  Sign In
                </Button>
              </div>
            </form>
          </Form>
        )}

        {currentStep === 2 && (
          <Form {...form2}>
            <form onSubmit={form2.handleSubmit(onStep2Submit)} className="space-y-4">
              <FormField
                control={form2.control}
                name="idCardNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">ID Card Number</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-12 rounded-lg" data-testid="input-id-card" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form2.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Address</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-12 rounded-lg" data-testid="input-address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form2.control}
                name="workingHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Working hour</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g., 9:00AM-5:00PM" className="h-12 rounded-lg" data-testid="input-working-hours" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form2.control}
                name="bankName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Bank Name</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-12 rounded-lg" data-testid="input-bank-name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form2.control}
                name="accountHolderName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Account Holder Name</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-12 rounded-lg" data-testid="input-account-holder" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form2.control}
                name="accountNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Account Number</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-12 rounded-lg" data-testid="input-account-number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form2.control}
                name="preferredPaymentMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Preferred Payment Method</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g., Paypal, Bank Transfer" className="h-12 rounded-lg" data-testid="input-payment-method" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form2.control}
                name="secondaryContactNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Secondary Contact Number (Optional)</FormLabel>
                    <FormControl>
                      <Input {...field} type="tel" className="h-12 rounded-lg" data-testid="input-secondary-contact" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full h-12 text-base font-semibold rounded-lg" data-testid="button-next-step2">
                Next
              </Button>
            </form>
          </Form>
        )}

        {currentStep === 3 && step1Data && step2Data && (
          <div className="space-y-4">
            <Card className="p-4 space-y-3 border-card-border rounded-xl">
              <div className="grid grid-cols-[120px_1fr] gap-2 text-sm">
                <span className="text-muted-foreground">Name</span>
                <span className="text-foreground font-medium">{step1Data.fullName}</span>
                
                <span className="text-muted-foreground">Email Address</span>
                <span className="text-foreground font-medium break-all">{step1Data.email}</span>
                
                <span className="text-muted-foreground">Phone No.</span>
                <span className="text-foreground font-medium">{step1Data.phoneNumber}</span>
                
                <span className="text-muted-foreground">Password</span>
                <span className="text-foreground font-medium">{"•".repeat(step1Data.password.length)}</span>
                
                <span className="text-muted-foreground">ID Card Number</span>
                <span className="text-foreground font-medium">{step2Data.idCardNumber}</span>
                
                <span className="text-muted-foreground">Address</span>
                <span className="text-foreground font-medium">{step2Data.address}</span>
                
                <span className="text-muted-foreground">Working hours</span>
                <span className="text-foreground font-medium">{step2Data.workingHours}</span>
                
                <span className="text-muted-foreground">Bank Name</span>
                <span className="text-foreground font-medium">{step2Data.bankName}</span>
                
                <span className="text-muted-foreground">Account Holder</span>
                <span className="text-foreground font-medium">{step2Data.accountHolderName}</span>
                
                <span className="text-muted-foreground">Account No</span>
                <span className="text-foreground font-medium">{step2Data.accountNumber}</span>
                
                <span className="text-muted-foreground">Mobile Wallet</span>
                <span className="text-foreground font-medium">{step2Data.preferredPaymentMethod}</span>
              </div>
            </Card>

            <Button
              onClick={handleCreateAccount}
              className="w-full h-12 text-base font-semibold rounded-lg"
              data-testid="button-create-account"
            >
              Create Account
            </Button>

            <Button
              variant="outline"
              onClick={() => setCurrentStep(1)}
              className="w-full h-12 text-base font-semibold rounded-lg"
              data-testid="button-edit-details"
            >
              Edit Details
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
