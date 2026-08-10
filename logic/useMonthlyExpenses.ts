import { useEffect, useState } from "react";

export interface MonthlyExpenses {
  month: number;
  year: string;
  totalSpent: number;
  id: string;
}

export function useMonthlyExpenses() {
  const [expensesList, setExpensesList] = useState<MonthlyExpenses[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedExpenses = localStorage.getItem("monthlyExpenses");
    if (savedExpenses) {
      setExpensesList(JSON.parse(savedExpenses));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem("monthlyExpenses", JSON.stringify(expensesList));
  }, [expensesList, isLoaded]);

  const addExpense = (month: number, totalSpent: number) => {
    const newExpense: MonthlyExpenses = {
      month,
      year: new Date().getFullYear().toString(),
      totalSpent,
      id: crypto.randomUUID(),
    };
    setExpensesList((previousExpenses) => [...previousExpenses, newExpense]);
  };

  const deleteExpense = (id: string) => {
    setExpensesList((previousExpenses) =>
      previousExpenses.filter((expense) => expense.id !== id),
    );
  };

  const totalMonthlySpent = expensesList.reduce(
    (total, expense) => total + expense.totalSpent,
    0,
  );

  const averageSpent =
    expensesList.length === 0 ? 0 : totalMonthlySpent / expensesList.length;

  const highestMonth =
    expensesList.length === 0
      ? null
      : expensesList.reduce((highest, current) =>
          current.totalSpent > highest.totalSpent ? current : highest,
        );

  const lowestMonth =
    expensesList.length === 0
      ? null
      : expensesList.reduce((lowest, current) =>
          current.totalSpent < lowest.totalSpent ? current : lowest,
        );

  return {
    expensesList,
    addExpense,
    deleteExpense,
    totalMonthlySpent,
    averageSpent,
    highestMonth,
    lowestMonth,
  };
}
