import { useEffect, useState } from "react";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  price: number;
  paymentMethod: string;
  transactionType: string;
}

export function useLatestTransactions(limit = 5) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const storedTransactions = localStorage.getItem("transactions");
    if (!storedTransactions) return;

    const parsedTransactions: Transaction[] = JSON.parse(storedTransactions);
    setTransactions(parsedTransactions.slice(-limit).reverse());
  }, [limit]);

  return transactions;
}
