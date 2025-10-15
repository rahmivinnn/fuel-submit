import { useState } from "react";
import { useLocation } from "wouter";
import { BottomNav } from "@/components/BottomNav";
import { OrderCard } from "@/components/OrderCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import type { Order } from "@shared/schema";

export default function AllOrders() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Mock data - will be replaced with actual API calls
  const [newOrders] = useState<Order[]>([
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
    {
      id: "3",
      orderNumber: "Order #125",
      driverId: null,
      customerName: "Bob Wilson",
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

  const [activeOrders] = useState<Order[]>([
    {
      id: "4",
      orderNumber: "Order #123",
      driverId: "driver1",
      customerName: "Mike Johnson",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "active",
      orderDate: "25/03/2025",
      deliveryTime: "Before 8:30 PM",
      createdAt: new Date(),
    },
    {
      id: "5",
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
    {
      id: "6",
      orderNumber: "Order #126",
      driverId: "driver1",
      customerName: "Tom Davis",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "active",
      orderDate: "25/03/2025",
      deliveryTime: "Before 10:00 PM",
      createdAt: new Date(),
    },
  ]);

  const [completedOrders] = useState<Order[]>([
    {
      id: "7",
      orderNumber: "Order #123",
      driverId: "driver1",
      customerName: "Alice Brown",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "completed",
      orderDate: "25/03/2025",
      deliveryTime: null,
      createdAt: new Date(),
    },
    {
      id: "8",
      orderNumber: "Order #122",
      driverId: "driver1",
      customerName: "Chris Green",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "completed",
      orderDate: "25/03/2025",
      deliveryTime: null,
      createdAt: new Date(),
    },
    {
      id: "9",
      orderNumber: "Order #121",
      driverId: "driver1",
      customerName: "Emma White",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "completed",
      orderDate: "25/03/2025",
      deliveryTime: null,
      createdAt: new Date(),
    },
    {
      id: "10",
      orderNumber: "Order #120",
      driverId: "driver1",
      customerName: "David Black",
      customerLocation: "Tennessee",
      pickupLocation: "Shell Station- Tennessee",
      dropoffLocation: "Shell Station-Tennessee",
      orderType: "Fuel, Groceries delivery",
      status: "canceled",
      orderDate: "25/03/2025",
      deliveryTime: null,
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
      <div className="p-4">
        <h1 className="text-2xl font-bold text-foreground mb-6">All Orders</h1>

        <Tabs defaultValue="new" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="new" data-testid="tab-new">New</TabsTrigger>
            <TabsTrigger value="active" data-testid="tab-active">Active</TabsTrigger>
            <TabsTrigger value="history" data-testid="tab-history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="space-y-3 mt-0">
            {newOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAccept={handleAcceptOrder}
                onCancel={handleCancelOrder}
              />
            ))}
          </TabsContent>

          <TabsContent value="active" className="space-y-3 mt-0">
            {activeOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onCall={handleCall}
                onMessage={handleMessage}
                onTrack={handleTrack}
              />
            ))}
          </TabsContent>

          <TabsContent value="history" className="space-y-3 mt-0">
            {completedOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  );
}
