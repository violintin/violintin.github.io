// The page itself is Polish. Only fixed, authored copy goes into these translations.
const translations = {
  pl: {
    inquiry: 'Dzień dobry! Chcę zapytać o wolny termin występu.',
    play: 'Odtwórz', pause: 'Wstrzymaj', error: 'Nie udało się odtworzyć nagrania.',
    melody: 'Melodia', shchedryk: 'Szczedryk'
  },
  en: {
    title: 'Valentin Borshch — Violinist in Warsaw',
    description: 'Listen to Valentin Borshch, a Warsaw-based violinist. Live violin for weddings, private parties and corporate events.',
    short: 'Live recordings, performances and event bookings.',
    solo: 'Valentin Borshch playing the violin',
    home: 'Valentin Borshch home', menu: 'Menu', navigation: 'Main navigation', language: 'Language',
    shows: 'Performances', about: 'About', contact: 'Contact',
    booking: 'Book an event on WhatsApp', book: 'Book an event',
    inquiry: 'Hi Valentin, are you available to play at my event?',
    role: 'Violinist', city: 'Warsaw, Poland',
    name: 'Valentin <em>Borshch</em>',
    lead: 'Live violin for weddings, private celebrations and corporate events.',
    recordings: 'Live recordings', previous: 'Previous track', next: 'Next track', seek: 'Seek in recording',
    play: 'Play', pause: 'Pause', error: 'Unable to play. Try again.',
    melody: 'Melody', shchedryk: 'Shchedryk',
    motion: 'Scroll animations',
    live: 'Live <em>performances</em>', instagram: 'More on Instagram',
    wedding: 'Violin and piano at a wedding', outdoors: 'Valentin playing outdoors in Saska Kępa',
    windows: 'Valentin and a pianist beside tall windows',
    duo: 'Violin &amp; piano', violin: 'Solo violin', titanic: 'Theme from Titanic',
    bioTitle: 'About <em>me</em>',
    bio: 'I’m Valentin, a violinist based in Warsaw. I play solo, with a pianist and in a string quartet.',
    repertoire: 'My repertoire ranges from Myroslav Skoryk’s <em>Melody</em> to jazz standards like <em>Autumn Leaves</em>. For your event, we’ll choose the music together.',
    education: 'Music education',
    academy: 'Karol Szymanowski Academy of Music <span>Katowice, Poland</span>',
    university: 'Kharkiv I. P. Kotlyarevsky National University of Arts <span>Kharkiv, Ukraine</span>',
    invite: 'Let’s talk <em>music.</em>',
    request: 'Tell me the date and venue of your event. Is there a song you’d especially love to hear?',
    message: 'Message on WhatsApp', copyright: '© Valentin Borshch', top: 'Back to top ↑', close: 'Close video'
  },
  uk: {
    title: 'Валентин Борщ — Скрипаль у Варшаві',
    description: 'Послухайте записи Валентина Борща. Жива музика на весіллях, приватних святах і корпоративах у Варшаві.',
    short: 'Записи, живі виступи та бронювання дат.',
    solo: 'Валентин Борщ грає на скрипці',
    home: 'Валентин Борщ — головна сторінка', menu: 'Меню', navigation: 'Головна навігація', language: 'Мова',
    shows: 'Виступи', about: 'Про мене', contact: 'Контакти',
    booking: 'Запитати про вільну дату у WhatsApp', book: 'Запитати про дату',
    inquiry: 'Вітаю, Валентине! Чи вільна у вас дата для виступу?',
    role: 'Скрипаль', city: 'Варшава, Польща',
    name: 'Валентин <em>Борщ</em>',
    lead: 'Скрипка наживо на весіллях, приватних святах і корпоративах.',
    recordings: 'Записи виступів', previous: 'Попередній твір', next: 'Наступний твір', seek: 'Перемотати запис',
    play: 'Відтворити', pause: 'Призупинити', error: 'Не вдалося відтворити запис.',
    melody: 'Мелодія', shchedryk: 'Щедрик',
    motion: 'Анімація під час прокручування',
    live: 'Виступи <em>наживо</em>', instagram: 'Більше в Instagram',
    wedding: 'Скрипка та фортепіано на весіллі', outdoors: 'Валентин грає просто неба в районі Саська Кемпа',
    windows: 'Валентин і піаніст біля високих вікон',
    duo: 'Скрипка та фортепіано', violin: 'Скрипка соло', titanic: 'Тема з «Титаніка»',
    bioTitle: 'Про <em>мене</em>',
    bio: 'Я Валентин Борщ, скрипаль із Варшави. Граю соло, у дуеті з піаністом та у струнному квартеті.',
    repertoire: 'У моєму репертуарі є і <em>Мелодія</em> Мирослава Скорика, і джазові стандарти, як-от <em>Autumn Leaves</em>. Музику для вашого свята оберемо разом.',
    education: 'Музична освіта',
    academy: 'Музична академія імені Кароля Шимановського <span>Катовіце, Польща</span>',
    university: 'Харківський національний університет мистецтв імені І. П. Котляревського <span>Харків, Україна</span>',
    invite: 'Зіграю <em>для вас.</em>',
    request: 'Напишіть, коли й де відбудеться ваше свято. Чи є мелодія, яку ви особливо хочете почути?',
    message: 'Написати у WhatsApp', copyright: '© Валентин Борщ', top: 'Нагору ↑', close: 'Закрити відео'
  }
};

const fields = Array.from(document.querySelectorAll('[data-i18n]'), element => {
  const [key, attribute] = element.dataset.i18n.split(':');
  translations.pl[key] = attribute ? element.getAttribute(attribute) : element.innerHTML;
  return { element, key, attribute };
});
const languages = document.querySelectorAll('.languages a');

function translate(key) {
  return translations[document.documentElement.lang][key];
}

function setLanguage(lang) {
  document.documentElement.lang = lang;
  for (const { element, key, attribute } of fields) {
    if (attribute) element.setAttribute(attribute, translate(key));
    else element.innerHTML = translate(key);
  }
  for (const link of languages) {
    if (link.hreflang === lang) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('header .button').href = 'https://wa.me/48574065903?text=' + encodeURIComponent(translate('inquiry'));
  document.dispatchEvent(new Event('localechange'));
}

// Keep playback and scroll position when switching. The URL also works when shared.
for (const link of languages) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(location.href);
    url.searchParams.set('lang', link.hreflang);
    history.replaceState(null, '', url);
    setLanguage(link.hreflang);
  });
}
const requested = new URLSearchParams(location.search).get('lang');
setLanguage(requested === 'en' || requested === 'uk' ? requested : 'pl');
