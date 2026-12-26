import type { Lang } from "./catalog";

export const origin = "https://aksienionek.tnexto.com/";
export const defaultLang: Lang = "pl";
export const languages = {
  ru: {
    name: "Русский",
    path: "ru.html",
    locale: "ru_RU",
    title: "Аксеньонок (Aksienionek) — древо семьи из Браславщины",
    description:
      "Семейный архив Аксеньонок (Aksienionek) из Детковцев на Браславщине. Изучите родословную, карту, хронологию и 27 снимков документов за 1909–1995 годы.",
    intro:
      "Самая ранняя запись в архиве семьи Аксеньонок (Aksienionek) — о рождении Петра в 1909 году в Детковцах на Браславщине. Выберите человека на древе, чтобы открыть связанные с ним документы. Пунктиром отмечено предполагаемое родство.",
  },
  pl: {
    name: "Polski",
    path: "",
    locale: "pl_PL",
    title: "Aksienionek — drzewo genealogiczne rodziny z Brasławszczyzny",
    description:
      "Archiwum rodziny Aksienionek z Dziatkowiec na Brasławszczyźnie. Zobacz drzewo genealogiczne, mapę, kalendarium i 27 zdjęć dokumentów z lat 1909–1995.",
    intro:
      "Najstarszy wpis w archiwum rodziny Aksienionek z Dziatkowiec na Brasławszczyźnie dotyczy narodzin Piotra w 1909 roku. Wybierz osobę na drzewie, aby zobaczyć związane z nią dokumenty. Linia przerywana oznacza przypuszczalne pokrewieństwo.",
  },
  uk: {
    name: "Українська",
    path: "uk.html",
    locale: "uk_UA",
    title: "Аксеньонок (Aksienionek) — родовід сім’ї з Браславщини",
    description:
      "Родинний архів Аксеньонок (Aksienionek) із Детковців на Браславщині. Дослідіть родовід, мапу, хронологію та 27 світлин документів за 1909–1995 роки.",
    intro:
      "Найдавніший запис в архіві родини Аксеньонок (Aksienionek) із Детковців на Браславщині розповідає про народження Петра 1909 року. Виберіть людину на дереві, щоб переглянути пов’язані з нею документи. Пунктир позначає ймовірну спорідненість.",
  },
} satisfies Record<Lang, object>;
export const locales = Object.keys(languages) as Lang[];

export function pageMeta(lang: Lang) {
  const { title, description, path, locale } = languages[lang];
  return {
    description,
    "og:title": title,
    "og:description": description,
    "og:url": origin + path,
    "og:locale": locale,
    "og:type": "website",
    "og:site_name": "Aksienionek",
    "og:image": origin + "lake.webp",
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": origin + "lake.webp",
  };
}
