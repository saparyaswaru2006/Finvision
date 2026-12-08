import { Brain, TrendingUp, Wallet, PiggyBank, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const AIInsightCard = ({ transactions = [] }) => {
  const income = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const expenses = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const savings = income - expenses;
  const savingsRate = income > 0 ? ((savings / income) * 100).toFixed(1) : 0;

  const expenseByCategory = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((acc, t) => {
      const category = t.category || "Other";
      acc[category] = (acc[category] || 0) + Number(t.amount || 0);
      return acc;
    }, {});

  const topCategoryEntry = Object.entries(expenseByCategory).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const topCategory = topCategoryEntry?.[0] || "No major category";
  const topCategoryAmount = topCategoryEntry?.[1] || 0;

  let recommendation =
    "Start adding more transactions to unlock personalized AI financial insights.";

  if (income > 0) {
    if (Number(savingsRate) >= 40) {
      recommendation =
        "Excellent savings discipline. Consider increasing your SIP or long-term investments to accelerate wealth creation.";
    } else if (Number(savingsRate) >= 20) {
      recommendation =
        "Your savings pattern is healthy. You can improve it further by reducing non-essential spending and increasing monthly investments.";
    } else {
      recommendation =
        "Your savings rate is on the lower side. Focus on reducing avoidable expenses and strengthening your monthly budget plan.";
    }
  }

  return (
    <Card className="overflow-hidden border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white shadow-2xl">
      <CardHeader className="border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-500/15 p-3 border border-blue-400/20">
            <Brain className="h-6 w-6 text-blue-400" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold tracking-tight">
              AI Financial Insights
            </CardTitle>
            <p className="text-sm text-slate-300 mt-1">
              Smart analysis of your recent financial activity
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-2 text-slate-300">
              <Wallet className="h-4 w-4 text-green-400" />
              <span className="text-sm">Income</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(income)}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-2 text-slate-300">
              <TrendingUp className="h-4 w-4 text-red-400" />
              <span className="text-sm">Expenses</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(expenses)}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-2 text-slate-300">
              <PiggyBank className="h-4 w-4 text-emerald-400" />
              <span className="text-sm">Net Savings</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(savings)}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 mb-2 text-slate-300">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <span className="text-sm">Savings Rate</span>
            </div>
            <p className="text-2xl font-bold">{savingsRate}%</p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold mb-3">Monthly Analysis</h3>
            <p className="text-sm leading-7 text-slate-300">
              {expenses > 0 ? (
                <>
                  Your top spending category is{" "}
                  <span className="font-semibold text-white">{topCategory}</span>{" "}
                  with a total expense of{" "}
                  <span className="font-semibold text-white">
                    {formatCurrency(topCategoryAmount)}
                  </span>
                  . Your current financial activity shows{" "}
                  <span className="font-semibold text-white">
                    {formatCurrency(income)}
                  </span>{" "}
                  in income and{" "}
                  <span className="font-semibold text-white">
                    {formatCurrency(expenses)}
                  </span>{" "}
                  in expenses, leaving you with{" "}
                  <span className="font-semibold text-white">
                    {formatCurrency(savings)}
                  </span>{" "}
                  as net savings.
                </>
              ) : (
                <>
                  Once you add expense transactions, AI insights will identify
                  your top spending category and summarize your monthly behavior.
                </>
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">
            <h3 className="text-lg font-semibold mb-3 text-blue-300">
              AI Recommendation
            </h3>
            <p className="text-sm leading-7 text-slate-200">
              {recommendation}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIInsightCard;