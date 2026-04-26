"use client"
import { useState } from "react";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { Phone, Copy, AlertTriangle, Check } from "lucide-react";

interface WhatsAppConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sellerName: string;
  sellerPhone: string;
  itemTitle: string;
  itemPrice: string;
}

export function WhatsAppConnectModal({
  open,
  onOpenChange,
  sellerName,
  sellerPhone,
  itemTitle,
  itemPrice,
}: WhatsAppConnectModalProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const message = `Hi ${sellerName.split(" ")[0]}, I'm interested in your "${itemTitle}" listed for ${itemPrice} on Kopa Market. Is it still available?`;
  const masked = sellerPhone.replace(/(\+\d{3} \d{3}) (.*)/, "$1 *** ****");

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const openWhatsApp = () => {
    const num = sellerPhone.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl">
        <div className="flex flex-col items-center px-6 pt-8 pb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[oklch(0.72_0.18_150)] text-white shadow-md">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
            </svg>
          </div>
          <h2 className="mt-3 text-lg font-bold">Connect with {sellerName}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            You&quot;re about to contact the seller for &quot; {itemTitle}
          </p>
        </div>

        <div className="px-6 pt-4 pb-6 space-y-4">
          {/* Phone reveal */}
          <div className="flex items-center justify-between px-4 py-3 border rounded-xl border-border bg-muted/40">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Seller WhatsApp
                </div>
                <div className="font-mono text-sm font-semibold tracking-wider">
                  {revealed ? sellerPhone : masked}
                </div>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setRevealed(true)}
              disabled={revealed}
              className="h-8 text-xs rounded-lg"
            >
              {revealed ? "Revealed" : "Reveal Number"}
            </Button>
          </div>

          {/* Prefilled message */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-semibold">Prefilled Message</span>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? "Copied" : "Copy Text"}
              </button>
            </div>
            <div className="p-3 text-xs leading-relaxed border rounded-xl border-border bg-background text-muted-foreground">
              {message}
            </div>
          </div>

          {/* Safety */}
          <div className="p-3 border rounded-xl border-warning/30 bg-warning/10">
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-warning-foreground/90">
              <AlertTriangle className="h-3.5 w-3.5 text-[oklch(0.78_0.17_75)]" />
              <span className="text-[oklch(0.55_0.15_75)]">Safety First</span>
            </div>
            <ul className="mt-2 ml-4 list-disc space-y-1 text-[11px] leading-relaxed text-muted-foreground">
              <li>Always meet in safe public places like the NYSC camp or busy locations.</li>
              <li>Thoroughly inspect the item before making any payment.</li>
              <li>Never pay in advance or transfer money before meeting.</li>
            </ul>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-[1fr_auto] gap-2 pt-1">
            <Button
              onClick={openWhatsApp}
              className="h-11 rounded-xl bg-[oklch(0.72_0.18_150)] text-white hover:bg-[oklch(0.66_0.18_150)]"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 mr-1 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
              </svg>
              Open WhatsApp Web/App
            </Button>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-11 rounded-xl"
            >
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
