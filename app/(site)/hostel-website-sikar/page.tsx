import type { Metadata } from 'next';
import NichePage from '@/components/landing/NichePage';

export const metadata: Metadata = {
  title: 'Website for Hostels and PGs in Sikar',
  description:
    'Websites for hostels and PGs in Sikar: rooms, photos, mess, fees and WhatsApp enquiries, plus your Google Maps listing. See a free preview in 7 days before you pay.',
  alternates: { canonical: '/hostel-website-sikar' },
};

export default function HostelWebsitePage() {
  return (
    <NichePage
      kicker="Hostels & PGs · Sikar"
      title={<>A website for your hostel or PG in Sikar, <em>built before you pay</em>.</>}
      intro="Students and parents coming to Sikar for coaching look up hostels on their phones before they visit. A clear website and Google Maps listing helps them choose you, and sends their questions straight to your WhatsApp."
      waMessage="Hi Saahvik, I run a hostel/PG in Sikar and want to see a free website preview."
      problemsTitle="Parents decide from their phone"
      problems={[
        'Families compare several hostels online before they travel to Sikar.',
        'Without photos of rooms, mess and location, they call someone else first.',
        'An old business.site link or a listing with no photos looks closed.',
        'Room enquiries get lost when they come by phone at odd hours.',
      ]}
      featuresTitle="Everything a hostel website needs"
      features={[
        ['Rooms and photos', 'Room types, sharing options, photo gallery and hostel wings for boys and girls.'],
        ['Mess and facilities', 'Food menu, Wi-Fi, study room, laundry, security and warden details.'],
        ['WhatsApp enquiries', 'A WhatsApp button on every page, so parents message you directly.'],
        ['Location and directions', 'Map, distance to nearby coaching institutes and a one-tap directions button.'],
        ['Google Maps listing', 'We set up or fix your Google Business Profile so you show up in nearby searches.'],
        ['Hostel software (optional)', 'Fees, rooms, reminders and reports, like the system we built for Madhuvan Hostels.'],
      ]}
      priceNote="Simple hostel websites start from ₹2,999+. Google listing setup starts from ₹999+. You get one fixed price after a short chat."
      faqs={[
        ['Which hostels have you worked with?', 'Sunrise Hostels (website) and Madhuvan Hostels (hostel management software), both in Sikar.'],
        ['Do I pay anything before the preview?', 'No. We build a preview first. You pay a deposit only after you have seen and approved it.'],
        ['Can I change room prices and photos myself?', 'Yes. We can add a simple admin panel, or make the changes for you on WhatsApp.'],
        ['Do you also do PGs and girls hostels?', 'Yes. The same website works for PGs, girls and boys hostels, and multi-branch hostels.'],
      ]}
    />
  );
}
