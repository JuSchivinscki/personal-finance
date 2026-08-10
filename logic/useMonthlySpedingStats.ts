import { MonthlyExpenses } from "@/logic/useMonthlyExpenses";

export function useMonthlySpendingStats(expenses: MonthlyExpenses[]) {
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear().toString();

  const currentExpense = expenses.find(
    (expense) => expense.month === currentMonth && expense.year === currentYear,
  );

  const average =
    expenses.length === 0
      ? 0
      : expenses.reduce((total, expense) => total + expense.totalSpent, 0) /
        expenses.length;

  const currentTotal = currentExpense?.totalSpent ?? 0;

  const diffPercentage =
    average === 0 ? 0 : ((currentTotal - average) / average) * 100;

  return {
    average,
    currentTotal,
    diffPercentage,
    isAbove: diffPercentage >= 0,
  };
}
