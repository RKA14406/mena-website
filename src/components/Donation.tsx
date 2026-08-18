import { ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DonationProps {
  isArabic: boolean;
}

export default function Donation({ isArabic }: DonationProps) {
  return (
    <section id="donate" className="section-block section-rule donation-section">
      <div className="site-container donation-panel overflow-hidden bg-space-deep">
        <div className="grid items-stretch lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-7 sm:p-10 lg:p-14">
            <HeartHandshake className="mb-7 h-9 w-9 text-brand-teal" aria-hidden="true" />
            <span className="section-index">{isArabic ? '08 · الدعم' : '08 · Support'}</span>
            <h2 className="mt-5 max-w-2xl text-balance font-display text-4xl font-semibold uppercase leading-[0.94] tracking-tight text-white sm:text-6xl">
              {isArabic ? 'ساعدنا على بناء الفرصة هنا' : 'Help us build the opportunity here'}
            </h2>
            <p className="mt-6 max-w-2xl text-pretty font-sans text-sm leading-7 text-neutral-300 sm:text-base">
              {isArabic
                ? 'يدعم تبرعك بعثات محاكاة المريخ والتدريب العملي وفرص العلوم والتكنولوجيا والهندسة والرياضيات للشباب في المنطقة.'
                : 'Your donation supports analog Mars missions, hands-on training, and practical STEM opportunities for young people across the region.'}
            </p>
            <Link to="/donate" className="mission-button mt-8">
              {isArabic ? 'استكشف طرق الدعم' : 'Explore ways to support'}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative min-h-[330px] overflow-hidden lg:min-h-full">
            <img
              src="/images/events/analog-mission-2025/analog-habitat-group.jpg"
              alt={isArabic ? 'مشاركون أمام موئل بعثة المحاكاة في وادي رم' : 'Participants outside the analog mission habitat in Wadi Rum'}
              width="1080"
              height="1350"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-space-deep via-space-deep/20 to-transparent lg:bg-gradient-to-r" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 z-10 p-7 sm:p-10">
              <div className="inline-flex max-w-sm items-start gap-3 rounded-lg border border-white/15 bg-space-deep/85 p-4 text-white backdrop-blur-md">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" aria-hidden="true" />
                <p className="text-xs leading-6 text-neutral-200">
                  {isArabic
                    ? 'يتم الدفع بأمان عبر PayPal. لا يجمع هذا الموقع بيانات بطاقتك.'
                    : 'Payment is completed securely on PayPal. This site does not collect your card details.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
