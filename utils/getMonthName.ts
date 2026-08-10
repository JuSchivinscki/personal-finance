import { months } from "@/data/months";

export function getMonthName(monthNumber?: number): string {
  return months.find((month) => month.value === monthNumber)?.label ?? "";
}
