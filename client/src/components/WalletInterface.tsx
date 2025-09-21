import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SecurityShield } from "./SecurityShield";
import { 
  Wallet, 
  Send, 
  ArrowDownLeft, 
  Eye, 
  EyeOff,
  Copy,
  Fingerprint,
  Shield
} from "lucide-react";

interface Asset {
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  change24h: number;
  network: string;
}

interface WalletInterfaceProps {
  address?: string;
  assets?: Asset[];
  totalBalance?: number;
  securityLevel?: "high" | "medium" | "low";
}

export function WalletInterface({ 
  address = "0x742d35Cc6634C0532925a3b8D",
  totalBalance = 12847.32,
  securityLevel = "high",
  assets = [
    { symbol: "ETH", name: "Ethereum", balance: 2.45, usdValue: 4234.56, change24h: 2.3, network: "Ethereum" },
    { symbol: "BTC", name: "Bitcoin", balance: 0.156, usdValue: 6789.12, change24h: -1.2, network: "Bitcoin" },
    { symbol: "USDC", name: "USD Coin", balance: 1823.64, usdValue: 1823.64, change24h: 0.0, network: "Polygon" }
  ]
}: WalletInterfaceProps) {
  const [showBalance, setShowBalance] = useState(true);
  const [showAddress, setShowAddress] = useState(false);
  const [sendAmount, setSendAmount] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    console.log("Address copied to clipboard");
  };

  const formatAddress = (addr: string) => {
    return showAddress ? addr : `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleSend = () => {
    console.log("Send transaction:", { amount: sendAmount, recipient: recipientAddress });
  };

  return (
    <div className="space-y-6" data-testid="wallet-interface">
      {/* Wallet Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Wallet size={20} />
              Secure Wallet
            </CardTitle>
            <div className="flex items-center gap-2">
              <SecurityShield level={securityLevel} showLabel />
              <Button size="icon" variant="outline" onClick={copyAddress} data-testid="button-copy-address">
                <Copy size={16} />
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Address:</span>
              <code className="text-sm font-mono">{formatAddress(address)}</code>
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-4 w-4"
                onClick={() => setShowAddress(!showAddress)}
                data-testid="button-toggle-address"
              >
                {showAddress ? <EyeOff size={12} /> : <Eye size={12} />}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-3xl font-bold" data-testid="total-balance">
                  {showBalance ? `$${totalBalance.toLocaleString()}` : "••••••"}
                </span>
                <Button 
                  size="icon" 
                  variant="ghost"
                  onClick={() => setShowBalance(!showBalance)}
                  data-testid="button-toggle-balance"
                >
                  {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">Total Portfolio Value</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="gap-2" data-testid="button-receive">
                <ArrowDownLeft size={16} />
                Receive
              </Button>
              <Button size="sm" variant="outline" className="gap-2" data-testid="button-send">
                <Send size={16} />
                Send
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Asset List */}
      <Card>
        <CardHeader>
          <CardTitle>Assets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assets.map((asset, index) => (
              <div 
                key={asset.symbol}
                className="flex items-center justify-between p-3 rounded-lg border hover-elevate"
                data-testid={`asset-${asset.symbol}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="font-bold text-sm">{asset.symbol}</span>
                  </div>
                  <div>
                    <h4 className="font-medium">{asset.name}</h4>
                    <p className="text-sm text-muted-foreground">{asset.network}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold" data-testid={`asset-balance-${asset.symbol}`}>
                    {asset.balance} {asset.symbol}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      ${asset.usdValue.toFixed(2)}
                    </span>
                    <Badge 
                      variant={asset.change24h >= 0 ? "default" : "destructive"}
                      className="text-xs"
                    >
                      {asset.change24h >= 0 ? "+" : ""}{asset.change24h}%
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Send */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send size={20} />
            Quick Send
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={sendAmount}
                onChange={(e) => setSendAmount(e.target.value)}
                data-testid="input-send-amount"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="asset">Asset</Label>
              <select className="w-full px-3 py-2 border border-input rounded-md bg-background">
                {assets.map(asset => (
                  <option key={asset.symbol} value={asset.symbol}>
                    {asset.symbol}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="recipient">Recipient Address</Label>
            <Input
              id="recipient"
              placeholder="Enter wallet address or ENS name"
              value={recipientAddress}
              onChange={(e) => setRecipientAddress(e.target.value)}
              data-testid="input-recipient-address"
            />
          </div>
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield size={16} />
              <span>Biometric confirmation required</span>
            </div>
            <Button 
              onClick={handleSend}
              disabled={!sendAmount || !recipientAddress}
              className="gap-2"
              data-testid="button-confirm-send"
            >
              <Fingerprint size={16} />
              Confirm Send
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}