import { WalletInterface } from "@/components/WalletInterface";

export default function WalletPage() {
  return (
    <div className="p-6" data-testid="wallet-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Secure Wallet</h1>
        <p className="text-muted-foreground">
          Multi-chain wallet with advanced security features
        </p>
      </div>
      
      <WalletInterface />
    </div>
  );
}