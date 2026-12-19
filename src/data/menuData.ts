import menuStarterBurrata from '../assets/menu-starter-burrata.jpg';
import menuStarterTartlet from '../assets/menu-starter-tartlet.jpg';
import menuStarterScallops from '../assets/menu-starter-scallops.jpg';
import menuMainLamb from '../assets/menu-main-lamb.jpg';
import menuMainRisotto from '../assets/menu-main-risotto.jpg';
import menuMainSeabass from '../assets/menu-main-seabass.jpg';
import menuDessertMillefeuille from '../assets/menu-dessert-millefeuille.jpg';
import menuDessertMango from '../assets/menu-dessert-mango.jpg';
import menuDessertChocolate from '../assets/menu-dessert-chocolate.jpg';
import menuBevAperitif from '../assets/menu-bev-aperitif.jpg';
import specialTenderloin from '../assets/special-tenderloin.jpg';
import specialPasta from '../assets/special-pasta.jpg';
import specialLamb from '../assets/special-lamb.jpg';
import specialMushroom from '../assets/special-mushroom.jpg';
import type { ChefSpecialItem, MenuCategory, MenuItem } from '../types';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Starters',
  'Main Course',
  'Desserts',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 'starter-burrata',
    name: {
      en: 'Charred Heirloom Burrata',
      hi: 'चारर्ड हेयरलूम बुर्राटा',
      mr: 'चारर्ड हेयरलूम बुर्राटा',
    },
    category: 'Starters',
    description: {
      en: 'Hand-pulled Pugliese burrata paired with blistered black figs, roasted pistachio crumble, pomegranate molasses, and micro-basil.',
      hi: 'ताज़ी हस्तनिर्मित बुर्राटा पनीर, भुने हुए काले अंजीर, पिस्ता क्रम्बल, अनारदाना शीरा और माइक्रो-तुलसी के साथ।',
      mr: 'ताज्या बुर्राटा चीजसोबत भाजलेले काळे अंजीर, पिस्त्याचा चुरा, डाळिंबाचा अर्क आणि कोवळी तुळशीची पाने.',
    },
    priceInr: 950,
    dietary: 'veg',
    image: menuStarterBurrata,
    fallbackImage: menuStarterBurrata,
    tag: { en: 'Signature', hi: 'सिग्नेचर', mr: 'सिग्नेचर' },
  },
  {
    id: 'starter-tartlet',
    name: {
      en: 'Lotus Stem & Wild Mushroom Tartlet',
      hi: 'कमल ककड़ी और जंगली मशरूम टार्टलेट',
      mr: 'कमल काकडी आणि रानमशरूम टार्टलेट',
    },
    category: 'Starters',
    description: {
      en: 'Crisp caramelized lotus root shell filled with duxelles of Himalayan morel, black truffle emulsion, and herb dust.',
      hi: 'कुरकुरी कमल ककड़ी के शेल में हिमालयी गुच्छी मशरूम, ब्लैक ट्रफल इमल्शन और हर्ब डस्ट का भरावन।',
      mr: 'कुरकुरीत कमळ काकडीच्या टार्टमध्ये हिमालयीन गुच्छी मशरूम, ब्लॅक ट्रफल इमल्शन आणि औषधी वनस्पतींची चव.',
    },
    priceInr: 890,
    dietary: 'veg',
    image: menuStarterTartlet,
    fallbackImage: menuStarterTartlet,
    tag: { en: 'Seasonal', hi: 'मौसमी', mr: 'हंगामी' },
  },
  {
    id: 'starter-scallops',
    name: {
      en: 'Seared Hokkaido Scallops',
      hi: 'सियर्ड होक्काइडो स्कैलप्स',
      mr: 'सियर्ड होक्काइडो स्कॅलप्स',
    },
    category: 'Starters',
    description: {
      en: 'Pan-roasted sea scallops resting in saffron-coconut velouté with charred leek oil and finger lime pearls.',
      hi: 'पैन-रोस्टेड सी स्कैलप्स, केसरिया-नारियल वेलौते सॉस, भुने लीक ऑयल और फिंगर लाइम पर्ल्स के साथ।',
      mr: 'पॅन-रोस्टेड सी स्कॅलप्ससोबत केशरी-नारळाचे वेलौते सॉस, भाजलेले लीक ऑईल आणि फिंगर लाईम पर्ल्स.',
    },
    priceInr: 1450,
    dietary: 'non-veg',
    image: menuStarterScallops,
    fallbackImage: menuStarterScallops,
    tag: { en: "Chef's Pick", hi: 'शेफ़ की पसंद', mr: 'शेफची निवड' },
  },

  // MAIN COURSE
  {
    id: 'main-lamb',
    name: {
      en: 'Slow-Braised Malabar Lamb Shank',
      hi: 'धीमी आँच पर पका मालाबार लैम्ब शैंक',
      mr: 'मंद आचेवरील मलबार लॅम्ब शँक',
    },
    category: 'Main Course',
    description: {
      en: 'Eight-hour spiced lamb shank finished with crisp curry leaf oil over saffron parsnip purée and blistered heirloom carrots.',
      hi: 'आठ घंटे तक मसालों में पका लैम्ब शैंक, कुरकुरी कड़ी पत्ता ऑयल, केसरिया पार्सनिप प्यूरी और भुनी गाजर के साथ।',
      mr: 'आठ तास मसाल्यात शिजवलेले लॅम्ब शँक, कढीपत्त्याचे सुगंधी तेल, केशरी पार्सनिप प्युरी आणि भाजलेल्या गाजरांसह.',
    },
    priceInr: 2250,
    dietary: 'non-veg',
    image: menuMainLamb,
    fallbackImage: menuMainLamb,
    tag: { en: 'Signature', hi: 'सिग्नेचर', mr: 'सिग्नेचर' },
  },
  {
    id: 'main-risotto',
    name: {
      en: 'Black Truffle & Porcini Risotto',
      hi: 'ब्लैक ट्रफल और पोर्चिनी रिसोट्टो',
      mr: 'ब्लॅक ट्रफल आणि पोर्चिनी रिसोट्टो',
    },
    category: 'Main Course',
    description: {
      en: 'Aged Acquerello carnaroli simmered in roasted mushroom consommé, finished with shaved winter truffle and crisp aged parmesan tuile.',
      hi: 'भुने मशरूम शोरबे में धीमी आँच पर पका प्रीमियम कार्नेरोली चावल, विंटर ट्रफल और क्रिस्प पार्मेज़ान ट्यूइल के साथ।',
      mr: 'भाजलेल्या मशरूम स्टॉकमध्ये मंद शिजवलेला कार्नेरोली भात, विंटर ट्रफल आणि कुरकुरीत पार्मेझान ट्युईलसह.',
    },
    priceInr: 1750,
    dietary: 'veg',
    image: menuMainRisotto,
    fallbackImage: menuMainRisotto,
  },
  {
    id: 'main-seabass',
    name: {
      en: 'Crispy-Skin Atlantic Sea Bass',
      hi: 'क्रिस्पी-स्किन अटलांटिक सी बास',
      mr: 'क्रिस्पी-स्किन अटलांटिक सी बास',
    },
    category: 'Main Course',
    description: {
      en: 'Line-caught sea bass over smoked tomato bisque emulsion, charred baby fennel, and coastal samphire.',
      hi: 'स्मोक्ड टमाटर बिस्क इमल्शन, भुनी हुई बेबी सौंफ और तटीय सैम्फ़ायर के साथ ताज़ा ग्रिल्ड सी बास।',
      mr: 'स्मोक्ड टोमॅटो बिस्क इमल्शन, भाजलेली बेबी बडीशेप आणि किनारपट्टीच्या सॅम्फायरसह ताजी सी बास मासळी.',
    },
    priceInr: 2150,
    dietary: 'non-veg',
    image: menuMainSeabass,
    fallbackImage: menuMainSeabass,
    tag: { en: 'Coastal', hi: 'तटीय विशेष', mr: 'कोकण-किनार विशेष' },
  },

  // DESSERTS
  {
    id: 'dessert-chocolate',
    name: {
      en: 'Valrhona & Cardamom Ganache Tart',
      hi: 'वालरोना चॉकलेट और इलायची गनाश टार्ट',
      mr: 'वाल्हरोना चॉकलेट आणि वेलची गनाश टार्ट',
    },
    category: 'Desserts',
    description: {
      en: '70% dark chocolate tart infused with roasted green cardamom, salted hazelnut praline, and espresso cream.',
      hi: 'भुनी हरी इलायची, नमकीन हेज़लनट प्रालिन और एस्प्रेसो क्रीम से सजा 70% डार्क चॉकलेट टार्ट।',
      mr: 'भाजलेली हिरवी वेलची, सॉल्टेड हेझलनट प्रालिन आणि एस्प्रेसो क्रीमसह 70% डार्क चॉकलेट टार्ट.',
    },
    priceInr: 780,
    dietary: 'veg',
    image: menuDessertChocolate,
    fallbackImage: menuDessertMango,
    tag: { en: 'Signature', hi: 'सिग्नेचर', mr: 'सिग्नेचर' },
  },
  {
    id: 'dessert-millefeuille',
    name: {
      en: 'Saffron Pistachio Mille-Feuille',
      hi: 'केसरिया पिस्ता मिले-फ्यूई',
      mr: 'केशर पिस्ता मिले-फ्यूई',
    },
    category: 'Desserts',
    description: {
      en: 'Caramelized puff pastry ribbons layered with Kashmiri saffron mascarpone, Damascus rose, and crushed Iranian pistachio.',
      hi: 'कश्मीरी केसर मस्कारपोन, दमिश्क गुलाब और ईरानी पिस्ते की परतों से सजी कुरकुरी पेस्ट्री।',
      mr: 'काश्मिरी केशर मस्कारपोन क्रीम, गुलाब पाकळ्या आणि इराणी पिस्त्याचे थर असलेली कुरकुरीत पेस्ट्री.',
    },
    priceInr: 820,
    dietary: 'veg',
    image: menuDessertMillefeuille,
    fallbackImage: menuDessertMillefeuille,
  },
  {
    id: 'dessert-mango',
    name: {
      en: 'Charred Alphonso Mango Panna Cotta',
      hi: 'चारर्ड हापुस आम पन्ना कोट्टा',
      mr: 'चारर्ड हापूस आंबा पन्ना कोट्टा',
    },
    category: 'Desserts',
    description: {
      en: 'Silky Madagascar vanilla cream crowned with flame-kissed Ratnagiri mango, honeycomb crisp, and passionfruit coulis.',
      hi: 'मखमली वनीला क्रीम के ऊपर आँच पर पके रत्नागिरी हापुस आम, हनीकॉम्ब क्रिस्प और पैशनफ्रूट कूली।',
      mr: 'रेशमी व्हॅनिला क्रीमवर आचेवर भाजलेला रत्नागिरी हापूस आंबा, हनीकॉम्ब क्रिस्प आणि पॅशनफ्रूट क्युली.',
    },
    priceInr: 720,
    dietary: 'veg',
    image: menuDessertMango,
    fallbackImage: menuDessertMango,
    tag: { en: 'Seasonal', hi: 'मौसमी', mr: 'हंगामी' },
  },

  // BEVERAGES
  {
    id: 'bev-aperitif',
    name: {
      en: 'Kashmiri Saffron & Rose Fizz',
      hi: 'कश्मीरी केसर और गुलाब फ़िज़',
      mr: 'काश्मिरी केशर आणि गुलाब फिझ',
    },
    category: 'Beverages',
    description: {
      en: 'Zero-proof botanical distillate infused with Pampore saffron, hibiscus reduction, wild rosewater, and fine sparkling mineral.',
      hi: 'पंपोर केसर, गुड़हल के अर्क, जंगली गुलाबजल और स्पार्कलिंग मिनरल से बना अल्कोहल-रहित बॉटैनिकल पेय।',
      mr: 'पंपोर केशर, जास्वंद अर्क, रानगुलाब पाणी आणि स्पार्कलिंग मिनरलपासून तयार केलेले अल्कोहोल-मुक्त पेय.',
    },
    priceInr: 580,
    dietary: 'veg',
    image: menuBevAperitif,
    fallbackImage: menuBevAperitif,
    tag: { en: 'Zero-Proof', hi: 'अल्कोहल-रहित', mr: 'अल्कोहोल-मुक्त' },
  },
  {
    id: 'bev-negroni',
    name: {
      en: 'Smoked Botanical Bar Selection',
      hi: 'स्मोक्ड बॉटैनिकल बार सिलेक्शन',
      mr: 'स्मोक्ड बॉटॅनिकल बार सिलेक्शन',
    },
    category: 'Beverages',
    description: {
      en: 'Small-batch smoked citrus aperitifs, barrel-rested bitters, and bespoke botanical infusions prepared tableside.',
      hi: 'स्मोक्ड सिट्रस एपेरिटिफ़, बैरल-एज्ड बिटर्स और टेबल के पास तैयार किए जाने वाले विशेष वनस्पति पेय।',
      mr: 'स्मोक्ड सिट्रस ॲपेरिटिफ, बॅरल-एज्ड बिटर्स आणि टेबलाजवळ खास तयार केलेली वनस्पती पेये.',
    },
    priceInr: 950,
    dietary: 'veg',
    image:
      'https://images.pexels.com/photos/19393192/pexels-photo-19393192.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: menuBevAperitif,
  },
  {
    id: 'bev-cellar',
    name: {
      en: 'Sommelier Reserve Tasting Pour',
      hi: 'सोमेलियर रिज़र्व टेस्टिंग पोर',
      mr: 'सोमेलियर रिझर्व्ह टेस्टिंग पोअर',
    },
    category: 'Beverages',
    description: {
      en: 'Curated single-vineyard red and mineral white cellar pours selected to accompany our charcoal-fired tasting menu.',
      hi: 'हमारे चारकोल-ग्रिल्ड टेस्टिंग मेनू के साथ परोसने के लिए चुने गए सिंगल-विनयार्ड रेड और मिनरल व्हाइट वाइन विकल्प।',
      mr: 'आमच्या चारकोल टेस्टिंग मेनूसोबत खास निवडलेले सिंगल-विनयार्ड रेड आणि मिनरल व्हाईट सेलर पेये.',
    },
    priceInr: 1250,
    dietary: 'veg',
    image:
      'https://images.pexels.com/photos/14465764/pexels-photo-14465764.jpeg?auto=compress&cs=tinysrgb&w=1200',
    fallbackImage: menuBevAperitif,
    tag: { en: 'Cellar', hi: 'सेलर', mr: 'सेलर' },
  },
];

export const CHEF_SPECIALS: ChefSpecialItem[] = [
  {
    id: 'special-tenderloin',
    course: { en: 'Course 01', hi: 'कोर्स 01', mr: 'कोर्स 01' },
    name: {
      en: 'Charcoal-Glazed Reserve Tenderloin',
      hi: 'चारकोल-ग्लेज़्ड रिज़र्व टेंडरलॉइन',
      mr: 'चारकोल-ग्लेझ्ड रिझर्व्ह टेंडरलॉइन',
    },
    subtitle: {
      en: 'Tellicherry Peppercorn & Bone Marrow Jus',
      hi: 'तेलीचेरी काली मिर्च और रिच रिडक्शन जूस',
      mr: 'तेलीचेरी काळी मिरी आणि रिच ज्यूस',
    },
    description: {
      en: 'Wood-seared over tamarind embers and rested in brown butter with crushed Tellicherry peppercorns and charred shallot petals.',
      hi: 'इमली की लकड़ी के अंगारों पर भुना हुआ, ब्राउन बटर और कुटी तेलीचेरी काली मिर्च के साथ परोसा गया।',
      mr: 'चिंचेच्या लाकडाच्या निखाऱ्यांवर भाजलेले, ब्राऊन बटर आणि कुटलेल्या तेलीचेरी काळी मिरीसह सादर केलेले.',
    },
    story: {
      en: 'Inspired by late-night railway grill houses along the Western Ghats, reimagined through classic French reduction discipline.',
      hi: 'पश्चिमी घाट के पारंपरिक ग्रिल घरों से प्रेरित, जिसे क्लासिक फ्रेंच रिडक्शन तकनीक के साथ नया रूप दिया गया है।',
      mr: 'पश्चिम घाटातील पारंपरिक ग्रिल संस्कृतीपासून प्रेरित, ज्याला क्लासिक फ्रेंच रिडक्शन तंत्राची जोड दिली आहे.',
    },
    priceInr: 2650,
    dietary: 'non-veg',
    image: specialTenderloin,
    fallbackImage: menuMainLamb,
    pairing: {
      en: 'Pair with Reserve Syrah Pour',
      hi: 'रिज़र्व सिरा पोर के साथ सर्वोत्तम',
      mr: 'रिझर्व्ह सिरा पोअरसोबत उत्तम जुळणी',
    },
  },
  {
    id: 'special-agnolotti',
    course: { en: 'Course 02', hi: 'कोर्स 02', mr: 'कोर्स 02' },
    name: {
      en: 'Hand-Rolled Truffle & Herb Tagliolini',
      hi: 'हस्तनिर्मित ट्रफल और हर्ब टैग्लिओलिनी',
      mr: 'हाताने बनवलेली ट्रफल आणि हर्ब टॅग्लिओलिनी',
    },
    subtitle: {
      en: 'Aged Brown Butter, Wild Mushroom & Sage',
      hi: 'एज्ड ब्राउन बटर, जंगली मशरूम और सेज',
      mr: 'एज्ड ब्राऊन बटर, रानमशरूम आणि सेज',
    },
    description: {
      en: 'Delicate handmade pasta ribbons tossed with roasted forest mushrooms, aged parmesan emulsion, and crisp garden herbs.',
      hi: 'भुने जंगली मशरूम, एज्ड पार्मेज़ान इमल्शन और ताज़ी जड़ी-बूटियों में लिपटे हस्तनिर्मित कोमल पास्ता रिबन।',
      mr: 'भाजलेले रानमशरूम, एज्ड पार्मेझान इमल्शन आणि ताज्या हर्ब्समध्ये घोळवलेला हाताने बनवलेला पास्ता.',
    },
    story: {
      en: 'Every ribbon is rolled and cut by hand each afternoon at 4 PM — yielding an airy, silky texture on the palate.',
      hi: 'हर शाम 4 बजे पास्ता की हर पट्टी हाथ से बेली और काटी जाती है — जिससे इसका स्वाद बेहद रेशमी बनता है।',
      mr: 'दररोज दुपारी 4 वाजता पास्त्याची प्रत्येक पट्टी हाताने लाटून कापली जाते — ज्यामुळे रेशमी पोत मिळतो.',
    },
    priceInr: 1850,
    dietary: 'veg',
    image: specialPasta,
    fallbackImage: menuMainRisotto,
    pairing: {
      en: 'Pair with Kashmiri Saffron & Rose Fizz',
      hi: 'कश्मीरी केसर और गुलाब फ़िज़ के साथ सर्वोत्तम',
      mr: 'काश्मिरी केशर आणि गुलाब फिझसोबत उत्तम',
    },
  },
  {
    id: 'special-rack-lamb',
    course: { en: 'Course 03', hi: 'कोर्स 03', mr: 'कोर्स 03' },
    name: {
      en: 'Spice-Braised Courtyard Lamb',
      hi: 'मसाला-ब्रेज़्ड कोर्टयार्ड लैम्ब',
      mr: 'मसाला-ब्रेझ्ड कोर्टयार्ड लॅम्ब',
    },
    subtitle: {
      en: 'Saffron Couscous, Dried Apricot & Herb Jus',
      hi: 'केसरिया कुसकुस, सूखी खुबानी और हर्ब जूस',
      mr: 'केशरी कुसकुस, सुके जर्दाळू आणि हर्ब ज्यूस',
    },
    description: {
      en: 'Slow-braised lamb shank glazed in caramelized tomato-spice reduction over warm saffron grains and toasted almonds.',
      hi: 'केसरिया अनाज और भुने बादाम के साथ धीमी आँच पर पका लैम्ब शैंक और मसालेदार टमाटर ग्लेज़।',
      mr: 'केशरी धान्य आणि भाजलेल्या बदामांसोबत मंद आचेवर शिजवलेले लॅम्ब शँक आणि मसालेदार टोमॅटो ग्लेझ.',
    },
    story: {
      en: 'Balanced warmth and aromatic sweetness honouring royal courtyard feasts under starlit skies.',
      hi: 'तारों भरे आँगन की शाही दावतों की सुगंध और संतुलित मसालों को समर्पित एक व्यंजन।',
      mr: 'ताऱ्यांखालील अंगणातील शाही मेजवान्यांचा सुगंध आणि मसाल्यांचा संतुलित गोडवा जपणारी पाककृती.',
    },
    priceInr: 2450,
    dietary: 'non-veg',
    image: specialLamb,
    fallbackImage: menuMainLamb,
    pairing: {
      en: 'Pair with Sommelier Reserve Tasting Pour',
      hi: 'सोमेलियर रिज़र्व टेस्टिंग पोर के साथ सर्वोत्तम',
      mr: 'सोमेलियर रिझर्व्ह टेस्टिंग पोअरसोबत उत्तम',
    },
  },
  {
    id: 'special-porcini',
    course: { en: 'Course 04', hi: 'कोर्स 04', mr: 'कोर्स 04' },
    name: {
      en: 'Foraged Oyster Mushroom Velouté',
      hi: 'फॉरेज्ड ऑयस्टर मशरूम वेलौते',
      mr: 'फॉरेज्ड ऑयस्टर मशरूम वेलौते',
    },
    subtitle: {
      en: 'Charred Sourdough, Crème Fraîche & Thyme Oil',
      hi: 'भुनी सोरडो ब्रेड, क्रेम फ्रेश और थाइम ऑयल',
      mr: 'भाजलेला सोरडो ब्रेड, क्रेम फ्रेश आणि थाईम ऑईल',
    },
    description: {
      en: 'Silky slow-simmered wild mushroom broth finished with pan-seared oyster mushrooms, cultured cream, and blistered sourdough.',
      hi: 'धीमी आँच पर पका जंगली मशरूम शोरबा, तले हुए ऑयस्टर मशरूम, ताज़ी क्रीम और कुरकुरी सोरडो ब्रेड के साथ।',
      mr: 'मंद आचेवर उकळलेले रानमशरूम सूप, तळलेले ऑयस्टर मशरूम, क्रीम आणि कुरकुरीत सोरडो ब्रेडसह.',
    },
    story: {
      en: 'Celebrates monsoon foraging traditions with gentle umami depth and earthy mineral warmth.',
      hi: 'मानसून के जंगलों की ताज़गी और मिट्टी की सौंधी खुशबू का उत्सव मनाता एक सौम्य व्यंजन।',
      mr: 'पावसाळ्यातील रानमशरूमच्या नैसर्गिक चवीचा आणि मातीच्या सुगंधाचा सन्मान करणारी खास डिश.',
    },
    priceInr: 1680,
    dietary: 'veg',
    image: specialMushroom,
    fallbackImage: menuMainRisotto,
    pairing: {
      en: 'Pair with Chilled Chardonnay Reserve',
      hi: 'चिल्ड शारदोने रिज़र्व के साथ सर्वोत्तम',
      mr: 'थंड शारदोने रिझर्व्हसोबत उत्तम',
    },
  },
];
