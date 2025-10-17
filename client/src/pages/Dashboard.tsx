import { useEffect } from "react";
import { useLocation } from "wouter";
import { BottomNav } from "@/components/BottomNav";
import { OrderCard } from "@/components/OrderCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useOrders, useAcceptOrder, useCancelOrder } from "@/hooks/useOrders";
import { useDriver } from "@/hooks/useDriver";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Persist Google OAuth callback params into localStorage if present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const driverIdParam = params.get("driverId");
    const emailParam = params.get("email");
    if (driverIdParam && emailParam) {
      localStorage.setItem("driverId", driverIdParam);
      localStorage.setItem("driverEmail", emailParam);
      // Clean up query params from URL
      window.history.replaceState(null, "", "/dashboard");
    }
  }, []);
  
  const driverId = localStorage.getItem("driverId") || "driver1";
  
  const { data: driver, isLoading: isLoadingDriver } = useDriver(driverId);
  const { data: pendingOrders = [], isLoading: isLoadingPending } = useOrders("pending");
  const { data: activeOrders = [], isLoading: isLoadingActive } = useOrders("active", driverId);
  
  const acceptOrderMutation = useAcceptOrder();
  const cancelOrderMutation = useCancelOrder();

  const handleAcceptOrder = async (orderId: string) => {
    try {
      await acceptOrderMutation.mutateAsync({ orderId, driverId });
      toast({
        title: "Order Accepted!",
        description: "You have accepted the order",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to accept order",
        variant: "destructive",
      });
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    try {
      await cancelOrderMutation.mutateAsync(orderId);
      toast({
        title: "Order Cancelled",
        description: "You have cancelled the order request",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to cancel order",
        variant: "destructive",
      });
    }
  };

  const handleCall = (orderId: string) => {
    toast({
      title: "Calling customer...",
    });
  };

  const handleMessage = (orderId: string) => {
    toast({
      title: "Opening messages...",
    });
  };

  const handleTrack = (orderId: string) => {
    setLocation(`/track-customer/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="p-4 space-y-6">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">Hello!</h2>
          {isLoadingDriver ? (
            <Skeleton className="h-8 w-48" />
          ) : (
            <h1 className="text-2xl font-bold text-foreground">{driver?.fullName || "Driver"}</h1>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Order Requests</h3>
            <Button
              variant="link"
              className="text-primary p-0 h-auto"
              onClick={() => setLocation("/orders")}
              data-testid="link-see-all-requests"
            >
              See all
            </Button>
          </div>

          <div className="space-y-3">
            {isLoadingPending ? (
              <>
                <Skeleton className="h-40 w-full rounded-xl" />
                <Skeleton className="h-40 w-full rounded-xl" />
              </>
            ) : pendingOrders.length > 0 ? (
              pendingOrders.slice(0, 2).map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onAccept={handleAcceptOrder}
                  onCancel={handleCancelOrder}
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No pending orders</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Current orders</h3>
            <Button
              variant="link"
              className="text-primary p-0 h-auto"
              onClick={() => setLocation("/orders")}
              data-testid="link-see-all-current"
            >
              See all
            </Button>
          </div>

          <div className="space-y-3">
            {isLoadingActive ? (
              <>
                <Skeleton className="h-40 w-full rounded-xl" />
                <Skeleton className="h-40 w-full rounded-xl" />
              </>
            ) : activeOrders.length > 0 ? (
              activeOrders.slice(0, 2).map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onCall={handleCall}
                  onMessage={handleMessage}
                  onTrack={handleTrack}
                />
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No active orders</p>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
