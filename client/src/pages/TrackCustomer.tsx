import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, User } from "lucide-react";
import { useLocation, useRoute } from "wouter";

export default function TrackCustomer() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/track-customer/:id");

  // Mock data
  const order = {
    orderNumber: "Order #1",
    customerName: "Cristopert Dastin",
    customerLocation: "Tennessee",
    pickupLocation: "Abc Station-Tennessee",
    dropoffLocation: "Abc-Tennessee",
    deliveryTime: "Before 8:30 PM",
    orderDate: "25/03/2025",
    orderType: "Fuel delivery",
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 z-10 bg-card border-b border-card-border p-4 flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/dashboard")}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-bold">Track Customer</h1>
      </div>

      <div className="relative">
        {/* Map placeholder */}
        <div className="h-[60vh] bg-muted relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto" />
              <p className="text-sm text-muted-foreground">Map View</p>
            </div>
          </div>

          {/* Customer marker indicator */}
          <div className="absolute top-20 right-8 bg-card rounded-lg p-2 shadow-lg border border-card-border">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xs font-medium">Customer</span>
            </div>
          </div>

          {/* Driver marker indicator */}
          <div className="absolute bottom-32 left-8 bg-card rounded-lg p-2 shadow-lg border border-card-border">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[hsl(var(--active))] rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-[hsl(var(--active-foreground))]" />
              </div>
              <span className="text-xs font-medium">Me</span>
            </div>
          </div>
        </div>

        {/* Floating info card */}
        <Card className="absolute bottom-0 left-0 right-0 rounded-t-2xl border-t border-card-border p-6 space-y-4 shadow-lg">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-foreground">{order.customerName}</h3>
              <p className="text-sm text-muted-foreground">{order.customerLocation}</p>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Your Delivery Time</span>
              <span className="text-sm font-semibold text-primary">{order.deliveryTime}</span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-border">
            <h4 className="text-sm font-semibold text-foreground">Order</h4>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pickup</span>
                <span className="text-foreground font-medium text-right">{order.pickupLocation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Drop Off</span>
                <span className="text-foreground font-medium text-right">{order.dropoffLocation}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
