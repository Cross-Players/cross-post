import { ReactNode } from 'react';

export const legalEntity = {
  name: 'Cross Tech & Edu',
  email: 'support@crosstechedu.com',
};

const labels = {
  en: {
    lastUpdated: 'Last updated: December 8, 2026',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    query: '',
    switchLabel: 'Tiếng Việt',
    switchQuery: '?lang=vi',
  },
  vi: {
    lastUpdated: 'Cập nhật lần cuối: 08/12/2026',
    terms: 'Điều khoản dịch vụ',
    privacy: 'Chính sách bảo mật',
    query: '?lang=vi',
    switchLabel: 'English',
    switchQuery: '',
  },
};

export const LegalSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className="flex flex-col gap-[12px]">
    <h2 className="text-[20px] font-[600]">{title}</h2>
    {children}
  </section>
);

export const LegalList = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc ps-[20px] flex flex-col gap-[8px]">
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);

export const LegalPageComponent = ({
  path,
  language,
  title,
  children,
}: {
  path: '/terms' | '/privacy';
  language: keyof typeof labels;
  title: string;
  children: ReactNode;
}) => {
  const label = labels[language];

  return (
    // lbox keeps the text left-to-right for rtl languages
    <div
      lang={language}
      className="lbox bg-newBgColor min-h-screen w-full text-newTextColor"
    >
      <main className="w-full max-w-[800px] mx-auto px-[20px] py-[48px] flex flex-col gap-[32px] text-[15px] leading-[1.7]">
        <header className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-[700]">{title}</h1>
          <div className="text-[13px] opacity-70">{label.lastUpdated}</div>
        </header>
        {children}
        <footer className="flex flex-wrap gap-[16px] text-[13px]">
          <a href={`/terms${label.query}`} className="underline">
            {label.terms}
          </a>
          <a href={`/privacy${label.query}`} className="underline">
            {label.privacy}
          </a>
          <a href={`${path}${label.switchQuery}`} className="underline">
            {label.switchLabel}
          </a>
        </footer>
      </main>
    </div>
  );
};
