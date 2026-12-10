import { getT } from '@gitroom/react/translation/get.translation.service.backend';

const COMPANY_URL = 'https://www.crosstechedu.com';
const COMPANY_EMAIL = 'support@crosstechedu.com';
const COMPANY_PHONE = '+84 338 305 895';

// the right side of the sign-in / sign-up pages: what Onepost is and the
// company behind it
export const OnepostIntroComponent = async () => {
  const t = await getT();

  const highlights = [
    t(
      'onepost_intro_highlight_channels',
      'Schedule posts to Facebook, Instagram, TikTok, YouTube, LinkedIn and 20+ other channels'
    ),
    t(
      'onepost_intro_highlight_calendar',
      'One visual content calendar for your whole team'
    ),
    t(
      'onepost_intro_highlight_analytics',
      'Track how every channel performs in one place'
    ),
  ];

  return (
    <div className="flex flex-col gap-[40px] w-full max-w-[640px] px-[40px]">
      <div className="flex flex-col gap-[16px]">
        <div className="text-[36px] leading-[1.25] font-[600]">
          {t(
            'onepost_intro_title',
            'Schedule and publish to every social network from one place'
          )}
        </div>
        <div className="text-[18px] text-white/70">
          {t(
            'onepost_intro_subtitle',
            'Onepost helps you plan, publish and measure your social media content.'
          )}
        </div>
      </div>
      <div className="flex flex-col gap-[16px]">
        {highlights.map((highlight) => (
          <div key={highlight} className="flex gap-[12px] items-start">
            <div className="mt-[9px] w-[8px] h-[8px] min-w-[8px] rounded-full bg-[#FC69FF]" />
            <div className="text-[18px]">{highlight}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[20px] rounded-[12px] bg-[#1A1919] p-[24px]">
        <div className="flex items-center gap-[16px]">
          <img
            src="/onepost.png"
            alt="Cross Tech Edu"
            width={56}
            height={56}
            className="rounded-[12px]"
          />
          <div className="flex flex-col gap-[4px]">
            <div className="text-[14px] text-white/60">
              {t('onepost_intro_product_of', 'A product of')}
            </div>
            <div className="text-[22px] font-[600]">Cross Tech Edu</div>
          </div>
        </div>
        <div className="text-[16px] text-white/70">
          {t(
            'onepost_intro_company_description',
            'A software company in Hanoi building web, mobile, backend and cloud products for digital transformation.'
          )}
        </div>
        <div className="flex flex-col gap-[6px] text-[15px] text-white/70">
          <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-white">
            {COMPANY_EMAIL}
          </a>
          <a
            href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`}
            className="hover:text-white"
          >
            {COMPANY_PHONE}
          </a>
        </div>
        <a
          href={COMPANY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start rounded-[8px] bg-[#612BD3] hover:bg-[#7236F1] px-[20px] py-[10px] text-[15px] font-[600]"
        >
          {t('onepost_intro_company_link', 'Learn about Cross Tech Edu')}
        </a>
      </div>
    </div>
  );
};
