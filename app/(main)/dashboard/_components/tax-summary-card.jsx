"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatINR } from "@/lib/currency";
import { estimateIndiaIncomeTax } from "@/lib/tax/india";
import { estimateIndiaIncomeTaxOld } from "@/lib/tax/oldIndia";

// India Financial Year: Apr 1 -> Mar 31
function getIndiaFYRange(now = new Date()) {
  const month = now.getMonth(); // 0=Jan ... 11=Dec
  const year = now.getFullYear();

  const fyStartYear = month >= 3 ? year : year - 1; // if Apr or later -> current year FY start
  const start = new Date(fyStartYear, 3, 1, 0, 0, 0); // Apr 1
  const end = new Date(fyStartYear + 1, 2, 31, 23, 59, 59); // Mar 31

  return { start, end, label: `FY ${fyStartYear}-${String(fyStartYear + 1).slice(-2)}` };
}

export default function TaxSummaryCard({ transactions = [] }) {
  const data = useMemo(() => {
    const { start, end, label } = getIndiaFYRange();

    const inFY = (t) => {
      const d = new Date(t?.date);
      return d >= start && d <= end;
    };

    const isIncome = (t) => String(t?.type).toLowerCase() === "income";
    const isExpense = (t) => String(t?.type).toLowerCase() === "expense";

    const fyTx = transactions.filter(inFY);

    const totalIncome = fyTx
      .filter(isIncome)
      .reduce((sum, t) => sum + Number(t?.amount || 0), 0);

    const totalExpense = fyTx
      .filter(isExpense)
      .reduce((sum, t) => sum + Number(t?.amount || 0), 0);

    // NOTE: For demo we estimate tax on "income". (Real tax = taxable income after deductions etc.)
    const taxNew = estimateIndiaIncomeTax(totalIncome);
    const taxOld = estimateIndiaIncomeTaxOld(totalIncome);

    const bestRegime = taxNew <= taxOld ? "New" : "Old";
    const savings = Math.abs(taxNew - taxOld);

    return {
      label,
      totalIncome,
      totalExpense,
      net: totalIncome - totalExpense,
      taxNew,
      taxOld,
      bestRegime,
      savings,
    };
  }, [transactions]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <div>
          <CardTitle>Tax Summary</CardTitle>
          <p className="text-sm text-muted-foreground">{data.label}</p>
        </div>

        <Link href="/tax-estimator">
          <Button variant="outline">Open Estimator</Button>
        </Link>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-md border p-3">
            <p className="text-xs text-muted-foreground">FY Income</p>
            <p className="text-lg font-bold">{formatINR(data.totalIncome)}</p>
          </div>

          <div className="rounded-md border p-3">
            <p className="text-xs text-muted-foreground">FY Expenses</p>
            <p className="text-lg font-bold">{formatINR(data.totalExpense)}</p>
          </div>

          <div className="rounded-md border p-3">
            <p className="text-xs text-muted-foreground">Net</p>
            <p className="text-lg font-bold">{formatINR(data.net)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-md border p-3">
            <p className="text-xs text-muted-foreground">Est. Tax (New Regime)</p>
            <p className="text-lg font-bold">{formatINR(data.taxNew)}</p>
          </div>

          <div className="rounded-md border p-3">
            <p className="text-xs text-muted-foreground">Est. Tax (Old Regime)</p>
            <p className="text-lg font-bold">{formatINR(data.taxOld)}</p>
          </div>
        </div>

        <div className="rounded-md border p-3">
          <p className="text-sm">
            Better option (lower tax): <span className="font-bold">{data.bestRegime} Regime</span>
            {data.savings > 0 ? (
              <>
                {" "}
                • You save about <span className="font-bold">{formatINR(data.savings)}</span>
              </>
            ) : null}
          </p>

          <p className="text-xs text-muted-foreground mt-1">
            Demo estimate: calculated on total income; real tax depends on deductions, exemptions, cess, surcharge, etc.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}