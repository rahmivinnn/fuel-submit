import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Smartphone } from "lucide-react";
import { SiPaypal, SiApplepay } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import type { Transaction } from "@shared/schema";

export default function Wallet() {
  const { toast } = useToast();
  const [amount, setAmount] = useState("100.00");
  const [selectedPayment, setSelectedPayment] = useState<string>("paypal");

  const balance = 7284.00;
  const cardNumber = "5000 0000 0000 0000";
  const expiryDate = "10/28";
  const cvv = "123";
  const bankName = "BANK NAME";

  // Mock transactions
  const transactions: Transaction[] = [
    {
      id: "1",
      driverId: "driver1",
      type: "withdrawal",
      amount: "100.00",
      status: "completed",
      date: "25 Feb 2023",
      time: "11:30 AM",
      createdAt: new Date(),
    },
    {
      id: "2",
      driverId: "driver1",
      type: "cash_received",
      amount: "100.00",
      status: "confirmed",
      date: "25 Feb 2023",
      time: "11:30 AM",
      createdAt: new Date(),
    },
    {
      id: "3",
      driverId: "driver1",
      type: "withdrawal",
      amount: "100.00",
      status: "completed",
      date: "25 Feb 2023",
      time: "11:30 AM",
      createdAt: new Date(),
    },
    {
      id: "4",
      driverId: "driver1",
      type: "cash_received",
      amount: "100.00",
      status: "completed",
      date: "25 Feb 2023",
      time: "11:30 AM",
      createdAt: new Date(),
    },
    {
      id: "5",
      driverId: "driver1",
      type: "cash_received",
      amount: "100.00",
      status: "confirmed",
      date: "25 Feb 2023",
      time: "11:30 AM",
      createdAt: new Date(),
    },
  ];

  const quickAmounts = ["100.00", "300.00", "500.00"];

  const handleWithdraw = () => {
    toast({
      title: "Withdrawal initiated",
      description: `$${amount} withdrawal request submitted`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-[hsl(var(--completed))] text-[hsl(var(--completed-foreground))]";
      case "confirmed":
        return "bg-[hsl(var(--active))] text-[hsl(var(--active-foreground))]";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="p-4 space-y-6">
        <h1 className="text-2xl font-bold text-foreground">My Wallet</h1>

        {/* Card */}
        <Card className="relative overflow-hidden p-6 rounded-2xl border-0 bg-gradient-to-br from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]">
          <div className="space-y-4 text-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm opacity-90">{bankName}</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-90">Available Balance</p>
                <p className="text-2xl font-bold mt-1">$ {balance.toFixed(2)}</p>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xl tracking-wider font-mono">{cardNumber}</p>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div>
                <p className="opacity-75">Expire {expiryDate}</p>
              </div>
              <div>
                <p className="opacity-75">CVV Code {cvv}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Withdraw Section */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Set Amount</h3>
            <p className="text-sm text-muted-foreground">Enter an amount to Withdraw</p>
          </div>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-foreground">
              $
            </span>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="h-16 pl-10 text-2xl font-bold text-center rounded-lg"
              data-testid="input-amount"
            />
          </div>

          <div className="flex gap-3">
            {quickAmounts.map((quickAmount) => (
              <Button
                key={quickAmount}
                variant="outline"
                onClick={() => setAmount(quickAmount)}
                className="flex-1 h-10 rounded-full font-semibold"
                data-testid={`button-amount-${quickAmount}`}
              >
                ${quickAmount}
              </Button>
            ))}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Withdraw to</h3>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setSelectedPayment("paypal")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all hover-elevate ${
                  selectedPayment === "paypal"
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                data-testid="button-payment-paypal"
              >
                <SiPaypal className="w-8 h-8 text-[#0070BA]" />
                <span className="text-xs font-medium">Paypal</span>
              </button>

              <button
                onClick={() => setSelectedPayment("credit-card")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all hover-elevate ${
                  selectedPayment === "credit-card"
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                data-testid="button-payment-card"
              >
                <CreditCard className="w-8 h-8 text-foreground" />
                <span className="text-xs font-medium">Credit card</span>
              </button>

              <button
                onClick={() => setSelectedPayment("apple-pay")}
                className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all hover-elevate ${
                  selectedPayment === "apple-pay"
                    ? "border-primary bg-primary/5"
                    : "border-border"
                }`}
                data-testid="button-payment-apple"
              >
                <SiApplepay className="w-8 h-8 text-foreground" />
                <span className="text-xs font-medium">Apple Pay</span>
              </button>
            </div>
          </div>

          <Button
            onClick={handleWithdraw}
            className="w-full h-12 text-base font-semibold rounded-lg"
            data-testid="button-withdraw"
          >
            Withdraw Now
          </Button>
        </div>

        {/* Transaction History */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Transaction history</h3>
            <Button
              variant="link"
              className="text-primary p-0 h-auto"
              data-testid="link-see-all-transactions"
            >
              See all
            </Button>
          </div>

          <div className="space-y-3">
            {transactions.map((transaction) => (
              <Card key={transaction.id} className="p-4 border-card-border rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="text-base font-semibold text-foreground capitalize">
                      {transaction.type.replace("_", " ")}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {transaction.date} {transaction.time}
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    <p className="text-base font-bold text-foreground">
                      ${parseFloat(transaction.amount).toFixed(2)}
                    </p>
                    <Badge className={`rounded-full px-3 py-0.5 text-xs capitalize ${getStatusColor(transaction.status)}`}>
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
