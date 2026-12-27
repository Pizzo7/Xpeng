/** Phone number safe for a tel: link (digits and a leading +, no spaces) */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
