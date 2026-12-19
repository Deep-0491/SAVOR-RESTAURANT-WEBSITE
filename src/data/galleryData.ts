import heroInteriorImg from '../assets/hero-interior.jpg';
import storyCornerImg from '../assets/story-corner.jpg';
import experienceChefCounterImg from '../assets/experience-chef-counter.jpg';
import menuMainSeabass from '../assets/menu-main-seabass.jpg';
import menuStarterBurrata from '../assets/menu-starter-burrata.jpg';
import galleryDiningHall from '../assets/gallery-dining-hall.jpg';
import type { ExperiencePillar, GalleryItem } from '../types';

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    id: 'exp-counter',
    number: '01',
    title: {
      en: "The Chef's Tasting Counter",
      hi: 'शेफ़ का टेस्टिंग काउंटर',
      mr: 'शेफचे टेस्टिंग काउंटर',
    },
    subtitle: {
      en: 'Eight Seats • Live Open-Hearth Choreography',
      hi: 'आठ सीटें • लाइव ओपन-किचन अनुभव',
      mr: 'आठ आसने • थेट ओपन-किचन अनुभव',
    },
    description: {
      en: 'Sit inches from the copper pass as our culinary team finishes eight seasonal courses over live charcoal, explaining provenance and technique at your own pace.',
      hi: 'तांबे के किचन पास के बिल्कुल करीब बैठें और देखें कि हमारी टीम जीवंत कोयले पर आठ मौसमी व्यंजन कैसे तैयार करती है — हर सामग्री की कहानी के साथ।',
      mr: 'तांब्याच्या किचन पासजवळ बसून आमची टीम जिवंत निखाऱ्यांवर आठ हंगामी पदार्थ कसे घडवते ते अनुभवा — प्रत्येक घटकाच्या गोष्टीसह.',
    },
    detail: {
      en: 'Two nightly seatings at 7:00 PM & 9:15 PM',
      hi: 'प्रति रात्रि दो सीटिंग — शाम 7:00 एवं रात 9:15 बजे',
      mr: 'दररोज रात्री दोन सत्रे — सायं. 7:00 आणि रात्री 9:15 वाजता',
    },
    image: experienceChefCounterImg,
    fallbackImage: heroInteriorImg,
  },
  {
    id: 'exp-salon',
    number: '02',
    title: {
      en: 'Fine Dining Main Salon',
      hi: 'फाइन डाइनिंग मुख्य सैलून',
      mr: 'फाइन डायनिंग मुख्य दालन',
    },
    subtitle: {
      en: 'Warm Plaster • Unhurried Acoustics',
      hi: 'उबदार वास्तुकला • शांत और सहज ध्वनि-माहौल',
      mr: 'उबदार वास्तुकला • शांत व निवांत वातावरण',
    },
    description: {
      en: 'Designed with generous spacing between dark oak tables, custom amber globes, and acoustic plaster walls so conversation remains effortless and intimate.',
      hi: 'डार्क ओक मेज़ों के बीच पर्याप्त दूरी, हल्की एम्बर रोशनी और शांत दीवारों के साथ डिज़ाइन किया गया ताकि आपकी बातचीत पूरी तरह सहज रहे।',
      mr: 'डार्क ओक टेबलांमधील पुरेशी जागा, सौम्य प्रकाश आणि शांत भिंतींमुळे तुमचा संवाद निवांत व आत्मीय राहतो.',
    },
    detail: {
      en: 'À la carte & five-course tasting menu available',
      hi: 'आ ला कार्टे एवं पाँच-कोर्स टेस्टिंग मेनू उपलब्ध',
      mr: 'आ ला कार्टे आणि पाच-कोर्स टेस्टिंग मेनू उपलब्ध',
    },
    image:
      'https://images.pexels.com/photos/31071253/pexels-photo-31071253.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: heroInteriorImg,
  },
  {
    id: 'exp-private',
    number: '03',
    title: {
      en: 'Private Dining & Celebrations',
      hi: 'निजी डाइनिंग एवं विशेष समारोह',
      mr: 'खाजगी डायनिंग आणि खास सोहळे',
    },
    subtitle: {
      en: 'Up to 14 Guests • Custom Printed Menus',
      hi: 'अधिकतम 14 अतिथि • विशेष मुद्रित मेनू',
      mr: 'कमाल 14 पाहुणे • खास मुद्रित मेनू',
    },
    description: {
      en: 'Mark milestones, executive dinners, and family gatherings inside an enclosed alcove with dedicated sommelier service and tailored celebratory courses.',
      hi: 'पारिवारिक उत्सव, विशेष वर्षगांठ या कार्यकारी डिनर के लिए समर्पित सोमेलियर सेवा और कस्टम मेनू के साथ एक एकांत कक्ष।',
      mr: 'कौटुंबिक सोहळे, वाढदिवस किंवा खास बैठकीसाठी स्वतंत्र सोमेलियर सेवा आणि खास मेनूसह एकांत दालन.',
    },
    detail: {
      en: 'Personalized calligraphy menus prepared on request',
      hi: 'अनुरोध पर व्यक्तिगत कैलीग्राफी मेनू तैयार किए जाते हैं',
      mr: 'विनंतीनुसार वैयक्तिक सुलेखन मेनू तयार केले जातात',
    },
    image:
      'https://images.pexels.com/photos/36694421/pexels-photo-36694421.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: storyCornerImg,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: {
      en: 'Candlelit Brass & Linen Setting',
      hi: 'मोमबत्ती, पीतल और लिनेन सज्जा',
      mr: 'मेणबत्ती, पितळ आणि लिनन मांडणी',
    },
    categoryKey: 'Table Setting',
    category: {
      en: 'Table Setting',
      hi: 'टेबल सज्जा',
      mr: 'टेबल मांडणी',
    },
    caption: {
      en: 'Hand-spun linen, brushed brass flatware, and evening tapers laid before first seating.',
      hi: 'हाथ से बुना लिनेन, ब्रश्ड ब्रास कटलरी और पहली सीटिंग से पहले सजाई गई मोमबत्तियाँ।',
      mr: 'हाताने विणलेले लिनन, पितळी कटलरी आणि पहिल्या सत्रापूर्वी सजवलेल्या मेणबत्त्या.',
    },
    image:
      'https://images.pexels.com/photos/2104568/pexels-photo-2104568.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: storyCornerImg,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: {
      en: 'Evening Gastronomy Study',
      hi: 'सांध्य पाककला अध्ययन',
      mr: 'संध्याकाळची पाककला झलक',
    },
    categoryKey: 'Culinary Detail',
    category: {
      en: 'Culinary Detail',
      hi: 'पाक विवरण',
      mr: 'पाककला बारकावे',
    },
    caption: {
      en: 'Precision sauce work and warm hospitality prepared for our evening tasting service.',
      hi: 'संध्याकालीन टेस्टिंग सेवा के लिए सधे हुए सॉस और आत्मीय आतिथ्य की तैयारी।',
      mr: 'संध्याकाळच्या टेस्टिंग सेवेसाठी अचूक सॉस आणि आत्मीय आदरातिथ्याची तयारी.',
    },
    image:
      'https://images.pexels.com/photos/29962487/pexels-photo-29962487.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: menuMainSeabass,
    aspect: 'tall',
  },
  {
    id: 'gal-3',
    title: {
      en: 'Twilight Glassware & Flame',
      hi: 'गोधूलि क्रिस्टल और दीप-ज्योति',
      mr: 'तिन्हीसांजेचे काचपात्र आणि ज्योत',
    },
    categoryKey: 'Ambience',
    category: {
      en: 'Ambience',
      hi: 'माहौल',
      mr: 'वातावरण',
    },
    caption: {
      en: 'Soft warm candlelight catching crystal stemware across the courtyard-facing tables.',
      hi: 'आँगन की ओर खुलती मेज़ों पर क्रिस्टल ग्लास में झिलमिलाती कोमल मोमबत्ती की रोशनी।',
      mr: 'अंगणाकडे असलेल्या टेबलांवर क्रिस्टल ग्लासमध्ये झगमगणारा मेणबत्त्यांचा उबदार प्रकाश.',
    },
    image:
      'https://images.pexels.com/photos/37731521/pexels-photo-37731521.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: heroInteriorImg,
    aspect: 'square',
  },
  {
    id: 'gal-4',
    title: {
      en: 'The Evening Dining Hall',
      hi: 'सांध्यकालीन मुख्य डाइनिंग कक्ष',
      mr: 'संध्याकाळचे मुख्य डायनिंग दालन',
    },
    categoryKey: 'Interior',
    category: {
      en: 'Interior',
      hi: 'आंतरिक सज्जा',
      mr: 'अंतर्गत रचना',
    },
    caption: {
      en: 'Warm timber colonnades, glowing amber lanterns, and serene evening table arrangements.',
      hi: 'लकड़ी के स्तंभ, सुनहरे लैंप और शांत संध्याकालीन मेज़ों की सुरुचिपूर्ण व्यवस्था।',
      mr: 'लाकडी स्तंभ, उबदार दिवे आणि संध्याकाळच्या शांत टेबलांची देखणी मांडणी.',
    },
    image: galleryDiningHall,
    fallbackImage: heroInteriorImg,
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: {
      en: 'The Quiet Dining Hour',
      hi: 'शांत डाइनिंग प्रहर',
      mr: 'निवांत जेवणाची वेळ',
    },
    categoryKey: 'Interior',
    category: {
      en: 'Interior',
      hi: 'आंतरिक सज्जा',
      mr: 'अंतर्गत रचना',
    },
    caption: {
      en: 'Intimate evening arrangement prepared for a five-course sommelier pairing dinner.',
      hi: 'पाँच-कोर्स सोमेलियर पेयरिंग डिनर के लिए तैयार की गई आत्मीय संध्या व्यवस्था।',
      mr: 'पाच-कोर्स सोमेलियर पेअरिंग डिनरसाठी सज्ज केलेली खास संध्याकाळची मांडणी.',
    },
    image:
      'https://images.pexels.com/photos/18823960/pexels-photo-18823960.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: storyCornerImg,
    aspect: 'wide',
  },
  {
    id: 'gal-6',
    title: {
      en: 'A Toast to Seasonal Craft',
      hi: 'मौसमी पाककला के नाम एक जाम',
      mr: 'हंगामी पाककलेला अभिवादन',
    },
    categoryKey: 'Ambience',
    category: {
      en: 'Ambience',
      hi: 'माहौल',
      mr: 'वातावरण',
    },
    caption: {
      en: 'Warm hospitality and shared cellar pours celebrating unhurried modern dining.',
      hi: 'इत्मीनान और आधुनिक डाइनिंग का जश्न मनाते आत्मीय अतिथि एवं सेलर पेय।',
      mr: 'निवांत आधुनिक डायनिंगचा आनंद घेणारे पाहुणे आणि उबदार आदरातिथ्य.',
    },
    image:
      'https://images.pexels.com/photos/19721743/pexels-photo-19721743.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: menuStarterBurrata,
    aspect: 'tall',
  },
];
