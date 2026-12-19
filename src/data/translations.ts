import type { Language, MenuCategory } from '../types';

export interface TranslationSchema {
  metaTitle: string;
  brand: {
    name: string;
    heroWordmark: string;
    tagline: string;
    cityConcept: string;
  };
  nav: {
    home: string;
    story: string;
    menu: string;
    experience: string;
    gallery: string;
    contact: string;
    reserveCta: string;
    openMenuAria: string;
    closeMenuAria: string;
    mobileHoursLabel: string;
    mobileHoursValue: string;
    mobileAddressShort: string;
    languageLabel: string;
  };
  hero: {
    strapLeft: string;
    strapRight: string;
    badge: string;
    headingPrefix: string;
    headingAccent: string;
    headingSuffix: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    roomLabel: string;
    roomCaption: string;
    scrollCta: string;
    imageAlt: string;
  };
  story: {
    eyebrow: string;
    title: string;
    accentWord: string;
    leftFooterLeft: string;
    leftFooterRight: string;
    leftImageAlt: string;
    leadBefore: string;
    leadAccent: string;
    leadAfter: string;
    paragraph1: string;
    paragraph2: string;
    cta: string;
    insetImageAlt: string;
    insetCaption: string;
    metrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
    marquee: string[];
  };
  menu: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    vegLabel: string;
    nonVegLabel: string;
    seasonalKitchen: string;
    footnote: string;
    categories: Record<MenuCategory, string>;
  };
  chefSpecial: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    cta: string;
    vegShort: string;
    nonVegShort: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    cta: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    countNote: string;
    escHint: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
  };
  reservation: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    seatingsTitle: string;
    seatingsDetail: string;
    privateTitle: string;
    privateDetail: string;
    dressTitle: string;
    dressDetail: string;
    formHeader: string;
    requiredNote: string;
    fields: {
      guestNameLabel: string;
      guestNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      dateLabel: string;
      timeLabel: string;
      guestsLabel: string;
      specialLabel: string;
      specialOptional: string;
      specialPlaceholder: string;
    };
    guestSingular: string;
    guestPlural: string;
    timeSlots: { value: string; label: string }[];
    submitIdle: string;
    submitLoading: string;
    validation: {
      nameMin: string;
      nameMax: string;
      emailInvalid: string;
      phoneInvalid: string;
      dateRequired: string;
      datePast: string;
      timeRequired: string;
      guestsInvalid: string;
      specialMax: string;
    };
    success: {
      eyebrow: string;
      headingPrefix: string;
      message: string;
      dateTimeLabel: string;
      partySizeLabel: string;
      contactLabel: string;
      phoneLabel: string;
      specialLabel: string;
      resetButton: string;
    };
  };
  location: {
    eyebrow: string;
    title: string;
    accentWord: string;
    description: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursLine1: string;
    hoursLine2: string;
    hoursClosed: string;
    phoneLabel: string;
    phoneValue: string;
    phoneSub: string;
    emailLabel: string;
    emailValue: string;
    emailSub: string;
    mapTopLeft: string;
    mapTopRight: string;
    mapStreet1: string;
    mapStreet2: string;
    mapStreet3: string;
    mapPinEyebrow: string;
    mapPinTitle: string;
    mapPinSub: string;
  };
  footer: {
    tagline: string;
    description: string;
    backToTop: string;
    navHeading: string;
    menuHeading: string;
    hoursHeading: string;
    contactHeading: string;
    hoursTueThuLabel: string;
    hoursTueThuValue: string;
    hoursFriSunLabel: string;
    hoursFriSunValue: string;
    hoursMonLabel: string;
    hoursMonValue: string;
    address: string;
    phone: string;
    email: string;
    socialNoticeSuffix: string;
    copyright: string;
    creditPrefix: string;
    menuLinks: { label: string; category: MenuCategory }[];
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    metaTitle: 'SAVORÉ — Modern Dining Experience | DeepVerse Concept',
    brand: {
      name: 'SAVORÉ',
      heroWordmark: 'SAVORÉ',
      tagline: 'Modern Dining',
      cityConcept: 'Kala Ghoda Concept',
    },
    nav: {
      home: 'Home',
      story: 'Our Story',
      menu: 'Menu',
      experience: 'Experience',
      gallery: 'Gallery',
      contact: 'Contact',
      reserveCta: 'Reserve a Table',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      mobileHoursLabel: 'Dining Hours',
      mobileHoursValue: 'Tue – Sun • 12:30 PM – 3:30 PM & 6:00 PM – 11:30 PM',
      mobileAddressShort: '14 Heritage Courtyard Lane, Kala Ghoda (Concept)',
      languageLabel: 'Language',
    },
    hero: {
      strapLeft: 'Modern Dining Experience',
      strapRight: 'DeepVerse Concept Showcase',
      badge: 'Reserve a Table',
      headingPrefix: 'An Experience ',
      headingAccent: 'Beyond',
      headingSuffix: ' Dining.',
      description:
        'Where heirloom Indian ingredients meet quiet modern technique. Every course at SAVORÉ is composed for unhurried conversation, sensory warmth, and timeless craft.',
      primaryCta: 'Reserve a Table',
      secondaryCta: 'Explore Our Menu',
      roomLabel: 'The Main Dining Room',
      roomCaption: 'Charred oak, warm plaster & evening light',
      scrollCta: 'Scroll to Explore',
      imageAlt:
        'SAVORÉ luxury modern restaurant dining room with warm amber lighting and oak banquettes',
    },
    story: {
      eyebrow: 'Our Story & Philosophy',
      title: 'A Story Told Through Every Plate.',
      accentWord: 'Every Plate.',
      leftFooterLeft: 'Hospitality First',
      leftFooterRight: 'Kala Ghoda Concept',
      leftImageAlt:
        "Guests sharing artisanal cocktails beside SAVORÉ's warm walnut bar",
      leadBefore: 'We are a modern dining house ',
      leadAccent: 'dedicated to seasonal provenance with exceptional craft',
      leadAfter:
        ' — uniting slow-fire Indian memory with contemporary restraint to create courses that linger long after the final pour.',
      paragraph1:
        'Our kitchen begins before dawn with single-estate spices, coastal line catch, and heritage grains sourced directly from small family farms across Maharashtra, Malabar, and Kashmir. Nothing on the plate is ornamental; every texture, acid, and ember-kissed finish serves a quiet purpose.',
      paragraph2:
        'Designed around a 42-seat sanctuary of plaster archways and linen, SAVORÉ treats service as choreography — attentive, warm, and never hurried.',
      cta: "Explore Chef's Craft",
      insetImageAlt:
        'Intimate sunlit private dining alcove with ceramic tableware and brass candles',
      insetCaption: 'The Sunlit Alcove • 28 Covers',
      metrics: [
        { value: '18+', label: 'Local Farm Partners' },
        { value: '42', label: 'Intimate Covers' },
        { value: '4', label: 'Seasonal Menus / Yr' },
      ],
      marquee: [
        'Seasonal Tasting',
        'Wood-Fired Craft',
        'Artisanal Hospitality',
        'Heritage Indian Ingredients',
        'Curated Cellar Pairings',
      ],
    },
    menu: {
      eyebrow: 'Signature Menu',
      title: 'Crafted With Passion.',
      accentWord: 'Passion.',
      description:
        'A seasonal curation balancing open-fire depth, coastal freshness, and quiet botanical precision. Prepared for this SAVORÉ concept showcase.',
      vegLabel: 'Vegetarian',
      nonVegLabel: 'Non-Vegetarian',
      seasonalKitchen: 'Seasonal Kitchen',
      footnote:
        '* Fictional concept menu designed for the DeepVerse portfolio. Illustrative prices are shown in Indian Rupees (INR), exclusive of applicable taxes.',
      categories: {
        All: 'All',
        Starters: 'Starters',
        'Main Course': 'Main Course',
        Desserts: 'Desserts',
        Beverages: 'Beverages',
      },
    },
    chefSpecial: {
      eyebrow: "Chef's Tasting Table",
      title: 'Our Special Dishes.',
      accentWord: 'Special',
      description:
        'Limited nightly creations composed around peak-harvest micro-seasons and live ember cooking. Select any course to inspect its story.',
      cta: 'Book Tasting Seating',
      vegShort: 'Veg',
      nonVegShort: 'Non-Veg',
    },
    experience: {
      eyebrow: 'The Dining Experience',
      title: 'Crafted Moments Beyond the Plate.',
      accentWord: 'Beyond',
      description:
        'From intimate eight-seat tasting nights at the open pass to private celebrations behind arched plaster walls.',
      cta: 'Inquire About Private Dining',
    },
    gallery: {
      eyebrow: 'Visual Archive',
      title: 'Atmosphere & Culinary Detail.',
      accentWord: 'Culinary',
      description:
        'A curated look inside SAVORÉ — from candlelit stoneware table arrangements to twilight pours. Click any photograph to open full view.',
      countNote: '06 Curated Frames • Interactive Lightbox',
      escHint: 'Press Esc to close',
      closeAria: 'Close gallery lightbox',
      prevAria: 'Previous gallery image',
      nextAria: 'Next gallery image',
    },
    reservation: {
      eyebrow: 'Reservations',
      title: 'Your Table Awaits.',
      accentWord: 'Awaits.',
      description:
        "Reserve an unhurried evening in our main dining room or request the chef's tasting counter. Parties of 7 or more are seated in our private salon.",
      seatingsTitle: 'Service Seatings',
      seatingsDetail:
        'Lunch Fri–Sun (12:30 PM – 3:30 PM) • Dinner Tue–Sun (6:00 PM – 11:30 PM)',
      privateTitle: 'Private Dining & Dietary Care',
      privateDetail:
        'Jain, gluten-free, and plant-forward adaptations prepared with advance note.',
      dressTitle: 'Dress Code',
      dressDetail: 'Smart casual & evening attire appreciated.',
      formHeader: 'Table Request Form',
      requiredNote: 'Required fields',
      fields: {
        guestNameLabel: 'Guest Name',
        guestNamePlaceholder: 'e.g., Aarav Mehta',
        emailLabel: 'Email Address',
        emailPlaceholder: 'aarav@example.com',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '+91 98200 00000',
        dateLabel: 'Reservation Date',
        timeLabel: 'Preferred Time',
        guestsLabel: 'Number of Guests',
        specialLabel: 'Special Requests',
        specialOptional: '(Optional)',
        specialPlaceholder:
          'Allergies, anniversary celebration, or preferred seating...',
      },
      guestSingular: 'Guest',
      guestPlural: 'Guests',
      timeSlots: [
        { value: '12:30 PM (Lunch)', label: '12:30 PM (Lunch)' },
        { value: '1:45 PM (Lunch)', label: '1:45 PM (Lunch)' },
        { value: '6:30 PM (Early Dinner)', label: '6:30 PM (Early Dinner)' },
        { value: '7:30 PM (Prime Seating)', label: '7:30 PM (Prime Seating)' },
        { value: '8:30 PM (Prime Seating)', label: '8:30 PM (Prime Seating)' },
        { value: '9:45 PM (Late Seating)', label: '9:45 PM (Late Seating)' },
      ],
      submitIdle: 'Prepare Reservation Request',
      submitLoading: 'Preparing Request...',
      validation: {
        nameMin: 'Please enter your full name (at least 2 characters).',
        nameMax: 'Name must be under 80 characters.',
        emailInvalid: 'Please provide a valid email address.',
        phoneInvalid: 'Please enter a valid 10 to 15 digit phone number.',
        dateRequired: 'Please select a reservation date.',
        datePast: 'Reservation date cannot be in the past.',
        timeRequired: 'Please select a preferred seating time.',
        guestsInvalid: 'Party size must be between 1 and 12 guests.',
        specialMax: 'Special requests must stay within 300 characters.',
      },
      success: {
        eyebrow: 'Demo Confirmation',
        headingPrefix: 'Request Prepared for',
        message:
          'Your reservation request has been prepared successfully. This is a demo experience and no actual booking has been submitted.',
        dateTimeLabel: 'Date & Time',
        partySizeLabel: 'Party Size',
        contactLabel: 'Contact',
        phoneLabel: 'Phone',
        specialLabel: 'Special Requests',
        resetButton: 'Prepare Another Request',
      },
    },
    location: {
      eyebrow: 'Visit & Contact',
      title: 'Find Us in the Courtyard.',
      accentWord: 'Courtyard.',
      description:
        'Nestled behind heritage stone arcades in a quiet art quarter. All contact details below are fictional placeholders for this frontend showcase.',
      addressLabel: 'Address (Concept Placeholder)',
      addressValue:
        '14, Heritage Courtyard Lane, Kala Ghoda Art District, Mumbai 400001',
      hoursLabel: 'Opening Hours',
      hoursLine1: 'Tuesday – Thursday: 6:00 PM – 11:00 PM',
      hoursLine2:
        'Friday – Sunday: 12:30 PM – 3:30 PM & 6:00 PM – 11:30 PM',
      hoursClosed: 'Monday: Closed',
      phoneLabel: 'Concierge Desk',
      phoneValue: '+91 22 0000 0000',
      phoneSub: 'Demo Placeholder',
      emailLabel: 'Electronic Mail',
      emailValue: 'concierge@savore-concept.example',
      emailSub: 'Demo Placeholder',
      mapTopLeft: 'Architectural Map Placeholder',
      mapTopRight: '18.9281° N, 72.8321° E (Fictional)',
      mapStreet1: 'HERITAGE COURTYARD LANE',
      mapStreet2: 'GALLERY WALK',
      mapStreet3: 'HORNIMAN ARCADE',
      mapPinEyebrow: 'SAVORÉ Sanctuary',
      mapPinTitle: '14, Heritage Courtyard Lane',
      mapPinSub: 'Valet Courtyard Entrance • Concept Location Visual',
    },
    footer: {
      tagline: 'Modern Dining Experience',
      description:
        'An editorial fine-dining concept celebrating seasonal Indian provenance, open-fire technique, and quiet architectural hospitality. Crafted as a self-initiated frontend portfolio showcase by DeepVerse.',
      backToTop: 'Back to Top',
      navHeading: 'Navigation',
      menuHeading: 'Culinary Menu',
      hoursHeading: 'Opening Hours',
      contactHeading: 'Contact (Demo)',
      hoursTueThuLabel: 'Tue – Thu (Dinner)',
      hoursTueThuValue: '6:00 PM – 11:00 PM',
      hoursFriSunLabel: 'Fri – Sun (Lunch & Dinner)',
      hoursFriSunValue: '12:30 PM – 3:30 PM & 6:00 PM – 11:30 PM',
      hoursMonLabel: 'Monday',
      hoursMonValue: 'Closed (Culinary Research)',
      address:
        '14, Heritage Courtyard Lane, Kala Ghoda District, Mumbai (Concept)',
      phone: '+91 22 0000 0000 (Placeholder)',
      email: 'concierge@savore-concept.example',
      socialNoticeSuffix: 'Concept placeholder link (DeepVerse showcase)',
      copyright:
        '© 2026 SAVORÉ — Modern Dining Experience. Frontend Concept Project.',
      creditPrefix: 'Designed & Engineered for',
      menuLinks: [
        { label: 'Full Tasting Selection', category: 'All' },
        { label: 'Starters & Small Plates', category: 'Starters' },
        { label: 'Signature Main Course', category: 'Main Course' },
        { label: 'Artisanal Desserts', category: 'Desserts' },
        { label: 'Crafted Beverages', category: 'Beverages' },
      ],
    },
  },

  hi: {
    metaTitle: 'सावोरे (SAVORÉ) — आधुनिक फाइन डाइनिंग अनुभव | डीपवर्स कॉन्सेप्ट',
    brand: {
      name: 'सावोरे',
      heroWordmark: 'सावोरे',
      tagline: 'मॉडर्न डाइनिंग',
      cityConcept: 'काला घोड़ा कॉन्सेप्ट',
    },
    nav: {
      home: 'होम',
      story: 'हमारी कहानी',
      menu: 'मेनू',
      experience: 'अनुभव',
      gallery: 'गैलरी',
      contact: 'संपर्क',
      reserveCta: 'टेबल बुक करें',
      openMenuAria: 'नेविगेशन मेनू खोलें',
      closeMenuAria: 'नेविगेशन मेनू बंद करें',
      mobileHoursLabel: 'खुलने का समय',
      mobileHoursValue: 'मंगल – रवि • दोपहर 12:30 – 3:30 एवं शाम 6:00 – रात 11:30',
      mobileAddressShort: '14 हेरिटेज कोर्टयार्ड लेन, काला घोड़ा (कॉन्सेप्ट)',
      languageLabel: 'भाषा',
    },
    hero: {
      strapLeft: 'आधुनिक डाइनिंग अनुभव',
      strapRight: 'डीपवर्स कॉन्सेप्ट शोकेस',
      badge: 'टेबल बुक करें',
      headingPrefix: 'भोजन से ',
      headingAccent: 'परे',
      headingSuffix: ' एक अद्वितीय अनुभव।',
      description:
        'जहाँ भारतीय पारंपरिक सामग्री और आधुनिक पाक-कला का शांत संगम होता है। सावोरे का हर व्यंजन सधी हुई बातचीत, इंद्रिय सुख और कलात्मक परिष्कार के लिए रचा गया है।',
      primaryCta: 'टेबल बुक करें',
      secondaryCta: 'मेनू देखें',
      roomLabel: 'मुख्य डाइनिंग कक्ष',
      roomCaption: 'तपा हुआ ओक, कोमल प्लास्टर और सांझ की रोशनी',
      scrollCta: 'नीचे स्क्रॉल करें',
      imageAlt:
        'सावोरे लक्ज़री मॉडर्न रेस्टोरेंट का मुख्य कक्ष — गर्म एम्बर रोशनी और ओक सीटिंग के साथ',
    },
    story: {
      eyebrow: 'हमारी कहानी और दर्शन',
      title: 'हर थाली के माध्यम से कही गई एक कहानी।',
      accentWord: 'एक कहानी।',
      leftFooterLeft: 'आतिथ्य सर्वोपरि',
      leftFooterRight: 'काला घोड़ा कॉन्सेप्ट',
      leftImageAlt:
        'सावोरे के वॉलनट बार काउंटर के पास आर्टिज़नल कॉकटेल का आनंद लेते अतिथि',
      leadBefore: 'हम एक आधुनिक डाइनिंग प्रतिष्ठान हैं जो ',
      leadAccent: 'मौसमी सामग्री और असाधारण पाक-कला के लिए समर्पित',
      leadAfter:
        ' है — धीमी आँच की भारतीय स्मृति और समकालीन संयम को जोड़कर ऐसे व्यंजन रचते हैं जो अंतिम स्वाद के बाद भी याद रहते हैं।',
      paragraph1:
        'हमारी रसोई भोर से पहले ही महाराष्ट्र, मालाबार और कश्मीर के छोटे पारिवारिक खेतों से लाए गए सिंगल-एस्टेट मसालों, ताज़ा तटीय समुद्री पकवान और विरासती अनाज के साथ शुरू होती है। थाली में कुछ भी दिखावा नहीं है; हर बनावट और अंगारों की हल्की खुशबू का एक सार्थक उद्देश्य है।',
      paragraph2:
        'चूना-प्लास्टर के मेहराबों और लिनेन के 42-सीटर शांत परिसर में रचा गया सावोरे, सेवा को एक सहज नृत्य मानता है — सजग, आत्मीय और बिना किसी जल्दबाज़ी के।',
      cta: 'शेफ़ की कला देखें',
      insetImageAlt:
        'धूप से सराबोर निजी डाइनिंग कोना — सिरेमिक थालियाँ और पीतल के कैंडलहोल्डर',
      insetCaption: 'सनलिट अल्कोव • 28 सीटें',
      metrics: [
        { value: '18+', label: 'स्थानीय किसान साथी' },
        { value: '42', label: 'सीमित एवं शांत सीटें' },
        { value: '4', label: 'मौसमी मेनू / वर्ष' },
      ],
      marquee: [
        'मौसमी टेस्टिंग मेनू',
        'वुड-फायर्ड पाक कला',
        'आतिथ्य सत्कार',
        'विरासती भारतीय सामग्री',
        'विशेष सेलर पेयरिंग',
      ],
    },
    menu: {
      eyebrow: 'सिग्नेचर मेनू',
      title: 'पूरे समर्पण और जुनून से निर्मित।',
      accentWord: 'जुनून',
      description:
        'खुली आँच की गहराई, तटीय ताज़गी और सूक्ष्म वनस्पति संतुलन का एक मौसमी संग्रह। सावोरे कॉन्सेप्ट शोकेस के लिए विशेष रूप से तैयार।',
      vegLabel: 'शाकाहारी',
      nonVegLabel: 'मांसाहारी',
      seasonalKitchen: 'मौसमी रसोई',
      footnote:
        '* डीपवर्स पोर्टफोलियो के लिए निर्मित काल्पनिक कॉन्सेप्ट मेनू। भारतीय रुपये (INR) में दर्शाई गई कीमतें उदाहरण के लिए हैं और करों से अलग हैं।',
      categories: {
        All: 'सभी व्यंजन',
        Starters: 'स्टार्टर्स',
        'Main Course': 'मुख्य व्यंजन',
        Desserts: 'मिठाइयाँ',
        Beverages: 'पेय पदार्थ',
      },
    },
    chefSpecial: {
      eyebrow: 'शेफ़ की विशेष टेबल',
      title: 'हमारे विशेष व्यंजन।',
      accentWord: 'विशेष',
      description:
        'ताज़ा मौसमी उपज और जीवंत अंगारों पर पकाए गए रात्रिकालीन सीमित व्यंजन। किसी भी कोर्स की कहानी जानने के लिए उसे चुनें।',
      cta: 'टेस्टिंग सीटिंग बुक करें',
      vegShort: 'शाकाहारी',
      nonVegShort: 'मांसाहारी',
    },
    experience: {
      eyebrow: 'डाइनिंग अनुभव',
      title: 'थाली से परे रचे गए अविस्मरणीय पल।',
      accentWord: 'अविस्मरणीय',
      description:
        'ओपन किचन पास के पास आठ सीटों वाली टेस्टिंग नाइट्स से लेकर मेहराबदार दीवारों के भीतर निजी समारोहों तक।',
      cta: 'निजी डाइनिंग की पूछताछ करें',
    },
    gallery: {
      eyebrow: 'दृश्य संग्रह',
      title: 'माहौल और पाक कला की झलक।',
      accentWord: 'पाक कला',
      description:
        'सावोरे के भीतर की एक झलक — मोमबत्ती की रोशनी में सजी मेज़ों से लेकर संध्या के विशेष पेय तक। बड़ा दृश्य देखने के लिए किसी भी फ़ोटो पर क्लिक करें।',
      countNote: '06 चुनिंदा फ़्रेम • इंटरैक्टिव लाइटबॉक्स',
      escHint: 'बंद करने के लिए Esc दबाएँ',
      closeAria: 'गैलरी लाइटबॉक्स बंद करें',
      prevAria: 'पिछली गैलरी छवि',
      nextAria: 'अगली गैलरी छवि',
    },
    reservation: {
      eyebrow: 'टेबल आरक्षण',
      title: 'आपकी मेज़ प्रतीक्षारत है।',
      accentWord: 'प्रतीक्षारत',
      description:
        'हमारे मुख्य डाइनिंग हॉल में एक इत्मीनान भरी शाम आरक्षित करें या शेफ़ के टेस्टिंग काउंटर का अनुरोध करें। 7 या अधिक अतिथियों के लिए निजी सैलून उपलब्ध है।',
      seatingsTitle: 'सेवा समय',
      seatingsDetail:
        'लंच शुक्र–रवि (12:30 PM – 3:30 PM) • डिनर मंगल–रवि (6:00 PM – 11:30 PM)',
      privateTitle: 'निजी डाइनिंग एवं आहार देखभाल',
      privateDetail:
        'पूर्व सूचना पर जैन, ग्लूटेन-मुक्त और पूर्णतः पौधा-आधारित विकल्प तैयार किए जाते हैं।',
      dressTitle: 'ड्रेस कोड',
      dressDetail: 'स्मार्ट कैज़ुअल एवं शाम के सुरुचिपूर्ण परिधान अपेक्षित हैं।',
      formHeader: 'टेबल अनुरोध फ़ॉर्म',
      requiredNote: 'अनिवार्य फ़ील्ड',
      fields: {
        guestNameLabel: 'अतिथि का नाम',
        guestNamePlaceholder: 'उदा., आरव मेहता',
        emailLabel: 'ईमेल पता',
        emailPlaceholder: 'aarav@example.com',
        phoneLabel: 'फ़ोन नंबर',
        phonePlaceholder: '+91 98200 00000',
        dateLabel: 'आरक्षण तिथि',
        timeLabel: 'पसंदीदा समय',
        guestsLabel: 'अतिथियों की संख्या',
        specialLabel: 'विशेष अनुरोध',
        specialOptional: '(वैकल्पिक)',
        specialPlaceholder:
          'एलर्जी, वर्षगांठ समारोह, या पसंदीदा सीटिंग लिखें...',
      },
      guestSingular: 'अतिथि',
      guestPlural: 'अतिथि',
      timeSlots: [
        { value: '12:30 PM (Lunch)', label: '12:30 PM (दोपहर भोजन)' },
        { value: '1:45 PM (Lunch)', label: '1:45 PM (दोपहर भोजन)' },
        { value: '6:30 PM (Early Dinner)', label: '6:30 PM (प्रारंभिक रात्रिभोज)' },
        { value: '7:30 PM (Prime Seating)', label: '7:30 PM (प्रमुख सीटिंग)' },
        { value: '8:30 PM (Prime Seating)', label: '8:30 PM (प्रमुख सीटिंग)' },
        { value: '9:45 PM (Late Seating)', label: '9:45 PM (देर शाम सीटिंग)' },
      ],
      submitIdle: 'आरक्षण अनुरोध तैयार करें',
      submitLoading: 'अनुरोध तैयार हो रहा है...',
      validation: {
        nameMin: 'कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।',
        nameMax: 'नाम 80 अक्षरों से कम होना चाहिए।',
        emailInvalid: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
        phoneInvalid: 'कृपया 10 से 15 अंकों का मान्य फ़ोन नंबर दर्ज करें।',
        dateRequired: 'कृपया आरक्षण की तिथि चुनें।',
        datePast: 'बीती हुई तिथि का चयन नहीं किया जा सकता।',
        timeRequired: 'कृपया पसंदीदा समय चुनें।',
        guestsInvalid: 'अतिथियों की संख्या 1 से 12 के बीच होनी चाहिए।',
        specialMax: 'विशेष अनुरोध 300 अक्षरों के भीतर होना चाहिए।',
      },
      success: {
        eyebrow: 'डेमो पुष्टि',
        headingPrefix: 'इनके लिए अनुरोध तैयार:',
        message:
          'आपका रिज़र्वेशन अनुरोध सफलतापूर्वक तैयार हो गया है। यह केवल एक डेमो अनुभव है और कोई वास्तविक बुकिंग सबमिट नहीं की गई है।',
        dateTimeLabel: 'तिथि एवं समय',
        partySizeLabel: 'अतिथि संख्या',
        contactLabel: 'ईमेल संपर्क',
        phoneLabel: 'फ़ोन नंबर',
        specialLabel: 'विशेष अनुरोध',
        resetButton: 'नया अनुरोध तैयार करें',
      },
    },
    location: {
      eyebrow: 'स्थान एवं संपर्क',
      title: 'कोर्टयार्ड में हमसे मिलें।',
      accentWord: 'कोर्टयार्ड',
      description:
        'एक शांत कला क्षेत्र में विरासती पत्थर के मेहराबों के पीछे स्थित। नीचे दिए गए सभी संपर्क विवरण इस फ्रंटएंड शोकेस के लिए काल्पनिक हैं।',
      addressLabel: 'पता (कॉन्सेप्ट प्लेसहोल्डर)',
      addressValue:
        '14, हेरिटेज कोर्टयार्ड लेन, काला घोड़ा आर्ट डिस्ट्रिक्ट, मुंबई 400001',
      hoursLabel: 'खुलने का समय',
      hoursLine1: 'मंगलवार – गुरुवार: शाम 6:00 – रात 11:00',
      hoursLine2:
        'शुक्रवार – रविवार: दोपहर 12:30 – 3:30 एवं शाम 6:00 – रात 11:30',
      hoursClosed: 'सोमवार: बंद',
      phoneLabel: 'कॉनसियर्ज डेस्क',
      phoneValue: '+91 22 0000 0000',
      phoneSub: 'डेमो प्लेसहोल्डर',
      emailLabel: 'ईमेल',
      emailValue: 'concierge@savore-concept.example',
      emailSub: 'डेमो प्लेसहोल्डर',
      mapTopLeft: 'वास्तुशिल्प मानचित्र प्लेसहोल्डर',
      mapTopRight: '18.9281° N, 72.8321° E (काल्पनिक)',
      mapStreet1: 'हेरिटेज कोर्टयार्ड लेन',
      mapStreet2: 'गैलरी वॉक',
      mapStreet3: 'हॉर्निमन आर्केड',
      mapPinEyebrow: 'सावोरे अभयारण्य',
      mapPinTitle: '14, हेरिटेज कोर्टयार्ड लेन',
      mapPinSub: 'वैले कोर्टयार्ड प्रवेश • कॉन्सेप्ट लोकेशन विज़ुअल',
    },
    footer: {
      tagline: 'आधुनिक डाइनिंग अनुभव',
      description:
        'मौसमी भारतीय सामग्री, खुली आँच की पाक-कला और शांत वास्तुशिल्प आतिथ्य का उत्सव मनाता एक संपादकीय फाइन-डाइनिंग कॉन्सेप्ट। डीपवर्स द्वारा स्व-निर्मित फ्रंटएंड पोर्टफोलियो शोकेस।',
      backToTop: 'शीर्ष पर जाएँ',
      navHeading: 'नेविगेशन',
      menuHeading: 'पाक मेनू',
      hoursHeading: 'खुलने का समय',
      contactHeading: 'संपर्क (डेमो)',
      hoursTueThuLabel: 'मंगल – गुरु (रात्रिभोज)',
      hoursTueThuValue: 'शाम 6:00 – रात 11:00',
      hoursFriSunLabel: 'शुक्र – रवि (दोपहर एवं रात्रिभोज)',
      hoursFriSunValue: '12:30 PM – 3:30 PM एवं 6:00 PM – 11:30 PM',
      hoursMonLabel: 'सोमवार',
      hoursMonValue: 'बंद (पाक अनुसंधान दिवस)',
      address:
        '14, हेरिटेज कोर्टयार्ड लेन, काला घोड़ा डिस्ट्रिक्ट, मुंबई (कॉन्सेप्ट)',
      phone: '+91 22 0000 0000 (प्लेसहोल्डर)',
      email: 'concierge@savore-concept.example',
      socialNoticeSuffix: 'कॉन्सेप्ट प्लेसहोल्डर लिंक (डीपवर्स शोकेस)',
      copyright:
        '© 2026 सावोरे (SAVORÉ) — आधुनिक डाइनिंग अनुभव। फ्रंटएंड कॉन्सेप्ट प्रोजेक्ट।',
      creditPrefix: 'डिज़ाइन एवं निर्माण —',
      menuLinks: [
        { label: 'संपूर्ण टेस्टिंग संग्रह', category: 'All' },
        { label: 'स्टार्टर्स एवं छोटे व्यंजन', category: 'Starters' },
        { label: 'सिग्नेचर मुख्य व्यंजन', category: 'Main Course' },
        { label: 'आर्टिज़नल मिठाइयाँ', category: 'Desserts' },
        { label: 'विशेष पेय पदार्थ', category: 'Beverages' },
      ],
    },
  },

  mr: {
    metaTitle: 'साव्होरे (SAVORÉ) — आधुनिक जेवणाचा अनुभव | डीपव्हर्स कॉन्सेप्ट',
    brand: {
      name: 'साव्होरे',
      heroWordmark: 'साव्होरे',
      tagline: 'मॉडर्न डायनिंग',
      cityConcept: 'काळा घोडा कॉन्सेप्ट',
    },
    nav: {
      home: 'मुख्यपृष्ठ',
      story: 'आमची गोष्ट',
      menu: 'मेनू',
      experience: 'अनुभव',
      gallery: 'दालन',
      contact: 'संपर्क',
      reserveCta: 'टेबल आरक्षित करा',
      openMenuAria: 'नेव्हिगेशन मेनू उघडा',
      closeMenuAria: 'नेव्हिगेशन मेनू बंद करा',
      mobileHoursLabel: 'वेळ',
      mobileHoursValue: 'मंगळ – रवि • दुपारी 12:30 – 3:30 आणि सायं. 6:00 – रात्री 11:30',
      mobileAddressShort: '14 हेरिटेज कोर्टयार्ड लेन, काळा घोडा (कॉन्सेप्ट)',
      languageLabel: 'भाषा',
    },
    hero: {
      strapLeft: 'आधुनिक जेवणाचा अनुभव',
      strapRight: 'डीपव्हर्स कॉन्सेप्ट शोकेस',
      badge: 'टेबल आरक्षित करा',
      headingPrefix: 'जेवणाच्या ',
      headingAccent: 'पलीकडचा',
      headingSuffix: ' एक अभिजात अनुभव.',
      description:
        'जिथे भारतीय अस्सल घटक आणि आधुनिक पाककलेची शांत कलात्मकता एकत्र येतात. साव्होरे मधील प्रत्येक पदार्थ निवांत संवाद, ऊबदार आदरातिथ्य आणि चिरंतन चवीसाठी रचला जातो.',
      primaryCta: 'टेबल आरक्षित करा',
      secondaryCta: 'मेनू पहा',
      roomLabel: 'मुख्य डायनिंग दालन',
      roomCaption: 'ओक लाकडाची मांडणी, उबदार भिंती आणि संध्याकाळचा प्रकाश',
      scrollCta: 'खाली स्क्रोल करा',
      imageAlt:
        'साव्होरे लक्झरी आधुनिक रेस्टॉरंटचे मुख्य दालन — उबदार प्रकाश आणि ओक आसनव्यवस्था',
    },
    story: {
      eyebrow: 'आमची गोष्ट आणि तत्त्वज्ञान',
      title: 'प्रत्येक ताटातून उलगडणारी एक गोष्ट.',
      accentWord: 'एक गोष्ट.',
      leftFooterLeft: 'आदरातिथ्य प्रथम',
      leftFooterRight: 'काळा घोडा कॉन्सेप्ट',
      leftImageAlt:
        'साव्होरेच्या वॉलनट बार काउंटरजवळ खास पेयांचा आस्वाद घेणारे पाहुणे',
      leadBefore: 'आम्ही एक आधुनिक डायनिंग दालन आहोत जे ',
      leadAccent: 'हंगामी घटक आणि उत्कृष्ट पाककलेसाठी समर्पित',
      leadAfter:
        ' आहे — मंद आचेवरील भारतीय पारंपरिक चव आणि समकालीन संयम यांचा संगम करून असे पदार्थ घडवतो जे शेवटच्या घासानंतरही स्मरणात राहतात.',
      paragraph1:
        'आमचे स्वयंपाकघर पहाटेपासूनच महाराष्ट्र, मलबार आणि काश्मीरमधील छोट्या शेतकऱ्यांकडून आणलेले अस्सल मसाले, ताजे सागरी मासे आणि पारंपरिक धान्यांपासून सुरू होते. ताटातील प्रत्येक चव, पोत आणि निखाऱ्यांची हलकी चव विचारपूर्वक रचलेली असते.',
      paragraph2:
        'कमानीदार भिंती आणि लिननच्या 42 आसनांच्या शांत दालनात सजलेले साव्होरे, सेवेला एक लयबद्ध कला मानते — तत्पर, आत्मीय आणि अजिबात घाई न करणारी.',
      cta: 'शेफची कला पहा',
      insetImageAlt:
        'सूर्यप्रकाशात उजळलेले खाजगी डायनिंग दालन — सिरॅमिक ताटे आणि पितळी मेणबत्ती स्टँड',
      insetCaption: 'सनलिट अल्कोव्ह • 28 आसने',
      metrics: [
        { value: '18+', label: 'स्थानिक शेतकरी भागीदार' },
        { value: '42', label: 'मर्यादित निवांत आसने' },
        { value: '4', label: 'हंगामी मेनू / वर्ष' },
      ],
      marquee: [
        'हंगामी टेस्टिंग मेनू',
        'निखाऱ्यावरील पाककला',
        'अभिजात आदरातिथ्य',
        'पारंपरिक भारतीय घटक',
        'निवडक सेलर पेअरिंग',
      ],
    },
    menu: {
      eyebrow: 'सिग्नेचर मेनू',
      title: 'मनापासून आणि आवडीने घडवलेला.',
      accentWord: 'आवडीने',
      description:
        'खुल्या आचेवरील चव, किनारपट्टीची ताजेपणा आणि वनस्पतींच्या सूक्ष्म सुगंधाचा हंगामी संगम. साव्होरे कॉन्सेप्ट शोकेससाठी खास तयार.',
      vegLabel: 'शाकाहारी',
      nonVegLabel: 'मांसाहारी',
      seasonalKitchen: 'हंगामी स्वयंपाकघर',
      footnote:
        '* डीपव्हर्स पोर्टफोलिओसाठी तयार केलेला काल्पनिक कॉन्सेप्ट मेनू. भारतीय रुपयांत (INR) दर्शविलेल्या किमती प्रातिनिधिक आहेत आणि करांव्यतिरिक्त आहेत.',
      categories: {
        All: 'सर्व पदार्थ',
        Starters: 'स्टार्टर्स',
        'Main Course': 'मुख्य जेवण',
        Desserts: 'गोड पदार्थ',
        Beverages: 'पेये',
      },
    },
    chefSpecial: {
      eyebrow: 'शेफचे खास दालन',
      title: 'आमचे विशेष पदार्थ.',
      accentWord: 'विशेष',
      description:
        'ताज्या हंगामी उत्पादनांवर आणि जिवंत निखाऱ्यांवर तयार केलेले रात्रीचे मर्यादित खास पदार्थ. प्रत्येक पदार्थाची कथा जाणून घेण्यासाठी निवडा.',
      cta: 'टेस्टिंग टेबल आरक्षित करा',
      vegShort: 'शाकाहारी',
      nonVegShort: 'मांसाहारी',
    },
    experience: {
      eyebrow: 'डायनिंग अनुभव',
      title: 'ताटापलीकडचे अविस्मरणीय क्षण.',
      accentWord: 'अविस्मरणीय',
      description:
        'ओपन किचनजवळील आठ आसनांच्या टेस्टिंग काउंटरपासून ते कमानीदार भिंतींमधील खाजगी सोहळ्यांपर्यंत.',
      cta: 'खाजगी डायनिंगसाठी चौकशी करा',
    },
    gallery: {
      eyebrow: 'छायाचित्र दालन',
      title: 'वातावरण आणि पाककलेचे बारकावे.',
      accentWord: 'पाककलेचे',
      description:
        'साव्होरेच्या आतील एक झलक — मेणबत्त्यांच्या प्रकाशातील टेबल मांडणीपासून ते संध्याकाळच्या खास पेयांपर्यंत. मोठे चित्र पाहण्यासाठी फोटोवर क्लिक करा.',
      countNote: '06 निवडक छायाचित्रे • इंटरअॅक्टिव्ह लाइटबॉक्स',
      escHint: 'बंद करण्यासाठी Esc दाबा',
      closeAria: 'गॅलरी लाइटबॉक्स बंद करा',
      prevAria: 'मागील छायाचित्र',
      nextAria: 'पुढील छायाचित्र',
    },
    reservation: {
      eyebrow: 'टेबल आरक्षण',
      title: 'तुमचे टेबल सज्ज आहे.',
      accentWord: 'सज्ज',
      description:
        'आमच्या मुख्य डायनिंग दालनात निवांत संध्याकाळ आरक्षित करा किंवा शेफच्या टेस्टिंग काउंटरची विनंती करा. 7 किंवा अधिक पाहुण्यांसाठी खाजगी सॅलून उपलब्ध आहे.',
      seatingsTitle: 'सेवेच्या वेळा',
      seatingsDetail:
        'दुपारचे जेवण शुक्र–रवि (12:30 PM – 3:30 PM) • रात्रीचे जेवण मंगळ–रवि (6:00 PM – 11:30 PM)',
      privateTitle: 'खाजगी डायनिंग आणि आहार काळजी',
      privateDetail:
        'आगाऊ सूचनेनुसार जैन, ग्लूटेन-मुक्त आणि पूर्णपणे वनस्पती-आधारित पर्याय तयार केले जातात.',
      dressTitle: 'वेशभूषा',
      dressDetail: 'स्मार्ट कॅज्युअल आणि सायंकाळच्या अभिजात पोशाखाचे स्वागत आहे.',
      formHeader: 'टेबल विनंती फॉर्म',
      requiredNote: 'आवश्यक रकाने',
      fields: {
        guestNameLabel: 'पाहुण्यांचे नाव',
        guestNamePlaceholder: 'उदा., आरव मेहता',
        emailLabel: 'ईमेल पत्ता',
        emailPlaceholder: 'aarav@example.com',
        phoneLabel: 'फोन नंबर',
        phonePlaceholder: '+91 98200 00000',
        dateLabel: 'आरक्षण दिनांक',
        timeLabel: 'पसंतीची वेळ',
        guestsLabel: 'पाहुण्यांची संख्या',
        specialLabel: 'विशेष विनंती',
        specialOptional: '(पर्यायी)',
        specialPlaceholder:
          'ॲलर्जी, वाढदिवस/समारंभ किंवा पसंतीची आसनव्यवस्था...',
      },
      guestSingular: 'पाहुणा',
      guestPlural: 'पाहुणे',
      timeSlots: [
        { value: '12:30 PM (Lunch)', label: '12:30 PM (दुपारचे जेवण)' },
        { value: '1:45 PM (Lunch)', label: '1:45 PM (दुपारचे जेवण)' },
        { value: '6:30 PM (Early Dinner)', label: '6:30 PM (संध्याकाळचे जेवण)' },
        { value: '7:30 PM (Prime Seating)', label: '7:30 PM (मुख्य वेळ)' },
        { value: '8:30 PM (Prime Seating)', label: '8:30 PM (मुख्य वेळ)' },
        { value: '9:45 PM (Late Seating)', label: '9:45 PM (रात्रीची वेळ)' },
      ],
      submitIdle: 'आरक्षण विनंती तयार करा',
      submitLoading: 'विनंती तयार होत आहे...',
      validation: {
        nameMin: 'कृपया तुमचे पूर्ण नाव लिहा (किमान 2 अक्षरे).',
        nameMax: 'नाव 80 अक्षरांपेक्षा कमी असावे.',
        emailInvalid: 'कृपया वैध ईमेल पत्ता प्रविष्ट करा.',
        phoneInvalid: 'कृपया 10 ते 15 अंकांचा वैध फोन नंबर प्रविष्ट करा.',
        dateRequired: 'कृपया आरक्षणाचा दिनांक निवडा.',
        datePast: 'मागील दिनांक निवडता येणार नाही.',
        timeRequired: 'कृपया पसंतीची वेळ निवडा.',
        guestsInvalid: 'पाहुण्यांची संख्या 1 ते 12 दरम्यान असावी.',
        specialMax: 'विशेष विनंती 300 अक्षरांपेक्षा कमी असावी.',
      },
      success: {
        eyebrow: 'डेमो पुष्टीकरण',
        headingPrefix: 'विनंती तयार झाली —',
        message:
          'तुमची आरक्षणाची विनंती यशस्वीरित्या तयार झाली आहे. हा केवळ एक डेमो अनुभव आहे आणि कोणतीही प्रत्यक्ष बुकिंग सबमिट केलेली नाही.',
        dateTimeLabel: 'दिनांक व वेळ',
        partySizeLabel: 'पाहुण्यांची संख्या',
        contactLabel: 'ईमेल संपर्क',
        phoneLabel: 'फोन नंबर',
        specialLabel: 'विशेष विनंती',
        resetButton: 'नवीन विनंती तयार करा',
      },
    },
    location: {
      eyebrow: 'भेट आणि संपर्क',
      title: 'कोर्टयार्डमध्ये आम्हाला भेटा.',
      accentWord: 'कोर्टयार्डमध्ये',
      description:
        'शांत कला परिसरात वारसा दगडी कमानींच्या मागे वसलेले. खालील सर्व संपर्क तपशील या फ्रंटएंड शोकेससाठी काल्पनिक आहेत.',
      addressLabel: 'पत्ता (कॉन्सेप्ट प्लेसहोल्डर)',
      addressValue:
        '14, हेरिटेज कोर्टयार्ड लेन, काळा घोडा आर्ट डिस्ट्रिक्ट, मुंबई 400001',
      hoursLabel: 'उघडण्याच्या वेळा',
      hoursLine1: 'मंगळवार – गुरुवार: सायंकाळी 6:00 – रात्री 11:00',
      hoursLine2:
        'शुक्रवार – रविवार: दुपारी 12:30 – 3:30 आणि सायंकाळी 6:00 – रात्री 11:30',
      hoursClosed: 'सोमवार: बंद',
      phoneLabel: 'कॉनसियर्ज डेस्क',
      phoneValue: '+91 22 0000 0000',
      phoneSub: 'डेमो प्लेसहोल्डर',
      emailLabel: 'ईमेल',
      emailValue: 'concierge@savore-concept.example',
      emailSub: 'डेमो प्लेसहोल्डर',
      mapTopLeft: 'वास्तू नकाशा प्लेसहोल्डर',
      mapTopRight: '18.9281° N, 72.8321° E (काल्पनिक)',
      mapStreet1: 'हेरिटेज कोर्टयार्ड लेन',
      mapStreet2: 'गॅलरी वॉक',
      mapStreet3: 'हॉर्निमन आर्केड',
      mapPinEyebrow: 'साव्होरे अभयारण्य',
      mapPinTitle: '14, हेरिटेज कोर्टयार्ड लेन',
      mapPinSub: 'व्हॅले कोर्टयार्ड प्रवेश • कॉन्सेप्ट लोकेशन दृश्य',
    },
    footer: {
      tagline: 'आधुनिक जेवणाचा अनुभव',
      description:
        'हंगामी भारतीय घटक, खुल्या आचेवरील पाककला आणि शांत वास्तुकला आदरातिथ्य यांचा उत्सव साजरा करणारी संपादकीय फाइन-डाइनिंग संकल्पना. डीपव्हर्सद्वारे स्वनिर्मित फ्रंटएंड पोर्टफोलिओ शोकेस.',
      backToTop: 'वर जा',
      navHeading: 'नेव्हिगेशन',
      menuHeading: 'पाककला मेनू',
      hoursHeading: 'वेळा',
      contactHeading: 'संपर्क (डेमो)',
      hoursTueThuLabel: 'मंगळ – गुरू (रात्रीचे जेवण)',
      hoursTueThuValue: 'सायं. 6:00 – रात्री 11:00',
      hoursFriSunLabel: 'शुक्र – रवि (दुपार आणि रात्र)',
      hoursFriSunValue: '12:30 PM – 3:30 PM आणि 6:00 PM – 11:30 PM',
      hoursMonLabel: 'सोमवार',
      hoursMonValue: 'बंद (पाक संशोधन दिवस)',
      address:
        '14, हेरिटेज कोर्टयार्ड लेन, काळा घोडा डिस्ट्रिक्ट, मुंबई (कॉन्सेप्ट)',
      phone: '+91 22 0000 0000 (प्लेसहोल्डर)',
      email: 'concierge@savore-concept.example',
      socialNoticeSuffix: 'कॉन्सेप्ट प्लेसहोल्डर लिंक (डीपव्हर्स शोकेस)',
      copyright:
        '© 2026 साव्होरे (SAVORÉ) — आधुनिक जेवणाचा अनुभव. फ्रंटएंड कॉन्सेप्ट प्रोजेक्ट.',
      creditPrefix: 'डिझाइन आणि निर्मिती —',
      menuLinks: [
        { label: 'संपूर्ण टेस्टिंग संग्रह', category: 'All' },
        { label: 'स्टार्टर्स आणि छोटे पदार्थ', category: 'Starters' },
        { label: 'सिग्नेचर मुख्य जेवण', category: 'Main Course' },
        { label: 'खास गोड पदार्थ', category: 'Desserts' },
        { label: 'निवडक पेये', category: 'Beverages' },
      ],
    },
  },
};
