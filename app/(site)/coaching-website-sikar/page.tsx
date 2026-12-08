import type { Metadata } from 'next';
import NichePage from '@/components/landing/NichePage';

export const metadata: Metadata = {
  title: 'Website for Coaching Centres in Sikar',
  description:
    'Websites for coaching centres and institutes in Sikar: courses, batches, faculty, results and admission enquiries on WhatsApp. See a free preview in 7 days before you pay.',
  alternates: { canonical: '/coaching-website-sikar' },
};

export default function CoachingWebsitePage() {
  return (
    <NichePage
      kicker="Coaching centres · Sikar"
      title={<>A website for your coaching centre in Sikar, <em>built before you pay</em>.</>}
      intro="Parents and students compare coaching centres on Google before they visit. A website with your courses, batches, faculty and results, and an admission enquiry that reaches your WhatsApp, helps them choose you."
      waMessage="Hi Saahvik, I run a coaching centre in Sikar and want to see a free website preview."
      problemsTitle="Admissions start with a Google search"
      problems={[
        'Students search for NEET, JEE and other courses in Sikar and compare a few options.',
        'Without batch timings, fees and results online, they ask someone else.',
        'Admission enquiries by phone get missed during class hours.',
        'A Google listing with no photos or website looks less trusted than a nearby institute.',
      ]}
      featuresTitle="Everything a coaching website needs"
      features={[
        ['Courses and batches', 'Course details, batch timings, fees and new batch dates, easy to update.'],
        ['Faculty and results', 'Teacher profiles, toppers and selection results to build trust.'],
        ['Admission enquiries', 'An enquiry form and WhatsApp button that send every lead to your phone.'],
        ['Notices and downloads', 'Notices, timetables and study material PDFs for current students.'],
        ['Google Maps listing', 'We set up or fix your Google Business Profile so nearby students find you.'],
        ['Student software (optional)', 'Fees, attendance and reminders in one place, built for how you work.'],
      ]}
      priceNote="Simple coaching websites start from ₹2,999+. Business websites with admissions and notices start from ₹7,999+. You get one fixed price after a short chat."
      faqs={[
        ['Do I pay anything before the preview?', 'No. We build a preview first. You pay a deposit only after you have seen and approved it.'],
        ['Can my staff add notices and results?', 'Yes. We can add a simple admin panel so your staff can update the website.'],
        ['Will the website work on phones?', 'Yes. Most students open it on a phone, so we design for phones first.'],
        ['Can you also help with hostels for my students?', 'Yes. We have built a website and software for hostels in Sikar too.'],
      ]}
    />
  );
}
