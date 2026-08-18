interface AdvisoryProps {
  isArabic: boolean;
}

export default function Advisory({ isArabic }: AdvisoryProps) {
  return (
    <section id="advisors" className="section-block section-rule">
      <div className="site-container pending-record">
        <div>
          <span className="section-index">{isArabic ? '06 · المجلس العلمي' : '06 · Scientific board'}</span>
          <h2 className="mt-5 font-display text-4xl font-semibold uppercase leading-none text-[var(--page-ink)] sm:text-6xl">
            {isArabic ? 'السجل قيد التأكيد' : 'Record pending confirmation'}
          </h2>
        </div>
        <p>
          {isArabic
            ? 'سيتم الإعلان عن أعضاء الهيئة الاستشارية العلمية بعد تأكيد معلوماتهم الرسمية. لا ننشر أسماء أو صوراً غير موثّقة.'
            : 'Scientific Advisory Board members will be published once their official information is confirmed. We do not publish unverified names or portraits.'}
        </p>
      </div>
    </section>
  );
}
