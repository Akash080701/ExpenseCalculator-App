import { useState } from "react";

const TIP_OPTIONS = [5, 10, 20, 50];

function calculateBill(billAmount, tipPercentage, peopleCount, budgetLimit) {
  if (billAmount <= 0 || peopleCount <= 0) {
    return { error: "No bill amount or people count provided" };
  }

  const tipAmount = (billAmount * tipPercentage) / 100;
  const totalAmount = billAmount + tipAmount;
  const amountPerPerson = totalAmount / peopleCount;
  const isWithinBudget = amountPerPerson <= budgetLimit;

  return {
    error: null,
    billAmount,
    tipPercentage,
    tipAmount,
    totalAmount,
    amountPerPerson,
    isWithinBudget,
  };
}

export default function BillCalculator() {
  const [billAmount, setBillAmount] = useState("100");
  const [tipPercentage, setTipPercentage] = useState("10");
  const [peopleCount, setPeopleCount] = useState("10");
  const [budgetLimit, setBudgetLimit] = useState("1000");

  const result = calculateBill(
    Number(billAmount),
    Number(tipPercentage) || 0,
    Number(peopleCount),
    Number(budgetLimit) || 0
  );

  const handleReset = () => {
    setBillAmount("");
    setTipPercentage("");
    setPeopleCount("");
    setBudgetLimit("");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Bill Split & Tip Calculator
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Split bills, calculate tips, and check your per-person budget.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
          >
            Reset
          </button>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="billAmount"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Bill Amount (₹)
            </label>
            <input
              id="billAmount"
              type="number"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              placeholder="e.g. 10000"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="tipPercentage"
              className="block text-sm font-medium text-slate-700 mb-1"
            >
              Tip Percentage (%)
            </label>
            <div className="grid grid-cols-4 gap-2 mb-2">
              {TIP_OPTIONS.map((tip) => (
                <button
                  key={tip}
                  type="button"
                  onClick={() => setTipPercentage(String(tip))}
                  className={`py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                    Number(tipPercentage) === tip
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tip}%
                </button>
              ))}
            </div>
            <input
              id="tipPercentage"
              type="number"
              min="0"
              value={tipPercentage}
              onChange={(e) => setTipPercentage(e.target.value)}
              placeholder="Custom tip %"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="peopleCount"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Number of People
              </label>
              <input
                id="peopleCount"
                type="number"
                value={peopleCount}
                onChange={(e) => setPeopleCount(e.target.value)}
                placeholder="e.g. 4"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="budgetLimit"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Budget Limit / Person (₹)
              </label>
              <input
                id="budgetLimit"
                type="number"
                min="0"
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(e.target.value)}
                placeholder="e.g. 2000"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Output */}
        {result.error ? (
          <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-red-700 text-sm font-medium">
            {result.error}
          </div>
        ) : (
          <div className="rounded-xl bg-slate-900 text-white p-5 space-y-3">
            <div className="flex justify-between text-sm text-slate-300">
              <span>Bill</span>
              <span>₹{result.billAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-300">
              <span>Tip ({result.tipPercentage}%)</span>
              <span>₹{result.tipAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold border-t border-slate-700 pt-3">
              <span>Total</span>
              <span>₹{result.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-slate-300 text-sm">Amount per person</span>
              <span className="text-2xl font-bold text-indigo-400">
                ₹{result.amountPerPerson.toFixed(2)}
              </span>
            </div>

            <div
              className={`mt-2 rounded-lg px-3.5 py-2 text-sm font-medium flex justify-between items-center ${
                result.isWithinBudget
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-rose-500/20 text-rose-300"
              }`}
            >
              <span>Within budget</span>
              <span className="font-bold">
                {result.isWithinBudget ? "Yes" : "No"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}