type BadgeColor = "brand" | "success" | "info" | "warning" | "error" | "gray";
type BadgeEmphasis = "high" | "medium";

interface CategoryBadgeConfig {
  color: BadgeColor;
  emphasis: BadgeEmphasis;
}

const CATEGORY_BADGE_MAP: Record<string, CategoryBadgeConfig> = {
  Housing: { color: "brand", emphasis: "high" },
  Utilities: { color: "brand", emphasis: "medium" },
  Groceries: { color: "success", emphasis: "high" },
  "Dining Out": { color: "success", emphasis: "medium" },
  "Public Transit": { color: "info", emphasis: "high" },
  "Car Expenses": { color: "info", emphasis: "medium" },
  Entertainment: { color: "warning", emphasis: "high" },
  Healthcare: { color: "warning", emphasis: "medium" },
  "Personal Care": { color: "error", emphasis: "high" },
  "Investments & Savings": { color: "error", emphasis: "medium" },
  Others: { color: "gray", emphasis: "medium" },
};

export function getCategoryBadgeConfig(category: string): CategoryBadgeConfig {
  return CATEGORY_BADGE_MAP[category] ?? CATEGORY_BADGE_MAP["Others"];
}
