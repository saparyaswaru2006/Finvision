"use client";

import { useMemo, useState } from "react";
import { estimateIndiaIncomeTax } from "@/lib/tax/india";
import { estimateIndiaIncomeTaxOld } from "@/lib/tax/oldIndia";
import { formatINR } from "@/lib/currency";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TaxEstimatorPage() {
  // ✅ STATE FIRST
  const [income, setIncome] = useState("");
  const [regime, setRegime] = useState("new");
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [advice, setAdvice] = useState("");
  const [adviceError, setAdviceError] = useState("");

  // ✅ TAX CALCULATION
  const tax = useMemo(() => {
    const num = Number(income);
    if (!num || num <= 0) return 0;

    if (regime === "new") return estimateIndiaIncomeTax(num);
    return estimateIndiaIncomeTaxOld(num);
  }, [income, regime]);

  const monthlyTax = useMemo(() => Math.round(tax / 12), [tax]);
  async function handleGetAdvice() {
  setLoadingAdvice(true);
  setAdvice("");
  setAdviceError("");

  try {
    const res = await fetch("/api/tax-advice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        income: Number(income),
        regime,
        estimatedTax: tax,
        monthlyTax,
           }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to fetch advice");

    setAdvice(data.advice);
  } catch (e) {
    setAdviceError(e.message);
  } finally {
    setLoadingAdvice(false);
  }
}

  return (
    <div className="container mx-auto px-4 py-10 space-y-6 mt-24">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-4xl font-bold">Tax Estimator</h1>

        <Button variant="outline" onClick={() => setIncome("")}>
          Reset
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>India Income Tax Calculator (Estimate)</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* ✅ REGIME SWITCH */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRegime("new")}
              className={`px-3 py-2 rounded-md text-sm border ${
                regime === "new" ? "bg-black text-white" : "bg-transparent"
              }`}
            >
              New Regime
            </button>

            <button
              type="button"
              onClick={() => setRegime("old")}
              className={`px-3 py-2 rounded-md text-sm border ${
                regime === "old" ? "bg-black text-white" : "bg-transparent"
              }`}
            >
              Old Regime
            </button>
          </div>

          {/* ✅ INCOME INPUT */}
          <div className="space-y-2">
            <p className="text-sm font-medium">Annual Income (₹)</p>

            <input
              type="number"
              placeholder="Enter your income"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* ✅ RESULTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  <div className="p-4 rounded-lg border bg-muted/30">
    <p className="text-sm text-muted-foreground">Annual Tax</p>
    <p className="text-2xl font-bold">{formatINR(tax)}</p>
  </div>

  <div className="p-4 rounded-lg border bg-muted/30">
    <p className="text-sm text-muted-foreground">Monthly Tax</p>
    <p className="text-2xl font-bold">{formatINR(monthlyTax)}</p>
  </div>
</div>
<Button
  onClick={handleGetAdvice}
  disabled={loadingAdvice || !income}
  className="w-full"
>
  {loadingAdvice ? "Analyzing your taxes..." : "Get AI Tax Advice"}
</Button>

{/* ✅ ERROR */}
{adviceError && (
  <p className="text-sm text-red-500">{adviceError}</p>
)}

{/* ✅ AI RESPONSE */}
{advice && (
   <div className="rounded-lg border p-4 bg-muted/30 whitespace-pre-wrap">
    <p className="text-sm font-medium mb-2">AI Suggestions:</p>
    <p className="text-sm">{advice}</p>
  </div>
)}

          <p className="text-xs text-muted-foreground">
            Note: This is a simplified estimate for demo purposes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}