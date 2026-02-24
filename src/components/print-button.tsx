"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import { useState, useEffect } from "react";

export function PrintButton() {
  const [showPrintOverlay, setShowPrintOverlay] = useState(false);

  useEffect(() => {
    const beforePrint = () => {
      setShowPrintOverlay(true);
    };

    const afterPrint = () => {
      setShowPrintOverlay(false);
    };

    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);

    return () => {
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  const handlePrint = () => {
    setShowPrintOverlay(true);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <>
      {showPrintOverlay && (
        <div className="fixed inset-0 bg-zinc-950 z-50 print:hidden" />
      )}
      <Button onClick={handlePrint} className="print:hidden">
        <Printer className="mr-2 h-4 w-4" />
        Imprimir
      </Button>
    </>
  );
}
