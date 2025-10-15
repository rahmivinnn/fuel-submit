import { useState } from "react";
import { useLocation } from "wouter";
import { BottomNav } from "@/components/BottomNav";
import { OrderCard } from "@/components/OrderCard";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Order } from "@shared/schema";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Mock data - will be replaced with actual API calls
  const [orderRequests] = useState<Order[]>([
    {
      id: "1",
      orderNumber: "Order #1",
      driverId: null,
      customerName: "John Doe",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Abc Town",
      dropoffLocation: "Shell Station- Abc Town",
      orderType: "Fuel delivery",
      status: "pending",
      orderDate: "25/03/2025",
      deliveryTime: null,
      createdAt: new Date(),
    },
    {
      id: "2",
      orderNumber: "Order #123",
      driverId: null,
      customerName: "Jane Smith",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "pending",
      orderDate: "25/03/2025",
      deliveryTime: null,
      createdAt: new Date(),
    },
  ]);

  const [currentOrders] = useState<Order[]>([
    {
      id: "3",
      orderNumber: "Order #123",
      driverId: "driver1",
      customerName: "Mike Johnson",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel",
      status: "active",
      orderDate: "25/03/2025",
      deliveryTime: "Before 8:30 PM",
      createdAt: new Date(),
    },
    {
      id: "4",
      orderNumber: "Order #124",
      driverId: "driver1",
      customerName: "Sarah Williams",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "active",
      orderDate: "25/03/2025",
      deliveryTime: "Before 9:00 PM",
      createdAt: new Date(),
    },
  ]);

  const handleAcceptOrder = (orderId: string) => {
    toast({
      title: "Order Accepted!",
      description: "You have accepted the order",
    });
  };

  const handleCancelOrder = (orderId: string) => {
    toast({
      title: "Order Cancelled",
      description: "You have cancelled the order request",
    });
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
          <h1 className="text-2xl font-bold text-foreground">Shah Hussain</h1>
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
            {orderRequests.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAccept={handleAcceptOrder}
                onCancel={handleCancelOrder}
              />
            ))}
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
            {currentOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onCall={handleCall}
                onMessage={handleMessage}
                onTrack={handleTrack}
              />
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
