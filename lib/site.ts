/**
 * Central site configuration — contact details, WhatsApp number, metadata.
 * Contact details match the Saahvik business card.
 */

export const site = {
  name: 'Saahvik',
  tagline: 'Websites, Apps & Software in Sikar',
  description:
    'Saahvik builds websites, mobile apps, Google Maps listings, booking automation and custom software for businesses in Sikar and beyond. 7-day risk-free trial: see your website before you pay.',
  founder: 'Mayank Jangid',
  founderTitle: 'Founder',
  email: 'saahvik2026@gmail.com',
  hours: 'Mon–Sat, 10 AM – 8 PM',
  location: 'Sikar, Rajasthan · Working online',
  website: 'www.saahvik.com',
  phoneDisplay: '+91 95303 01131',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919530301131',
} as const;

export function formatINR(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

/** Build a wa.me deep link with a prefilled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function templateEnquiryMessage(
  template: { number: number; name: string; price: number },
  tierName: string,
): string {
  return `Hi Saahvik! I'm interested in Template #${template.number} — "${template.name}" (${tierName} tier, ${formatINR(template.price)}). Please share more details.`;
}
