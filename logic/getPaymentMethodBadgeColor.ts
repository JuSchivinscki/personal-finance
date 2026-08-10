type BadgeColor = "success" | "warning" | "error" | "gray";

export function getPaymentMethodBadgeColor(method: string): BadgeColor {
  switch (method) {
    case "Credit Card":
      return "success";
    case "Debit Card":
      return "warning";
    case "Cash":
      return "error";
    default:
      return "gray";
  }
}
