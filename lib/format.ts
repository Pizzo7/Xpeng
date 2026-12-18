/** Format Ghana Cedi amounts as GH₵ 000,000 */
export function formatGhs(amount: number): string {
  const formatted = new Intl.NumberFormat("en-GH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

  return `GH₵ ${formatted}`;
}

/** Phone number safe for a tel: link (digits and a leading +, no spaces) */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
