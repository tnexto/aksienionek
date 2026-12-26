export type Lang = "ru" | "pl" | "uk";
export type Label = Record<Lang, string>;
export const t = (ru: string, pl: string, uk: string): Label => ({
  ru,
  pl,
  uk,
});
const nameForms = (uk: string, pl: string) => t(uk, pl, uk);
const familyName = nameForms("Аксеньонок", "Aksienionek");
const henryk = nameForms("Генріх Петрович", "Henryk");
const anna = nameForms("Ганна Іванівна", "Anna");
const annaLast = nameForms("Колодинська", "Kołodyńska");
const piotrVariants = "Aksionionek · Aksiemionek · Aksjemionek";
export const labels = {
  brand: familyName,
  tree: t("Древо", "Drzewo", "Дерево"),
  time: t("Хронология", "Chronologia", "Хронологія"),
  docs: t("Документы", "Dokumenty", "Документи"),
  map: t("Карта", "Mapa", "Мапа"),
  questions: t("Гипотезы", "Hipotezy", "Гіпотези"),
  portrait: t(
    "Портрет на фото № 2 не подписан. Предположительно Piotr.",
    "Portret na zdjęciu nr 2 jest niepodpisany. Prawdopodobnie Piotr.",
    "Портрет на фото № 2 без підпису. Імовірно, Piotr.",
  ),
  title: t("Семейное древо", "Drzewo rodzinne", "Родинне дерево"),
  archive: t("Семейный архив", "Archiwum rodzinne", "Родинний архів"),
  people: t("На схеме", "Na schemacie", "На схемі"),
  photos: t("Фотографии", "Zdjęcia", "Світлини"),
  generations: t("Уровни", "Poziomy", "Рівні"),
  possible: t(
    "Предполагаемое родство",
    "Przypuszczalne pokrewieństwo",
    "Ймовірна спорідненість",
  ),
  alternatives: t(
    "По одной версии, Jan был отцом Adam, по другой — его братом. Ни одна версия пока не подтверждена.",
    "Jan mógł być ojcem albo bratem Adama. Żadnej z tych hipotez dotąd nie potwierdzono.",
    "За однією версією, Jan був батьком Adam, за іншою — його братом. Жодну з версій поки не підтверджено.",
  ),
  branch: t("Ветвь", "Gałąź", "Гілка"),
  choose: t("Выбрать ветвь", "Wybierz gałąź", "Вибрати гілку"),
  fit: t("Вписать в окно", "Dopasuj do okna", "Вмістити у вікні"),
  in: t("Увеличить", "Powiększ", "Збільшити"),
  out: t("Уменьшить", "Pomniejsz", "Зменшити"),
  language: t("Язык", "Język", "Мова"),
  sources: t("Источники", "Źródła", "Джерела"),
  birth: t("Рождение", "Urodzenie", "Народження"),
  death: t("Смерть", "Śmierć", "Смерть"),
  wedding: t("Брак", "Ślub", "Шлюб"),
  more: t("Все документы", "Wszystkie dokumenty", "Усі документи"),
  surname: t(
    "Варианты в источниках",
    "Warianty w źródłach",
    "Варіанти в джерелах",
  ),
  father: t("Отец", "Ojciec", "Батько"),
  mother: t("Мать", "Matka", "Мати"),
  son: t("Сын", "Syn", "Син"),
  daughter: t("Дочь", "Córka", "Донька"),
  wife: t("Супруга", "Małżonka", "Дружина"),
  husband: t("Супруг", "Małżonek", "Чоловік"),
  parents: t("Родители", "Rodzice", "Батьки"),
  noLink: t(
    "Связь с основной ветвью не доказана.",
    "Związek z główną gałęzią nie został potwierdzony.",
    "Зв’язок з основною гілкою не доведено.",
  ),
  hint: t(
    "Выберите человека, чтобы открыть его карточку.",
    "Wybierz osobę, aby zobaczyć jej profil.",
    "Виберіть людину, щоб відкрити її картку.",
  ),
  familyReport: t(
    "Сведения предоставлены семьёй. Документы пока не добавлены.",
    "Informacje pochodzą od rodziny. Nie dodano jeszcze dokumentów.",
    "Відомості надала родина. Документи ще не додано.",
  ),
  search: t(
    "Поиск по имени, месту или номеру",
    "Szukaj imienia, miejsca lub numeru",
    "Пошук за іменем, місцем або номером",
  ),
  all: t("Все", "Wszystkie", "Усі"),
  civil: t("Свидетельства", "Akty", "Свідоцтва"),
  army: t("Служба", "Służba", "Служба"),
  passport: t("Паспорт", "Paszport", "Паспорт"),
  mail: t("Переписка", "Korespondencja", "Листування"),
  bank: t("Сберкнижка", "Książeczka oszczędnościowa", "Ощадкнижка"),
  empty: t("Совпадений нет", "Brak wyników", "Збігів немає"),
  reset: t("Сбросить", "Wyczyść", "Скинути"),
  prev: t("Назад", "Wstecz", "Назад"),
  next: t("Далее", "Dalej", "Далі"),
  close: t("Закрыть", "Zamknij", "Закрити"),
  redacted: t(
    "Часть данных скрыта",
    "Część danych ukryto",
    "Частину даних приховано",
  ),
  full: t("Открыть фотографию", "Otwórz zdjęcie", "Відкрити світлину"),
  places: t(
    "Места в документах",
    "Miejsca w dokumentach",
    "Місця в документах",
  ),
  viewmap: t(
    "Открыть в OpenStreetMap",
    "Otwórz w OpenStreetMap",
    "Відкрити в OpenStreetMap",
  ),
  check: t("Что проверить", "Co sprawdzić", "Що перевірити"),
  reading: t("Чтение записи", "Odczyt zapisu", "Прочитання запису"),
  family: t("Семья", "Rodzina", "Родина"),
  external: t("Внешние источники", "Źródła zewnętrzne", "Зовнішні джерела"),
  related: t("К документам", "Do dokumentów", "До документів"),
  photo: t("Фото", "Zdjęcie", "Фото"),
  footer: t(
    "Написание имён может отличаться от оригинала.",
    "Pisownia imion i nazwisk może się różnić od oryginału.",
    "Написання імен і прізвищ може відрізнятися від оригіналу.",
  ),
  familyNote: t(
    "Фамилия и имена детей приведены по списку наследников за 1929 год.",
    "Nazwisko i imiona dzieci pochodzą ze spisu spadkobierców z 1929 r.",
    "Прізвище й імена дітей наведено за списком спадкоємців 1929 року.",
  ),
  select: t("Открыть в древе", "Pokaż na drzewie", "Показати на дереві"),
  mapNote: t(
    "Метки указывают на населённые пункты. Границы показаны для ориентира.",
    "Punkty oznaczają miejscowości. Granice mają charakter orientacyjny.",
    "Позначки вказують на населені пункти. Межі показано для орієнтиру.",
  ),
};
export const sources = [
  [
    "1929  ·  Dziadkowce, № 36–37",
    "https://kresy.genealodzy.pl/zbior/pdf/l20.pdf#page=1",
  ],
  [
    "1933  ·  Dziatkowce, № 9, 16",
    "https://wastan.pl/biblioteka/zbior/pdf/spis_gosp_1928_38_wilenskie.pdf#page=2",
  ],
  [
    "Ryszard Sys  ·  Brasławszczyzna",
    "https://braslawszczyzna.wordpress.com/2014/09/22/wlasciciele-gospodarstw-rolnych-w-pow-braslawskim-woj-wilenskie-w-latach-1928-1939/",
  ],
  [
    "Walenty Aksienionek  ·  Lista Wyklętych",
    "https://listawykletych.pl/katalog/aksienionek-walenty/",
  ],
  [
    "Sutorowszczyzna  ·  Kresy24",
    "https://kresy24.pl/szukamy-potomkow-rodziny-aksienionek-z-sutorowszczyzny-powiat-braslaw/",
  ],
  [
    "Детковцы  ·  Radzima",
    "https://www.radzima.net/ru/miejsce/dziatkowce_1.html",
  ],
  [
    "Chmieleń  ·  GUS",
    "https://bdl.stat.gov.pl/bdl/metadane/teryt/miejscowosci/568?isStat=true",
  ],
  [
    "Литовщинский сельсовет  ·  № 706",
    "https://fond-vopis-sprava.com/ru/zga-glubokoe/706",
  ],
  [
    "Слободковский сельсовет  ·  № 712",
    "https://fond-vopis-sprava.com/ru/zga-glubokoe/712",
  ],
  [
    "Друйский сельсовет  ·  № 718",
    "https://fond-vopis-sprava.com/ru/zga-glubokoe/718",
  ],
  [
    "Друевский сельсовет  ·  № 700",
    "https://fond-vopis-sprava.com/ru/zga-glubokoe/700",
  ],
  [
    "Аксянёнак  ·  А. К. Усціновіч",
    "https://knihi-online.com/assets/files/24/11/slounik-asabovych-ulasnych-imion-uscinovic.pdf#page=18",
  ],
];
export const branches = [
  "Adam & Aniela",
  "Jan s. Antoniego",
  "Walenty Aksienionek",
];
export const familyReports = [
  { father: "genrik", mother: "halyna", son: "serhii" },
  { father: "genrik", mother: "liubov", son: "vitalii" },
  { father: "serhii", mother: "inna", son: "danil" },
];
export type Person = {
  id: string;
  name: string | Label;
  last: string | Label;
  female: boolean;
  branch: number;
  role: keyof typeof labels;
  dates?: string;
  born?: string;
  place?: string;
  alias?: string | Label;
  searchNames?: string;
  docs: number[];
  refs: number[];
  info: Label;
};
const child = (name: string, female = false): Person => ({
  id: name.toLowerCase().replace("ó", "o"),
  name,
  last: familyName.pl,
  female,
  branch: 0,
  role: female ? "daughter" : "son",
  docs: [],
  refs: name === "Antoni" ? [0] : [0, 1],
  info:
    name === "Antoni"
      ? t(
          "Упомянут в 1929 году, отсутствует в списке 1933 года. Причина неизвестна.",
          "Wymieniony w 1929 r., pominięty w 1933 r. Przyczyna nie jest znana.",
          "Згаданий 1929 року, відсутній у списку 1933 року. Причина невідома.",
        )
      : labels.familyNote,
});
const reportedPerson = (
  id: string,
  name: Label,
  role: "mother" | "son",
  last = familyName,
): Person => ({
  id,
  name,
  last,
  female: role === "mother",
  role,
  branch: 0,
  docs: [],
  refs: [],
  info: labels.familyReport,
});
export const people: Person[] = [
  {
    ...child("Adam"),
    role: "father",
    docs: [3, 14],
    info: t(
      "В 1929 году под № 16 указаны его наследники. Точная дата смерти неизвестна.",
      "W 1929 r. pod numerem 16 wpisano jego spadkobierców. Dokładna data śmierci nie jest znana.",
      "У 1929 році за № 16 записані його спадкоємці. Точна дата смерті невідома.",
    ),
    refs: [0],
  },
  {
    ...child("Aniela", true),
    role: "mother",
    docs: [14, 3],
    alias: nameForms("Анеля", ""),
    info: t(
      "Жена Adam. В списке наследников названы четыре сына и две дочери.",
      "Żona Adama. W spisie spadkobierców wymieniono czterech synów i dwie córki.",
      "Дружина Adam. У списку спадкоємців названо чотирьох синів і двох доньок.",
    ),
  },
  child("Alfons"),
  child("Antoni"),
  child("Józef"),
  {
    ...child("Piotr"),
    born: "1909-07-25",
    dates: "1909",
    place: "Dziatkowce",
    alias: nameForms(`Петр Адамович · ${piotrVariants}`, piotrVariants),
    searchNames: "Петр Адамович Аксененок",
    docs: [14, 3, 7, 1, 2, 12, 15, 24, 27, 5, 8, 9, 13],
    info: t(
      "В польской военной книжке указаны родители Adam и Aniela, белорусский родной язык и римско-католическое вероисповедание.",
      "Polska książeczka wojskowa podaje imiona rodziców Adam i Aniela, język ojczysty białoruski i wyznanie rzymskokatolickie.",
      "У польській військовій книжці вказані батьки Adam та Aniela, рідна мова білоруська й римо-католицьке віросповідання.",
    ),
  },
  {
    ...child("Anna", true),
    name: anna,
    last: annaLast,
    role: "wife",
    dates: "1908 – 1995?",
    alias: nameForms(
      `${anna.uk} ${familyName.uk}`,
      `${anna.pl} ${familyName.pl}`,
    ),
    searchNames:
      "Аксененок Анна Ивановна Колодынская · Аксеньонок Ганна Іванівна",
    place: "Шауры",
    docs: [12, 27, 20],
    refs: [],
    info: t(
      "В записи о браке указан 1908 год рождения. Дата смерти основана на вероятном совпадении имени, возраста и места в документе № 20.",
      "Akt ślubu podaje rok urodzenia 1908. Datę śmierci przyjęto na podstawie zgodności imienia, wieku i miejsca w dokumencie nr 20.",
      "У шлюбному записі вказано 1908 рік народження. Дату смерті наведено за ймовірним збігом імені, віку й місця в документі № 20.",
    ),
  },
  child("Albina", true),
  { ...child("Maria", true), alias: "Marja" },
  {
    ...child("Genrik"),
    name: henryk,
    last: familyName,
    dates: "1951",
    place: "Милюны (?)",
    searchNames:
      "Генрих · Аксеньонок Генрик Петрович · Аксененок Генрик Петрович",
    docs: [27, 22],
    refs: [7],
    info: t(
      "В свидетельстве о рождении указаны Петр Адамович и Ганна Іванівна. Название деревни прочитано предположительно.",
      "W akcie urodzenia jako rodzice figurują Piotr i Anna. Odczyt nazwy wsi jest niepewny.",
      "У свідоцтві про народження вказані Петр Адамович та Ганна Іванівна. Назву села прочитано попередньо.",
    ),
  },
  reportedPerson("halyna", nameForms("Галина Яківна", "Halina"), "mother"),
  reportedPerson("serhii", nameForms("Сергій", "Sergiusz"), "son"),
  reportedPerson(
    "inna",
    nameForms("Інна Ігорівна", "Inna"),
    "mother",
    nameForms("Бережна", "Bereżna"),
  ),
  reportedPerson("danil", nameForms("Данил", "Daniel"), "son"),
  reportedPerson(
    "liubov",
    nameForms("Любов", "Lubow"),
    "mother",
    nameForms("Пермінова", "Perminowa"),
  ),
  reportedPerson("vitalii", nameForms("Віталій", "Witalij"), "son"),
  {
    ...child("Antoni"),
    id: "father-jan",
    branch: 1,
    last: "",
    role: "father",
    refs: [0, 1],
    info: t(
      "Имя отца известно из записи «Jan s. Antoniego». Его родители не установлены.",
      "Imię ojca znamy z zapisu „Jan s. Antoniego”. Jego rodzice pozostają nieznani.",
      "Ім’я батька відоме із запису «Jan s. Antoniego». Його батьків не встановлено.",
    ),
  },
  {
    ...child("Jan"),
    branch: 1,
    place: "Dziatkowce",
    alias: "Jan s. Antoniego",
    info: t(
      "В обоих списках владельцев за ним числится № 9. Имён его жены и детей в этих записях нет.",
      "W obu spisach właścicieli widnieje pod numerem 9. Brakuje imion żony i dzieci.",
      "В обох списках власників за ним значиться № 9. Імен дружини й дітей у цих записах немає.",
    ),
  },
  {
    ...child("Adam"),
    id: "father-walenty",
    branch: 2,
    last: "",
    role: "father",
    refs: [3],
    info: labels.noLink,
  },
  {
    ...child("Jadwiga", true),
    branch: 2,
    last: "",
    role: "mother",
    refs: [3],
    info: labels.noLink,
  },
  {
    ...child("Walenty"),
    branch: 2,
    dates: "1919",
    born: "1919-09-20",
    place: "Sutorowszczyzna",
    refs: [3, 4],
    info: t(
      "В биографии названы Adam и Jadwiga. Позже жил в Gordejki близ Olecko.",
      "W biogramie wymieniono rodziców Adam i Jadwiga. Później mieszkał w Gordejkach koło Olecka.",
      "У біографії названі Adam та Jadwiga. Згодом жив у Gordejki біля Olecko.",
    ),
  },
];
export const photos = [
  t(
    "Благодарность Судетской дивизии",
    "Podziękowanie Sudeckiej Dywizji Piechoty",
    "Подяка Судетської дивізії",
  ),
  t(
    "Военный билет и два портрета",
    "Książeczka wojskowa i dwa portrety",
    "Військовий квиток і два портрети",
  ),
  t(
    "Свидетельство о рождении, повторное",
    "Odpis aktu urodzenia",
    "Повторне свідоцтво про народження",
  ),
  t(
    "Обложка с польским орлом",
    "Okładka z polskim orłem",
    "Обкладинка з польським орлом",
  ),
  t(
    "Служебная книжка солдата",
    "Wojskowa książeczka służbowa żołnierza",
    "Службова книжка солдата",
  ),
  t(
    "Польский паспорт, обложка",
    "Polski paszport, okładka",
    "Польський паспорт, обкладинка",
  ),
  t(
    "Паспорт и место жительства",
    "Paszport i miejsce zamieszkania",
    "Паспорт і місце проживання",
  ),
  t(
    "Второй снимок паспорта",
    "Drugie zdjęcie paszportu",
    "Другий знімок паспорта",
  ),
  t(
    "Паспорт для поездок в Латвию",
    "Paszport na wyjazdy na Łotwę",
    "Паспорт для поїздок до Латвії",
  ),
  t(
    "Свидетельство БССР, обложка",
    "Akt urodzenia BSRR, okładka",
    "Свідоцтво БРСР, обкладинка",
  ),
  t(
    "Свидетельство о браке, обложка",
    "Akt ślubu, okładka",
    "Свідоцтво про шлюб, обкладинка",
  ),
  t(
    "Регистрация брака, акт № 84",
    "Rejestracja małżeństwa, akt nr 84",
    "Реєстрація шлюбу, акт № 84",
  ),
  t(
    "Воинский учёт и обмундирование",
    "Ewidencja wojskowa i umundurowanie",
    "Військовий облік і обмундирування",
  ),
  t(
    "Военная книжка, сведения о семье",
    "Książeczka wojskowa, dane rodziny",
    "Військова книжка, відомості про родину",
  ),
  t(
    "Право на землю в повете Lwówek",
    "Prawo do ziemi w powiecie lwóweckim",
    "Право на землю в повіті Lwówek",
  ),
  t(
    "Венчание в Браславе, акт № 58",
    "Ślub w Brasławiu, akt nr 58",
    "Вінчання в Браславі, акт № 58",
  ),
  t(
    "Портрет юноши и записка",
    "Portret młodzieńca i notatka",
    "Портрет юнака й записка",
  ),
  t(
    "Конверт в Chmieleń",
    "Koperta do miejscowości Chmieleń",
    "Конверт до Chmieleń",
  ),
  t("Оборот авиаконверта", "Rewers koperty lotniczej", "Зворот авіаконверта"),
  t(
    "Свидетельство о смерти, акт № 75",
    "Akt zgonu nr 75",
    "Свідоцтво про смерть, акт № 75",
  ),
  t(
    "Сберегательная книжка, обложка",
    "Książeczka oszczędnościowa, okładka",
    "Ощадна книжка, обкладинка",
  ),
  t(
    "Сберкнижка, первый разворот",
    "Pierwsza strona książeczki oszczędnościowej",
    "Ощадкнижка, перший розворот",
  ),
  t(
    "Временное удостоверение",
    "Legitymacja tymczasowa",
    "Тимчасове посвідчення",
  ),
  t(
    "Удостоверение участника войны",
    "Legitymacja kombatanta",
    "Посвідчення учасника війни",
  ),
  t(
    "Вторая обложка свидетельства БССР",
    "Druga okładka aktu urodzenia BSRR",
    "Друга обкладинка свідоцтва БРСР",
  ),
  t(
    "Отметка о паспорте 1968 года",
    "Adnotacja o paszporcie z 1968 roku",
    "Відмітка про паспорт 1968 року",
  ),
  t("Свидетельство о рождении", "Akt urodzenia", "Свідоцтво про народження"),
];
export const categories = {
  civil: [3, 10, 11, 12, 16, 20, 25, 26, 27],
  army: [1, 2, 4, 5, 13, 14, 15, 23, 24],
  passport: [6, 7, 8, 9],
  mail: [17, 18, 19],
  bank: [21, 22],
};
export const questions = [
  {
    title: t(
      "Jan и Adam были отцом и сыном или братьями?",
      "Czy Jan był ojcem czy bratem Adama?",
      "Jan і Adam були батьком і сином чи братами?",
    ),
    text: t(
      "Запись «Jan s. Antoniego» прямо называет отца Jan — Antoni. В Детковцах в 1929 и 1933 годах Jan записан под № 9, а семья Adam — под № 16. Общая фамилия и деревня дают повод искать родство. Имя отца Adam в этих записях не указано. Пунктир показывает версию об отцовстве, но возможно и братство.",
      "Zapis „Jan s. Antoniego” wskazuje, że ojcem Jana był Antoni. W Dziatkowcach w 1929 i 1933 r. Jan widnieje pod nr 9, a rodzina Adama pod nr 16. Wspólne nazwisko i wieś sugerują możliwe pokrewieństwo. Nie podano imienia ojca Adama. Linia przerywana oznacza hipotezę o ojcostwie, ale mogli też być braćmi.",
      "Запис «Jan s. Antoniego» прямо називає батька Jan — Antoni. У Детковцях у 1929 і 1933 роках Jan записаний під № 9, а родина Adam — під № 16. Спільні прізвище та село дають підставу шукати спорідненість. Ім’я батька Adam у цих записах не вказане. Пунктир позначає версію про батьківство, але вони могли бути й братами.",
    ),
    ask: t(
      "Кто назван отцом в записи о рождении или браке Adam? Если Jan, нужно установить, тот ли это человек из записи № 9. Если Antoni, стоит сравнить имена обоих родителей в метриках Jan и Adam, в том числе девичью фамилию матери.",
      "Kogo wymienia jako ojca akt urodzenia lub ślubu Adama? Jeśli Jana, trzeba sprawdzić, czy to ten sam Jan spod nr 9. Jeśli Antoniego, warto porównać dane obojga rodziców w metrykach Jana i Adama, w tym nazwisko panieńskie matki.",
      "Кого названо батьком у записі про народження або шлюб Adam? Якщо Jan, треба з’ясувати, чи це та сама людина із запису № 9. Якщо Antoni, варто зіставити імена обох батьків у метриках Jan і Adam, зокрема дівоче прізвище матері.",
    ),
    refs: [0, 1, 2, 5, 8, 9, 10],
    docs: [],
  },
  {
    title: t(
      "Была ли Ганна замужем раньше?",
      "Czy Anna była wcześniej zamężna?",
      "Чи була Ганна раніше одружена?",
    ),
    text: t(
      `В акте 1933 года жених — Aleksander Kołodyński. Невесте Ганне 25 лет, родители — Jan и Michalina. Фамилия невесты предположительно Łukianiecówna. В записи 1959 года указана ${anna.ru} ${annaLast.ru}, 1908 года рождения.`,
      `W akcie z 1933 r. pan młody to Aleksander Kołodyński. Anna miała 25 lat, jej rodzice to Jan i Michalina. Możliwy odczyt nazwiska to Łukianiecówna. W akcie z 1959 r. figuruje ${anna.pl} ${annaLast.pl}, ur. w 1908 r.`,
      `У записі 1933 року наречений — Aleksander Kołodyński. Нареченій Ганні 25 років, батьки — Jan і Michalina. Імовірне прізвище — Łukianiecówna. У записі 1959 року вказана ${anna.uk} ${annaLast.uk}, 1908 року народження.`,
    ),
    ask: t(
      "Известна ли в семье девичья фамилия Ганны? Стоит сверить запись о рождении в Шаурах с полным текстом акта № 58.",
      "Czy rodzina zna nazwisko panieńskie Anny? Warto porównać akt urodzenia we wsi Szaury z pełnym aktem ślubu nr 58.",
      "Чи знає родина дівоче прізвище Ганни? Варто звірити запис про народження в Шаурах із повним текстом акта № 58.",
    ),
    refs: [],
    docs: [16, 12, 20],
  },
  {
    title: t(
      "Кто такая Maria из Chmieleń?",
      "Kim była Maria z Chmielenia?",
      "Ким була Maria з Chmieleń?",
    ),
    text: t(
      "На конверте читается Maria, предположительно Konawka. В том же повете Piotr имел право получить 10 га земли. Свидетельства о передаче участка нет. Личность юноши на снимке неизвестна.",
      "Na kopercie widnieje Maria, prawdopodobnie Konawka. Piotr miał prawo do 10 ha w tym samym powiecie. Brak dowodu przejęcia ziemi. Nie znamy tożsamości młodzieńca ze zdjęcia.",
      "На конверті читається Maria, імовірно Konawka. У тому самому повіті Piotr мав право на 10 га землі. Передачу землі не підтверджено. Особа юнака на фото невідома.",
    ),
    ask: t(
      "Остались ли письма или запись о браке с именами родителей Maria? Они помогут проверить версию о сестре Piotr.",
      "Czy zachowały się listy lub akt ślubu z imionami rodziców Marii? Pozwolą sprawdzić, czy była siostrą Piotra.",
      "Чи лишилися листи або запис про шлюб з іменами батьків Maria? Це допоможе перевірити, чи була вона сестрою Piotr.",
    ),
    refs: [0, 6],
    docs: [17, 18, 15],
  },
  {
    title: t(
      "Что связывает семьи из двух деревень?",
      "Co łączy rodziny z dwóch wsi?",
      "Що пов’язує родини з двох сіл?",
    ),
    text: t(
      "У Walenty Aksienionek из Sutorowszczyzna отец тоже Adam, но мать — Jadwiga. В 2021 году на Kresy24 искали потомков этой семьи.",
      "Ojciec Walentego z Sutorowszczyzny także miał na imię Adam, lecz matką była Jadwiga. W 2021 r. na Kresy24 poszukiwano potomków tej rodziny.",
      "У Walenty Aksienionek із Sutorowszczyzna батько теж Adam, але мати — Jadwiga. У 2021 році на Kresy24 шукали нащадків цієї родини.",
    ),
    ask: t(
      "Упоминается ли Sutorowszczyzna в старых письмах? Для сравнения нужны записи о браке обеих пар.",
      "Czy w listach pojawia się Sutorowszczyzna? Trzeba porównać akty ślubu obu par.",
      "Чи згадують у листах Sutorowszczyzna? Варто порівняти записи про шлюб обох пар.",
    ),
    refs: [3, 4],
    docs: [],
  },
];
export const events = [
  [
    "1909-07-25",
    t(
      "В Детковцах родился Piotr Aksienionek. На следующий день сделана запись № 135.",
      "W Dziatkowcach urodził się Piotr Aksienionek. Następnego dnia sporządzono akt nr 135.",
      "У Детковцях народився Piotr Aksienionek. Наступного дня зроблено запис № 135.",
    ),
    [3, 14],
    [],
  ],
  [
    "1929",
    t(
      "В списке владельцев записаны Jan и наследники Adam.",
      "W spisie właścicieli figurują Jan i spadkobiercy Adama.",
      "У списку власників записані Jan і спадкоємці Adam.",
    ),
    [],
    [0],
  ],
  [
    "1933",
    t(
      "Второй список снова указывает номера 9 и 16.",
      "Drugi spis ponownie podaje numery 9 i 16.",
      "Другий список знову містить номери 9 і 16.",
    ),
    [],
    [1],
  ],
  [
    "1933-11-14",
    t(
      "В Браславе обвенчались Aleksander Kołodyński и Ганна. Связь с семьёй проверяется.",
      "Ślub w Brasławiu. Aleksander Kołodyński i Anna. Związek z rodziną wymaga potwierdzenia.",
      "У Браславі повінчалися Aleksander Kołodyński та Ганна. Зв’язок із родиною перевіряється.",
    ),
    [16],
    [],
  ],
  [
    "1938-03",
    t(
      "Паспорт Piotr для поездок в Латвию продлён до марта 1939 года.",
      "Paszport Piotra na wyjazdy na Łotwę przedłużono do marca 1939 r.",
      "Паспорт Piotr для поїздок до Латвії продовжено до березня 1939 року.",
    ),
    [7, 9],
    [],
  ],
  [
    "1942",
    t(
      "Начало совместной жизни по записи о браке 1959 года.",
      "Początek wspólnego życia według aktu ślubu z 1959 roku.",
      "Початок спільного життя за записом про шлюб 1959 року.",
    ),
    [12],
    [],
  ],
  [
    "1945-10-08",
    t(
      "Благодарность за службу в Судетской пехотной дивизии. Упомянуты бои на Нейсе и Шпрее.",
      "Podziękowanie za służbę w Sudeckiej Dywizji Piechoty. Wymieniono walki nad Nysą i Szprewą.",
      "Подяка за службу в Судетській піхотній дивізії. Згадані бої на Нейсе та Шпрее.",
    ),
    [1],
    [],
  ],
  [
    "1945-12-07",
    t(
      "Отметка Браславского военкомата в служебной книжке.",
      "Adnotacja komisariatu wojskowego w Brasławiu.",
      "Відмітка Браславського військкомату у службовій книжці.",
    ),
    [5],
    [],
  ],
  [
    "1951",
    t(
      `Родился ${henryk.ru} ${familyName.ru}.`,
      `Urodził się ${henryk.pl} ${familyName.pl}.`,
      `Народився ${henryk.uk} ${familyName.uk}.`,
    ),
    [27],
    [7],
  ],
  [
    "1959-08-10",
    t(
      "Пара зарегистрировала брак в Хрустальном.",
      "W miejscowości Хрустальне zarejestrowano małżeństwo.",
      "У Хрустальному зареєстровано шлюб.",
    ),
    [12],
    [],
  ],
  [
    "1979-04-10",
    t(
      "Краснолучский горвоенкомат выдал удостоверение участника войны.",
      "Wydano legitymację kombatanta w miejscowości Красный Луч.",
      "Краснолуцький військкомат видав посвідчення учасника війни.",
    ),
    [24],
    [],
  ],
  [
    "1995-11-25",
    t(
      `В Хрустальном умерла ${anna.ru} ${familyName.ru}, 87 лет.`,
      `W miejscowości Хрустальне zmarła ${anna.pl} ${familyName.pl} w wieku 87 lat.`,
      `У Хрустальному померла ${anna.uk} ${familyName.uk}, 87 років.`,
    ),
    [20],
    [],
  ],
] satisfies [string, Label, number[], number[]][];
export const places = [
  {
    name: "Dziatkowce",
    lat: 55.69424,
    lon: 27.29742,
    note: events[0][1],
    docs: [3, 14, 7],
    url: "https://mapcarta.com/28760832",
  },
  {
    name: "Brasław",
    lat: 55.6391,
    lon: 27.0318,
    note: events[3][1],
    docs: [16, 9],
    url: "https://en.wikipedia.org/wiki/Braslaw",
  },
  {
    name: "Chmieleń",
    lat: 50.97944,
    lon: 15.47889,
    note: questions[2].text,
    docs: [18, 17, 15],
    url: "https://en.wikipedia.org/wiki/Chmiele%C5%84",
  },
  {
    name: "Хрустальне",
    lat: 48.15,
    lon: 38.85,
    note: events[9][1],
    docs: [12, 20, 18],
    url: "https://foto-planeta.com/np/24206/hrustalnoe.html",
  },
];
