// javascripts tulkošanai

const texts = {
  lv: {
    slogan: "Jūsu grīdas mūsu kaislība",
    nav1: "Sākums",
    nav2: "Pakalpojumi",
    nav3: "Kontakti",
    nav4: "Atsauksmes",
    overlay1: "Apskatīt paveiktos darbus",
    servicesTitle: "Mūsu pakalpojumi",
    service1: "Cementa grīda",
    service2: "Slīpā grīda",
    service3: "Redzamā grīda",
    service4: "Betona darbi • Pamatnes",
    aprakstaTitle: "Par mums",
    service5: "PRO ESTRICH nodrošina grīdu un betona darbu risinājumus ar uzsvaru uz kvalitāti un precizitāti.",
    service6: "Uzņēmums dibināts 2022. gadā, balstoties uz ilggadēju pieredzi betona un estriha grīdu izbūves nozarē, kas nodrošina profesionālu pieeju katram projektam.",
    service7: "PRO ESTRICH specializējas betona un estriha grīdu izbūvē privātajos un komerciālajos objektos, nodrošinot stabilus un ilgmūžīgus risinājumus.",
    service8: "Strādājam ar atbildīgu pieeju, kvalitatīviem materiāliem un skaidru darba procesu, garantējot uzticamu rezultātu katrā projektā.",
    contactTitle: "Sazinies ar mums",
    phone: "📞 Telefons:",
    email: "📧 E-pasts:",
    emailbtn: "Sazināties",
    contactNamePlaceholder: "Tavs vārds",
    contactEmailPlaceholder: "Tavs e-pasts",
    contactMessagePlaceholder: "Ziņa",
    calculatorTitle: "Cenu kalkulators",
    areaLabel: "Platība (m²):",
    thicknessLabel: "Biezums (cm):",
    materialLabel: "Materiāls:",
    materialCement: "Cementa estrich",
    materialAnhydrite: "Anhidrīta estrich",
    calculateBtn: "Aprēķināt",
    resultText: "Aptuvenā cena ir",
    errorEmptyField: "Lūdzu ievadiet vērtību.",
    errorInvalidNumber: "Nederīgs skaitlis.",
    errorMinLimit: "Minimālā vērtība:",
    errorMaxLimit: "Maksimālā vērtība:",
    calcError: "Kļūda aprēķinā.",
    errorMissingData: "Lūdzu ievadi visus datus",
    calcNote: "Cena ietver tikai darbu.<br>Materiāli, transports un papildu izmaksas tiek aprēķinātas individuāli atkarībā no objekta.",
    servicesPageTitle: "Mūsu pakalpojumi",
    servicesPageSubtitle: "Piedāvājam kvalitatīvus grīdu un betona darbus gan privātpersonām, gan uzņēmumiem.",
    service1Title: "Cementa grīda",
    service1Desc: "Klasiska cementa estricha ieklāšana ar augstu precizitāti. Piemērota dzīvojamām un komerctelpām.",
    service2Title: "Slīpā grīda",
    service2Desc: "Slīpo grīdu izbūve dušām, terasēm un tehniskām telpām, nodrošinot pareizu ūdens noteci.",
    service3Title: "Redzamā grīda",
    service3Desc: "Estētiskas un izturīgas redzamās betona grīdas moderniem interjeriem.",
    service4Title: "Betona darbi & pamati",
    service4Desc: "Dažāda veida betona darbi, pamatu izbūve un sagatavošana turpmākajiem darbiem.",
    reviewsTitle: "Atsauksmes",
    reviewsFormTitle: "Atstāj atsauksmi!",
    reviewsNamePlaceholder: "Vārds",
    reviewsTextPlaceholder: "Atsauksme",
    reviewsSubmitBtn: "Sūtīt",
    reviewsNoReviews: "Esi pirmais klients, kas atstāj atsauksmi!",
    reviewSuccess: "Paldies! Atsauksme iesniegta.",
    reviewError: "Kļūda iesniedzot atsauksmi.",
    contactSuccess: "Ziņa nosūtīta veiksmīgi 👍",
    contactError: "Kļūda, mēģiniet vēlreiz ❌", 
    cookieConsentBtn: "Piekrītu", // Changed to match data-key in HTML
    cookieConsentText: "Šī vietne izmanto nepieciešamās sīkdatnes pamatfunkciju nodrošināšanai.",
    cookieConsentDecline: "Noraidīt"
  },

  de: {
    slogan: "Ihr Estrich, unsere Leidenschaft",
    nav1: "Startseite",
    nav2: "Dienstleistungen",
    nav3: "Kontakt",
    nav4: "Bewertungen",
    overlay1: "Abgeschlossene Arbeiten ansehen",
    servicesTitle: "Unsere Dienstleistungen",
    service1: "Zementestrich",
    service2: "Gefälleestrich",
    service3: "Sichtestrich",
    service4: "Betonarbeiten • Fundamente",
    aprakstaTitle: "Über uns",
    service5: "PRO ESTRICH bietet professionelle Estrich- und Betonarbeiten mit Fokus auf Qualität und Präzision.",
    service6: "Das Unternehmen wurde 2022 gegründet und baut auf langjähriger Erfahrung im Beton- und Estrichbereich auf, um einen professionellen Ansatz für jedes Projekt zu gewährleisten.",
    service7: "PRO ESTRICH spezialisiert sich auf die Verlegung von Beton- und Estrichböden in privaten und gewerblichen Objekten und bietet stabile und langlebige Lösungen.",
    service8: "Wir arbeiten mit verantwortungsbewusstem Ansatz, hochwertigen Materialien und klaren Arbeitsprozessen, um bei jedem Projekt zuverlässige Ergebnisse zu garantieren.",
    contactTitle: "Kontaktieren Sie uns",
    phone: "📞 Telefon:",
    email: "📧 E-Mail:",
    emailbtn: "Kontaktieren",
    contactNamePlaceholder: "Ihr Name",
    contactEmailPlaceholder: "Ihre E-Mail",
    contactMessagePlaceholder: "Nachricht",
    calculatorTitle: "Preisrechner",
    areaLabel: "Fläche (m²):",
    thicknessLabel: "Dicke (cm):",
    materialLabel: "Material:",
    materialCement: "Zementestrich",
    materialAnhydrite: "Anhydritestrich",
    calculateBtn: "Berechnen",
    resultText: "Der ungefähre Preis ist",
    errorEmptyField: "Bitte geben Sie einen Wert ein.",
    errorInvalidNumber: "Ungültige Zahl.",
    errorMinLimit: "Mindestwert:",
    errorMaxLimit: "Maximalwert:",
    calcError: "Berechnungsfehler.",
    errorMissingData: "Bitte alle Daten eingeben",
    calcNote: "Der Preis beinhaltet nur die Arbeit.<br>Materialien, Transport und zusätzliche Kosten werden je nach Objekt individuell berechnet.",
    servicesPageTitle: "Unsere Dienstleistungen",
    servicesPageSubtitle: "Wir bieten hochwertige Estrich- und Betonarbeiten für Privat- und Geschäftskunden an.",
    service1Title: "Zementestrich",
    service1Desc: "Klassische Zementestrichverlegung mit hoher Präzision. Geeignet für Wohn- und Gewerberäume.",
    service2Title: "Gefälleestrich",
    service2Desc: "Herstellung von Gefälleestrichen für Duschen, Terrassen und Technikräume mit korrektem Wasserablauf.",
    service3Title: "Sichtestrich",
    service3Desc: "Ästhetische und langlebige Sichtbetonböden für moderne Innenräume.",
    service4Title: "Betonarbeiten & Fundamente",
    service4Desc: "Verschiedene Betonarbeiten, Fundamentbau und Vorbereitung für weitere Bauarbeiten.",
    reviewsTitle: "Bewertungen",
    reviewsFormTitle: "Bewertung hinterlassen!",
    reviewsNamePlaceholder: "Name",
    reviewsTextPlaceholder: "Bewertung",
    reviewsSubmitBtn: "Senden",
    reviewsNoReviews: "Seien Sie der erste Kunde, der eine Bewertung abgibt!",
    reviewSuccess: "Danke! Bewertung gesendet.",
    reviewError: "Fehler beim Senden.",
    contactSuccess: "Nachricht erfolgreich gesendet 👍",
    contactError: "Fehler, bitte versuchen Sie es erneut ❌", 
    cookieConsentBtn: "Zustimmen", // Changed to match data-key in HTML
    cookieConsentText: "Diese Website verwendet essenzielle Cookies für grundlegende Funktionen.",
    cookieConsentDecline: "Ablehnen"
  },

  en: {
    slogan: "Your floor, our passion",
    nav1: "Home",
    nav2: "Services",
    nav3: "Contact",
    nav4: "Reviews",
    overlay1: "View completed projects",
    servicesTitle: "Our Services",
    service1: "Cement Screed",
    service2: "Sloped Screed",
    service3: "Exposed Screed",
    service4: "Concrete Works • Foundations",
    aprakstaTitle: "About Us",
    service5: "PRO ESTRICH provides professional flooring and concrete solutions with a focus on quality and precision.",
    service6: "The company was founded in 2022, built on many years of experience in concrete and screed flooring, ensuring a professional approach for every project.",
    service7: "PRO ESTRICH specializes in concrete and screed flooring for private and commercial projects, providing stable and long-lasting solutions.",
    service8: "We work with a responsible approach, high-quality materials, and a clear workflow, guaranteeing reliable results in every project.",
    contactTitle: "Contact Us",
    phone: "📞 Phone:",
    email: "📧 Email:",
    emailbtn: "Contact",
    contactNamePlaceholder: "Your Name",
    contactEmailPlaceholder: "Your Email",
    contactMessagePlaceholder: "Message",
    calculatorTitle: "Price Calculator",
    areaLabel: "Area (m²):",
    thicknessLabel: "Thickness (cm):",
    materialLabel: "Material:",
    materialCement: "Cement screed",
    materialAnhydrite: "Anhydrite screed",
    calculateBtn: "Calculate",
    resultText: "Approximate price is",
    errorEmptyField: "Please enter a value.",
    errorInvalidNumber: "Invalid number.",
    errorMinLimit: "Minimum value:",
    errorMaxLimit: "Maximum value:",
    calcError: "Calculation error.",
    errorMissingData: "Please enter all data",
    calcNote: "The price includes labor only.<br>Materials, transport and additional costs are calculated individually depending on the object.",
    servicesPageTitle: "Our Services",
    servicesPageSubtitle: "We provide high-quality flooring and concrete works for both private and business clients.",
    service1Title: "Cement Screed",
    service1Desc: "Classic cement screed installation with high precision. Suitable for residential and commercial spaces.",
    service2Title: "Sloped Screed",
    service2Desc: "Construction of sloped screeds for showers, terraces, and technical rooms ensuring proper drainage.",
    service3Title: "Exposed Screed",
    service3Desc: "Aesthetic and durable exposed concrete floors for modern interiors.",
    service4Title: "Concrete Works & Foundations",
    service4Desc: "Various concrete works, foundation construction, and preparation for further building stages.",
    reviewsTitle: "Reviews",
    reviewsFormTitle: "Leave a review!",
    reviewsNamePlaceholder: "Name",
    reviewsTextPlaceholder: "Review",
    reviewsSubmitBtn: "Send",
    reviewsNoReviews: "Be the first customer to leave a review!",
    reviewSuccess: "Thank you! Review submitted.",
    reviewError: "Error submitting review.",
    contactSuccess: "Message sent successfully 👍",
    contactError: "Error, please try again ❌", 
    cookieConsentBtn: "Accept", // Changed to match data-key in HTML
    cookieConsentText: "This website uses essential cookies for basic functionality.",
    cookieConsentDecline: "Decline"
  },

  ru: {
    slogan: "Ваш пол — наша страсть",
    nav1: "Главная",
    nav2: "Услуги",
    nav3: "Контакты",
    nav4: "Отзывы",
    overlay1: "Посмотреть выполненные работы",
    servicesTitle: "Наши услуги",
    service1: "Цементная стяжка",
    service2: "Стяжка с уклоном",
    service3: "Открытая стяжка",
    service4: "Бетонные работы • Фундаменты",
    aprakstaTitle: "О нас",
    service5: "PRO ESTRICH предлагает профессиональные работы по устройству полов и бетонные решения с упором на качество и точность.",
    service6: "Компания основана в 2022 году и опирается на многолетний опыт в области бетонных и стяжечных полов, обеспечивая профессиональный подход к каждому проекту.",
    service7: "PRO ESTRICH специализируется на устройстве бетонных и стяжечных полов в частных и коммерческих объектах, обеспечивая надежные и долговечные решения.",
    service8: "Мы работаем с ответственным подходом, качественными материалами и четким процессом работы, гарантируя надежный результат в каждом проекте.",
    contactTitle: "Свяжитесь с нами",
    phone: "📞 Телефон:",
    email: "📧 Эл. почта:",
    emailbtn: "Связаться",
    contactNamePlaceholder: "Ваше имя",
    contactEmailPlaceholder: "Ваш e-mail",
    contactMessagePlaceholder: "Сообщение",
    calculatorTitle: "Калькулятор цены",
    areaLabel: "Площадь (м²):",
    thicknessLabel: "Толщина (см):",
    materialLabel: "Материал:",
    materialCement: "Цементная стяжка",
    materialAnhydrite: "Анхидритная стяжка",
    calculateBtn: "Рассчитать",
    resultText: "Примерная цена составляет",
    errorEmptyField: "Пожалуйста, введите значение.",
    errorInvalidNumber: "Неверное число.",
    errorMinLimit: "Минимальное значение:",
    errorMaxLimit: "Максимальное значение:",
    calcError: "Ошибка расчета.",
    errorMissingData: "Пожалуйста, введите все данные",
    calcNote: "Цена включает только работу.<br>Материалы, транспорт и дополнительные расходы рассчитываются индивидуально в зависимости от объекта.",
    servicesPageTitle: "Наши услуги",
    servicesPageSubtitle: "Мы предлагаем качественные работы по устройству полов и бетона для частных и коммерческих клиентов.",
    service1Title: "Цементная стяжка",
    service1Desc: "Классическая укладка цементной стяжки с высокой точностью. Подходит для жилых и коммерческих помещений.",
    service2Title: "Стяжка с уклоном",
    service2Desc: "Устройство стяжек с уклоном для душевых, террас и технических помещений с правильным водоотводом.",
    service3Title: "Открытая стяжка",
    service3Desc: "Эстетичные и прочные бетонные полы для современных интерьеров.",
    service4Title: "Бетонные работы и фундаменты",
    service4Desc: "Различные бетонные работы, строительство фундаментов и подготовка к дальнейшим этапам.",
    reviewsTitle: "Отзывы",
    reviewsFormTitle: "Оставить отзыв!",
    reviewsNamePlaceholder: "Имя",
    reviewsTextPlaceholder: "Отзыв",
    reviewsSubmitBtn: "Отправить",
    reviewsNoReviews: "Будьте первым клиентом, оставившим отзыв!",
    reviewSuccess: "Спасибо! Отзыв отправлен.",
    reviewError: "Ошибка при отправке.",
    contactSuccess: "Сообщение успешно отправлено 👍",
    contactError: "Ошибка, попробуйте еще раз ❌", 
    cookieConsentBtn: "Принять", // Changed to match data-key in HTML
    cookieConsentText: "Этот сайт использует необходимые файлы cookie для обеспечения базовой функциональности.",
    cookieConsentDecline: "Отклонить"
  }
};

const languages = ['lv', 'de', 'en', 'ru'];
let currentLangIndex = 1; // Point to 'de'

// Close on outside click
document.addEventListener('click', () => {
  const dropdown = document.querySelector('.lang-dropdown');
  if (dropdown) dropdown.classList.remove('show');
});

// Alias for compatibility with existing code
window.translate = changeLanguage;

// Update language function
function changeLanguage(lang) {
  const elements = document.querySelectorAll('[data-key], [data-placeholder-key], #lang-text');

  // 1. Add fade class to start transition
  elements.forEach(el => el.classList.add('lang-fade'));

  // 2. Wait for fade-out animation to complete (200ms)
  setTimeout(() => {
    localStorage.setItem("lang", lang);

    elements.forEach(el => {
      const key = el.getAttribute('data-key');
      if (key && texts[lang] && texts[lang][key]) {
        el.innerHTML = texts[lang][key];
      }

      const placeholderKey = el.getAttribute('data-placeholder-key');
      if (placeholderKey && texts[lang] && texts[lang][placeholderKey]) {
        el.placeholder = texts[lang][placeholderKey];
      }

      // Update language indicator text
      if (el.id === 'lang-text') {
        el.textContent = lang.toUpperCase();
      }
    });

    // 3. Remove fade class to fade back in with new text
    elements.forEach(el => el.classList.remove('lang-fade'));
  }, 200);
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Determine language (Default to 'de')
  const lang = localStorage.getItem("lang") || "de";

  // 2. Run translation immediately
  changeLanguage(lang);

  // Initialize Dropdown
  const dropdown = document.createElement('div');
  dropdown.className = 'lang-dropdown';
  document.body.appendChild(dropdown);

  languages.forEach(l => {
    const option = document.createElement('div');
    option.className = 'lang-option';
    option.textContent = l.toUpperCase();
    option.addEventListener('click', () => {
      changeLanguage(l);
      dropdown.classList.remove('show');
    });
    dropdown.appendChild(option);
  });

  const langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const rect = langBtn.getBoundingClientRect();
      dropdown.style.top = (rect.bottom + 5) + 'px';
      dropdown.style.left = rect.left + 'px';
      dropdown.classList.toggle('show');
    });
  }

  // 3. Trigger the body fade-in and reveal the page
  document.body.classList.add('fade-in'); // Add fade-in class to trigger animation
  document.body.classList.remove('lang-loading');
  document.body.style.visibility = 'visible'; // Make body visible after translations
});
