export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString();
}

export function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
