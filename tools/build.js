// Generuje statyczną stronę Kimeria: node tools/build.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const MAIL = 'seb.kmieciak@gmail.com';
const PUBLISHER = 'Kmieciak Sebastian - SK Software';
const UPDATED = '2 października 2026';
// Własna domena (bez https://), np. 'kimeria.pl'. Pusta = brak pliku CNAME/sitemap.
const DOMAIN = 'kimeria.pl';
const ORIGIN = DOMAIN ? `https://${DOMAIN}` : '';

const MARK = '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><polygon points="32,8 56,32 32,56 8,32" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><polygon points="32,8 11.2,44 52.8,44" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="32" r="20" stroke="currentColor" stroke-width="2.5"/></svg>';
const ICONS = {
  dobitka: '<svg viewBox="0 0 456 456" aria-hidden="true"><circle cx="228" cy="228" r="128" fill="none" stroke="#fff" stroke-width="36"/><circle cx="228" cy="228" r="40" fill="#fff"/></svg>',
  agrobilans: '<svg viewBox="0 0 456 456" aria-hidden="true"><path d="M228 98C334 150 336 300 228 348 120 300 122 150 228 98Z" fill="#fff"/><path d="M228 140V312" stroke="var(--accent)" stroke-width="24" stroke-linecap="round"/></svg>',
  wykonbilans: '<svg viewBox="0 0 456 456" aria-hidden="true"><path d="M140 110V316H346" fill="none" stroke="#fff" stroke-width="40" stroke-linejoin="round" stroke-linecap="round"/><path d="M190 160V266H296" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/></svg>',
};
const mail = `<a href="mailto:${MAIL}">${MAIL}</a>`;
// Identyfikator wydawcy AdMob (konto Kimeria) — do app-ads.txt.
const ADMOB_PUB = 'pub-6811060796841200';

// Wspólna sekcja RODO (art. 13) dla aplikacji z AdMob i Google Play.
const rodo = (a) => `
<section><h2>Podstawy prawne, odbiorcy i okresy przechowywania</h2><div class="card table">
<div class="row"><div class="k">Reklamy</div><div>Reklamy spersonalizowane wyświetlamy tylko na podstawie Twojej zgody (art. 6 ust. 1 lit. a RODO), o którą pyta formularz Google przy pierwszym uruchomieniu. Reklamy niespersonalizowane, ograniczanie częstotliwości i ochrona przed nadużyciami opierają się na naszym prawnie uzasadnionym interesie, czyli finansowaniu darmowej wersji (art. 6 ust. 1 lit. f). Zgodę zmienisz lub cofniesz w każdej chwili w aplikacji: Ustawienia → „Ustawienia prywatności”. Cofnięcie zgody nie wpływa na zgodność z prawem wcześniejszego przetwarzania.</div></div>
<div class="row"><div class="k">Zakupy</div><div>Obsługa ${a.zakup} w ramach umowy z Tobą (art. 6 ust. 1 lit. b) i obowiązków podatkowych (lit. c). Dane płatnicze zbiera i przechowuje Google.</div></div>
<div class="row"><div class="k">Kontakt e-mail</div><div>Odpowiadamy na Twoje wiadomości w naszym prawnie uzasadnionym interesie (art. 6 ust. 1 lit. f). Korespondencję przechowujemy do zakończenia sprawy, nie dłużej niż 12 miesięcy.</div></div>
<div class="row"><div class="k">Odbiorcy</div><div>Google Ireland Limited (Google AdMob, Google Play)${a.odbiorcy || ''}. Google może przekazywać dane do USA; podstawą są decyzja Komisji Europejskiej w sprawie EU-US Data Privacy Framework oraz standardowe klauzule umowne.</div></div>
<div class="row"><div class="k">Kopia zapasowa Androida</div><div>Jeśli masz w telefonie włączoną kopię zapasową Google, Android może automatycznie zapisać dane aplikacji na Twoim koncie Google (Dysk Google). Taka kopia jest zaszyfrowana i dostępna tylko dla Ciebie, my jej nie widzimy. Wyłączysz ją w ustawieniach Androida (System → Kopia zapasowa).</div></div>
</div>
<p>Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie oraz cofnięcia zgody. W sprawie danych przetwarzanych przez Google (identyfikator reklamowy, zakupy) najszybciej skorzystasz z narzędzi Google, ale możesz też napisać do nas: ${mail}. Przysługuje Ci skarga do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa). Podanie danych jest dobrowolne. Nie podejmujemy wobec Ciebie zautomatyzowanych decyzji; dobór reklam przez Google nie wywołuje skutków prawnych.</p></section>`;

const page = ({ title, desc, rel, bodyClass = '', content, canonical }) => `<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">${ORIGIN && canonical !== undefined ? `
<link rel="canonical" href="${ORIGIN}/${canonical}">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&family=Baloo+2:wght@700&display=swap">
<link rel="stylesheet" href="${rel}style.css">
<link rel="icon" href="${rel}favicon.svg" type="image/svg+xml">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
<div class="wrap">
<header class="topbar"><a class="brand" href="${rel}">${MARK} Kimeria</a><nav><a href="${rel}kalkulator-remontu/">Kalkulator remontu</a><a href="${rel}dla-firm/">Dla firm</a><a href="${rel}#kontakt">Kontakt</a></nav></header>
${content}
<footer class="site"><span class="mark">${MARK} Kimeria · ${PUBLISHER}</span>${mail}</footer>
</div>
</body>
</html>
`;

const apps = [
  {
    slug: 'dobitka', play: 'https://play.google.com/store/apps/details?id=com.dobitka.app', cls: 'app-dobitka', name: 'Dobitka', updated: '22 października 2026',
    zakup: 'jednorazowego zakupu „Usuń reklamy”',
    blurb: 'Piłkarska gra towarzyska. Losujecie klub albo reprezentację, wybieracie piłkarza i odejmujecie jego gole, próbując zejść dokładnie do zera.',
    // Strona aplikacji (kimeria.pl/dobitka/), podana w Google Play jako strona internetowa.
    landing: {
      lead: 'Piłkarska gra imprezowa dla znajomych, oparta na zasadzie znanej z rzutek: zaczynasz z pulą punktów i musisz zejść dokładnie do zera.',
      image: 'dobitka/grafika.png',
      sections: [
        ['Jak się gra', [
          'Każda runda losuje klub, np. Liverpool, Celtic albo AC Milan.',
          'Wybierasz piłkarza, który w nim grał. Jego bramki dla tego klubu odejmujesz od swojej puli.',
          'Kto pierwszy zejdzie dokładnie do zera, wygrywa. Przestrzelisz? Ruch przepada.',
        ]],
        ['Trzy tryby', [
          '<strong>Rywalizacyjny</strong>: każdy gra na własną pulę.',
          '<strong>Kooperacyjny</strong>: wspólna pula, gracie razem.',
          '<strong>Błyskawiczny</strong>: jedna runda na szybko.',
        ]],
        ['Które gole liczymy', [
          '<strong>Wszystkie</strong>: liga, puchary krajowe i europejskie razem.',
          '<strong>Liga</strong>, <strong>puchary krajowe</strong> albo <strong>puchary europejskie</strong> osobno.',
          '<strong>Kadra</strong>: losujemy reprezentację i liczą się gole w drużynie narodowej.',
        ]],
        ['Dopasuj grę do wieczoru', [
          'Cel punktowy, liczba rund i limit czasu na ruch.',
          'Wybór lig i poziom klubów: tylko topowe, topowe i mniej znane albo wszystkie.',
          'Prawie 17 tysięcy piłkarzy z 61 klubów z 10 lig i 33 reprezentacji: od Premier League, La Ligi i Serie A po całą Ekstraklasę.',
        ]],
      ],
      note: 'Gra działa bez internetu, bo baza zawodników jest wbudowana. Reklamy wyłączysz jednorazowym zakupem.',
    },
    summary: [
      'Rozgrywka (gracze, wyniki rund, ustawienia meczu) zostaje <strong>tylko na Twoim urządzeniu</strong>. Nie ma konta, logowania ani własnego serwera.',
      'Baza zawodników i klubów jest dołączona do aplikacji i działa offline.',
      'Aplikacja wyświetla reklamy (Google AdMob) i oferuje jednorazowy zakup „Usuń reklamy” (Google Play Billing). Oba korzystają z internetu i przetwarzają dane zgodnie z zasadami Google, opisanymi niżej.',
      'Nie zbieramy danych osobowych do własnych celów i nikomu ich nie sprzedajemy.',
    ],
    body: `
<section><h2>Kim jesteśmy</h2><p>Dobitka to piłkarska gra towarzyska na telefon, w której gracze na zmianę wybierają piłkarza z wylosowanego klubu i odejmują liczbę jego bramek, próbując zejść dokładnie do zera. Aplikację wydaje ${PUBLISHER} (marka Kimeria), który jest administratorem danych w rozumieniu tej polityki. Kontakt: ${mail}.</p></section>
<section><h2>Gdzie przechowujemy Twoje dane</h2><p>Nazwy graczy, wybrany tryb, ligi i poziom trudności oraz przebieg rozgrywki zapisują się wyłącznie lokalnie na Twoim urządzeniu. Aplikacja nie ma konta użytkownika ani backendu, do którego wysyłałaby te dane. Baza zawodników i klubów jest wgrywana przy pierwszym uruchomieniu z pliku dołączonego do aplikacji, bez komunikacji z serwerem. Odinstalowanie aplikacji trwale usuwa dane rozgrywki.</p><p>Funkcja „Udostępnij wynik” wysyła tekst z imionami graczy tylko do aplikacji, którą sam wybierzesz w systemowym oknie udostępniania. Kimeria tego tekstu nie otrzymuje.</p></section>
<section><h2>Wiek użytkowników</h2><p>Aplikacja jest przeznaczona dla osób od 16 lat i nie jest skierowana do dzieci.</p></section>
<section><h2>Uprawnienia</h2><p>Aplikacja deklaruje uprawnienia <code>INTERNET</code> i <code>ACCESS_NETWORK_STATE</code>, potrzebne wyłącznie do wyświetlania reklam i obsługi zakupów (patrz niżej), oraz <code>VIBRATE</code> do krótkich wibracji towarzyszących animacjom w grze. Dobitka nie prosi o dostęp do lokalizacji, aparatu, mikrofonu ani kontaktów.</p></section>
<section><h2>Reklamy (Google AdMob)</h2><p>Aplikacja korzysta z Google AdMob do wyświetlania reklam. AdMob może zbierać identyfikator reklamowy urządzenia i inne dane techniczne, żeby wyświetlać reklamy i mierzyć ich skuteczność, zgodnie z <a href="https://policies.google.com/privacy" rel="noopener">polityką prywatności Google</a>. Więcej o tym, jak Google wykorzystuje dane z aplikacji partnerów: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com/technologies/partner-sites</a>. Zakup „Usuń reklamy” wyłącza reklamy w aplikacji.</p></section>
<section><h2>Zakupy w aplikacji</h2><p>Dobitka oferuje jeden jednorazowy zakup „Usuń reklamy”, obsługiwany przez Google Play Billing. Płatność (dane karty, historia zakupów) przebiega w całości po stronie Google. Aplikacja przechowuje lokalnie tylko informację, czy zakup został dokonany.</p></section>
<section><h2>Twoje prawa</h2><p>Dane rozgrywki nie opuszczają Twojego urządzenia. Możesz je usunąć w każdej chwili, odinstalowując aplikację lub czyszcząc jej dane w ustawieniach Androida. Pytania dotyczące tej polityki, także reklam AdMob i zakupów Google Play: ${mail}.</p></section>
<section><h2>Zmiany tej polityki</h2><p>Jeśli zakres funkcji aplikacji się zmieni, zaktualizujemy tę stronę i datę na górze dokumentu.</p></section>`,
  },
  {
    slug: 'agrobilans', play: 'https://play.google.com/store/apps/details?id=com.agrobilans.app', cls: 'app-agro', name: 'AgroBilans', updated: '19 października 2026',
    zakup: 'subskrypcji Premium',
    odbiorcy: '; dla opcjonalnej Giełdy ogłoszeń także Supabase (serwery w Unii Europejskiej)',
    blurb: 'Rachunkowość gospodarstwa warzywnego: pola, uprawy, zbiory, sprzedaż, koszty i kontrahenci.',
    summary: [
      'Dane gospodarstwa zostają <strong>na Twoim telefonie</strong>.',
      'Jedyny wyjątek to opcjonalna Giełda ogłoszeń, która z założenia jest publiczna.',
      'Lokalizacja tylko za Twoją zgodą i tylko przy otwartym ekranie: pomiar pola, rozpoznanie pola, trasa zabiegu.',
      'Wersja darmowa wyświetla banery Google AdMob. Subskrypcja Premium (Google Play) wyłącza reklamy.',
      'Nie mamy własnej analityki i nie sprzedajemy Twoich danych.',
    ],
    body: `
<section><h2>Kim jesteśmy</h2><p>AgroBilans to aplikacja do prowadzenia rachunkowości gospodarstwa (pola, uprawy, zbiory, sprzedaże, koszty, kontrahenci, dziennik zabiegów) dla drobnych producentów warzyw i owoców. Aplikację wydaje ${PUBLISHER} (marka Kimeria), który jest administratorem danych w rozumieniu RODO. Kontakt: ${mail}.</p></section>
<section><h2>Gdzie przechowujemy Twoje dane</h2><p>Wszystko, co wpisujesz do AgroBilansu, trafia wyłącznie do lokalnej bazy danych na Twoim telefonie. Aplikacja nie wysyła tych danych na nasz serwer, nie synchronizuje ich w chmurze i nie udostępnia ich nam ani firmom trzecim. Po odinstalowaniu aplikacji lub wyczyszczeniu jej danych informacje znikają; bez kopii zapasowej nie da się ich odzyskać.</p><p><strong>Jedyny wyjątek to opcjonalna Giełda ogłoszeń</strong>, opisana niżej.</p></section>
<section><h2>Giełda ogłoszeń (opcjonalna)</h2><p>Giełda pozwala wystawiać i przeglądać ogłoszenia sprzedaży płodów rolnych widoczne dla innych. Wymaga to wspólnego miejsca na dane, więc korzysta z zewnętrznego serwera (Supabase, serwery w Unii Europejskiej). Z całej reszty aplikacji korzystasz bez konta. Konto (e-mail i hasło) zakładasz dopiero, gdy chcesz wystawić ogłoszenie. Jeśli Giełda nie jest widoczna w Twojej wersji aplikacji, żadne dane nie trafiają na ten serwer.</p>
<div class="card table">
<div class="row"><div class="k">Co trafia do Giełdy</div><div>Adres e-mail konta, treść ogłoszenia, którą sam wpisujesz (rodzaj płodu, ilość, cena, opis, województwo, opcjonalnie gmina i nazwa gospodarstwa), oraz numer telefonu kontaktowego, który sam podajesz.</div></div>
<div class="row"><div class="k">Kto to widzi</div><div>Treść aktywnego ogłoszenia, łącznie z numerem telefonu, widzi każdy odwiedzający Giełdę, także bez logowania. Adres e-mail konta nie jest nigdzie publicznie pokazywany.</div></div>
<div class="row"><div class="k">Jak długo</div><div>Ogłoszenie jest widoczne 30 dni albo do oznaczenia jako sprzedane lub usunięcia, zależnie od tego, co nastąpi wcześniej. Konto usuniemy na Twoją prośbę wysłaną na ${mail}.</div></div>
</div><p>Dane Giełdy nie są łączone z prywatną bazą Twojego gospodarstwa. To dwa osobne magazyny danych. Podstawą przetwarzania danych Giełdy jest umowa o korzystanie z tej funkcji (art. 6 ust. 1 lit. b RODO).</p></section>
<section><h2>Uprawnienia</h2><div class="card table">
<div class="row"><div class="k">Lokalizacja</div><div>Tylko w funkcjach Premium, które sam uruchamiasz: pomiar granic pola, rozpoznanie, na którym polu stoisz, oraz zapis trasy przejazdu przy zabiegu (pozycja co kilka sekund, tylko dopóki ekran trasy jest otwarty; aplikacja nie używa lokalizacji w tle). Wyniki trafiają do lokalnej bazy. Trasę możesz sam udostępnić jako plik GPX. Poza tymi funkcjami lokalizacja nie jest sprawdzana, a reklamy nie mają do niej dostępu.</div></div>
<div class="row"><div class="k">Pliki</div><div>Aplikacja nie prosi o dostęp do pamięci telefonu. Eksport kopii zapasowej, raportów CSV i PDF, ewidencji zabiegów i trasy GPX przekazuje plik do systemowego okna udostępniania, a import kopii odbywa się przez systemowy wybór pliku, zawsze z Twojej inicjatywy.</div></div>
<div class="row"><div class="k">Internet</div><div>Banery Google AdMob w wersji darmowej, obsługa subskrypcji przez Google Play i opcjonalna Giełda. Dane gospodarstwa nigdy nie są wysyłane przez internet.</div></div>
</div></section>
<section><h2>Kopia zapasowa</h2><p>Funkcja „Kopia zapasowa” w Ustawieniach tworzy plik z pełną zawartością bazy i zapisuje go tam, gdzie wskażesz. Ten plik nie trafia do nas.</p></section>
<section><h2>Reklamy (Google AdMob)</h2><p>W wersji darmowej aplikacja wyświetla banery Google AdMob (nie ma ich w formularzach dodawania i edycji). AdMob może zbierać identyfikator reklamowy urządzenia, przybliżoną lokalizację wyznaczoną z adresu IP, informacje o interakcjach z reklamami i dane diagnostyczne, żeby wyświetlać reklamy, mierzyć ich skuteczność i zapobiegać nadużyciom, zgodnie z <a href="https://policies.google.com/privacy" rel="noopener">polityką prywatności Google</a> (więcej: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">jak Google wykorzystuje dane z aplikacji partnerów</a>). Przy pierwszym uruchomieniu w Europejskim Obszarze Gospodarczym aplikacja pokazuje formularz zgody Google, w którym decydujesz, czy reklamy mogą być spersonalizowane. Reklamy nie mają dostępu do danych wpisanych w aplikacji. Przy aktywnym Premium baner w ogóle nie jest tworzony. Aplikacja nie zawiera własnych narzędzi analitycznych ani raportowania błędów.</p></section>
<section><h2>Zakupy w aplikacji (Premium)</h2><p>AgroBilans Premium to miesięczna subskrypcja obsługiwana przez Google Play Billing. Usuwa reklamy i odblokowuje funkcje Premium (m.in. eksport ewidencji zabiegów, funkcje GPS, zaawansowaną analitykę). Cenę widzisz w aplikacji i w Google Play przed zakupem. Płatność przebiega w całości po stronie Google; aplikacja zapisuje lokalnie tylko informację, czy subskrypcja jest aktywna. Subskrypcję anulujesz w Google Play (Płatności i subskrypcje → Subskrypcje). Po jej wygaśnięciu wszystkie Twoje dane zostają na telefonie bez zmian.</p></section>
<section><h2>Zmiany tej polityki</h2><p>Jeśli zmienimy sposób przetwarzania danych, np. wprowadzając synchronizację w chmurze, nowego dostawcę reklam lub analitykę, zaktualizujemy ten dokument i datę na górze przed wprowadzeniem zmiany do aplikacji.</p></section>`,
  },
  {
    slug: 'wykonbilans', play: 'https://play.google.com/store/apps/details?id=com.wykonbilans.app', cls: 'app-wykon', name: 'WykonBilans', updated: '19 października 2026',
    zakup: 'subskrypcji Premium',
    blurb: 'Dla ekip wykończeniowych: wyceny, cennik materiałów, rzuty pomieszczeń i rozliczenia zleceń.',
    summary: [
      'Klienci, zlecenia, wyceny, cennik, koszty, płatności i rzuty pomieszczeń zostają <strong>tylko na Twoim telefonie</strong>.',
      'Wersja darmowa wyświetla banery Google AdMob. Subskrypcja Premium (Google Play) wyłącza reklamy.',
      'Nie mamy własnej analityki i nie przekazujemy Twoich danych firmom trzecim.',
      'Kopia zapasowa i wycena w PDF to funkcje lokalne: plik trafia tam, gdzie sam go wyślesz, nie do nas.',
    ],
    body: `
<section><h2>Kim jesteśmy</h2><p>WykonBilans to aplikacja dla ekip i firm wykończeniowych: wyceny, cennik materiałów i usług, koszty oraz rozliczenia zleceń. Aplikację wydaje ${PUBLISHER} (marka Kimeria), który jest administratorem danych w rozumieniu RODO. Kontakt: ${mail}.</p></section>
<section><h2>Gdzie przechowujemy Twoje dane</h2><p>Wszystkie dane wpisane do aplikacji, także dane Twoich klientów, zapisują się wyłącznie lokalnie, w bazie na Twoim urządzeniu. Aplikacja nie wysyła ich na żaden nasz serwer i nie ma konta użytkownika. Odinstalowanie aplikacji lub wyczyszczenie jej danych trwale je usuwa, chyba że wcześniej wykonasz kopię zapasową. Za dane swoich klientów, które wpisujesz do aplikacji, odpowiadasz Ty jako ich administrator; my nie mamy do nich dostępu.</p></section>
<section><h2>Uprawnienia</h2><p>Aplikacja deklaruje uprawnienia <code>INTERNET</code> i <code>ACCESS_NETWORK_STATE</code>, potrzebne wyłącznie do wyświetlania reklam i obsługi subskrypcji Premium. Twoje dane nie są wysyłane przez internet. WykonBilans nie prosi o dostęp do lokalizacji, aparatu, mikrofonu ani kontaktów.</p></section>
<section><h2>Kopia zapasowa i wycena w PDF</h2><p>Funkcja „Kopia zapasowa” tworzy pełną kopię bazy i przekazuje ją do systemowego okna udostępniania. Eksport wyceny do PDF (3 pierwsze wyceny za darmo, potem w Premium) tworzy plik w pamięci aplikacji i również przekazuje go do okna udostępniania. Ty decydujesz, gdzie plik trafi. Żaden z tych plików nie przechodzi przez nasze serwery.</p></section>
<section><h2>Reklamy (Google AdMob)</h2><p>W wersji darmowej aplikacja wyświetla banery Google AdMob. AdMob może zbierać identyfikator reklamowy urządzenia, przybliżoną lokalizację wyznaczoną z adresu IP, informacje o interakcjach z reklamami i dane diagnostyczne, żeby wyświetlać reklamy, mierzyć ich skuteczność i zapobiegać nadużyciom, zgodnie z <a href="https://policies.google.com/privacy" rel="noopener">polityką prywatności Google</a> (więcej: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">jak Google wykorzystuje dane z aplikacji partnerów</a>). Przy pierwszym uruchomieniu w Europejskim Obszarze Gospodarczym aplikacja pokazuje formularz zgody Google, w którym decydujesz, czy reklamy mogą być spersonalizowane. Reklamy nie mają dostępu do danych wpisanych w aplikacji. Przy aktywnym Premium baner w ogóle nie jest tworzony. Aplikacja nie zawiera własnych narzędzi analitycznych ani raportowania błędów.</p></section>
<section><h2>Zakupy w aplikacji (Premium)</h2><p>WykonBilans Premium to miesięczna subskrypcja obsługiwana przez Google Play Billing: wersja bez reklam i eksport wycen do PDF bez limitu i bez stopki „wersja próbna”. Cenę widzisz w aplikacji i w Google Play przed zakupem. Płatność przebiega w całości po stronie Google; aplikacja zapisuje lokalnie tylko informację, czy subskrypcja jest aktywna. Subskrypcję anulujesz w Google Play (Płatności i subskrypcje → Subskrypcje). Po jej wygaśnięciu wszystkie Twoje dane zostają na telefonie bez zmian.</p></section>
<section><h2>Zmiany tej polityki</h2><p>Jeśli zakres funkcji się zmieni (nowy dostawca reklam, funkcje wymagające internetu), zaktualizujemy tę stronę i datę na górze dokumentu przed wprowadzeniem zmiany do aplikacji.</p></section>`,
  },
];

const write = (rel, html) => {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log('wrote', rel);
};

write('index.html', page({
  title: 'Kimeria',
  desc: 'Kimeria: polskie aplikacje mobilne Dobitka, AgroBilans i WykonBilans.',
  rel: '',
  canonical: '',
  content: `
<section class="hero">
  <h1>Kimeria</h1>
  <p>Małe, porządnie zrobione aplikacje na Androida, robione w Polsce dla konkretnych ludzi: kibiców, rolników i ekip wykończeniowych.</p>
</section>
<div class="apps">
${apps.map(a => `  <article class="card app ${a.cls}">
    <span class="icon">${ICONS[a.slug]}</span>
    <h2>${a.name}</h2>
    <p>${a.blurb}</p>
    <div class="links">${a.landing ? `<a class="pill" href="${a.slug}/">O grze</a>` : ''}<a class="pill" href="${a.slug}/prywatnosc/">Polityka prywatności</a>${a.play ? `<a class="pill" href="${a.play}" rel="noopener">Google Play</a>` : '<span class="pill muted">Google Play: wkrótce</span>'}</div>
  </article>`).join('\n')}
</div>
<section class="section more">
  <a class="card more-card" href="kalkulator-remontu/"><h2>Kalkulator remontu</h2><p>Policz metry podłogi i ścian, płytki z zapasem oraz koszt materiału i robocizny.</p></a>
  <a class="card more-card" href="dla-firm/"><h2>Aplikacja dla Twojej firmy</h2><p>Robię aplikacje na Androida i proste systemy dla małych firm. Bezpłatna wycena.</p></a>
</section>
<section class="section" id="kontakt">
  <h2>Kontakt</h2>
  <div class="card contact"><dl>
    <dt>Wydawca</dt><dd>${PUBLISHER}</dd>
    <dt>Marka</dt><dd>Kimeria</dd>
    <dt>E-mail</dt><dd>${mail}</dd>
  </dl></div>
</section>`,
}));

for (const a of apps) {
  write(`${a.slug}/prywatnosc/index.html`, page({
    title: `${a.name} — Polityka prywatności`,
    desc: `Polityka prywatności aplikacji ${a.name}.`,
    rel: '../../',
    bodyClass: a.cls,
    canonical: `${a.slug}/prywatnosc/`,
    content: `
<div class="doc-head">
  <span class="app-badge"><span class="icon">${ICONS[a.slug]}</span>${a.name}</span>
  <h1>Polityka prywatności</h1>
  <div class="updated">Ostatnia aktualizacja: ${a.updated || UPDATED}</div>
</div>
<main>
<div class="card summary"><p class="label">W skrócie</p><ul>
${a.summary.map(s => `<li>${s}</li>`).join('\n')}
</ul></div>
${a.body}
${rodo(a)}
</main>`,
  }));
}

for (const a of apps.filter(a => a.landing)) {
  const l = a.landing;
  write(`${a.slug}/index.html`, page({
    title: `${a.name} — ${a.blurb.split('.')[0]}`,
    desc: l.lead,
    rel: '../',
    bodyClass: a.cls,
    canonical: `${a.slug}/`,
    content: `
<div class="doc-head">
  <span class="app-badge"><span class="icon">${ICONS[a.slug]}</span>${a.name}</span>
  <h1>${a.blurb.split('.')[0]}</h1>
  <p class="lead">${l.lead}</p>
</div>
<main>
${l.image ? `<img class="card shot" src="../${l.image}" alt="${a.name}" width="1024" height="500">` : ''}
${l.sections.map(([h, items]) => `<section><h2>${h}</h2><ul>
${items.map(i => `<li>${i}</li>`).join('\n')}
</ul></section>`).join('\n')}
<p>${l.note}</p>
<div class="links">${a.play ? `<a class="pill" href="${a.play}" rel="noopener">Pobierz z Google Play</a>` : '<span class="pill muted">Google Play: wkrótce</span>'}<a class="pill" href="prywatnosc/">Polityka prywatności</a></div>
</main>`,
  }));
}

// Kalkulator kosztorysu remontu (kimeria.pl/kalkulator-remontu/) — darmowy ruch z wyszukiwarki, prowadzi do WykonBilansu.
const WB = apps.find(a => a.slug === 'wykonbilans');
const PRACE = [
  // id, nazwa, powierzchnia, robocizna zł/m², materiał zł/m², czy liczyć zapas
  ['pp', 'Płytki na podłodze', 'podloga', 150, 115, true],
  ['ps', 'Płytki na ścianach', 'sciany_plytki', 160, 115, true],
  ['hi', 'Hydroizolacja (podłoga + strefa prysznica)', 'hydro', 50, 25, false],
  ['gl', 'Gładź na ścianach i suficie', 'malowanie', 40, 8, false],
  ['ma', 'Malowanie ścian i sufitu (2 warstwy)', 'malowanie', 25, 7, false],
];
write('kalkulator-remontu/index.html', page({
  title: 'Kalkulator kosztorysu remontu: metry, materiał i koszt robocizny',
  desc: 'Darmowy kalkulator remontu łazienki i pokoju: policz metry podłogi i ścian, ilość płytek z zapasem oraz koszt materiału i robocizny.',
  rel: '../',
  bodyClass: 'app-wykon',
  canonical: 'kalkulator-remontu/',
  content: `
<div class="doc-head">
  <span class="app-badge"><span class="icon">${ICONS.wykonbilans}</span>Kalkulator remontu</span>
  <h1>Ile kosztuje remont pomieszczenia?</h1>
  <p class="lead">Wpisz wymiary, zaznacz prace i swoje stawki. Kalkulator policzy metry podłogi i ścian, płytki z zapasem oraz koszt materiału i robocizny.</p>
</div>
<main class="calc">
<form id="kalk" class="card calc-form" autocomplete="off">
  <fieldset><legend>Wymiary pomieszczenia</legend>
    <div class="grid3">
      <label for="dl">Długość (m)<input id="dl" type="number" step="0.01" min="0" value="2.5" inputmode="decimal"></label>
      <label for="sz">Szerokość (m)<input id="sz" type="number" step="0.01" min="0" value="1.8" inputmode="decimal"></label>
      <label for="wy">Wysokość (m)<input id="wy" type="number" step="0.01" min="0" value="2.6" inputmode="decimal"></label>
      <label for="ot">Okna i drzwi (m²)<input id="ot" type="number" step="0.01" min="0" value="1.6" inputmode="decimal"></label>
      <label for="wp">Płytki na ścianach do (m)<input id="wp" type="number" step="0.01" min="0" value="2.1" inputmode="decimal"></label>
      <label for="za">Zapas płytek (%)<input id="za" type="number" step="1" min="0" max="50" value="10" inputmode="numeric"></label>
    </div>
  </fieldset>
  <fieldset><legend>Prace i stawki</legend>
    <p class="hint">Stawki są przykładowe. Wpisz własne ceny robocizny i materiału za m².</p>
    <div class="prace">
${PRACE.map(([id, n, , rob, mat]) => `      <div class="praca">
        <label class="chk" for="on_${id}"><input id="on_${id}" type="checkbox" checked> ${n}</label>
        <label for="rob_${id}">Robocizna zł/m²<input id="rob_${id}" type="number" step="1" min="0" value="${rob}" inputmode="decimal"></label>
        <label for="mat_${id}">Materiał zł/m²<input id="mat_${id}" type="number" step="1" min="0" value="${mat}" inputmode="decimal"></label>
      </div>`).join('\n')}
    </div>
  </fieldset>
</form>
<section class="card calc-out" aria-live="polite">
  <div class="metry"><div><span class="k">Podłoga</span><b id="m_podloga">0</b> m²</div><div><span class="k">Obwód</span><b id="m_obwod">0</b> m</div><div><span class="k">Ściany</span><b id="m_sciany">0</b> m²</div><div><span class="k">Płytki na ścianach</span><b id="m_sp">0</b> m²</div></div>
  <div class="tbl"><table><thead><tr><th>Praca</th><th>m²</th><th>Materiał</th><th>Robocizna</th></tr></thead><tbody id="wiersze"></tbody>
  <tfoot><tr><th>Razem</th><td></td><td id="s_mat">0 zł</td><td id="s_rob">0 zł</td></tr></tfoot></table></div>
  <p class="suma">Szacunkowy koszt: <b id="s_all">0 zł</b></p>
  <p class="hint">Wynik orientacyjny. Przed wyceną sprawdź wymiary na miejscu. Płytki liczone z zapasem na docinki.</p>
</section>
<section class="card cta">
  <h2>Wycena dla klienta w kilka minut</h2>
  <p>W aplikacji WykonBilans narysujesz rzut pomieszczenia palcem, a pozycje policzą się z Twojego cennika. Gotową wycenę wyślesz klientowi jako PDF z danymi firmy. Do tego koszty zlecenia, zaliczki i to, ile klient jeszcze jest winien.</p>
  <div class="links"><a class="pill" href="${WB.play}" rel="noopener">Pobierz WykonBilans z Google Play</a></div>
</section>
<section><h2>Jak liczyć metry do remontu</h2><ul>
<li><strong>Podłoga</strong> to długość × szerokość pomieszczenia.</li>
<li><strong>Ściany</strong> to obwód × wysokość, minus okna i drzwi. Obwód to 2 × (długość + szerokość).</li>
<li><strong>Płytki na ścianach</strong> liczysz do wysokości, do której kładziesz płytki, zwykle 2,0–2,2 m w łazience.</li>
<li><strong>Zapas płytek</strong> to zwykle 10%, a przy układaniu po skosie albo dużych formatach 15%.</li>
<li><strong>Sufit</strong> ma tę samą powierzchnię co podłoga i liczy się do gładzi i malowania.</li>
</ul></section>
</main>
<script>
(()=>{
const P=${JSON.stringify(PRACE.map(([id, n, pow, , , zapas]) => ({ id, n, pow, zapas })))};
const $=id=>document.getElementById(id);
const v=id=>{const x=parseFloat(String($(id).value).replace(',','.'));return isFinite(x)&&x>0?x:0;};
const f=n=>n.toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2});
const z=n=>Math.round(n).toLocaleString('pl-PL')+' zł';
function licz(){
  const dl=v('dl'),sz=v('sz'),wy=v('wy'),ot=v('ot'),za=v('za')/100;
  const wp=wy?Math.min(v('wp'),wy):v('wp');
  const podloga=dl*sz, obwod=2*(dl+sz), sciany=Math.max(0,obwod*wy-ot), sp=Math.max(0,obwod*wp-ot);
  const pow={podloga, sciany_plytki:sp, hydro:podloga+Math.min(sp,4), malowanie:Math.max(0,sciany-sp)+podloga};
  $('m_podloga').textContent=f(podloga);$('m_obwod').textContent=f(obwod);$('m_sciany').textContent=f(sciany);$('m_sp').textContent=f(sp);
  let sm=0,sr=0;const rows=[];
  for(const p of P){ if(!$('on_'+p.id).checked) continue;
    const m=pow[p.pow]||0, mat=m*(p.zapas?1+za:1)*v('mat_'+p.id), rob=m*v('rob_'+p.id); sm+=mat; sr+=rob;
    rows.push('<tr><td>'+p.n+'</td><td>'+f(m)+'</td><td>'+z(mat)+'</td><td>'+z(rob)+'</td></tr>'); }
  $('wiersze').innerHTML=rows.join('')||'<tr><td colspan="4">Zaznacz co najmniej jedną pracę.</td></tr>';
  $('s_mat').textContent=z(sm);$('s_rob').textContent=z(sr);$('s_all').textContent=z(sm+sr);
}
$('kalk').addEventListener('input',licz);$('kalk').addEventListener('submit',e=>e.preventDefault());licz();
})();
</script>`,
}));

// Oferta usług (kimeria.pl/dla-firm/) — aplikacje na zamówienie.
write('dla-firm/index.html', page({
  title: 'Aplikacja dla Twojej firmy: Android, rezerwacje, panele, płatności',
  desc: 'Robię aplikacje mobilne i proste systemy dla małych firm: rezerwacje, wyceny, zamówienia, panele administracyjne, płatności online. Bezpłatna wycena.',
  rel: '../',
  canonical: 'dla-firm/',
  content: `
<section class="hero">
  <h1>Aplikacja dla Twojej firmy</h1>
  <p>Robię aplikacje na Androida i proste systemy webowe dla małych firm. Od pomysłu do wersji w Sklepie Play, z jedną osobą do kontaktu przez cały projekt.</p>
</section>
<main>
<section><h2>Co mogę dla Ciebie zrobić</h2><ul>
<li><strong>Aplikacja mobilna na Androida</strong> dla klientów albo pracowników: zamówienia, karta lojalnościowa, katalog, zgłoszenia z terenu, praca bez internetu.</li>
<li><strong>Rezerwacje i zapisy</strong>: kalendarz wizyt, przypomnienia, płatność z góry.</li>
<li><strong>Wyceny, zlecenia i rozliczenia</strong> dla firm usługowych, z PDF-em dla klienta.</li>
<li><strong>Panel administracyjny</strong> do zarządzania danymi zamiast arkusza Excela.</li>
<li><strong>Płatności online</strong> (np. Przelewy24) i subskrypcje w Google Play.</li>
<li><strong>Przeniesienie starej aplikacji</strong> z Xamarin.Forms na .NET MAUI.</li>
</ul></section>
<section><h2>Zrobione i działające</h2>
<div class="apps">
${apps.map(a => `  <article class="card app ${a.cls}">
    <span class="icon">${ICONS[a.slug]}</span>
    <h3>${a.name}</h3>
    <p>${a.blurb}</p>
    <div class="links"><a class="pill" href="${a.play}" rel="noopener">Zobacz w Google Play</a></div>
  </article>`).join('\n')}
</div>
<p>Wszystkie trzy zaprojektowałem, napisałem i wydałem sam: od wyglądu po reklamy, subskrypcje i polityki prywatności zgodne z RODO.</p></section>
<section><h2>Jak pracujemy</h2><ul>
<li><strong>Rozmowa</strong> (30 minut, bezpłatnie): opowiadasz, co ma działać i dla kogo.</li>
<li><strong>Wycena</strong> w ciągu 2 dni roboczych: zakres, termin i stała cena za etap.</li>
<li><strong>Pierwsza wersja do testów</strong> zwykle po 2–4 tygodniach. Sprawdzasz ją na swoim telefonie.</li>
<li><strong>Wydanie i opieka</strong>: publikacja w Sklepie Play, poprawki i rozwój w abonamencie albo na godziny.</li>
</ul>
<p>Faktura od ${PUBLISHER}.</p></section>
<section class="card contact"><h2>Napisz, co chcesz zbudować</h2>
<p>Wystarczą 2–3 zdania o tym, czym zajmuje się firma i co ma robić aplikacja. Odpowiem w ciągu jednego dnia roboczego.</p>
<p class="mailbig"><a href="mailto:${MAIL}?subject=Aplikacja%20dla%20firmy">${MAIL}</a></p></section>
</main>`,
}));

write('favicon.svg', MARK.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"').replaceAll('currentColor', '#211D18'));
write('.nojekyll', '');
write('app-ads.txt', `google.com, ${ADMOB_PUB}, DIRECT, f08c47fec0942fa0
`);

write('404.html', page({
  title: 'Nie znaleziono strony — Kimeria',
  desc: 'Nie ma takiej strony.',
  rel: '/',
  content: `
<section class="hero">
  <h1>Nie ma takiej strony</h1>
  <p>Adres mógł się zmienić. <a href="/">Wróć na stronę główną Kimerii</a>.</p>
</section>`,
}));

const urls = ['', 'kalkulator-remontu/', 'dla-firm/', ...apps.filter(a => a.landing).map(a => `${a.slug}/`), ...apps.map(a => `${a.slug}/prywatnosc/`)];
if (DOMAIN) {
  write('CNAME', DOMAIN + '\n');
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${ORIGIN}/${u}</loc></url>`).join('\n')}
</urlset>
`);
} else {
  for (const f of ['CNAME', 'robots.txt', 'sitemap.xml']) fs.rmSync(path.join(root, f), { force: true });
}
