import { cookies } from 'next/headers';
import i18next from './i18next';
import { cookieName, fallbackLng, languages } from './i18n.config';

// server components render with the language of the request (its language
// cookie), not with whatever the shared i18next instance resolved last
export async function getT(ns?: string, options?: any) {
  if (ns && !i18next.hasLoadedNamespace(ns)) {
    await i18next.loadNamespaces(ns);
  }
  const cookieLanguage = (await cookies()).get(cookieName)?.value;
  const language =
    cookieLanguage && languages.includes(cookieLanguage)
      ? cookieLanguage
      : fallbackLng;
  return i18next.getFixedT(
    language,
    Array.isArray(ns) ? ns[0] : ns,
    options?.keyPrefix
  );
}
