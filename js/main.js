/* ============================================
   CASA HAARLEM - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* --- Header scroll behavior --- */
  const header = document.querySelector('.header');
  const topBar = document.querySelector('.top-bar');
  let lastScroll = 0;

  function handleScroll() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --- Mobile menu toggle --- */
  const navToggle = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('open');
      navToggle.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Language switcher --- */
  var LOCAL_LANGS = ['nl', 'en', 'es', 'pl'];
  var pendingGoogleLang = null;
  var LANGUAGE_LABELS = [
    { code: 'en', label: 'English' }, { code: 'zh-CN', label: 'Chinese (Simplified)' }, { code: 'hi', label: 'Hindi' },
    { code: 'es', label: 'Spanish' }, { code: 'fr', label: 'French' }, { code: 'ar', label: 'Arabic' },
    { code: 'bn', label: 'Bengali' }, { code: 'pt', label: 'Portuguese' }, { code: 'ru', label: 'Russian' },
    { code: 'ur', label: 'Urdu' }, { code: 'id', label: 'Indonesian' }, { code: 'de', label: 'German' },
    { code: 'ja', label: 'Japanese' }, { code: 'sw', label: 'Swahili' }, { code: 'mr', label: 'Marathi' },
    { code: 'te', label: 'Telugu' }, { code: 'tr', label: 'Turkish' }, { code: 'ta', label: 'Tamil' },
    { code: 'vi', label: 'Vietnamese' }, { code: 'ko', label: 'Korean' }, { code: 'fa', label: 'Persian' },
    { code: 'ha', label: 'Hausa' }, { code: 'th', label: 'Thai' }, { code: 'jv', label: 'Javanese' },
    { code: 'it', label: 'Italian' }, { code: 'gu', label: 'Gujarati' }, { code: 'kn', label: 'Kannada' },
    { code: 'pl', label: 'Polish' }, { code: 'uk', label: 'Ukrainian' }, { code: 'ml', label: 'Malayalam' },
    { code: 'or', label: 'Odia' }, { code: 'my', label: 'Burmese' }, { code: 'ro', label: 'Romanian' },
    { code: 'nl', label: 'Dutch' }, { code: 'hu', label: 'Hungarian' }, { code: 'cs', label: 'Czech' },
    { code: 'el', label: 'Greek' }, { code: 'sv', label: 'Swedish' }, { code: 'fi', label: 'Finnish' },
    { code: 'no', label: 'Norwegian' }, { code: 'da', label: 'Danish' }, { code: 'he', label: 'Hebrew' },
    { code: 'sr', label: 'Serbian' }, { code: 'bg', label: 'Bulgarian' }, { code: 'hr', label: 'Croatian' },
    { code: 'sk', label: 'Slovak' }, { code: 'sl', label: 'Slovenian' }, { code: 'lt', label: 'Lithuanian' },
    { code: 'lv', label: 'Latvian' }, { code: 'et', label: 'Estonian' }, { code: 'ca', label: 'Catalan' },
    { code: 'eu', label: 'Basque' }, { code: 'gl', label: 'Galician' }, { code: 'is', label: 'Icelandic' },
    { code: 'ga', label: 'Irish' }, { code: 'cy', label: 'Welsh' }, { code: 'mt', label: 'Maltese' },
    { code: 'sq', label: 'Albanian' }, { code: 'mk', label: 'Macedonian' }, { code: 'bs', label: 'Bosnian' },
    { code: 'af', label: 'Afrikaans' }, { code: 'zu', label: 'Zulu' }, { code: 'xh', label: 'Xhosa' },
    { code: 'st', label: 'Sesotho' }, { code: 'so', label: 'Somali' }, { code: 'am', label: 'Amharic' },
    { code: 'ne', label: 'Nepali' }, { code: 'si', label: 'Sinhala' }, { code: 'km', label: 'Khmer' },
    { code: 'lo', label: 'Lao' }, { code: 'mn', label: 'Mongolian' }, { code: 'kk', label: 'Kazakh' },
    { code: 'uz', label: 'Uzbek' }, { code: 'ky', label: 'Kyrgyz' }, { code: 'tg', label: 'Tajik' },
    { code: 'tk', label: 'Turkmen' }, { code: 'az', label: 'Azerbaijani' }, { code: 'hy', label: 'Armenian' },
    { code: 'ka', label: 'Georgian' }, { code: 'ps', label: 'Pashto' }, { code: 'sd', label: 'Sindhi' },
    { code: 'pa', label: 'Punjabi' }, { code: 'yo', label: 'Yoruba' }, { code: 'ig', label: 'Igbo' },
    { code: 'mg', label: 'Malagasy' }, { code: 'ny', label: 'Chichewa' }, { code: 'sn', label: 'Shona' },
    { code: 'ceb', label: 'Cebuano' }, { code: 'hmn', label: 'Hmong' }, { code: 'su', label: 'Sundanese' },
    { code: 'mi', label: 'Maori' }, { code: 'sm', label: 'Samoan' }, { code: 'haw', label: 'Hawaiian' },
    { code: 'co', label: 'Corsican' }, { code: 'lb', label: 'Luxembourgish' }, { code: 'la', label: 'Latin' },
    { code: 'ku', label: 'Kurdish' }, { code: 'yi', label: 'Yiddish' }
  ];

  /* --- Language switching --- */
  var translations = {
    nl: {
      /* Navigation */
      home: 'Home',
      aanbod: 'Aanbod',
      verhuren: 'Verhuren',
      verkopen: 'Verkopen',
      taxaties: 'Taxaties',
      'over-ons': 'Over Ons',
      contact: 'Contact',
      inschrijven: 'Inschrijven',

      /* Common */
      'skip-link': 'Ga naar inhoud',
      'energy-link': 'Regel energie direct',
      'phone-label': 'Telefoon',
      'email-label': 'E-mail',
      'address-label': 'Adres',
      privacy: 'Privacybeleid',
      'btn-contact': 'Neem Contact Op',
      'btn-aanbod': 'Bekijk Aanbod',
      'read-more': 'Lees Meer',
      verhuurd: 'Verhuurd',

      /* Cookie banner */
      'cookie-text': 'Wij gebruiken cookies om uw ervaring op onze website te verbeteren. Door verder te gaan, gaat u akkoord met ons',
      'cookie-link': 'cookiebeleid',
      'cookie-accept': 'Accepteren',
      'cookie-decline': 'Alleen noodzakelijk',

      /* Footer */
      'footer-pages': "Pagina's",
      'footer-info': 'Informatie',
      'footer-contact': 'Contact',
      'footer-hours-label': 'Openingstijden',
      'footer-closed': 'Gesloten',
      'footer-about': 'Casa Haarlem Makelaardij is uw professionele partner in vastgoed sinds 2002.',
      'footer-copyright': 'Casa Haarlem Makelaardij. Alle rechten voorbehouden.',

      /* Newsletter */
      'newsletter-label': 'Interesse?',
      'newsletter-title': 'Blijf Op De Hoogte',
      'newsletter-subtitle': 'Schrijf je in en blijf op de hoogte',
      'newsletter-btn': 'Verstuur',

      /* Homepage hero */
      'hero-title': 'Op zoek naar uw droomwoning?',
      'hero-subtitle': 'Casa Haarlem is uw professionele makelaarskantoor in Haarlem en omgeving. Wij begeleiden u bij het kopen, verkopen, huren en verhuren van woningen.',

      /* Homepage sections */
      'welcome-label': 'Welkom bij Casa Haarlem',
      'intro-title': 'Een goed begin is het halve werk',
      'services-label': 'Onze Diensten',
      'featured-label': 'Ons Aanbod',
      'featured-title': 'Nieuw in Ons Aanbod',
      'services-title': 'Wat kunnen wij voor u betekenen?',
      'reviews-label': 'Recensies',
      'reviews-title': 'Wat Onze Klanten Zeggen',
      'intro-lead': 'Het zoeken naar uw droomwoning is een bijzondere ervaring. Bij Casa Haarlem begrijpen wij dat als geen ander. Met jarenlange ervaring in de Haarlemse woningmarkt staan wij u graag bij.',
      'intro-text': 'Of u nu op zoek bent naar een huurwoning, een koopwoning wilt verkopen, of uw vastgoed wilt laten taxeren - wij bieden persoonlijke begeleiding op maat. Ons team staat klaar om u te helpen bij elke stap van het proces.',
      'home-service-rent-title': 'Verhuren',
      'home-service-rent-text': 'Wij zorgen voor de juiste huurder voor uw woning. Van screening tot contractbeheer, alles wordt professioneel afgehandeld.',
      'home-service-sell-title': 'Verkopen',
      'home-service-sell-text': 'Uw woning in de beste handen. Wij begeleiden het verkoopproces van waardebepaling tot sleuteloverdracht.',
      'home-service-valuation-title': 'Taxaties',
      'home-service-valuation-text': 'Een betrouwbare en onafhankelijke taxatie van uw woning. Gecertificeerd en erkend door alle geldverstrekkers.',
      'home-service-listings-title': 'Aanbod',
      'home-service-listings-text': 'Bekijk ons actuele woningaanbod in Haarlem en omgeving. Van appartementen tot eengezinswoningen.',
      'trust-since': 'Sinds 2002',
      'trust-experience': 'Ervaring',
      'trust-clients': 'Tevreden Klanten',
      'trust-region-title': 'Haarlem',
      'trust-region-subtitle': 'en Omgeving',
      'trust-rating': 'Klantwaardering',
      'home-cta-title': 'Huurwoning of koopwoning?',
      'home-cta-text': 'Of u nu een woning wilt verhuren of verkopen, wij staan voor u klaar met deskundig advies en persoonlijke begeleiding.',
      'footer-about-home': 'Casa Haarlem Makelaardij Vastgoed is uw betrouwbare partner in de Haarlemse woningmarkt. Met persoonlijke aandacht en jarenlange ervaring staan wij voor u klaar.',
      'footer-hours-mon': 'Ma: 12:00 - 17:00',
      'footer-hours-week': 'Di - Vr: 10:00 - 17:00',
      'footer-hours-weekend': 'Za - Zo: Gesloten',
      'footer-copyright-home': '© 2026 Casa Haarlem Makelaardij Vastgoed. Alle rechten voorbehouden.',
      'cookie-text-full': 'Wij gebruiken cookies om uw ervaring op onze website te verbeteren. Door verder te gaan, gaat u akkoord met ons <a href="privacybeleid.html" style="color: var(--color-navy); text-decoration: underline;">privacybeleid</a>.',

      /* ===== CONTACT PAGE ===== */
      'contact-banner-label': 'Contact',
      'contact-banner-title': 'Neem Eenvoudig Contact Op',
      'contact-form-title': 'Stuur Ons Een Bericht',
      'contact-form-intro': 'Heeft u een vraag of wilt u meer informatie? Vul het formulier in en wij nemen zo spoedig mogelijk contact met u op.',
      'contact-label-name': 'Naam',
      'contact-placeholder-name': 'Uw volledige naam',
      'contact-label-email': 'E-mailadres',
      'contact-placeholder-email': 'uw@email.nl',
      'contact-label-phone': 'Telefoonnummer',
      'contact-placeholder-phone': 'Uw telefoonnummer',
      'contact-label-subject': 'Onderwerp',
      'contact-placeholder-subject': 'Onderwerp van uw bericht',
      'contact-label-message': 'Bericht',
      'contact-placeholder-message': 'Uw bericht...',
      'contact-privacy': 'Ik ga akkoord met het <a href="privacybeleid.html" style="color: var(--color-navy); text-decoration: underline;">privacybeleid</a> en geef toestemming voor het verwerken van mijn gegevens.',
      'contact-submit': 'Verstuur Bericht',
      'contact-info-mobile': 'Mobiel',
      'contact-info-whatsapp': 'WhatsApp',
      'contact-info-kvk': 'KvK-nummer',
      'contact-info-btw': 'BTW-nr',
      'contact-newsletter-title': 'Blijf Op De Hoogte',
      'contact-newsletter-text': 'Schrijf je in en ontvang als eerste updates over nieuwe woningen in ons aanbod.',
      'contact-newsletter-btn': 'Verstuur',

      /* Opening hours days */
      'day-mon': 'Ma',
      'day-tue': 'Di',
      'day-wed': 'Wo',
      'day-thu': 'Do',
      'day-fri': 'Vr',
      'day-sat': 'Za',
      'day-sun': 'Zo',

      /* ===== VERHUREN PAGE ===== */
      'verhuren-hero-label': 'Verhuur',
      'verhuren-hero-title': 'Verhuur Uw Huis Eenvoudig en Snel',
      'verhuren-hero-subtitle': 'Met Makelaar Casa Haarlem',
      'verhuren-intro-label': 'Verhuur',
      'verhuren-intro-text': 'Bij ons vindt u niet alleen huizen te huur, u kunt ook bij ons terecht wanneer u zelf een woning wilt verhuren in Haarlem.',
      'verhuren-intro-title': 'Ik wil mijn huis verhuren',
      'verhuren-intro-desc': 'Onze beheertaak bestaat uit het verzorgen van alle correspondentie die samenhangt met het (ver)huren van woningen.',
      'verhuren-why-label': 'Waarom Verhuren?',
      'verhuren-why-title': 'Optimale service voor verhuurders',
      'verhuren-why-text': 'Bij Casa Haarlem streven we ernaar om u en uw verhuurwoning de best mogelijke service te bieden. Wij ontzorgen u volledig bij het verhuurproces en zorgen voor een betrouwbare huurder voor uw woning.',
      'verhuren-process-label': 'Het Proces',
      'verhuren-process-title': 'Hoe werkt het?',
      'verhuren-process-intro': 'In vijf eenvoudige stappen vinden wij de perfecte huurder voor uw woning.',
      'verhuren-step-1': 'Wij maken professionele foto\'s van uw woning.',
      'verhuren-step-2': 'Wij maken effectieve advertenties voor uw woning.',
      'verhuren-step-3': 'Wij vinden geschikte kandidaten.',
      'verhuren-step-4': 'Wij screenen de kandidaten.',
      'verhuren-step-5': 'U heeft een huurder.',
      'verhuren-reviews-label': 'Ervaringen',
      'verhuren-reviews-title': 'Wat onze klanten zeggen',
      'verhuren-newsletter-text': 'Schrijf je in en blijf op de hoogte van nieuwe woningen en verhuurmogelijkheden.',

      /* ===== VERKOPEN PAGE ===== */
      'verkopen-hero-label': 'Verkoop',
      'verkopen-hero-title': 'Uw Partner in Verkoop',
      'verkopen-intro-label': 'Verkoop',
      'verkopen-intro-title': 'Verkoop uw huis zonder gedoe',
      'verkopen-intro-text': 'Bij Casa Haarlem is uw wens om uw huis te verkopen onze topprioriteit. Wij begrijpen dat dit een belangrijke beslissing is, en ons toegewijde team staat klaar om u te begeleiden op deze reis naar een succesvolle en zorgeloze verkoop.',
      'verkopen-intro-desc': 'U heeft besloten uw huis te verkopen en dat het liefst snel en tegen de beste prijs gebeurt, zonder gedoe. Casa Haarlem staat klaar om uw belangen als verkoper te behartigen.',
      'verkopen-nocure': 'Wij werken op basis van no cure no pay',
      'verkopen-nocure-suffix': '— geen verkoop, geen kosten.',
      'verkopen-services-label': 'Onze Diensten',
      'verkopen-services-title': 'Dit doen wij voor u',
      'verkopen-funda-title': 'Plaatsen op funda.nl',
      'verkopen-funda-text': 'Uw woning wordt gepresenteerd met een flitsende fotopresentatie op funda.nl, waar meer dan 200.000 potentiele kopers dagelijks zoeken naar hun droomwoning.',
      'verkopen-neighbors-title': 'Omwonenden informeren',
      'verkopen-neighbors-text': 'Middels een buurtmailing informeren wij de omwonenden over de verkoop van uw woning. Buurtgenoten kennen vaak mensen die graag in de buurt willen wonen.',
      'verkopen-mortgage-title': 'Hypotheek',
      'verkopen-mortgage-text': 'Wij verzorgen de financiele screening en hypotheekverificatie van potentiele kopers, zodat u zeker weet dat de koper uw woning daadwerkelijk kan financieren.',
      'verkopen-extra-label': 'Volledig Pakket',
      'verkopen-extra-title': 'Overige werkzaamheden',
      'verkopen-extra-intro': 'Naast onze hoofddiensten bieden wij een uitgebreid pakket aan aanvullende werkzaamheden.',
      'verkopen-extra-1': 'Aanmelden op VBO Uitwisselingsnet',
      'verkopen-extra-2': 'Tuin-/driehoeksbord plaatsing',
      'verkopen-extra-3': 'Fotoreportage (interieur en exterieur)',
      'verkopen-extra-4': 'Verkoopbrochures en PDF\'s',
      'verkopen-extra-5': 'Bezichtigingsorganisatie en begeleiding',
      'verkopen-extra-6': 'Feedback kopers',
      'verkopen-extra-7': 'Onderhandelingen voeren',
      'verkopen-extra-8': 'Koopakte opstelling',
      'verkopen-extra-9': 'Contact onderhouden met partijen en notaris',
      'verkopen-extra-10': 'Overdracht woning',
      'verkopen-extra-11': 'Servicegarantie',
      'verkopen-extra-12': 'Nazorg',
      'verkopen-extra-13': 'Styling-advies',
      'verkopen-extra-14': 'No cure no pay garantie',
      'verkopen-reviews-label': 'Ervaringen',
      'verkopen-reviews-title': 'Wat onze klanten zeggen',
      'verkopen-newsletter-text': 'Schrijf je in en blijf op de hoogte van nieuwe woningen en verkoopkansen.',

      /* ===== TAXATIES PAGE ===== */
      'taxaties-hero-label': 'Taxaties',
      'taxaties-hero-title': 'Het Belang van een Woningtaxatie',
      'taxaties-hero-subtitle': 'Bij ons vindt u de deskundigheid van onze ervaren taxateur, Casa Haarlem.',
      'taxaties-services-label': 'Onze diensten',
      'taxaties-services-title': 'Dit doen wij voor u',
      'taxaties-obj-title': 'Objectieve waardebeoordeling',
      'taxaties-obj-text': 'Een woningtaxatie biedt een onbevooroordeelde schatting van uw woningwaarde. Casa Haarlem overweegt diverse factoren, zoals locatie, pandconditie, lokale vergelijkbare verkopen en markttrends.',
      'taxaties-fin-title': 'Financiele besluitvorming',
      'taxaties-fin-text': 'Of u nu een hypotheek afsluit, uw woning herfinanciert of eigendom overdraagt, een nauwkeurige taxatie is cruciaal. Geldverstrekkers, verzekeringsmaatschappijen en andere betrokken partijen vertrouwen op het taxatierapport.',
      'taxaties-neg-title': 'Onderhandelingskracht',
      'taxaties-neg-text': 'Bij woningaankoop of -verkoop is een taxatie een waardevol hulpmiddel bij prijsonderhandelingen. Met een objectief taxatierapport in handen, hebt u sterke argumenten.',
      'taxaties-hyp-title': 'Invloed op hypotheekrente',
      'taxaties-hyp-text': 'Casa Haarlem zorgt voor een nauwkeurige waardebepaling, zodat u niet te veel betaalt voor uw hypotheek, wat aanzienlijke besparingen kan opleveren.',
      'taxaties-erf-title': 'Bij erfenis en scheiding',
      'taxaties-erf-text': 'In erfenis- of scheidingssituaties speelt een taxatie een sleutelrol in eerlijke eigendomsverdeling. Casa Haarlem biedt waardevolle ondersteuning.',
      'taxaties-con-title': 'Conclusie',
      'taxaties-con-text': 'Woningtaxatie is essentieel bij belangrijke vastgoedbeslissingen. Vertrouw op de expertise van Casa Haarlem, onze ervaren taxateur.',
      'taxaties-cta-title': 'Interesse in een taxatie?',
      'taxaties-cta-text': 'Neem vandaag nog contact met ons op voor een professionele woningtaxatie door Casa Haarlem.',

      /* ===== OVER ONS PAGE ===== */
      'overons-hero-label': 'Over Ons',
      'overons-hero-title': 'Uw Professionele Woningmakelaar',
      'overons-who-label': 'Wie wij zijn',
      'overons-who-title': 'Deskundig Advies bij Verkoop of Verhuur van Woningen',
      'overons-who-text': 'Casa Haarlem Makelaardij is de expert in het onderhandelen van woonruimtes. Ons doel is om verhuurders en verkopers een geschikte huurder of koper te vinden voor zijn woning en huurders en kopers te helpen met het vinden van een koop of een huurwoning in Haarlem en omgeving.',
      'overons-history-label': 'Onze Geschiedenis',
      'overons-history-title': 'Sinds 2002 Uw Lokale Makelaar',
      'overons-history-text': 'Sinds 2002 is Casa Haarlem uw lokale makelaar waarbij u terecht kan voor advies bij het tijdelijk huren, en verhuren van zowel gestoffeerde als gemeubileerde woonruimtes. Wij kennen de Haarlemse woningmarkt als geen ander en bieden u de beste begeleiding bij iedere stap in het proces.',
      'overons-approach-label': 'Onze Aanpak',
      'overons-approach-title': 'Optimale Service',
      'overons-approach-text-1': 'Bij Casa Haarlem luisteren we actief naar de wensen van woningzoekenden en woningaanbieders. Wij geloven dat persoonlijke aandacht en een gedegen kennis van de lokale markt het verschil maken.',
      'overons-approach-text-2': 'Een dynamisch bedrijf, dat streeft naar een optimale service voor verhuurders, huurders en bedrijven.',
      'overons-values-label': 'Waarom Casa Haarlem',
      'overons-values-title': 'Onze Kernwaarden',
      'overons-satisfaction-title': 'Klanttevredenheid',
      'overons-satisfaction-text': 'Casa Haarlem streeft naar de hoogst mogelijke klanttevredenheid door goed te luisteren naar de wensen van onze klanten.',
      'overons-expertise-title': 'Deskundigheid',
      'overons-expertise-text': 'Casa Haarlem is uw toegewijde partner in de makelaardij en biedt deskundig advies voor zowel tijdelijke verhuur van gestoffeerde als gemeubileerde woningen.',
      'overons-service-title': 'Persoonlijke Service',
      'overons-service-text': 'Bij Casa Haarlem streven we ernaar om u en uw verhuurwoning de best mogelijke service te bieden.',
      'overons-cta-title': 'Wilt u meer weten?',
      'overons-cta-text': 'Neem contact met ons op en ontdek wat Casa Haarlem voor u kan betekenen.',

      /* ===== INSCHRIJVEN PAGE ===== */
      'inschrijven-hero-label': 'Inschrijven',
      'inschrijven-hero-title': 'Schrijf U In',
      'inschrijven-hero-subtitle': 'Registreer u zodat wij de woning kunnen vinden die het beste bij uw wensen past.',
      'inschrijven-intro': 'Vul dit formulier zorgvuldig en volledig in. Wij nemen zo spoedig mogelijk contact met u op.',
      'inschrijven-personal': 'Persoonlijke Gegevens',
      'inschrijven-firstname': 'Voornaam',
      'inschrijven-lastname': 'Achternaam',
      'inschrijven-address': 'Huidige adres',
      'inschrijven-address-placeholder': 'Straat, huisnummer, postcode, plaats',
      'inschrijven-dob': 'Geboortedatum',
      'inschrijven-profession': 'Beroep',
      'inschrijven-profession-placeholder': 'Uw beroep',
      'inschrijven-income': 'Bruto inkomen p.m.',
      'inschrijven-persons': 'Aantal personen',
      'inschrijven-persons-placeholder': 'Totaal aantal personen',
      'inschrijven-children': 'Aantal kinderen',
      'inschrijven-children-placeholder': 'Aantal kinderen',
      'inschrijven-when': 'Per wanneer',
      'inschrijven-housing': 'Woningvoorkeur',
      'inschrijven-type': 'Soort woning',
      'inschrijven-type-select': 'Selecteer type',
      'inschrijven-type-house': 'Eengezinswoning',
      'inschrijven-type-apartment': 'Appartement',
      'inschrijven-type-studio': 'Studio',
      'inschrijven-type-room': 'Kamer',
      'inschrijven-budget': 'Maximale uitgave',
      'inschrijven-budget-placeholder': '\u20AC per maand',
      'inschrijven-pets': 'Huisdieren',
      'inschrijven-select': 'Selecteer',
      'inschrijven-no': 'Nee',
      'inschrijven-yes': 'Ja',
      'inschrijven-smoking': 'Roken',
      'inschrijven-contactinfo': 'Contactgegevens',
      'inschrijven-phone': 'Telefoon',
      'inschrijven-phone-placeholder': 'Uw telefoonnummer',
      'inschrijven-email': 'E-mail',
      'inschrijven-email-placeholder': 'uw@email.nl',
      'inschrijven-extra': 'Aanvullende Informatie',
      'inschrijven-remarks': 'Opmerkingen / wensen',
      'inschrijven-remarks-placeholder': 'Eventuele opmerkingen of specifieke wensen...',
      'inschrijven-id': 'Identiteitsbewijs',
      'inschrijven-upload': 'Klik om te uploaden',
      'inschrijven-upload-hint': 'of sleep bestand hierheen',
      'inschrijven-payslip': 'Loonstrook / werkgeversverklaring',
      'inschrijven-submit': 'Inschrijving Versturen',

      /* ===== AANBOD PAGE ===== */
      'aanbod-hero-label': 'Ons Aanbod',
      'aanbod-hero-title': 'Een Thuis Vinden in Haarlem',
      'aanbod-hero-subtitle': 'Of je nu op zoek bent naar een comfortabele huurwoning of een koopwoning overweegt, wij hebben de perfecte oplossing voor jou.',
      'aanbod-filter-type': 'Soort',
      'aanbod-filter-rental': 'Huurwoning',
      'aanbod-filter-buy': 'Koopwoning',
      'aanbod-filter-room': 'Kamer',
      'aanbod-filter-commercial': 'Bedrijfsruimte',
      'aanbod-filter-price': 'Prijs',
      'aanbod-reviews-label': 'Klantervaringen',
      'aanbod-reviews-title': 'Wat Onze Klanten Zeggen',
      'aanbod-cta-title': 'Uw woning niet gevonden?',
      'aanbod-cta-text': 'Schrijf u in en wij helpen u bij het vinden van uw ideale woning in Haarlem en omgeving.',
      'aanbod-newsletter-text': 'Schrijf je in en blijf op de hoogte van nieuwe woningen',

      /* ===== PRIVACYBELEID PAGE ===== */
      'privacy-label': 'Juridisch',
      'privacy-title': 'Privacybeleid',
      'privacy-h3-1': '1. Inleiding',
      'privacy-p-1': 'Casa Haarlem is verantwoordelijk voor de verwerking van persoonsgegevens zoals weergegeven in deze privacyverklaring.',
      'privacy-h4-contact': 'Contactgegevens',
      'privacy-h3-2': '2. Persoonsgegevens die wij verwerken',
      'privacy-p-2a': 'Organisatie verwerkt je persoonsgegevens doordat je gebruik maakt van onze diensten en/of omdat je deze gegevens zelf aan ons verstrekt.',
      'privacy-p-2b': 'Hieronder vind je een overzicht van de persoonsgegevens die wij verwerken:',
      'privacy-li-name': 'Voor- en achternaam',
      'privacy-li-address': 'Adresgegevens',
      'privacy-li-phone': 'Telefoonnummer',
      'privacy-li-email': 'E-mailadres',
      'privacy-li-activity': 'Gegevens over jouw activiteiten op onze website',
      'privacy-li-browser': 'Internetbrowser en apparaat type',
      'privacy-h3-3': '3. Bijzondere en/of gevoelige persoonsgegevens',
      'privacy-p-3a': 'Onze website en/of dienst heeft niet de intentie gegevens te verzamelen over websitebezoekers die jonger zijn dan 16 jaar. Tenzij ze toestemming hebben van ouders of voogd.',
      'privacy-p-3b': 'Als je er van overtuigd bent dat wij zonder die toestemming persoonlijke gegevens hebben verzameld over een minderjarige, neem dan contact met ons op via info@casahaarlem.nl, dan verwijderen wij deze informatie.',
      'privacy-h3-4': '4. Met welk doel en op basis van welke grondslag wij persoonsgegevens verwerken',
      'privacy-p-4': 'Organisatie verwerkt jouw persoonsgegevens voor de volgende doelen:',
      'privacy-li-newsletter': 'Verzenden van onze nieuwsbrief en/of reclamefolder',
      'privacy-li-call': 'Je te kunnen bellen of e-mailen indien dit nodig is om onze dienstverlening uit te kunnen voeren',
      'privacy-li-surf': 'Organisatie volgt jouw surfgedrag over verschillende websites waarmee wij onze producten en diensten afstemmen op jouw behoefte.',
      'privacy-h3-5': '5. Geautomatiseerde besluitvorming',
      'privacy-p-5a': 'Organisatie neemt de verantwoordelijkheid op basis van geautomatiseerde verwerkingen besluiten over zaken die (aanzienlijke) gevolgen kunnen hebben voor personen.',
      'privacy-p-5b': 'Organisatie gebruikt de volgende computerprogramma\'s of -systemen: Mono',
      'privacy-h3-6': '6. Hoe lang we persoonsgegevens bewaren',
      'privacy-p-6': 'Organisatie bewaart je persoonsgegevens niet langer dan strikt nodig is om de doelen te realiseren waarvoor je gegevens worden verzameld.',
      'privacy-h3-7': '7. Delen van persoonsgegevens met derden',
      'privacy-p-7': 'Organisatie verkoopt jouw gegevens niet aan derden en zal deze uitsluitend verstrekken indien dit nodig is voor de uitvoering van onze overeenkomst met jou of om te voldoen aan een wettelijke verplichting.',
      'privacy-h3-8': '8. Cookies, of vergelijkbare technieken',
      'privacy-p-8a': 'Organisatie gebruikt functionele, analytische en tracking cookies. Een cookie is een klein tekstbestand dat bij het eerste bezoek aan deze website wordt opgeslagen in de browser van je computer, tablet of smartphone.',
      'privacy-p-8b': 'Bij jouw eerste bezoek aan onze website hebben wij je al ge\u00EFnformeerd over deze cookies en hebben we je toestemming gevraagd voor het plaatsen ervan.',
      'privacy-h3-9': '9. Gegevens inzien, aanpassen of verwijderen',
      'privacy-p-9a': 'Je hebt het recht om je persoonsgegevens in te zien, te corrigeren of te verwijderen. Daarnaast heb je het recht om je eventuele toestemming voor de gegevensverwerking in te trekken of bezwaar te maken tegen de verwerking van jouw persoonsgegevens door Organisatie en heb je het recht op gegevensoverdraagbaarheid.',
      'privacy-p-9b': 'We reageren zo snel mogelijk, maar binnen vier weken, op jouw verzoek.',
      'privacy-p-9c': 'Klachten kun je indienen bij de Autoriteit Persoonsgegevens.',
      'privacy-h3-10': '10. Hoe wij persoonsgegevens beveiligen',
      'privacy-p-10': 'Organisatie neemt de bescherming van jouw gegevens serieus en neemt passende maatregelen om misbruik, verlies, onbevoegde toegang, ongewenste openbaarmaking en ongeoorloofde wijziging tegen te gaan.',
      'privacy-newsletter-text': 'Schrijf je in en ontvang als eerste bericht over nieuwe woningen.'
    },
    en: {
      /* Navigation */
      home: 'Home',
      aanbod: 'Properties',
      verhuren: 'Rent',
      verkopen: 'Sell',
      taxaties: 'Valuations',
      'over-ons': 'About Us',
      contact: 'Contact',
      inschrijven: 'Register',

      /* Common */
      'skip-link': 'Skip to content',
      'energy-link': 'Arrange energy directly',
      'phone-label': 'Phone',
      'email-label': 'Email',
      'address-label': 'Address',
      privacy: 'Privacy Policy',
      'btn-contact': 'Contact Us',
      'btn-aanbod': 'View Properties',
      'read-more': 'Read More',
      verhuurd: 'Rented',

      /* Cookie banner */
      'cookie-text': 'We use cookies to improve your experience on our website. By continuing, you agree to our',
      'cookie-link': 'cookie policy',
      'cookie-accept': 'Accept',
      'cookie-decline': 'Essential only',

      /* Footer */
      'footer-pages': 'Pages',
      'footer-info': 'Information',
      'footer-contact': 'Contact',
      'footer-hours-label': 'Opening Hours',
      'footer-closed': 'Closed',
      'footer-about': 'Casa Haarlem Real Estate is your professional partner in property since 2002.',
      'footer-copyright': 'Casa Haarlem Real Estate. All rights reserved.',

      /* Newsletter */
      'newsletter-label': 'Interested?',
      'newsletter-title': 'Stay Informed',
      'newsletter-subtitle': 'Subscribe and stay informed',
      'newsletter-btn': 'Subscribe',

      /* Homepage hero */
      'hero-title': 'Looking for your dream home?',
      'hero-subtitle': 'Casa Haarlem is your professional real estate agency in Haarlem and surrounding areas. We guide you in buying, selling, renting and letting properties.',

      /* Homepage sections */
      'welcome-label': 'Welcome to Casa Haarlem',
      'intro-title': 'A good start is half the work',
      'services-label': 'Our Services',
      'services-title': 'How can we help you?',
      'featured-label': 'Our Properties',
      'featured-title': 'Latest Properties',
      'reviews-label': 'Reviews',
      'reviews-title': 'What Our Clients Say',
      'intro-lead': 'Searching for your dream home is a special experience. At Casa Haarlem, we understand that like no other. With years of experience in the Haarlem housing market, we are happy to guide you.',
      'intro-text': 'Whether you are looking for a rental home, want to sell your property, or need a valuation, we offer personal guidance tailored to your needs. Our team is ready to support you at every step.',
      'home-service-rent-title': 'Rent Out',
      'home-service-rent-text': 'We find the right tenant for your property. From screening to contract management, everything is handled professionally.',
      'home-service-sell-title': 'Sell',
      'home-service-sell-text': 'Your property in the best hands. We guide the entire sales process, from valuation to handover.',
      'home-service-valuation-title': 'Valuations',
      'home-service-valuation-text': 'A reliable and independent valuation of your property. Certified and recognized by all mortgage lenders.',
      'home-service-listings-title': 'Listings',
      'home-service-listings-text': 'Browse our current property listings in Haarlem and surrounding areas. From apartments to family homes.',
      'trust-since': 'Since 2002',
      'trust-experience': 'Experience',
      'trust-clients': 'Satisfied Clients',
      'trust-region-title': 'Haarlem',
      'trust-region-subtitle': 'and Surroundings',
      'trust-rating': 'Client Rating',
      'home-cta-title': 'Rental property or home purchase?',
      'home-cta-text': 'Whether you want to rent out or sell your property, we are here with expert advice and personal guidance.',
      'footer-about-home': 'Casa Haarlem Real Estate is your trusted partner in the Haarlem housing market. With personal attention and years of experience, we are here for you.',
      'footer-hours-mon': 'Mon: 12:00 - 17:00',
      'footer-hours-week': 'Tue - Fri: 10:00 - 17:00',
      'footer-hours-weekend': 'Sat - Sun: Closed',
      'footer-copyright-home': '© 2026 Casa Haarlem Real Estate. All rights reserved.',
      'cookie-text-full': 'We use cookies to improve your experience on our website. By continuing, you agree to our <a href="privacybeleid.html" style="color: var(--color-navy); text-decoration: underline;">privacy policy</a>.',

      /* ===== CONTACT PAGE ===== */
      'contact-banner-label': 'Contact',
      'contact-banner-title': 'Get in Touch Easily',
      'contact-form-title': 'Send Us a Message',
      'contact-form-intro': 'Do you have a question or would you like more information? Fill in the form and we will contact you as soon as possible.',
      'contact-label-name': 'Name',
      'contact-placeholder-name': 'Your full name',
      'contact-label-email': 'Email address',
      'contact-placeholder-email': 'your@email.com',
      'contact-label-phone': 'Phone number',
      'contact-placeholder-phone': 'Your phone number',
      'contact-label-subject': 'Subject',
      'contact-placeholder-subject': 'Subject of your message',
      'contact-label-message': 'Message',
      'contact-placeholder-message': 'Your message...',
      'contact-privacy': 'I agree to the <a href="privacybeleid.html" style="color: var(--color-navy); text-decoration: underline;">privacy policy</a> and consent to the processing of my data.',
      'contact-submit': 'Send Message',
      'contact-info-mobile': 'Mobile',
      'contact-info-whatsapp': 'WhatsApp',
      'contact-info-kvk': 'Chamber of Commerce',
      'contact-info-btw': 'VAT number',
      'contact-newsletter-title': 'Stay Informed',
      'contact-newsletter-text': 'Subscribe and be the first to receive updates on new properties.',
      'contact-newsletter-btn': 'Submit',

      /* Opening hours days */
      'day-mon': 'Mon',
      'day-tue': 'Tue',
      'day-wed': 'Wed',
      'day-thu': 'Thu',
      'day-fri': 'Fri',
      'day-sat': 'Sat',
      'day-sun': 'Sun',

      /* ===== VERHUREN PAGE ===== */
      'verhuren-hero-label': 'Rental',
      'verhuren-hero-title': 'Rent Out Your Home Easily and Quickly',
      'verhuren-hero-subtitle': 'With Real Estate Agent Casa Haarlem',
      'verhuren-intro-label': 'Rental',
      'verhuren-intro-text': 'With us you will not only find houses for rent, you can also come to us when you want to rent out your own property in Haarlem.',
      'verhuren-intro-title': 'I want to rent out my house',
      'verhuren-intro-desc': 'Our management task consists of handling all correspondence related to renting (out) properties.',
      'verhuren-why-label': 'Why Rent Out?',
      'verhuren-why-title': 'Optimal service for landlords',
      'verhuren-why-text': 'At Casa Haarlem we strive to offer you and your rental property the best possible service. We take care of the entire rental process and find a reliable tenant for your property.',
      'verhuren-process-label': 'The Process',
      'verhuren-process-title': 'How does it work?',
      'verhuren-process-intro': 'In five simple steps we find the perfect tenant for your property.',
      'verhuren-step-1': 'We take professional photos of your property.',
      'verhuren-step-2': 'We create effective advertisements for your property.',
      'verhuren-step-3': 'We find suitable candidates.',
      'verhuren-step-4': 'We screen the candidates.',
      'verhuren-step-5': 'You have a tenant.',
      'verhuren-reviews-label': 'Experiences',
      'verhuren-reviews-title': 'What our clients say',
      'verhuren-newsletter-text': 'Subscribe and stay informed about new properties and rental opportunities.',

      /* ===== VERKOPEN PAGE ===== */
      'verkopen-hero-label': 'Sales',
      'verkopen-hero-title': 'Your Partner in Sales',
      'verkopen-intro-label': 'Sales',
      'verkopen-intro-title': 'Sell your home without hassle',
      'verkopen-intro-text': 'At Casa Haarlem, your wish to sell your home is our top priority. We understand that this is an important decision, and our dedicated team is ready to guide you on this journey to a successful and carefree sale.',
      'verkopen-intro-desc': 'You have decided to sell your home and would like it to happen quickly and at the best price, without hassle. Casa Haarlem is ready to represent your interests as a seller.',
      'verkopen-nocure': 'We work on a no cure no pay basis',
      'verkopen-nocure-suffix': '— no sale, no costs.',
      'verkopen-services-label': 'Our Services',
      'verkopen-services-title': 'What we do for you',
      'verkopen-funda-title': 'Listed on funda.nl',
      'verkopen-funda-text': 'Your property will be presented with a stunning photo presentation on funda.nl, where more than 200,000 potential buyers search daily for their dream home.',
      'verkopen-neighbors-title': 'Informing neighbours',
      'verkopen-neighbors-text': 'Through a neighbourhood mailing we inform the neighbours about the sale of your property. Neighbours often know people who would like to live in the area.',
      'verkopen-mortgage-title': 'Mortgage',
      'verkopen-mortgage-text': 'We handle the financial screening and mortgage verification of potential buyers, so you can be sure the buyer can actually finance your property.',
      'verkopen-extra-label': 'Complete Package',
      'verkopen-extra-title': 'Additional services',
      'verkopen-extra-intro': 'In addition to our main services, we offer a comprehensive package of additional services.',
      'verkopen-extra-1': 'Registration on VBO Exchange Network',
      'verkopen-extra-2': 'Garden/triangle sign placement',
      'verkopen-extra-3': 'Photo report (interior and exterior)',
      'verkopen-extra-4': 'Sales brochures and PDFs',
      'verkopen-extra-5': 'Viewing organisation and guidance',
      'verkopen-extra-6': 'Buyer feedback',
      'verkopen-extra-7': 'Conducting negotiations',
      'verkopen-extra-8': 'Purchase agreement drafting',
      'verkopen-extra-9': 'Maintaining contact with parties and notary',
      'verkopen-extra-10': 'Property transfer',
      'verkopen-extra-11': 'Service guarantee',
      'verkopen-extra-12': 'Aftercare',
      'verkopen-extra-13': 'Styling advice',
      'verkopen-extra-14': 'No cure no pay guarantee',
      'verkopen-reviews-label': 'Experiences',
      'verkopen-reviews-title': 'What our clients say',
      'verkopen-newsletter-text': 'Subscribe and stay informed about new properties and sales opportunities.',

      /* ===== TAXATIES PAGE ===== */
      'taxaties-hero-label': 'Valuations',
      'taxaties-hero-title': 'The Importance of a Property Valuation',
      'taxaties-hero-subtitle': 'With us you will find the expertise of our experienced valuator, Casa Haarlem.',
      'taxaties-services-label': 'Our services',
      'taxaties-services-title': 'What we do for you',
      'taxaties-obj-title': 'Objective value assessment',
      'taxaties-obj-text': 'A property valuation provides an unbiased estimate of your property value. Casa Haarlem considers various factors, such as location, property condition, local comparable sales and market trends.',
      'taxaties-fin-title': 'Financial decision making',
      'taxaties-fin-text': 'Whether you are taking out a mortgage, refinancing your property or transferring ownership, an accurate valuation is crucial. Lenders, insurance companies and other involved parties rely on the valuation report.',
      'taxaties-neg-title': 'Negotiating power',
      'taxaties-neg-text': 'When buying or selling property, a valuation is a valuable tool in price negotiations. With an objective valuation report in hand, you have strong arguments.',
      'taxaties-hyp-title': 'Influence on mortgage interest',
      'taxaties-hyp-text': 'Casa Haarlem ensures an accurate valuation, so you do not overpay on your mortgage, which can result in significant savings.',
      'taxaties-erf-title': 'In inheritance and divorce',
      'taxaties-erf-text': 'In inheritance or divorce situations, a valuation plays a key role in fair property distribution. Casa Haarlem provides valuable support.',
      'taxaties-con-title': 'Conclusion',
      'taxaties-con-text': 'Property valuation is essential for important real estate decisions. Trust the expertise of Casa Haarlem, our experienced valuator.',
      'taxaties-cta-title': 'Interested in a valuation?',
      'taxaties-cta-text': 'Contact us today for a professional property valuation by Casa Haarlem.',

      /* ===== OVER ONS PAGE ===== */
      'overons-hero-label': 'About Us',
      'overons-hero-title': 'Your Professional Property Agent',
      'overons-who-label': 'Who we are',
      'overons-who-title': 'Expert Advice on Selling or Renting Properties',
      'overons-who-text': 'Casa Haarlem Real Estate is the expert in negotiating living spaces. Our goal is to find landlords and sellers a suitable tenant or buyer for their property and to help tenants and buyers find a purchase or rental property in Haarlem and surroundings.',
      'overons-history-label': 'Our History',
      'overons-history-title': 'Your Local Agent Since 2002',
      'overons-history-text': 'Since 2002, Casa Haarlem has been your local real estate agent where you can get advice on temporary renting and letting of both furnished and unfurnished living spaces. We know the Haarlem housing market like no other and offer you the best guidance at every step of the process.',
      'overons-approach-label': 'Our Approach',
      'overons-approach-title': 'Optimal Service',
      'overons-approach-text-1': 'At Casa Haarlem we actively listen to the wishes of property seekers and providers. We believe that personal attention and thorough knowledge of the local market make the difference.',
      'overons-approach-text-2': 'A dynamic company, striving for optimal service for landlords, tenants and businesses.',
      'overons-values-label': 'Why Casa Haarlem',
      'overons-values-title': 'Our Core Values',
      'overons-satisfaction-title': 'Customer Satisfaction',
      'overons-satisfaction-text': 'Casa Haarlem strives for the highest possible customer satisfaction by listening carefully to the wishes of our clients.',
      'overons-expertise-title': 'Expertise',
      'overons-expertise-text': 'Casa Haarlem is your dedicated partner in real estate and offers expert advice for both temporary rental of furnished and unfurnished properties.',
      'overons-service-title': 'Personal Service',
      'overons-service-text': 'At Casa Haarlem we strive to offer you and your rental property the best possible service.',
      'overons-cta-title': 'Want to know more?',
      'overons-cta-text': 'Contact us and discover what Casa Haarlem can do for you.',

      /* ===== INSCHRIJVEN PAGE ===== */
      'inschrijven-hero-label': 'Register',
      'inschrijven-hero-title': 'Register Now',
      'inschrijven-hero-subtitle': 'Register so we can find the property that best suits your needs.',
      'inschrijven-intro': 'Please fill in this form carefully and completely. We will contact you as soon as possible.',
      'inschrijven-personal': 'Personal Details',
      'inschrijven-firstname': 'First name',
      'inschrijven-lastname': 'Last name',
      'inschrijven-address': 'Current address',
      'inschrijven-address-placeholder': 'Street, house number, postal code, city',
      'inschrijven-dob': 'Date of birth',
      'inschrijven-profession': 'Profession',
      'inschrijven-profession-placeholder': 'Your profession',
      'inschrijven-income': 'Gross income p.m.',
      'inschrijven-persons': 'Number of persons',
      'inschrijven-persons-placeholder': 'Total number of persons',
      'inschrijven-children': 'Number of children',
      'inschrijven-children-placeholder': 'Number of children',
      'inschrijven-when': 'Starting from',
      'inschrijven-housing': 'Housing Preference',
      'inschrijven-type': 'Type of property',
      'inschrijven-type-select': 'Select type',
      'inschrijven-type-house': 'Family home',
      'inschrijven-type-apartment': 'Apartment',
      'inschrijven-type-studio': 'Studio',
      'inschrijven-type-room': 'Room',
      'inschrijven-budget': 'Maximum budget',
      'inschrijven-budget-placeholder': '\u20AC per month',
      'inschrijven-pets': 'Pets',
      'inschrijven-select': 'Select',
      'inschrijven-no': 'No',
      'inschrijven-yes': 'Yes',
      'inschrijven-smoking': 'Smoking',
      'inschrijven-contactinfo': 'Contact Details',
      'inschrijven-phone': 'Phone',
      'inschrijven-phone-placeholder': 'Your phone number',
      'inschrijven-email': 'Email',
      'inschrijven-email-placeholder': 'your@email.com',
      'inschrijven-extra': 'Additional Information',
      'inschrijven-remarks': 'Remarks / wishes',
      'inschrijven-remarks-placeholder': 'Any remarks or specific wishes...',
      'inschrijven-id': 'Identity document',
      'inschrijven-upload': 'Click to upload',
      'inschrijven-upload-hint': 'or drag file here',
      'inschrijven-payslip': 'Payslip / employer statement',
      'inschrijven-submit': 'Submit Registration',

      /* ===== AANBOD PAGE ===== */
      'aanbod-hero-label': 'Our Properties',
      'aanbod-hero-title': 'Finding a Home in Haarlem',
      'aanbod-hero-subtitle': 'Whether you are looking for a comfortable rental or considering buying, we have the perfect solution for you.',
      'aanbod-filter-type': 'Type',
      'aanbod-filter-rental': 'Rental',
      'aanbod-filter-buy': 'For sale',
      'aanbod-filter-room': 'Room',
      'aanbod-filter-commercial': 'Commercial',
      'aanbod-filter-price': 'Price',
      'aanbod-reviews-label': 'Client experiences',
      'aanbod-reviews-title': 'What Our Clients Say',
      'aanbod-cta-title': 'Property not found?',
      'aanbod-cta-text': 'Register and we will help you find your ideal property in Haarlem and surroundings.',
      'aanbod-newsletter-text': 'Subscribe and stay informed about new properties',

      /* ===== PRIVACYBELEID PAGE ===== */
      'privacy-label': 'Legal',
      'privacy-title': 'Privacy Policy',
      'privacy-h3-1': '1. Introduction',
      'privacy-p-1': 'Casa Haarlem is responsible for the processing of personal data as shown in this privacy statement.',
      'privacy-h4-contact': 'Contact details',
      'privacy-h3-2': '2. Personal data we process',
      'privacy-p-2a': 'The organisation processes your personal data because you use our services and/or because you provide this data to us yourself.',
      'privacy-p-2b': 'Below you will find an overview of the personal data we process:',
      'privacy-li-name': 'First and last name',
      'privacy-li-address': 'Address details',
      'privacy-li-phone': 'Phone number',
      'privacy-li-email': 'Email address',
      'privacy-li-activity': 'Data about your activities on our website',
      'privacy-li-browser': 'Internet browser and device type',
      'privacy-h3-3': '3. Special and/or sensitive personal data',
      'privacy-p-3a': 'Our website and/or service does not intend to collect data about website visitors who are younger than 16 years old. Unless they have permission from parents or guardians.',
      'privacy-p-3b': 'If you are convinced that we have collected personal data about a minor without that consent, please contact us at info@casahaarlem.nl, and we will delete this information.',
      'privacy-h3-4': '4. Purpose and legal basis for processing personal data',
      'privacy-p-4': 'The organisation processes your personal data for the following purposes:',
      'privacy-li-newsletter': 'Sending our newsletter and/or advertising brochure',
      'privacy-li-call': 'To be able to call or email you if necessary to carry out our services',
      'privacy-li-surf': 'The organisation tracks your browsing behaviour across different websites to tailor our products and services to your needs.',
      'privacy-h3-5': '5. Automated decision-making',
      'privacy-p-5a': 'The organisation takes responsibility based on automated processing for decisions about matters that can have (significant) consequences for individuals.',
      'privacy-p-5b': 'The organisation uses the following computer programs or systems: Mono',
      'privacy-h3-6': '6. How long we retain personal data',
      'privacy-p-6': 'The organisation does not retain your personal data longer than strictly necessary to achieve the purposes for which your data is collected.',
      'privacy-h3-7': '7. Sharing personal data with third parties',
      'privacy-p-7': 'The organisation does not sell your data to third parties and will only provide it if necessary for the execution of our agreement with you or to comply with a legal obligation.',
      'privacy-h3-8': '8. Cookies or similar technologies',
      'privacy-p-8a': 'The organisation uses functional, analytical and tracking cookies. A cookie is a small text file that is stored in the browser of your computer, tablet or smartphone on the first visit to this website.',
      'privacy-p-8b': 'On your first visit to our website, we already informed you about these cookies and asked your permission to place them.',
      'privacy-h3-9': '9. Viewing, modifying or deleting data',
      'privacy-p-9a': 'You have the right to view, correct or delete your personal data. You also have the right to withdraw your consent to data processing or to object to the processing of your personal data by the organisation and you have the right to data portability.',
      'privacy-p-9b': 'We will respond as quickly as possible, but within four weeks, to your request.',
      'privacy-p-9c': 'You can file complaints with the Dutch Data Protection Authority.',
      'privacy-h3-10': '10. How we protect personal data',
      'privacy-p-10': 'The organisation takes the protection of your data seriously and takes appropriate measures to prevent misuse, loss, unauthorised access, unwanted disclosure and unauthorised modification.',
      'privacy-newsletter-text': 'Subscribe and be the first to hear about new properties.'
    },
    es: {
      /* Navigation */
      home: 'Inicio',
      aanbod: 'Propiedades',
      verhuren: 'Alquilar',
      verkopen: 'Vender',
      taxaties: 'Tasaciones',
      'over-ons': 'Sobre Nosotros',
      contact: 'Contacto',
      inschrijven: 'Registrarse',

      /* Common */
      'skip-link': 'Ir al contenido',
      'energy-link': 'Gestione energia directamente',
      'phone-label': 'Telefono',
      'email-label': 'Correo',
      'address-label': 'Direccion',
      privacy: 'Politica de Privacidad',
      'btn-contact': 'Contactenos',
      'btn-aanbod': 'Ver Propiedades',
      'read-more': 'Leer Mas',
      verhuurd: 'Alquilado',

      /* Cookie banner */
      'cookie-text': 'Utilizamos cookies para mejorar su experiencia en nuestro sitio web. Al continuar, acepta nuestra',
      'cookie-link': 'politica de cookies',
      'cookie-accept': 'Aceptar',
      'cookie-decline': 'Solo necesarias',

      /* Footer */
      'footer-pages': 'Paginas',
      'footer-info': 'Informacion',
      'footer-contact': 'Contacto',
      'footer-hours-label': 'Horario',
      'footer-closed': 'Cerrado',
      'footer-about': 'Casa Haarlem Inmobiliaria es su socio profesional en bienes raices desde 2002.',
      'footer-copyright': 'Casa Haarlem Inmobiliaria. Todos los derechos reservados.',

      /* Newsletter */
      'newsletter-label': 'Interesado?',
      'newsletter-title': 'Mantengase Informado',
      'newsletter-subtitle': 'Suscribase y mantengase informado',
      'newsletter-btn': 'Enviar',

      /* Homepage hero */
      'hero-title': 'Buscando su casa ideal?',
      'hero-subtitle': 'Casa Haarlem es su agencia inmobiliaria profesional en Haarlem y alrededores. Le guiamos en la compra, venta, alquiler de propiedades.',

      /* Homepage sections */
      'welcome-label': 'Bienvenido a Casa Haarlem',
      'intro-title': 'Un buen comienzo es la mitad del trabajo',
      'services-label': 'Nuestros Servicios',
      'services-title': 'Que podemos hacer por usted?',
      'featured-label': 'Nuestras Propiedades',
      'featured-title': 'Ultimas Propiedades',
      'reviews-label': 'Resenas',
      'reviews-title': 'Lo Que Dicen Nuestros Clientes',
      'intro-lead': 'Buscar su hogar ideal es una experiencia especial. En Casa Haarlem lo entendemos como nadie. Con anos de experiencia en el mercado inmobiliario de Haarlem, estaremos encantados de ayudarle.',
      'intro-text': 'Ya sea que busque una vivienda de alquiler, quiera vender su propiedad o necesite una tasacion, ofrecemos acompanamiento personalizado. Nuestro equipo esta listo para ayudarle en cada paso.',
      'home-service-rent-title': 'Alquilar',
      'home-service-rent-text': 'Encontramos al inquilino adecuado para su propiedad. Desde la evaluacion hasta la gestion del contrato, todo se maneja profesionalmente.',
      'home-service-sell-title': 'Vender',
      'home-service-sell-text': 'Su propiedad en las mejores manos. Le guiamos durante todo el proceso de venta, desde la valoracion hasta la entrega.',
      'home-service-valuation-title': 'Tasaciones',
      'home-service-valuation-text': 'Una tasacion fiable e independiente de su propiedad. Certificada y reconocida por todas las entidades hipotecarias.',
      'home-service-listings-title': 'Oferta',
      'home-service-listings-text': 'Consulte nuestra oferta actual de viviendas en Haarlem y alrededores. Desde apartamentos hasta casas familiares.',
      'trust-since': 'Desde 2002',
      'trust-experience': 'Experiencia',
      'trust-clients': 'Clientes Satisfechos',
      'trust-region-title': 'Haarlem',
      'trust-region-subtitle': 'y Alrededores',
      'trust-rating': 'Valoracion de Clientes',
      'home-cta-title': 'Vivienda en alquiler o compra?',
      'home-cta-text': 'Tanto si quiere alquilar como vender su vivienda, estamos para ayudarle con asesoramiento experto y acompanamiento personal.',
      'footer-about-home': 'Casa Haarlem Inmobiliaria es su socio de confianza en el mercado inmobiliario de Haarlem. Con atencion personal y anos de experiencia, estamos para usted.',
      'footer-hours-mon': 'Lu: 12:00 - 17:00',
      'footer-hours-week': 'Ma - Vi: 10:00 - 17:00',
      'footer-hours-weekend': 'Sa - Do: Cerrado',
      'footer-copyright-home': '© 2026 Casa Haarlem Inmobiliaria. Todos los derechos reservados.',
      'cookie-text-full': 'Utilizamos cookies para mejorar su experiencia en nuestro sitio web. Al continuar, acepta nuestra <a href="privacybeleid.html" style="color: var(--color-navy); text-decoration: underline;">politica de privacidad</a>.',

      /* ===== CONTACT PAGE ===== */
      'contact-banner-label': 'Contacto',
      'contact-banner-title': 'Contactenos Facilmente',
      'contact-form-title': 'Envienos un Mensaje',
      'contact-form-intro': 'Tiene una pregunta o desea mas informacion? Complete el formulario y nos pondremos en contacto con usted lo antes posible.',
      'contact-label-name': 'Nombre',
      'contact-placeholder-name': 'Su nombre completo',
      'contact-label-email': 'Correo electronico',
      'contact-placeholder-email': 'su@email.com',
      'contact-label-phone': 'Numero de telefono',
      'contact-placeholder-phone': 'Su numero de telefono',
      'contact-label-subject': 'Asunto',
      'contact-placeholder-subject': 'Asunto de su mensaje',
      'contact-label-message': 'Mensaje',
      'contact-placeholder-message': 'Su mensaje...',
      'contact-privacy': 'Acepto la <a href="privacybeleid.html" style="color: var(--color-navy); text-decoration: underline;">politica de privacidad</a> y doy consentimiento para el procesamiento de mis datos.',
      'contact-submit': 'Enviar Mensaje',
      'contact-info-mobile': 'Movil',
      'contact-info-whatsapp': 'WhatsApp',
      'contact-info-kvk': 'Camara de Comercio',
      'contact-info-btw': 'Numero de IVA',
      'contact-newsletter-title': 'Mantengase Informado',
      'contact-newsletter-text': 'Suscribase y sea el primero en recibir actualizaciones sobre nuevas propiedades.',
      'contact-newsletter-btn': 'Enviar',

      /* Opening hours days */
      'day-mon': 'Lu',
      'day-tue': 'Ma',
      'day-wed': 'Mi',
      'day-thu': 'Ju',
      'day-fri': 'Vi',
      'day-sat': 'Sa',
      'day-sun': 'Do',

      /* ===== VERHUREN PAGE ===== */
      'verhuren-hero-label': 'Alquiler',
      'verhuren-hero-title': 'Alquile Su Casa Facil y Rapido',
      'verhuren-hero-subtitle': 'Con el Agente Inmobiliario Casa Haarlem',
      'verhuren-intro-label': 'Alquiler',
      'verhuren-intro-text': 'Con nosotros no solo encontrara casas en alquiler, tambien puede acudir a nosotros cuando desee alquilar su propia propiedad en Haarlem.',
      'verhuren-intro-title': 'Quiero alquilar mi casa',
      'verhuren-intro-desc': 'Nuestra tarea de gestion consiste en manejar toda la correspondencia relacionada con el alquiler de propiedades.',
      'verhuren-why-label': 'Por que alquilar?',
      'verhuren-why-title': 'Servicio optimo para propietarios',
      'verhuren-why-text': 'En Casa Haarlem nos esforzamos por ofrecerle a usted y a su propiedad de alquiler el mejor servicio posible. Nos encargamos de todo el proceso de alquiler y encontramos un inquilino confiable para su propiedad.',
      'verhuren-process-label': 'El Proceso',
      'verhuren-process-title': 'Como funciona?',
      'verhuren-process-intro': 'En cinco sencillos pasos encontramos el inquilino perfecto para su propiedad.',
      'verhuren-step-1': 'Tomamos fotos profesionales de su propiedad.',
      'verhuren-step-2': 'Creamos anuncios efectivos para su propiedad.',
      'verhuren-step-3': 'Encontramos candidatos adecuados.',
      'verhuren-step-4': 'Evaluamos a los candidatos.',
      'verhuren-step-5': 'Usted tiene un inquilino.',
      'verhuren-reviews-label': 'Experiencias',
      'verhuren-reviews-title': 'Lo que dicen nuestros clientes',
      'verhuren-newsletter-text': 'Suscribase y mantengase informado sobre nuevas propiedades y oportunidades de alquiler.',

      /* ===== VERKOPEN PAGE ===== */
      'verkopen-hero-label': 'Venta',
      'verkopen-hero-title': 'Su Socio en Ventas',
      'verkopen-intro-label': 'Venta',
      'verkopen-intro-title': 'Venda su casa sin complicaciones',
      'verkopen-intro-text': 'En Casa Haarlem, su deseo de vender su casa es nuestra maxima prioridad. Entendemos que esta es una decision importante, y nuestro equipo dedicado esta listo para guiarle en este viaje hacia una venta exitosa y sin preocupaciones.',
      'verkopen-intro-desc': 'Ha decidido vender su casa y le gustaria que sucediera rapido y al mejor precio, sin complicaciones. Casa Haarlem esta listo para representar sus intereses como vendedor.',
      'verkopen-nocure': 'Trabajamos con la garantia de no cure no pay',
      'verkopen-nocure-suffix': '— sin venta, sin costos.',
      'verkopen-services-label': 'Nuestros Servicios',
      'verkopen-services-title': 'Lo que hacemos por usted',
      'verkopen-funda-title': 'Publicacion en funda.nl',
      'verkopen-funda-text': 'Su propiedad sera presentada con una impresionante presentacion fotografica en funda.nl, donde mas de 200.000 compradores potenciales buscan diariamente su casa ideal.',
      'verkopen-neighbors-title': 'Informar a los vecinos',
      'verkopen-neighbors-text': 'Mediante un correo vecinal informamos a los residentes sobre la venta de su propiedad. Los vecinos a menudo conocen personas que les gustaria vivir en la zona.',
      'verkopen-mortgage-title': 'Hipoteca',
      'verkopen-mortgage-text': 'Nos encargamos de la evaluacion financiera y verificacion hipotecaria de compradores potenciales, para que usted este seguro de que el comprador puede financiar su propiedad.',
      'verkopen-extra-label': 'Paquete Completo',
      'verkopen-extra-title': 'Servicios adicionales',
      'verkopen-extra-intro': 'Ademas de nuestros servicios principales, ofrecemos un paquete completo de servicios adicionales.',
      'verkopen-extra-1': 'Registro en la Red de Intercambio VBO',
      'verkopen-extra-2': 'Colocacion de carteles de jardin/triangulo',
      'verkopen-extra-3': 'Reportaje fotografico (interior y exterior)',
      'verkopen-extra-4': 'Folletos de venta y PDFs',
      'verkopen-extra-5': 'Organizacion y acompanamiento de visitas',
      'verkopen-extra-6': 'Feedback de compradores',
      'verkopen-extra-7': 'Conduccion de negociaciones',
      'verkopen-extra-8': 'Redaccion del contrato de compra',
      'verkopen-extra-9': 'Mantenimiento de contacto con partes y notario',
      'verkopen-extra-10': 'Transferencia de propiedad',
      'verkopen-extra-11': 'Garantia de servicio',
      'verkopen-extra-12': 'Servicio post-venta',
      'verkopen-extra-13': 'Consejo de decoracion',
      'verkopen-extra-14': 'Garantia no cure no pay',
      'verkopen-reviews-label': 'Experiencias',
      'verkopen-reviews-title': 'Lo que dicen nuestros clientes',
      'verkopen-newsletter-text': 'Suscribase y mantengase informado sobre nuevas propiedades y oportunidades de venta.',

      /* ===== TAXATIES PAGE ===== */
      'taxaties-hero-label': 'Tasaciones',
      'taxaties-hero-title': 'La Importancia de una Tasacion Inmobiliaria',
      'taxaties-hero-subtitle': 'Con nosotros encontrara la experiencia de nuestro tasador experimentado, Casa Haarlem.',
      'taxaties-services-label': 'Nuestros servicios',
      'taxaties-services-title': 'Lo que hacemos por usted',
      'taxaties-obj-title': 'Valoracion objetiva',
      'taxaties-obj-text': 'Una tasacion inmobiliaria ofrece una estimacion imparcial del valor de su propiedad. Casa Haarlem considera diversos factores, como ubicacion, condicion del inmueble, ventas comparables locales y tendencias del mercado.',
      'taxaties-fin-title': 'Toma de decisiones financieras',
      'taxaties-fin-text': 'Ya sea que este contratando una hipoteca, refinanciando su propiedad o transfiriendo la propiedad, una tasacion precisa es crucial. Los prestamistas, companias de seguros y otras partes involucradas confian en el informe de tasacion.',
      'taxaties-neg-title': 'Poder de negociacion',
      'taxaties-neg-text': 'Al comprar o vender una propiedad, una tasacion es una herramienta valiosa en las negociaciones de precio. Con un informe de tasacion objetivo en mano, tiene argumentos solidos.',
      'taxaties-hyp-title': 'Influencia en el interes hipotecario',
      'taxaties-hyp-text': 'Casa Haarlem asegura una valoracion precisa, para que no pague de mas por su hipoteca, lo que puede resultar en ahorros significativos.',
      'taxaties-erf-title': 'En herencia y divorcio',
      'taxaties-erf-text': 'En situaciones de herencia o divorcio, una tasacion juega un papel clave en la distribucion justa de la propiedad. Casa Haarlem ofrece un apoyo valioso.',
      'taxaties-con-title': 'Conclusion',
      'taxaties-con-text': 'La tasacion inmobiliaria es esencial para decisiones importantes de bienes raices. Confie en la experiencia de Casa Haarlem, nuestro tasador experimentado.',
      'taxaties-cta-title': 'Interesado en una tasacion?',
      'taxaties-cta-text': 'Contactenos hoy para una tasacion profesional de su propiedad por Casa Haarlem.',

      /* ===== OVER ONS PAGE ===== */
      'overons-hero-label': 'Sobre Nosotros',
      'overons-hero-title': 'Su Agente Inmobiliario Profesional',
      'overons-who-label': 'Quienes somos',
      'overons-who-title': 'Asesoramiento Experto en Venta o Alquiler de Propiedades',
      'overons-who-text': 'Casa Haarlem Inmobiliaria es el experto en la negociacion de espacios habitacionales. Nuestro objetivo es encontrar a propietarios y vendedores un inquilino o comprador adecuado para su propiedad y ayudar a inquilinos y compradores a encontrar una propiedad en Haarlem y alrededores.',
      'overons-history-label': 'Nuestra Historia',
      'overons-history-title': 'Su Agente Local Desde 2002',
      'overons-history-text': 'Desde 2002, Casa Haarlem es su agente inmobiliario local donde puede obtener asesoramiento sobre alquiler temporal de espacios habitacionales amueblados y sin amueblar. Conocemos el mercado inmobiliario de Haarlem como nadie y le ofrecemos la mejor orientacion en cada paso del proceso.',
      'overons-approach-label': 'Nuestro Enfoque',
      'overons-approach-title': 'Servicio Optimo',
      'overons-approach-text-1': 'En Casa Haarlem escuchamos activamente los deseos de los buscadores y proveedores de vivienda. Creemos que la atencion personal y un conocimiento profundo del mercado local hacen la diferencia.',
      'overons-approach-text-2': 'Una empresa dinamica, que busca un servicio optimo para propietarios, inquilinos y empresas.',
      'overons-values-label': 'Por que Casa Haarlem',
      'overons-values-title': 'Nuestros Valores Fundamentales',
      'overons-satisfaction-title': 'Satisfaccion del Cliente',
      'overons-satisfaction-text': 'Casa Haarlem busca la mayor satisfaccion posible del cliente escuchando cuidadosamente los deseos de nuestros clientes.',
      'overons-expertise-title': 'Experiencia',
      'overons-expertise-text': 'Casa Haarlem es su socio dedicado en bienes raices y ofrece asesoramiento experto para el alquiler temporal de propiedades amuebladas y sin amueblar.',
      'overons-service-title': 'Servicio Personal',
      'overons-service-text': 'En Casa Haarlem nos esforzamos por ofrecerle a usted y a su propiedad de alquiler el mejor servicio posible.',
      'overons-cta-title': 'Quiere saber mas?',
      'overons-cta-text': 'Contactenos y descubra lo que Casa Haarlem puede hacer por usted.',

      /* ===== INSCHRIJVEN PAGE ===== */
      'inschrijven-hero-label': 'Registro',
      'inschrijven-hero-title': 'Registrese',
      'inschrijven-hero-subtitle': 'Registrese para que podamos encontrar la propiedad que mejor se adapte a sus necesidades.',
      'inschrijven-intro': 'Complete este formulario cuidadosa y completamente. Nos pondremos en contacto con usted lo antes posible.',
      'inschrijven-personal': 'Datos Personales',
      'inschrijven-firstname': 'Nombre',
      'inschrijven-lastname': 'Apellido',
      'inschrijven-address': 'Direccion actual',
      'inschrijven-address-placeholder': 'Calle, numero, codigo postal, ciudad',
      'inschrijven-dob': 'Fecha de nacimiento',
      'inschrijven-profession': 'Profesion',
      'inschrijven-profession-placeholder': 'Su profesion',
      'inschrijven-income': 'Ingreso bruto mensual',
      'inschrijven-persons': 'Numero de personas',
      'inschrijven-persons-placeholder': 'Numero total de personas',
      'inschrijven-children': 'Numero de hijos',
      'inschrijven-children-placeholder': 'Numero de hijos',
      'inschrijven-when': 'A partir de',
      'inschrijven-housing': 'Preferencia de Vivienda',
      'inschrijven-type': 'Tipo de vivienda',
      'inschrijven-type-select': 'Seleccione tipo',
      'inschrijven-type-house': 'Casa unifamiliar',
      'inschrijven-type-apartment': 'Apartamento',
      'inschrijven-type-studio': 'Estudio',
      'inschrijven-type-room': 'Habitacion',
      'inschrijven-budget': 'Presupuesto maximo',
      'inschrijven-budget-placeholder': '\u20AC por mes',
      'inschrijven-pets': 'Mascotas',
      'inschrijven-select': 'Seleccione',
      'inschrijven-no': 'No',
      'inschrijven-yes': 'Si',
      'inschrijven-smoking': 'Fumador',
      'inschrijven-contactinfo': 'Datos de Contacto',
      'inschrijven-phone': 'Telefono',
      'inschrijven-phone-placeholder': 'Su numero de telefono',
      'inschrijven-email': 'Correo electronico',
      'inschrijven-email-placeholder': 'su@email.com',
      'inschrijven-extra': 'Informacion Adicional',
      'inschrijven-remarks': 'Observaciones / deseos',
      'inschrijven-remarks-placeholder': 'Cualquier observacion o deseo especifico...',
      'inschrijven-id': 'Documento de identidad',
      'inschrijven-upload': 'Haga clic para cargar',
      'inschrijven-upload-hint': 'o arrastre el archivo aqui',
      'inschrijven-payslip': 'Nomina / declaracion del empleador',
      'inschrijven-submit': 'Enviar Registro',

      /* ===== AANBOD PAGE ===== */
      'aanbod-hero-label': 'Nuestras Propiedades',
      'aanbod-hero-title': 'Encontrar un Hogar en Haarlem',
      'aanbod-hero-subtitle': 'Ya sea que busque un alquiler comodo o este considerando comprar, tenemos la solucion perfecta para usted.',
      'aanbod-filter-type': 'Tipo',
      'aanbod-filter-rental': 'Alquiler',
      'aanbod-filter-buy': 'En venta',
      'aanbod-filter-room': 'Habitacion',
      'aanbod-filter-commercial': 'Comercial',
      'aanbod-filter-price': 'Precio',
      'aanbod-reviews-label': 'Experiencias de clientes',
      'aanbod-reviews-title': 'Lo Que Dicen Nuestros Clientes',
      'aanbod-cta-title': 'No encontro su propiedad?',
      'aanbod-cta-text': 'Registrese y le ayudaremos a encontrar su propiedad ideal en Haarlem y alrededores.',
      'aanbod-newsletter-text': 'Suscribase y mantengase informado sobre nuevas propiedades',

      /* ===== PRIVACYBELEID PAGE ===== */
      'privacy-label': 'Legal',
      'privacy-title': 'Politica de Privacidad',
      'privacy-h3-1': '1. Introduccion',
      'privacy-p-1': 'Casa Haarlem es responsable del procesamiento de datos personales como se muestra en esta declaracion de privacidad.',
      'privacy-h4-contact': 'Datos de contacto',
      'privacy-h3-2': '2. Datos personales que procesamos',
      'privacy-p-2a': 'La organizacion procesa sus datos personales porque utiliza nuestros servicios y/o porque usted nos proporciona estos datos.',
      'privacy-p-2b': 'A continuacion encontrara un resumen de los datos personales que procesamos:',
      'privacy-li-name': 'Nombre y apellido',
      'privacy-li-address': 'Datos de direccion',
      'privacy-li-phone': 'Numero de telefono',
      'privacy-li-email': 'Correo electronico',
      'privacy-li-activity': 'Datos sobre sus actividades en nuestro sitio web',
      'privacy-li-browser': 'Navegador de internet y tipo de dispositivo',
      'privacy-h3-3': '3. Datos personales especiales y/o sensibles',
      'privacy-p-3a': 'Nuestro sitio web y/o servicio no tiene la intencion de recopilar datos sobre visitantes del sitio web menores de 16 anos. A menos que tengan permiso de padres o tutores.',
      'privacy-p-3b': 'Si esta convencido de que hemos recopilado datos personales sobre un menor sin ese consentimiento, contactenos en info@casahaarlem.nl, y eliminaremos esta informacion.',
      'privacy-h3-4': '4. Proposito y base legal para el procesamiento de datos personales',
      'privacy-p-4': 'La organizacion procesa sus datos personales para los siguientes propositos:',
      'privacy-li-newsletter': 'Envio de nuestro boletin y/o folleto publicitario',
      'privacy-li-call': 'Para poder llamarle o enviarle un correo electronico si es necesario para llevar a cabo nuestros servicios',
      'privacy-li-surf': 'La organizacion rastrea su comportamiento de navegacion en diferentes sitios web para adaptar nuestros productos y servicios a sus necesidades.',
      'privacy-h3-5': '5. Toma de decisiones automatizada',
      'privacy-p-5a': 'La organizacion asume la responsabilidad basada en el procesamiento automatizado para decisiones sobre asuntos que pueden tener consecuencias (significativas) para las personas.',
      'privacy-p-5b': 'La organizacion utiliza los siguientes programas o sistemas informaticos: Mono',
      'privacy-h3-6': '6. Cuanto tiempo conservamos los datos personales',
      'privacy-p-6': 'La organizacion no conserva sus datos personales mas tiempo del estrictamente necesario para lograr los fines para los que se recopilan sus datos.',
      'privacy-h3-7': '7. Compartir datos personales con terceros',
      'privacy-p-7': 'La organizacion no vende sus datos a terceros y solo los proporcionara si es necesario para la ejecucion de nuestro acuerdo con usted o para cumplir con una obligacion legal.',
      'privacy-h3-8': '8. Cookies o tecnologias similares',
      'privacy-p-8a': 'La organizacion utiliza cookies funcionales, analiticas y de seguimiento. Una cookie es un pequeno archivo de texto que se almacena en el navegador de su computadora, tableta o telefono inteligente en la primera visita a este sitio web.',
      'privacy-p-8b': 'En su primera visita a nuestro sitio web, ya le informamos sobre estas cookies y le pedimos su permiso para colocarlas.',
      'privacy-h3-9': '9. Ver, modificar o eliminar datos',
      'privacy-p-9a': 'Tiene derecho a ver, corregir o eliminar sus datos personales. Tambien tiene derecho a retirar su consentimiento para el procesamiento de datos o a objetar el procesamiento de sus datos personales por la organizacion y tiene derecho a la portabilidad de datos.',
      'privacy-p-9b': 'Responderemos lo antes posible, pero dentro de cuatro semanas, a su solicitud.',
      'privacy-p-9c': 'Puede presentar quejas ante la Autoridad de Proteccion de Datos.',
      'privacy-h3-10': '10. Como protegemos los datos personales',
      'privacy-p-10': 'La organizacion toma en serio la proteccion de sus datos y toma medidas apropiadas para prevenir el mal uso, perdida, acceso no autorizado, divulgacion no deseada y modificacion no autorizada.',
      'privacy-newsletter-text': 'Suscribase y sea el primero en recibir noticias sobre nuevas propiedades.'
    },
    pl: {
      /* Navigation */
      home: 'Strona Glowna',
      aanbod: 'Oferta',
      verhuren: 'Wynajem',
      verkopen: 'Sprzedaz',
      taxaties: 'Wyceny',
      'over-ons': 'O Nas',
      contact: 'Kontakt',
      inschrijven: 'Rejestracja',

      /* Common */
      'skip-link': 'Przejdz do tresci',
      'energy-link': 'Zarzadzaj energia bezposrednio',
      'phone-label': 'Telefon',
      'email-label': 'E-mail',
      'address-label': 'Adres',
      privacy: 'Polityka Prywatnosci',
      'btn-contact': 'Skontaktuj sie',
      'btn-aanbod': 'Zobacz Oferte',
      'read-more': 'Czytaj Wiecej',
      verhuurd: 'Wynajete',

      /* Cookie banner */
      'cookie-text': 'Uzywamy plikow cookie, aby poprawic Twoje doswiadczenie na naszej stronie. Kontynuujac, zgadzasz sie z nasza',
      'cookie-link': 'polityka plikow cookie',
      'cookie-accept': 'Akceptuj',
      'cookie-decline': 'Tylko niezbedne',

      /* Footer */
      'footer-pages': 'Strony',
      'footer-info': 'Informacje',
      'footer-contact': 'Kontakt',
      'footer-hours-label': 'Godziny Otwarcia',
      'footer-closed': 'Zamkniete',
      'footer-about': 'Casa Haarlem Nieruchomosci to Twoj profesjonalny partner w nieruchomosciach od 2002 roku.',
      'footer-copyright': 'Casa Haarlem Nieruchomosci. Wszelkie prawa zastrzezone.',

      /* Newsletter */
      'newsletter-label': 'Zainteresowany?',
      'newsletter-title': 'Badz na Biezaco',
      'newsletter-subtitle': 'Zapisz sie i badz na biezaco',
      'newsletter-btn': 'Wyslij',

      /* Homepage hero */
      'hero-title': 'Szukasz wymarzonego domu?',
      'hero-subtitle': 'Casa Haarlem to profesjonalna agencja nieruchomosci w Haarlem i okolicach. Pomagamy w kupnie, sprzedazy i wynajmie nieruchomosci.',

      /* Homepage sections */
      'welcome-label': 'Witamy w Casa Haarlem',
      'intro-title': 'Dobry poczatek to polowa sukcesu',
      'services-label': 'Nasze Uslugi',
      'featured-label': 'Nasza Oferta',
      'featured-title': 'Najnowsze Oferty',
      'reviews-label': 'Opinie',
      'reviews-title': 'Co Mowia Nasi Klienci',

      /* ===== CONTACT PAGE ===== */
      'contact-banner-label': 'Kontakt',
      'contact-banner-title': 'Skontaktuj sie z Nami',
      'contact-form-title': 'Wyslij Nam Wiadomosc',
      'contact-form-intro': 'Masz pytanie lub chcesz wiecej informacji? Wypelnij formularz, a skontaktujemy sie z Toba jak najszybciej.',
      'contact-label-name': 'Imie i nazwisko',
      'contact-placeholder-name': 'Twoje pelne imie i nazwisko',
      'contact-label-email': 'Adres e-mail',
      'contact-placeholder-email': 'twoj@email.pl',
      'contact-label-phone': 'Numer telefonu',
      'contact-placeholder-phone': 'Twoj numer telefonu',
      'contact-label-subject': 'Temat',
      'contact-placeholder-subject': 'Temat Twojej wiadomosci',
      'contact-label-message': 'Wiadomosc',
      'contact-placeholder-message': 'Twoja wiadomosc...',
      'contact-privacy': 'Zgadzam sie z <a href="privacybeleid.html" style="color: var(--color-navy); text-decoration: underline;">polityka prywatnosci</a> i wyrazam zgode na przetwarzanie moich danych.',
      'contact-submit': 'Wyslij Wiadomosc',
      'contact-info-mobile': 'Komorka',
      'contact-info-whatsapp': 'WhatsApp',
      'contact-info-kvk': 'Numer KRS',
      'contact-info-btw': 'Numer VAT',
      'contact-newsletter-title': 'Badz na Biezaco',
      'contact-newsletter-text': 'Zapisz sie i otrzymuj jako pierwszy aktualizacje o nowych nieruchomosciach.',
      'contact-newsletter-btn': 'Wyslij',

      /* Opening hours days */
      'day-mon': 'Pn',
      'day-tue': 'Wt',
      'day-wed': 'Sr',
      'day-thu': 'Cz',
      'day-fri': 'Pt',
      'day-sat': 'So',
      'day-sun': 'Nd',

      /* ===== VERHUREN PAGE ===== */
      'verhuren-hero-label': 'Wynajem',
      'verhuren-hero-title': 'Wynajmij Swoj Dom Latwo i Szybko',
      'verhuren-hero-subtitle': 'Z Agentem Nieruchomosci Casa Haarlem',
      'verhuren-intro-label': 'Wynajem',
      'verhuren-intro-text': 'U nas nie tylko znajdziesz domy do wynajecia, ale takze mozesz sie do nas zwrocic, gdy chcesz wynajac wlasna nieruchomosc w Haarlem.',
      'verhuren-intro-title': 'Chce wynajac swoj dom',
      'verhuren-intro-desc': 'Nasze zadanie zarzadzania polega na prowadzeniu calej korespondencji zwiazanej z wynajmem nieruchomosci.',
      'verhuren-why-label': 'Dlaczego wynajmowac?',
      'verhuren-why-title': 'Optymalna obsluga dla wynajmujacych',
      'verhuren-why-text': 'W Casa Haarlem staramy sie zapewnic Tobie i Twojej nieruchomosci na wynajem najlepsza mozliwa obsluge. Zajmujemy sie calym procesem wynajmu i znajdujemy godnego zaufania najemce dla Twojej nieruchomosci.',
      'verhuren-process-label': 'Proces',
      'verhuren-process-title': 'Jak to dziala?',
      'verhuren-process-intro': 'W pieciu prostych krokach znajdziemy idealnego najemce dla Twojej nieruchomosci.',
      'verhuren-step-1': 'Robimy profesjonalne zdjecia Twojej nieruchomosci.',
      'verhuren-step-2': 'Tworzymy skuteczne ogloszenia dla Twojej nieruchomosci.',
      'verhuren-step-3': 'Znajdujemy odpowiednich kandydatow.',
      'verhuren-step-4': 'Weryfikujemy kandydatow.',
      'verhuren-step-5': 'Masz najemce.',
      'verhuren-reviews-label': 'Doswiadczenia',
      'verhuren-reviews-title': 'Co mowia nasi klienci',
      'verhuren-newsletter-text': 'Zapisz sie i badz na biezaco z nowymi nieruchomosciami i mozliwosciami wynajmu.',

      /* ===== VERKOPEN PAGE ===== */
      'verkopen-hero-label': 'Sprzedaz',
      'verkopen-hero-title': 'Twoj Partner w Sprzedazy',
      'verkopen-intro-label': 'Sprzedaz',
      'verkopen-intro-title': 'Sprzedaj swoj dom bez klopotow',
      'verkopen-intro-text': 'W Casa Haarlem Twoje zyczenie sprzedazy domu jest naszym najwyzszym priorytetem. Rozumiemy, ze to wazna decyzja, a nasz oddany zespol jest gotowy, aby poprowadzic Cie w tej podrozy do udanej i bezproblemowej sprzedazy.',
      'verkopen-intro-desc': 'Zdecydowales sie sprzedac swoj dom i chcialbys, aby to nastapilo szybko i w najlepszej cenie, bez klopotow. Casa Haarlem jest gotowy, aby reprezentowac Twoje interesy jako sprzedawcy.',
      'verkopen-nocure': 'Pracujemy na zasadzie no cure no pay',
      'verkopen-nocure-suffix': '— brak sprzedazy, brak kosztow.',
      'verkopen-services-label': 'Nasze Uslugi',
      'verkopen-services-title': 'Co robimy dla Ciebie',
      'verkopen-funda-title': 'Publikacja na funda.nl',
      'verkopen-funda-text': 'Twoja nieruchomosc zostanie zaprezentowana z efektowna prezentacja fotograficzna na funda.nl, gdzie ponad 200 000 potencjalnych kupujacych codziennie szuka wymarzonego domu.',
      'verkopen-neighbors-title': 'Informowanie sasiadow',
      'verkopen-neighbors-text': 'Poprzez mailing sasiedzi informujemy mieszkancow o sprzedazy Twojej nieruchomosci. Sasiedzi czesto znaja osoby, ktore chcialyby mieszkac w okolicy.',
      'verkopen-mortgage-title': 'Hipoteka',
      'verkopen-mortgage-text': 'Zajmujemy sie weryfikacja finansowa i hipoteczna potencjalnych kupujacych, abys mogl miec pewnosc, ze kupujacy moze rzeczywiscie sfinansowac Twoja nieruchomosc.',
      'verkopen-extra-label': 'Pelny Pakiet',
      'verkopen-extra-title': 'Dodatkowe uslugi',
      'verkopen-extra-intro': 'Oprocz naszych glownych uslug oferujemy kompleksowy pakiet dodatkowych uslug.',
      'verkopen-extra-1': 'Rejestracja w sieci wymiany VBO',
      'verkopen-extra-2': 'Umieszczenie tabliczek ogrodowych/trojkatnych',
      'verkopen-extra-3': 'Reportaz fotograficzny (wnetrze i zewnetrze)',
      'verkopen-extra-4': 'Broszury sprzedazowe i PDF-y',
      'verkopen-extra-5': 'Organizacja i prowadzenie ogladania',
      'verkopen-extra-6': 'Informacja zwrotna od kupujacych',
      'verkopen-extra-7': 'Prowadzenie negocjacji',
      'verkopen-extra-8': 'Sporzadzanie umowy kupna',
      'verkopen-extra-9': 'Utrzymywanie kontaktu ze stronami i notariuszem',
      'verkopen-extra-10': 'Przekazanie nieruchomosci',
      'verkopen-extra-11': 'Gwarancja serwisowa',
      'verkopen-extra-12': 'Opieka posprzedazowa',
      'verkopen-extra-13': 'Porady dotyczace stylizacji',
      'verkopen-extra-14': 'Gwarancja no cure no pay',
      'verkopen-reviews-label': 'Doswiadczenia',
      'verkopen-reviews-title': 'Co mowia nasi klienci',
      'verkopen-newsletter-text': 'Zapisz sie i badz na biezaco z nowymi nieruchomosciami i mozliwosciami sprzedazy.',

      /* ===== TAXATIES PAGE ===== */
      'taxaties-hero-label': 'Wyceny',
      'taxaties-hero-title': 'Znaczenie Wyceny Nieruchomosci',
      'taxaties-hero-subtitle': 'U nas znajdziesz fachowa wiedze naszego doswiadczonego rzeczoznawcy, Casa Haarlem.',
      'taxaties-services-label': 'Nasze uslugi',
      'taxaties-services-title': 'Co robimy dla Ciebie',
      'taxaties-obj-title': 'Obiektywna ocena wartosci',
      'taxaties-obj-text': 'Wycena nieruchomosci zapewnia bezstronna ocene wartosci Twojej nieruchomosci. Casa Haarlem uwzglednia rozne czynniki, takie jak lokalizacja, stan nieruchomosci, lokalne porownywalne sprzedaze i trendy rynkowe.',
      'taxaties-fin-title': 'Podejmowanie decyzji finansowych',
      'taxaties-fin-text': 'Niezaleznie od tego, czy zaciagasz kredyt hipoteczny, refinansujesz nieruchomosc czy przenosisz wlasnosc, dokladna wycena jest kluczowa. Kredytodawcy, firmy ubezpieczeniowe i inne zaangazowane strony polegaja na raporcie z wyceny.',
      'taxaties-neg-title': 'Sila negocjacyjna',
      'taxaties-neg-text': 'Przy zakupie lub sprzedazy nieruchomosci wycena jest cennym narzedziem w negocjacjach cenowych. Z obiektywnym raportem z wyceny w reku masz silne argumenty.',
      'taxaties-hyp-title': 'Wplyw na oprocentowanie hipoteki',
      'taxaties-hyp-text': 'Casa Haarlem zapewnia dokladna wycene, abys nie przeplacilab za hipoteke, co moze przyniesc znaczne oszczednosci.',
      'taxaties-erf-title': 'W przypadku spadku i rozwodu',
      'taxaties-erf-text': 'W sytuacjach spadkowych lub rozwodowych wycena odgrywa kluczowa role w sprawiedliwym podziale wlasnosci. Casa Haarlem zapewnia cenne wsparcie.',
      'taxaties-con-title': 'Podsumowanie',
      'taxaties-con-text': 'Wycena nieruchomosci jest niezbedna przy waznych decyzjach dotyczacych nieruchomosci. Zaufaj doswiadczeniu Casa Haarlem, naszego doswiadczonego rzeczoznawcy.',
      'taxaties-cta-title': 'Zainteresowany wycena?',
      'taxaties-cta-text': 'Skontaktuj sie z nami juz dzis w sprawie profesjonalnej wyceny nieruchomosci przez Casa Haarlem.',

      /* ===== OVER ONS PAGE ===== */
      'overons-hero-label': 'O Nas',
      'overons-hero-title': 'Twoj Profesjonalny Agent Nieruchomosci',
      'overons-who-label': 'Kim jestesmy',
      'overons-who-title': 'Fachowe Doradztwo w Sprzedazy lub Wynajmie Nieruchomosci',
      'overons-who-text': 'Casa Haarlem Nieruchomosci to ekspert w negocjowaniu przestrzeni mieszkalnych. Naszym celem jest znalezienie wynajmujacym i sprzedajacym odpowiedniego najemcy lub kupujacego dla ich nieruchomosci oraz pomoc najemcom i kupujacym w znalezieniu nieruchomosci w Haarlem i okolicach.',
      'overons-history-label': 'Nasza Historia',
      'overons-history-title': 'Twoj Lokalny Agent od 2002',
      'overons-history-text': 'Od 2002 roku Casa Haarlem jest Twoim lokalnym agentem nieruchomosci, u ktorego mozesz uzyskac porady dotyczace tymczasowego wynajmu umeblowanych i nieumeblowanych przestrzeni mieszkalnych. Znamy rynek mieszkaniowy w Haarlem jak nikt inny i oferujemy najlepsza pomoc na kazdym etapie procesu.',
      'overons-approach-label': 'Nasze Podejscie',
      'overons-approach-title': 'Optymalna Obsluga',
      'overons-approach-text-1': 'W Casa Haarlem aktywnie sluchamy zyczen osob szukajacych i oferujacych nieruchomosci. Wierzymy, ze osobista uwaga i gruntowna znajomosc lokalnego rynku robia roznice.',
      'overons-approach-text-2': 'Dynamiczna firma, dazyca do optymalnej obslugi wynajmujacych, najemcow i firm.',
      'overons-values-label': 'Dlaczego Casa Haarlem',
      'overons-values-title': 'Nasze Podstawowe Wartosci',
      'overons-satisfaction-title': 'Zadowolenie Klienta',
      'overons-satisfaction-text': 'Casa Haarlem dazy do najwyzszego mozliwego zadowolenia klientow, uwazne sluchajac zyczen naszych klientow.',
      'overons-expertise-title': 'Fachowa Wiedza',
      'overons-expertise-text': 'Casa Haarlem jest Twoim oddanym partnerem w nieruchomosciach i oferuje fachowe doradztwo w zakresie tymczasowego wynajmu umeblowanych i nieumeblowanych nieruchomosci.',
      'overons-service-title': 'Osobista Obsluga',
      'overons-service-text': 'W Casa Haarlem staramy sie zapewnic Tobie i Twojej nieruchomosci na wynajem najlepsza mozliwa obsluge.',
      'overons-cta-title': 'Chcesz wiedziec wiecej?',
      'overons-cta-text': 'Skontaktuj sie z nami i odkryj, co Casa Haarlem moze dla Ciebie zrobic.',

      /* ===== INSCHRIJVEN PAGE ===== */
      'inschrijven-hero-label': 'Rejestracja',
      'inschrijven-hero-title': 'Zarejestruj Sie',
      'inschrijven-hero-subtitle': 'Zarejestruj sie, abysmy mogli znalezc nieruchomosc najlepiej dopasowana do Twoich potrzeb.',
      'inschrijven-intro': 'Prosimy o starannie i calkowite wypelnienie tego formularza. Skontaktujemy sie z Toba jak najszybciej.',
      'inschrijven-personal': 'Dane Osobowe',
      'inschrijven-firstname': 'Imie',
      'inschrijven-lastname': 'Nazwisko',
      'inschrijven-address': 'Obecny adres',
      'inschrijven-address-placeholder': 'Ulica, numer domu, kod pocztowy, miasto',
      'inschrijven-dob': 'Data urodzenia',
      'inschrijven-profession': 'Zawod',
      'inschrijven-profession-placeholder': 'Twoj zawod',
      'inschrijven-income': 'Dochod brutto miesieczny',
      'inschrijven-persons': 'Liczba osob',
      'inschrijven-persons-placeholder': 'Calkowita liczba osob',
      'inschrijven-children': 'Liczba dzieci',
      'inschrijven-children-placeholder': 'Liczba dzieci',
      'inschrijven-when': 'Od kiedy',
      'inschrijven-housing': 'Preferencje Mieszkaniowe',
      'inschrijven-type': 'Typ nieruchomosci',
      'inschrijven-type-select': 'Wybierz typ',
      'inschrijven-type-house': 'Dom jednorodzinny',
      'inschrijven-type-apartment': 'Mieszkanie',
      'inschrijven-type-studio': 'Kawalerka',
      'inschrijven-type-room': 'Pokoj',
      'inschrijven-budget': 'Maksymalny budzet',
      'inschrijven-budget-placeholder': '\u20AC miesiecznie',
      'inschrijven-pets': 'Zwierzeta domowe',
      'inschrijven-select': 'Wybierz',
      'inschrijven-no': 'Nie',
      'inschrijven-yes': 'Tak',
      'inschrijven-smoking': 'Palenie',
      'inschrijven-contactinfo': 'Dane Kontaktowe',
      'inschrijven-phone': 'Telefon',
      'inschrijven-phone-placeholder': 'Twoj numer telefonu',
      'inschrijven-email': 'E-mail',
      'inschrijven-email-placeholder': 'twoj@email.pl',
      'inschrijven-extra': 'Dodatkowe Informacje',
      'inschrijven-remarks': 'Uwagi / zyczenia',
      'inschrijven-remarks-placeholder': 'Ewentualne uwagi lub specjalne zyczenia...',
      'inschrijven-id': 'Dokument tozsamosci',
      'inschrijven-upload': 'Kliknij, aby przeslac',
      'inschrijven-upload-hint': 'lub przeciagnij plik tutaj',
      'inschrijven-payslip': 'Odcinek wyplaty / zaswiadczenie pracodawcy',
      'inschrijven-submit': 'Wyslij Rejestracje',

      /* ===== AANBOD PAGE ===== */
      'aanbod-hero-label': 'Nasza Oferta',
      'aanbod-hero-title': 'Znalezc Dom w Haarlem',
      'aanbod-hero-subtitle': 'Niezaleznie od tego, czy szukasz wygodnego wynajmu, czy rozważasz zakup, mamy idealne rozwiazanie dla Ciebie.',
      'aanbod-filter-type': 'Rodzaj',
      'aanbod-filter-rental': 'Wynajem',
      'aanbod-filter-buy': 'Na sprzedaz',
      'aanbod-filter-room': 'Pokoj',
      'aanbod-filter-commercial': 'Komercyjne',
      'aanbod-filter-price': 'Cena',
      'aanbod-reviews-label': 'Doswiadczenia klientow',
      'aanbod-reviews-title': 'Co Mowia Nasi Klienci',
      'aanbod-cta-title': 'Nie znalazles nieruchomosci?',
      'aanbod-cta-text': 'Zarejestruj sie, a pomozemy Ci znalezc idealna nieruchomosc w Haarlem i okolicach.',
      'aanbod-newsletter-text': 'Zapisz sie i badz na biezaco z nowymi nieruchomosciami',

      /* ===== PRIVACYBELEID PAGE ===== */
      'privacy-label': 'Prawne',
      'privacy-title': 'Polityka Prywatnosci',
      'privacy-h3-1': '1. Wprowadzenie',
      'privacy-p-1': 'Casa Haarlem jest odpowiedzialna za przetwarzanie danych osobowych, jak przedstawiono w niniejszym oswiadczeniu o prywatnosci.',
      'privacy-h4-contact': 'Dane kontaktowe',
      'privacy-h3-2': '2. Dane osobowe, ktore przetwarzamy',
      'privacy-p-2a': 'Organizacja przetwarza Twoje dane osobowe, poniewaz korzystasz z naszych uslug i/lub sam nam je udostepniasz.',
      'privacy-p-2b': 'Ponizej znajdziesz przeglad danych osobowych, ktore przetwarzamy:',
      'privacy-li-name': 'Imie i nazwisko',
      'privacy-li-address': 'Dane adresowe',
      'privacy-li-phone': 'Numer telefonu',
      'privacy-li-email': 'Adres e-mail',
      'privacy-li-activity': 'Dane o Twoich aktywnosciach na naszej stronie',
      'privacy-li-browser': 'Przegladarka internetowa i typ urzadzenia',
      'privacy-h3-3': '3. Szczegolne i/lub wrazliwe dane osobowe',
      'privacy-p-3a': 'Nasza strona internetowa i/lub usluga nie ma zamiaru zbierac danych o odwiedzajacych strone internetowa, ktorzy sa mlodsi niz 16 lat. Chyba ze maja zgodne rodzicow lub opiekunow.',
      'privacy-p-3b': 'Jesli jestes przekonany, ze zebralismy dane osobowe o osobie niepelnoletniej bez tej zgody, skontaktuj sie z nami pod adresem info@casahaarlem.nl, a usiniemy te informacje.',
      'privacy-h3-4': '4. Cel i podstawa prawna przetwarzania danych osobowych',
      'privacy-p-4': 'Organizacja przetwarza Twoje dane osobowe w nastepujacych celach:',
      'privacy-li-newsletter': 'Wysylanie naszego biuletynu i/lub folderu reklamowego',
      'privacy-li-call': 'Aby moc do Ciebie zadzwonic lub wyslac e-mail, jesli jest to konieczne do realizacji naszych uslug',
      'privacy-li-surf': 'Organizacja sledzi Twoje zachowanie podczas przegladania roznych stron internetowych, aby dostosowac nasze produkty i uslugi do Twoich potrzeb.',
      'privacy-h3-5': '5. Zautomatyzowane podejmowanie decyzji',
      'privacy-p-5a': 'Organizacja ponosi odpowiedzialnosc na podstawie zautomatyzowanego przetwarzania za decyzje w sprawach, ktore moga miec (znaczace) konsekwencje dla osob.',
      'privacy-p-5b': 'Organizacja uzywa nastepujacych programow lub systemow komputerowych: Mono',
      'privacy-h3-6': '6. Jak dlugo przechowujemy dane osobowe',
      'privacy-p-6': 'Organizacja nie przechowuje Twoich danych osobowych dluzej niz jest to scisle konieczne do osiagniecia celow, dla ktorych Twoje dane sa zbierane.',
      'privacy-h3-7': '7. Udostepnianie danych osobowych stronom trzecim',
      'privacy-p-7': 'Organizacja nie sprzedaje Twoich danych stronom trzecim i bedzie je udostepniac wylacznie wtedy, gdy jest to konieczne do realizacji naszej umowy z Toba lub w celu spelnienia obowiazku prawnego.',
      'privacy-h3-8': '8. Pliki cookie lub podobne technologie',
      'privacy-p-8a': 'Organizacja uzywa funkcjonalnych, analitycznych i sledzacych plikow cookie. Plik cookie to maly plik tekstowy, ktory jest przechowywany w przegladarce komputera, tabletu lub smartfona podczas pierwszej wizyty na tej stronie.',
      'privacy-p-8b': 'Podczas Twojej pierwszej wizyty na naszej stronie poinformowalismy Cie o tych plikach cookie i poprosili o zgode na ich umieszczenie.',
      'privacy-h3-9': '9. Przegladanie, modyfikowanie lub usuwanie danych',
      'privacy-p-9a': 'Masz prawo do przegladu, poprawiania lub usuwania swoich danych osobowych. Masz rowniez prawo do wycofania zgody na przetwarzanie danych lub sprzeciwu wobec przetwarzania Twoich danych osobowych przez organizacje, a takze prawo do przenoszenia danych.',
      'privacy-p-9b': 'Odpowiemy na Twoje zadanie tak szybko, jak to mozliwe, ale w ciagu czterech tygodni.',
      'privacy-p-9c': 'Skargi mozesz skladac do Urzedu Ochrony Danych Osobowych.',
      'privacy-h3-10': '10. Jak chronimy dane osobowe',
      'privacy-p-10': 'Organizacja powaznie traktuje ochrone Twoich danych i podejmuje odpowiednie srodki, aby zapobiec naduzyciu, utracie, nieautoryzowanemu dostepowi, niechcianemu ujawnieniu i nieautoryzowanej modyfikacji.',
      'privacy-newsletter-text': 'Zapisz sie i jako pierwszy otrzymuj wiadomosci o nowych nieruchomosciach.'
    }
  };

  function getCookie(name) {
    var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : '';
  }

  function setGoogleTranslateCookie(lang) {
    var value = '/nl/' + lang;
    document.cookie = 'googtrans=' + value + ';path=/';
    if (window.location.hostname.indexOf('.') > -1) {
      document.cookie = 'googtrans=' + value + ';domain=.' + window.location.hostname + ';path=/';
    }
  }

  function clearGoogleTranslateCookie() {
    document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    if (window.location.hostname.indexOf('.') > -1) {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; domain=.' + window.location.hostname + '; path=/';
    }
  }

  function triggerGoogleTranslate(lang) {
    if (!lang || lang === 'nl') return;

    var tries = 0;
    var timer = setInterval(function () {
      var combo = document.querySelector('.goog-te-combo');
      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
        clearInterval(timer);
      } else if (tries > 40) {
        clearInterval(timer);
      }
      tries += 1;
    }, 250);
  }

  function loadGoogleTranslateScript() {
    if (window.google && window.google.translate) return;
    if (document.querySelector('script[data-google-translate="true"]')) return;

    var holder = document.getElementById('google_translate_element');
    if (!holder) {
      holder = document.createElement('div');
      holder.id = 'google_translate_element';
      holder.style.display = 'none';
      document.body.appendChild(holder);
    }

    window.casaGoogleTranslateInit = function () {
      var included = LANGUAGE_LABELS.map(function (item) { return item.code; }).join(',');
      new window.google.translate.TranslateElement({
        pageLanguage: 'nl',
        autoDisplay: false,
        includedLanguages: included
      }, 'google_translate_element');

      if (pendingGoogleLang) {
        triggerGoogleTranslate(pendingGoogleLang);
      }
    };

    var script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=casaGoogleTranslateInit';
    script.async = true;
    script.defer = true;
    script.setAttribute('data-google-translate', 'true');
    document.head.appendChild(script);
  }

  function switchLanguage(lang) {
    var t = translations[lang];
    if (!t) return;

    // Handle data-translate (textContent replacement)
    document.querySelectorAll('[data-translate]').forEach(function (el) {
      var key = el.getAttribute('data-translate');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    // Handle data-translate-html (innerHTML replacement, for content with links)
    document.querySelectorAll('[data-translate-html]').forEach(function (el) {
      var key = el.getAttribute('data-translate-html');
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    // Handle data-translate-placeholder (input placeholders)
    document.querySelectorAll('[data-translate-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-translate-placeholder');
      if (t[key] !== undefined) {
        el.setAttribute('placeholder', t[key]);
      }
    });

    document.documentElement.lang = lang;
    localStorage.setItem('casa-lang', lang);
  }

  function buildLanguageSwitcher() {
    var wrappers = document.querySelectorAll('.lang-switcher');
    if (wrappers.length === 0) return null;

    wrappers.forEach(function (wrapper) {
      wrapper.innerHTML = '';
      var select = document.createElement('select');
      select.className = 'lang-switcher__select';
      select.setAttribute('aria-label', 'Select language');

      LANGUAGE_LABELS.forEach(function (item) {
        var option = document.createElement('option');
        option.value = item.code;
        option.textContent = item.label;
        select.appendChild(option);
      });

      wrapper.appendChild(select);
      var note = document.createElement('span');
      note.className = 'lang-switcher__note';
      note.textContent = 'Google Translate';
      note.setAttribute('title', 'Automatic translation');
      wrapper.appendChild(note);
    });

    return document.querySelector('.lang-switcher__select');
  }

  function setGoogleTranslateNoteVisible(show) {
    document.querySelectorAll('.lang-switcher__note').forEach(function (el) {
      el.classList.toggle('lang-switcher__note--visible', !!show);
    });
  }

  function applyLanguage(lang, shouldReload) {
    if (LOCAL_LANGS.indexOf(lang) !== -1) {
      setGoogleTranslateNoteVisible(false);
      var hadGoogleTranslation = !!getCookie('googtrans');
      clearGoogleTranslateCookie();
      switchLanguage(lang);
      if (hadGoogleTranslation) {
        // Ensure old Google-translated DOM is reset when switching back.
        window.location.reload();
      }
      return;
    }

    setGoogleTranslateNoteVisible(true);
    setGoogleTranslateCookie(lang);
    pendingGoogleLang = lang;
    loadGoogleTranslateScript();
    if (window.google && window.google.translate) {
      triggerGoogleTranslate(lang);
    }
  }

  // Initialize and restore language selection
  var langSelect = buildLanguageSwitcher();
  var savedLang = localStorage.getItem('casa-lang') || 'nl';
  var initialLang = savedLang;
  if (langSelect && LANGUAGE_LABELS.some(function (item) { return item.code === savedLang; })) {
    langSelect.value = savedLang;
  } else {
    initialLang = 'nl';
    if (langSelect) langSelect.value = 'nl';
  }

  applyLanguage(initialLang, false);

  if (langSelect) {
    langSelect.addEventListener('change', function () {
      var lang = this.value;
      localStorage.setItem('casa-lang', lang);
      applyLanguage(lang, false);
    });
  }

  /* --- Cookie banner --- */
  var cookieBanner = document.querySelector('.cookie-banner');
  if (cookieBanner && !localStorage.getItem('casa-cookies-accepted')) {
    cookieBanner.classList.add('show');
  }

  var cookieAccept = document.querySelector('.cookie-accept') || document.getElementById('cookie-accept');
  if (cookieAccept) {
    cookieAccept.addEventListener('click', function () {
      localStorage.setItem('casa-cookies-accepted', 'true');
      if (cookieBanner) cookieBanner.classList.remove('show');
    });
  }

  var cookieDecline = document.querySelector('.cookie-decline') || document.getElementById('cookie-decline');
  if (cookieDecline) {
    cookieDecline.addEventListener('click', function () {
      localStorage.setItem('casa-cookies-accepted', 'essential');
      if (cookieBanner) cookieBanner.classList.remove('show');
    });
  }

  /* --- Scroll animations --- */
  var fadeElements = document.querySelectorAll('.fade-in');
  if (fadeElements.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --- Contact form submission --- */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(contactForm);
      var name = formData.get('name');
      var email = formData.get('email');
      var message = formData.get('message');

      if (!name || !email || !message) {
        showNotification('Vul alle verplichte velden in.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showNotification('Vul een geldig e-mailadres in.', 'error');
        return;
      }

      var privacy = contactForm.querySelector('input[name="privacy"]');
      if (privacy && !privacy.checked) {
        showNotification('Accepteer het privacybeleid om door te gaan.', 'error');
        return;
      }

      showNotification('Bedankt voor uw bericht! Wij nemen zo snel mogelijk contact met u op.', 'success');
      contactForm.reset();
    });
  }

  /* --- Registration form submission --- */
  var registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(registerForm);
      var firstName = formData.get('voornaam');
      var email = formData.get('email');

      if (!firstName || !email) {
        showNotification('Vul alle verplichte velden in.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showNotification('Vul een geldig e-mailadres in.', 'error');
        return;
      }

      var privacy = registerForm.querySelector('input[name="privacy"]');
      if (privacy && !privacy.checked) {
        showNotification('Accepteer het privacybeleid om door te gaan.', 'error');
        return;
      }

      showNotification('Uw inschrijving is succesvol ontvangen! Wij nemen contact met u op.', 'success');
      registerForm.reset();
    });
  }

  /* --- Newsletter form --- */
  var newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = newsletterForm.querySelector('input[type="email"]').value;
      if (!isValidEmail(email)) {
        showNotification('Vul een geldig e-mailadres in.', 'error');
        return;
      }
      showNotification('U bent succesvol ingeschreven voor onze nieuwsbrief!', 'success');
      newsletterForm.reset();
    });
  }

  /* --- File upload labels --- */
  document.querySelectorAll('.form-file input[type="file"]').forEach(function (input) {
    input.addEventListener('change', function () {
      var label = this.closest('.form-file').querySelector('.form-file__label');
      if (this.files.length > 0) {
        label.innerHTML = '<strong>' + escapeHtml(this.files[0].name) + '</strong>';
      }
    });
  });

  /* --- Property filter (aanbod page) --- */
  var filterSelects = document.querySelectorAll('.filter-bar .form-select');
  filterSelects.forEach(function (select) {
    select.addEventListener('change', function () {
      filterProperties();
    });
  });

  function filterProperties() {
    var cards = document.querySelectorAll('.property-card');
    var typeFilter = document.getElementById('filter-type');
    var priceFilter = document.getElementById('filter-price');

    if (!typeFilter && !priceFilter) return;

    var selectedType = typeFilter ? typeFilter.value : '';
    var selectedPrice = priceFilter ? priceFilter.value : '';

    cards.forEach(function (card) {
      var cardType = card.getAttribute('data-type') || '';
      var cardPrice = parseInt(card.getAttribute('data-price') || '0', 10);
      var showType = !selectedType || cardType === selectedType;
      var showPrice = true;

      if (selectedPrice) {
        var parts = selectedPrice.split('-');
        var min = parseInt(parts[0], 10);
        var max = parts[1] ? parseInt(parts[1], 10) : Infinity;
        showPrice = cardPrice >= min && cardPrice <= max;
      }

      card.style.display = (showType && showPrice) ? '' : 'none';
    });
  }

  /* --- Listing detail modal --- */
  document.querySelectorAll('.property-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      var detail = document.getElementById('listing-detail');
      if (!detail) return;

      var title = card.querySelector('.property-card__title');
      var price = card.querySelector('.property-card__price');
      var img = card.querySelector('.property-card__image img');
      var badge = card.querySelector('.property-card__badge');

      var detailTitle = detail.querySelector('.listing-detail__title');
      var detailPrice = detail.querySelector('.listing-detail__price');
      var detailImg = detail.querySelector('.listing-detail__image img');
      var detailBadge = detail.querySelector('.listing-detail__badge');

      if (detailTitle && title) detailTitle.textContent = title.textContent;
      if (detailPrice && price) detailPrice.textContent = price.textContent;
      if (detailImg && img) detailImg.src = img.src;
      if (detailBadge && badge) detailBadge.textContent = badge.textContent;

      detail.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  var listingClose = document.querySelector('.listing-detail__close');
  if (listingClose) {
    listingClose.addEventListener('click', function () {
      var detail = document.getElementById('listing-detail');
      if (detail) {
        detail.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = header ? header.offsetHeight + 20 : 100;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* --- Active nav link --- */
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .mobile-menu__link').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPath || (currentPath === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --- Helper functions --- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  function showNotification(message, type) {
    var existing = document.querySelector('.notification');
    if (existing) existing.remove();

    var notification = document.createElement('div');
    notification.className = 'notification notification--' + type;
    notification.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999;padding:16px 24px;background:' + (type === 'success' ? '#002349' : '#dc2626') + ';color:#fff;font-size:0.9375rem;max-width:400px;box-shadow:0 4px 20px rgba(0,0,0,0.15);animation:slideIn 0.3s ease;';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(function () {
      notification.style.opacity = '0';
      notification.style.transition = 'opacity 0.3s ease';
      setTimeout(function () { notification.remove(); }, 300);
    }, 4000);
  }

  // Add slideIn animation
  var style = document.createElement('style');
  style.textContent = '@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}';
  document.head.appendChild(style);

});
