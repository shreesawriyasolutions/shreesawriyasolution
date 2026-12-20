// ==========================================================
//  SHREE SAWRIYA SOLUTIONS - "SAWRIYA SAHAYAK" CHAT BOT
//  100% free: koi paid AI/API nahi. Sab kuch browser me chalta hai.
//  - Customer ke sawaalon ka jawab (timing, address, services, course...)
//  - Repair status: mobile number se seedha Supabase se (track_repairs)
//  - Repair enquiry: model + problem puchh kar WhatsApp par message ready
//  - 3 bhasha: English / Hindi / Punjabi (site ki chuni hui bhasha)
//  - Bol kar baat: mic dabao, bolo; bot bol kar jawab deta hai
//    (browser ki apni free Web Speech suvidha, koi paid API nahi)
//  Naya jawab jodna ho to neeche INTENTS me ek entry jod dein.
// ==========================================================
(function () {
  'use strict';
  if (window.__ssBot) return;
  window.__ssBot = true;

  // ---------- Dukan ki jaankari (yahin badlein) ----------
  var SHOP = {
    phone: '+919720076900',
    phoneShow: '+91 97200 76900',
    wa: '919720076900',
    map: 'https://maps.app.goo.gl/r9f8K1coYFswbRP39',
    review: 'https://g.page/r/CcHxO3bTgz8UEBE/review',
    insta: 'https://www.instagram.com/shreesawriyasolutions',
    yt: 'https://youtube.com/@shreesawriyasolutions'
  };
  var SUPABASE_URL = 'https://bwldelmfkcynfvbqcneb.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_GKmljKQOjWzJ54FdZVPk_g_auEFS9VG';

  // ---------- Bhasha ----------
  function getLang() {
    try {
      var l = localStorage.getItem('preferredLang');
      if (l === 'hi' || l === 'pa' || l === 'en') return l;
    } catch (e) {}
    return 'hi';
  }
  var lang = getLang();
  function L(o) { return (o && (o[lang] || o.en)) || ''; }

  // ---------- UI ke shabd ----------
  var UI = {
    title: { en: 'Sawriya Sahayak', hi: 'सावरिया सहायक', pa: 'ਸਾਵਰਿਆ ਸਹਾਇਕ' },
    sub: { en: 'Replies instantly · 24x7', hi: 'तुरंत जवाब · 24x7', pa: 'ਤੁਰੰਤ ਜਵਾਬ · 24x7' },
    ph: { en: 'Type your question…', hi: 'अपना सवाल लिखें…', pa: 'ਆਪਣਾ ਸਵਾਲ ਲਿਖੋ…' },
    open: { en: 'Chat with us', hi: 'हमसे बात करें', pa: 'ਸਾਡੇ ਨਾਲ ਗੱਲ ਕਰੋ' },
    close: { en: 'Close chat', hi: 'चैट बंद करें', pa: 'ਚੈਟ ਬੰਦ ਕਰੋ' },
    send: { en: 'Send', hi: 'भेजें', pa: 'ਭੇਜੋ' },
    mic: { en: 'Speak your question', hi: 'बोलकर पूछें', pa: 'ਬੋਲ ਕੇ ਪੁੱਛੋ' },
    micStop: { en: 'Stop listening', hi: 'सुनना बंद करें', pa: 'ਸੁਣਨਾ ਬੰਦ ਕਰੋ' },
    listening: { en: 'Listening… speak now', hi: 'सुन रहा हूँ… बोलिए', pa: 'ਸੁਣ ਰਿਹਾ ਹਾਂ… ਬੋਲੋ' },
    mute: { en: 'Stop voice replies', hi: 'आवाज़ में जवाब बंद करें', pa: 'ਆਵਾਜ਼ ਵਿੱਚ ਜਵਾਬ ਬੰਦ ਕਰੋ' },
    micDenied: {
      en: '🎤 Microphone permission is blocked. Please allow the mic for this site in your browser settings, or type your question.',
      hi: '🎤 माइक की इजाज़त नहीं मिली। ब्राउज़र की सेटिंग में इस साइट के लिए माइक चालू करें, या अपना सवाल टाइप करें।',
      pa: '🎤 ਮਾਈਕ ਦੀ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਬ੍ਰਾਊਜ਼ਰ ਦੀ ਸੈਟਿੰਗ ਵਿੱਚ ਇਸ ਸਾਈਟ ਲਈ ਮਾਈਕ ਚਾਲੂ ਕਰੋ, ਜਾਂ ਸਵਾਲ ਟਾਈਪ ਕਰੋ।'
    },
    micNone: {
      en: 'I could not hear anything. Tap the 🎤 and speak again.',
      hi: 'कुछ सुनाई नहीं दिया। 🎤 दबाकर दोबारा बोलें।',
      pa: 'ਕੁਝ ਸੁਣਾਈ ਨਹੀਂ ਦਿੱਤਾ। 🎤 ਦਬਾ ਕੇ ਦੁਬਾਰਾ ਬੋਲੋ।'
    },
    hello: {
      en: 'Namaste! 🙏 I am the Shree Sawriya Solutions assistant. Ask me anything about phone repair, your repair status, prices, timings or our training courses.',
      hi: 'नमस्ते! 🙏 मैं श्री सावरिया सॉल्यूशंस का सहायक हूँ। फोन रिपेयर, आपके फोन का स्टेटस, रेट, टाइमिंग या ट्रेनिंग कोर्स — कुछ भी पूछिए।',
      pa: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! 🙏 ਮੈਂ ਸ਼੍ਰੀ ਸਾਵਰਿਆ ਸੋਲਿਊਸ਼ਨਜ਼ ਦਾ ਸਹਾਇਕ ਹਾਂ। ਫ਼ੋਨ ਰਿਪੇਅਰ, ਤੁਹਾਡੇ ਫ਼ੋਨ ਦਾ ਸਟੇਟਸ, ਰੇਟ, ਟਾਈਮਿੰਗ ਜਾਂ ਟ੍ਰੇਨਿੰਗ ਕੋਰਸ — ਕੁਝ ਵੀ ਪੁੱਛੋ।'
    },
    unknown: {
      en: 'Sorry, I did not fully understand. Pick an option below, or talk directly to Ankush on WhatsApp / call.',
      hi: 'माफ़ कीजिए, मैं पूरा समझ नहीं पाया। नीचे से कोई विकल्प चुनें, या सीधे अंकुश जी से WhatsApp / कॉल पर बात करें।',
      pa: 'ਮਾਫ਼ ਕਰਨਾ, ਮੈਂ ਪੂਰਾ ਸਮਝ ਨਹੀਂ ਸਕਿਆ। ਹੇਠਾਂ ਕੋਈ ਵਿਕਲਪ ਚੁਣੋ, ਜਾਂ ਸਿੱਧਾ ਅੰਕੁਸ਼ ਜੀ ਨਾਲ WhatsApp / ਕਾਲ ਤੇ ਗੱਲ ਕਰੋ।'
    }
  };

  // ---------- Quick buttons ----------
  var CHIPS = {
    status: { en: '📱 My repair status', hi: '📱 मेरे फोन का स्टेटस', pa: '📱 ਮੇਰੇ ਫ਼ੋਨ ਦਾ ਸਟੇਟਸ' },
    repair: { en: '🔧 Get a repair quote', hi: '🔧 रिपेयर का रेट पूछें', pa: '🔧 ਰਿਪੇਅਰ ਦਾ ਰੇਟ ਪੁੱਛੋ' },
    timing: { en: '🕘 Timings & address', hi: '🕘 टाइमिंग और पता', pa: '🕘 ਟਾਈਮਿੰਗ ਅਤੇ ਪਤਾ' },
    course: { en: '🎓 Training course', hi: '🎓 ट्रेनिंग कोर्स', pa: '🎓 ਟ੍ਰੇਨਿੰਗ ਕੋਰਸ' },
    services: { en: '🛠️ All services', hi: '🛠️ सभी सर्विस', pa: '🛠️ ਸਾਰੀਆਂ ਸਰਵਿਸਾਂ' },
    human: { en: '👨‍🔧 Talk to Ankush', hi: '👨‍🔧 अंकुश जी से बात', pa: '👨‍🔧 ਅੰਕੁਸ਼ ਜੀ ਨਾਲ ਗੱਲ' }
  };
  var MAIN_CHIPS = ['status', 'repair', 'timing', 'course', 'services', 'human'];

  // ---------- Jawab (intents) ----------
  // k = keywords (English, Hinglish, हिंदी, ਪੰਜਾਬੀ). Jitne zyada match, utna upar.
  var INTENTS = [
    {
      id: 'greet',
      k: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'ram ram', 'sat sri akal', 'hlo', 'helo', 'नमस्ते', 'राम राम', 'हेलो', 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', 'ਹੈਲੋ'],
      weak: true,
      a: UI.hello, chips: MAIN_CHIPS
    },
    {
      id: 'timing',
      k: ['time', 'timing', 'timings', 'open', 'close', 'band', 'khula', 'khuli', 'kab', 'hours', 'sunday', 'ravivar', 'chutti', 'holiday', 'samay', 'baje', 'टाइम', 'समय', 'खुला', 'बंद', 'कब', 'रविवार', 'छुट्टी', 'ਟਾਈਮ', 'ਸਮਾਂ', 'ਖੁੱਲ੍ਹ', 'ਬੰਦ', 'ਕਦੋਂ', 'ਐਤਵਾਰ', 'ਛੁੱਟੀ'],
      a: {
        en: '🕘 We are open <b>every day, 9:00 AM – 9:00 PM</b> (Sunday too). Note: Timings may vary slightly depending on weather, workload and other circumstances.<br>📍 Post Office Wali Gali, Salwan Chowk, Assandh, Karnal (Haryana).',
        hi: '🕘 दुकान <b>हर दिन सुबह 9:00 से रात 9:00 बजे</b> तक खुली रहती है (रविवार को भी)। नोट: मौसम, काम के भार और अन्य परिस्थितियों के अनुसार समय में थोड़ा बदलाव हो सकता है।<br>📍 पोस्ट ऑफिस वाली गली, सालवन चौक, असंध, करनाल (हरियाणा)।',
        pa: '🕘 ਦੁਕਾਨ <b>ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 9:00 ਤੋਂ ਰਾਤ 9:00 ਵਜੇ</b> ਤੱਕ ਖੁੱਲ੍ਹੀ ਹੈ (ਐਤਵਾਰ ਵੀ)। ਨੋਟ: ਮੌਸਮ, ਕੰਮ ਦੇ ਭਾਰ ਅਤੇ ਹੋਰ ਹਾਲਾਤਾਂ ਅਨੁਸਾਰ ਸਮੇਂ ਵਿੱਚ ਥੋੜ੍ਹਾ ਬਦਲਾਅ ਹੋ ਸਕਦਾ ਹੈ।<br>📍 ਪੋਸਟ ਆਫ਼ਿਸ ਵਾਲੀ ਗਲੀ, ਸਾਲਵਨ ਚੌਕ, ਅਸੰਧ, ਕਰਨਾਲ (ਹਰਿਆਣਾ)।'
      },
      links: ['map', 'call'], chips: ['status', 'repair']
    },
    {
      id: 'address',
      k: ['address', 'location', 'kaha', 'kahan', 'kidhar', 'map', 'pata', 'shop', 'dukan', 'direction', 'salwan', 'assandh', 'asandh', 'karnal', 'पता', 'कहाँ', 'कहां', 'दुकान', 'लोकेशन', 'ਪਤਾ', 'ਕਿੱਥੇ', 'ਦੁਕਾਨ'],
      a: {
        en: '📍 <b>Shree Sawriya Solutions</b><br>Post Office Wali Gali, Salwan Chowk, Assandh, Karnal, Haryana.<br>🕘 Open every day 9 AM – 9 PM.',
        hi: '📍 <b>श्री सावरिया सॉल्यूशंस</b><br>पोस्ट ऑफिस वाली गली, सालवन चौक, असंध, करनाल, हरियाणा।<br>🕘 हर दिन सुबह 9 से रात 9 बजे तक।',
        pa: '📍 <b>ਸ਼੍ਰੀ ਸਾਵਰਿਆ ਸੋਲਿਊਸ਼ਨਜ਼</b><br>ਪੋਸਟ ਆਫ਼ਿਸ ਵਾਲੀ ਗਲੀ, ਸਾਲਵਨ ਚੌਕ, ਅਸੰਧ, ਕਰਨਾਲ, ਹਰਿਆਣਾ।<br>🕘 ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 9 ਤੋਂ ਰਾਤ 9 ਵਜੇ।'
      },
      links: ['map', 'call']
    },
    {
      id: 'status',
      k: ['status', 'track', 'tracking', 'ready', 'taiyar', 'tayar', 'bana', 'bani', 'mera phone', 'my phone', 'repair hua', 'kab milega', 'kab tak', 'update', 'स्टेटस', 'तैयार', 'बना', 'मेरा फोन', 'कब मिलेगा', 'ਸਟੇਟਸ', 'ਤਿਆਰ', 'ਮੇਰਾ ਫ਼ੋਨ', 'ਕਦੋਂ ਮਿਲੇਗਾ'],
      run: function () { startStatus(); }
    },
    {
      id: 'price',
      boost: 2,
      k: ['price', 'rate', 'cost', 'charge', 'charges', 'kitna', 'kitne', 'kharcha', 'paisa', 'paise', 'fees', 'quote', 'budget', 'sasta', 'रेट', 'कितना', 'कितने', 'खर्चा', 'पैसे', 'कीमत', 'दाम', 'ਰੇਟ', 'ਕਿੰਨਾ', 'ਕਿੰਨੇ', 'ਖਰਚਾ', 'ਪੈਸੇ', 'ਕੀਮਤ'],
      run: function () { startRepair(true); }
    },
    {
      id: 'repair',
      k: ['repair', 'theek', 'thik', 'kharab', 'kharaab', 'tuta', 'toota', 'tut', 'broken', 'fix', 'problem', 'issue', 'fault', 'band ho', 'nahi chal', 'not working', 'quote', 'रिपेयर', 'ठीक', 'खराब', 'टूट', 'समस्या', 'नहीं चल', 'ਰਿਪੇਅਰ', 'ਠੀਕ', 'ਖ਼ਰਾਬ', 'ਖਰਾਬ', 'ਟੁੱਟ', 'ਸਮੱਸਿਆ'],
      weak: true,
      run: function () { startRepair(false); }
    },
    {
      id: 'diagnosis',
      k: ['free', 'diagnosis', 'check', 'checking', 'jaanch', 'jaach', 'inspection', 'muft', 'फ्री', 'जांच', 'जाँच', 'मुफ्त', 'चेक', 'ਫ੍ਰੀ', 'ਜਾਂਚ', 'ਮੁਫ਼ਤ', 'ਚੈੱਕ'],
      a: {
        en: '✅ <b>Diagnosis is FREE.</b> We check battery health, screen, charging port, software, camera, speaker and water damage at no charge. You pay only if you go ahead with the repair.',
        hi: '✅ <b>जांच बिल्कुल फ्री है।</b> बैटरी हेल्थ, स्क्रीन, चार्जिंग पोर्ट, सॉफ्टवेयर, कैमरा, स्पीकर और पानी का नुकसान — सब मुफ्त में चेक करते हैं। पैसे सिर्फ तभी, जब आप रिपेयर करवाएं।',
        pa: '✅ <b>ਜਾਂਚ ਬਿਲਕੁਲ ਫ੍ਰੀ ਹੈ।</b> ਬੈਟਰੀ ਹੈਲਥ, ਸਕਰੀਨ, ਚਾਰਜਿੰਗ ਪੋਰਟ, ਸਾਫ਼ਟਵੇਅਰ, ਕੈਮਰਾ, ਸਪੀਕਰ ਅਤੇ ਪਾਣੀ ਦਾ ਨੁਕਸਾਨ — ਸਭ ਮੁਫ਼ਤ ਚੈੱਕ ਕਰਦੇ ਹਾਂ। ਪੈਸੇ ਸਿਰਫ਼ ਤਾਂ, ਜੇ ਤੁਸੀਂ ਰਿਪੇਅਰ ਕਰਵਾਓ।'
      },
      links: ['book'], chips: ['repair', 'timing']
    },
    {
      id: 'iphone',
      k: ['iphone', 'apple', 'ios', 'face id', 'faceid', 'true tone', 'आईफोन', 'एप्पल', 'ਆਈਫ਼ੋਨ', 'ਐਪਲ'],
      a: {
        en: '🍎 <b>iPhone repair</b> — display/touch, battery, charging, Face ID & front camera, back glass, dead/power fault, storage upgrade and motherboard (chip-level) work. Free diagnosis.',
        hi: '🍎 <b>आईफोन रिपेयर</b> — डिस्प्ले/टच, बैटरी, चार्जिंग, Face ID और फ्रंट कैमरा, बैक ग्लास, डेड/पावर फॉल्ट, स्टोरेज अपग्रेड और मदरबोर्ड (चिप-लेवल) काम। जांच फ्री।',
        pa: '🍎 <b>ਆਈਫ਼ੋਨ ਰਿਪੇਅਰ</b> — ਡਿਸਪਲੇ/ਟੱਚ, ਬੈਟਰੀ, ਚਾਰਜਿੰਗ, Face ID ਅਤੇ ਫ਼ਰੰਟ ਕੈਮਰਾ, ਬੈਕ ਗਲਾਸ, ਡੈੱਡ/ਪਾਵਰ ਫ਼ਾਲਟ, ਸਟੋਰੇਜ ਅੱਪਗ੍ਰੇਡ ਅਤੇ ਮਦਰਬੋਰਡ (ਚਿੱਪ-ਲੈਵਲ) ਕੰਮ। ਜਾਂਚ ਫ੍ਰੀ।'
      },
      links: ['iphone'], chips: ['repair', 'timing']
    },
    {
      id: 'android',
      k: ['android', 'samsung', 'vivo', 'oppo', 'realme', 'redmi', 'xiaomi', 'mi ', 'poco', 'oneplus', 'motorola', 'moto', 'iqoo', 'nokia', 'infinix', 'tecno', 'pixel', 'nothing', 'frp', 'एंड्रॉयड', 'सैमसंग', 'वीवो', 'ओप्पो', 'ਐਂਡਰਾਇਡ', 'ਸੈਮਸੰਗ'],
      a: {
        en: '🤖 <b>Android repair</b> — Samsung, Vivo, Oppo, Realme, Redmi/Xiaomi, OnePlus and more. Display, touch, battery, charging, camera, audio, dead phone, FRP/software and motherboard faults. Free diagnosis.',
        hi: '🤖 <b>एंड्रॉयड रिपेयर</b> — Samsung, Vivo, Oppo, Realme, Redmi/Xiaomi, OnePlus वगैरह। डिस्प्ले, टच, बैटरी, चार्जिंग, कैमरा, आवाज़, डेड फोन, FRP/सॉफ्टवेयर और मदरबोर्ड फॉल्ट। जांच फ्री।',
        pa: '🤖 <b>ਐਂਡਰਾਇਡ ਰਿਪੇਅਰ</b> — Samsung, Vivo, Oppo, Realme, Redmi/Xiaomi, OnePlus ਆਦਿ। ਡਿਸਪਲੇ, ਟੱਚ, ਬੈਟਰੀ, ਚਾਰਜਿੰਗ, ਕੈਮਰਾ, ਆਵਾਜ਼, ਡੈੱਡ ਫ਼ੋਨ, FRP/ਸਾਫ਼ਟਵੇਅਰ ਅਤੇ ਮਦਰਬੋਰਡ ਫ਼ਾਲਟ। ਜਾਂਚ ਫ੍ਰੀ।'
      },
      links: ['android'], chips: ['repair', 'timing']
    },
    {
      id: 'chip',
      k: ['dead', 'chip', 'ic', 'motherboard', 'board', 'water', 'pani', 'paani', 'gila', 'short', 'restart', 'hang', 'on nahi', 'switch', 'डेड', 'चिप', 'पानी', 'मदरबोर्ड', 'चालू नहीं', 'ऑन नहीं', 'ਡੈੱਡ', 'ਚਿੱਪ', 'ਪਾਣੀ', 'ਮਦਰਬੋਰਡ'],
      a: {
        en: '🔬 <b>Chip-level repair</b> — dead phones, water damage, restart/hang, IC replacement and short circuits are handled with modern equipment. Please don’t charge a water-damaged phone — bring it to the shop as soon as possible.',
        hi: '🔬 <b>चिप-लेवल रिपेयर</b> — डेड फोन, पानी में गिरा फोन, रीस्टार्ट/हैंग, IC बदलना और शॉर्ट सर्किट — मॉडर्न मशीनों से ठीक करते हैं। पानी में गिरे फोन को चार्ज न करें — जितनी जल्दी हो दुकान पर लाएं।',
        pa: '🔬 <b>ਚਿੱਪ-ਲੈਵਲ ਰਿਪੇਅਰ</b> — ਡੈੱਡ ਫ਼ੋਨ, ਪਾਣੀ ਵਿੱਚ ਡਿੱਗਿਆ ਫ਼ੋਨ, ਰੀਸਟਾਰਟ/ਹੈਂਗ, IC ਬਦਲਣਾ ਅਤੇ ਸ਼ਾਰਟ ਸਰਕਟ — ਆਧੁਨਿਕ ਮਸ਼ੀਨਾਂ ਨਾਲ ਠੀਕ ਕਰਦੇ ਹਾਂ। ਪਾਣੀ ਵਾਲੇ ਫ਼ੋਨ ਨੂੰ ਚਾਰਜ ਨਾ ਕਰੋ — ਜਲਦੀ ਦੁਕਾਨ ਤੇ ਲਿਆਓ।'
      },
      chips: ['repair', 'timing']
    },
    {
      id: 'course',
      k: ['course', 'training', 'sikhna', 'seekhna', 'seekh', 'sikh', 'learn', 'class', 'institute', 'student', 'batch', 'admission', 'certificate', 'कोर्स', 'ट्रेनिंग', 'सीखना', 'सीख', 'क्लास', 'एडमिशन', 'ਕੋਰਸ', 'ਟ੍ਰੇਨਿੰਗ', 'ਸਿੱਖਣਾ', 'ਸਿੱਖ', 'ਕਲਾਸ', 'ਦਾਖ਼ਲਾ'],
      a: {
        en: '🎓 <b>Mobile repairing courses</b> (practical, with certification):<br>• <b>Basic</b> — for beginners: electronics, tools, soldering, common repairs<br>• <b>Android</b> — hardware & motherboard repair<br>• <b>iPhone hardware</b> — iPhone board-level troubleshooting<br>• <b>Advanced chip-level</b> — microsoldering, IC-level, track & pad repair<br>For fees, duration and batch timings, message us on WhatsApp.',
        hi: '🎓 <b>मोबाइल रिपेयरिंग कोर्स</b> (प्रैक्टिकल, सर्टिफिकेट के साथ):<br>• <b>बेसिक</b> — नए लोगों के लिए: इलेक्ट्रॉनिक्स, टूल्स, सोल्डरिंग, आम रिपेयर<br>• <b>एंड्रॉयड</b> — हार्डवेयर और मदरबोर्ड रिपेयर<br>• <b>आईफोन हार्डवेयर</b> — आईफोन बोर्ड-लेवल<br>• <b>एडवांस चिप-लेवल</b> — माइक्रोसोल्डरिंग, IC-लेवल, ट्रैक और पैड रिपेयर<br>फीस, अवधि और बैच टाइमिंग के लिए WhatsApp करें।',
        pa: '🎓 <b>ਮੋਬਾਈਲ ਰਿਪੇਅਰਿੰਗ ਕੋਰਸ</b> (ਪ੍ਰੈਕਟੀਕਲ, ਸਰਟੀਫ਼ਿਕੇਟ ਨਾਲ):<br>• <b>ਬੇਸਿਕ</b> — ਨਵੇਂ ਲੋਕਾਂ ਲਈ: ਇਲੈਕਟ੍ਰਾਨਿਕਸ, ਟੂਲਜ਼, ਸੋਲਡਰਿੰਗ, ਆਮ ਰਿਪੇਅਰ<br>• <b>ਐਂਡਰਾਇਡ</b> — ਹਾਰਡਵੇਅਰ ਅਤੇ ਮਦਰਬੋਰਡ ਰਿਪੇਅਰ<br>• <b>ਆਈਫ਼ੋਨ ਹਾਰਡਵੇਅਰ</b> — ਆਈਫ਼ੋਨ ਬੋਰਡ-ਲੈਵਲ<br>• <b>ਐਡਵਾਂਸ ਚਿੱਪ-ਲੈਵਲ</b> — ਮਾਈਕ੍ਰੋਸੋਲਡਰਿੰਗ, IC-ਲੈਵਲ, ਟ੍ਰੈਕ ਅਤੇ ਪੈਡ ਰਿਪੇਅਰ<br>ਫ਼ੀਸ, ਸਮਾਂ ਅਤੇ ਬੈਚ ਟਾਈਮਿੰਗ ਲਈ WhatsApp ਕਰੋ।'
      },
      links: ['training', 'waCourse']
    },
    {
      id: 'secondhand',
      k: ['second hand', 'secondhand', 'used', 'purana', 'old phone', 'buy phone', 'kharidna', 'sell', 'bechna', 'exchange', 'refurbished', 'सेकंड', 'पुराना', 'खरीद', 'बेच', 'ਸੈਕੰਡ', 'ਪੁਰਾਣਾ', 'ਖਰੀਦ', 'ਵੇਚ'],
      a: {
        en: '📦 We sell <b>quality-checked second-hand smartphones</b> at good prices, with warranty. Stock changes every day — WhatsApp us the model and budget you want.',
        hi: '📦 हम <b>चेक किए हुए सेकंड-हैंड स्मार्टफोन</b> अच्छे दाम पर, वारंटी के साथ बेचते हैं। स्टॉक रोज़ बदलता है — अपना मॉडल और बजट WhatsApp करें।',
        pa: '📦 ਅਸੀਂ <b>ਚੈੱਕ ਕੀਤੇ ਸੈਕੰਡ-ਹੈਂਡ ਸਮਾਰਟਫ਼ੋਨ</b> ਚੰਗੇ ਰੇਟ ਤੇ, ਵਾਰੰਟੀ ਨਾਲ ਵੇਚਦੇ ਹਾਂ। ਸਟਾਕ ਰੋਜ਼ ਬਦਲਦਾ ਹੈ — ਆਪਣਾ ਮਾਡਲ ਅਤੇ ਬਜਟ WhatsApp ਕਰੋ।'
      },
      links: ['waPhone']
    },
    {
      id: 'accessories',
      k: ['accessories', 'accessory', 'charger', 'cable', 'earphone', 'earbuds', 'cover', 'case', 'tempered', 'glass guard', 'screen guard', 'adapter', 'चार्जर', 'कवर', 'ईयरफोन', 'टेम्पर्ड', 'ਚਾਰਜਰ', 'ਕਵਰ', 'ਈਅਰਫ਼ੋਨ'],
      a: {
        en: '🎧 <b>Accessories</b> — original chargers, cables, earphones, covers, tempered glass and premium accessories are available at the shop.',
        hi: '🎧 <b>एक्सेसरीज़</b> — ओरिजिनल चार्जर, केबल, ईयरफोन, कवर, टेम्पर्ड ग्लास और प्रीमियम एक्सेसरीज़ दुकान पर मिलती हैं।',
        pa: '🎧 <b>ਐਕਸੈਸਰੀਜ਼</b> — ਓਰੀਜਨਲ ਚਾਰਜਰ, ਕੇਬਲ, ਈਅਰਫ਼ੋਨ, ਕਵਰ, ਟੈਂਪਰਡ ਗਲਾਸ ਅਤੇ ਪ੍ਰੀਮੀਅਮ ਐਕਸੈਸਰੀਜ਼ ਦੁਕਾਨ ਤੇ ਮਿਲਦੀਆਂ ਹਨ।'
      },
      chips: ['timing']
    },
    {
      id: 'delivery',
      k: ['delivery', 'home', 'ghar', 'doorstep', 'pickup', 'pick up', 'courier', 'bhej', 'डिलीवरी', 'घर', 'भेज', 'ਡਿਲੀਵਰੀ', 'ਘਰ', 'ਭੇਜ'],
      a: {
        en: '🛵 <b>Doorstep delivery</b> after repair — just ₹150, within Assandh + 5 km, same day.',
        hi: '🛵 रिपेयर के बाद <b>घर तक डिलीवरी</b> — सिर्फ ₹150, असंध + 5 किमी के अंदर, उसी दिन।',
        pa: '🛵 ਰਿਪੇਅਰ ਤੋਂ ਬਾਅਦ <b>ਘਰ ਤੱਕ ਡਿਲੀਵਰੀ</b> — ਸਿਰਫ਼ ₹150, ਅਸੰਧ + 5 ਕਿਮੀ ਅੰਦਰ, ਉਸੇ ਦਿਨ।'
      },
      chips: ['repair', 'status']
    },
    {
      id: 'warranty',
      k: ['warranty', 'guarantee', 'gaurantee', 'original', 'genuine', 'वारंटी', 'गारंटी', 'ओरिजिनल', 'ਵਾਰੰਟੀ', 'ਗਾਰੰਟੀ'],
      a: {
        en: '🛡️ We use genuine/quality parts and give a <b>repair warranty</b>. The warranty date is written on your repair record — you can see it in “My repair status”. Warranty depends on the part, so ask when you book.',
        hi: '🛡️ हम असली/क्वालिटी पार्ट लगाते हैं और <b>रिपेयर वारंटी</b> देते हैं। वारंटी की तारीख आपके रिपेयर रिकॉर्ड में लिखी होती है — “मेरे फोन का स्टेटस” में देख सकते हैं। वारंटी पार्ट पर निर्भर है, बुकिंग के समय पूछ लें।',
        pa: '🛡️ ਅਸੀਂ ਅਸਲੀ/ਕੁਆਲਿਟੀ ਪਾਰਟ ਲਗਾਉਂਦੇ ਹਾਂ ਅਤੇ <b>ਰਿਪੇਅਰ ਵਾਰੰਟੀ</b> ਦਿੰਦੇ ਹਾਂ। ਵਾਰੰਟੀ ਦੀ ਤਾਰੀਖ਼ ਤੁਹਾਡੇ ਰਿਪੇਅਰ ਰਿਕਾਰਡ ਵਿੱਚ ਹੁੰਦੀ ਹੈ — “ਮੇਰੇ ਫ਼ੋਨ ਦਾ ਸਟੇਟਸ” ਵਿੱਚ ਵੇਖੋ। ਵਾਰੰਟੀ ਪਾਰਟ ਤੇ ਨਿਰਭਰ ਹੈ।'
      },
      chips: ['status', 'repair']
    },
    {
      id: 'time_taken',
      k: ['how long', 'kitna time', 'kitne din', 'kitni der', 'same day', 'aaj', 'turant', 'jaldi', 'कितना टाइम', 'कितने दिन', 'आज', 'तुरंत', 'जल्दी', 'ਕਿੰਨਾ ਸਮਾਂ', 'ਕਿੰਨੇ ਦਿਨ', 'ਅੱਜ', 'ਜਲਦੀ'],
      a: {
        en: '⏱️ Most screen, battery and charging repairs are done <b>the same day</b>, often within an hour if the part is in stock. Chip-level and water-damage work can take 1–3 days. We tell you the exact time after the free check.',
        hi: '⏱️ ज़्यादातर स्क्रीन, बैटरी और चार्जिंग रिपेयर <b>उसी दिन</b> हो जाते हैं — पार्ट स्टॉक में हो तो अक्सर घंटे भर में। चिप-लेवल और पानी वाले फोन में 1–3 दिन लग सकते हैं। फ्री जांच के बाद सही समय बता देते हैं।',
        pa: '⏱️ ਜ਼ਿਆਦਾਤਰ ਸਕਰੀਨ, ਬੈਟਰੀ ਅਤੇ ਚਾਰਜਿੰਗ ਰਿਪੇਅਰ <b>ਉਸੇ ਦਿਨ</b> ਹੋ ਜਾਂਦੇ ਹਨ — ਪਾਰਟ ਸਟਾਕ ਵਿੱਚ ਹੋਵੇ ਤਾਂ ਅਕਸਰ ਘੰਟੇ ਵਿੱਚ। ਚਿੱਪ-ਲੈਵਲ ਅਤੇ ਪਾਣੀ ਵਾਲੇ ਫ਼ੋਨ ਵਿੱਚ 1–3 ਦਿਨ ਲੱਗ ਸਕਦੇ ਹਨ।'
      },
      chips: ['repair', 'status']
    },
    {
      id: 'booking',
      k: ['book', 'booking', 'appointment', 'slot', 'बुक', 'बुकिंग', 'अपॉइंटमेंट', 'ਬੁੱਕ', 'ਬੁਕਿੰਗ'],
      a: {
        en: '📅 You can book a free diagnosis online, or simply walk in any day 9 AM – 9 PM.',
        hi: '📅 फ्री जांच की ऑनलाइन बुकिंग कर सकते हैं, या हर दिन सुबह 9 से रात 9 बजे के बीच सीधे दुकान आ जाएं।',
        pa: '📅 ਫ੍ਰੀ ਜਾਂਚ ਦੀ ਆਨਲਾਈਨ ਬੁਕਿੰਗ ਕਰ ਸਕਦੇ ਹੋ, ਜਾਂ ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 9 ਤੋਂ ਰਾਤ 9 ਵਜੇ ਸਿੱਧੇ ਦੁਕਾਨ ਆ ਜਾਓ।'
      },
      links: ['book'], chips: ['repair']
    },
    {
      id: 'contact',
      k: ['contact', 'call', 'phone number', 'number', 'whatsapp', 'baat', 'owner', 'ankush', 'malik', 'human', 'insaan', 'sampark', 'कॉल', 'नंबर', 'बात', 'संपर्क', 'अंकुश', 'मालिक', 'ਕਾਲ', 'ਨੰਬਰ', 'ਗੱਲ', 'ਸੰਪਰਕ', 'ਅੰਕੁਸ਼'],
      a: {
        en: '👨‍🔧 Talk directly to <b>Ankush</b>: 📞 ' + SHOP.phoneShow + ' (call or WhatsApp).',
        hi: '👨‍🔧 सीधे <b>अंकुश जी</b> से बात करें: 📞 ' + SHOP.phoneShow + ' (कॉल या WhatsApp)।',
        pa: '👨‍🔧 ਸਿੱਧੇ <b>ਅੰਕੁਸ਼ ਜੀ</b> ਨਾਲ ਗੱਲ ਕਰੋ: 📞 ' + SHOP.phoneShow + ' (ਕਾਲ ਜਾਂ WhatsApp)।'
      },
      links: ['call', 'wa']
    },
    {
      id: 'social',
      k: ['instagram', 'insta', 'youtube', 'video', 'review', 'google', 'reviews', 'इंस्टा', 'यूट्यूब', 'रिव्यू', 'ਇੰਸਟਾ', 'ਯੂਟਿਊਬ', 'ਰਿਵਿਊ'],
      a: {
        en: '⭐ See our work and customer reviews — and if we fixed your phone, a Google review helps us a lot! 🙏',
        hi: '⭐ हमारा काम और ग्राहकों के रिव्यू देखें — और अगर हमने आपका फोन ठीक किया है, तो एक Google रिव्यू ज़रूर दें! 🙏',
        pa: '⭐ ਸਾਡਾ ਕੰਮ ਅਤੇ ਗਾਹਕਾਂ ਦੇ ਰਿਵਿਊ ਵੇਖੋ — ਜੇ ਅਸੀਂ ਤੁਹਾਡਾ ਫ਼ੋਨ ਠੀਕ ਕੀਤਾ ਹੈ, ਤਾਂ ਇੱਕ Google ਰਿਵਿਊ ਜ਼ਰੂਰ ਦਿਓ! 🙏'
      },
      links: ['review', 'insta', 'yt']
    },
    {
      id: 'payment',
      k: ['upi', 'paytm', 'gpay', 'phonepe', 'online payment', 'cash', 'emi', 'card', 'भुगतान', 'पेमेंट', 'ਪੇਮੈਂਟ'],
      a: {
        en: '💳 You can pay at the shop by cash or UPI (GPay / PhonePe / Paytm). For anything else, please ask Ankush.',
        hi: '💳 दुकान पर कैश या UPI (GPay / PhonePe / Paytm) से पेमेंट कर सकते हैं। बाकी के लिए अंकुश जी से पूछ लें।',
        pa: '💳 ਦੁਕਾਨ ਤੇ ਕੈਸ਼ ਜਾਂ UPI (GPay / PhonePe / Paytm) ਨਾਲ ਪੇਮੈਂਟ ਕਰ ਸਕਦੇ ਹੋ। ਬਾਕੀ ਲਈ ਅੰਕੁਸ਼ ਜੀ ਨੂੰ ਪੁੱਛੋ।'
      },
      chips: ['human']
    },
    {
      id: 'services',
      k: ['service', 'services', 'kya karte', 'what do you', 'सर्विस', 'सेवा', 'क्या करते', 'ਸਰਵਿਸ', 'ਸੇਵਾ', 'ਕੀ ਕਰਦੇ'],
      a: {
        en: '🛠️ <b>Our services</b><br>• iPhone repair<br>• Android repair (all brands)<br>• Chip-level / dead / water-damage repair<br>• Second-hand smartphones with warranty<br>• Accessories<br>• Doorstep delivery (₹150)<br>• Mobile repairing training<br>Diagnosis is always free.',
        hi: '🛠️ <b>हमारी सर्विस</b><br>• आईफोन रिपेयर<br>• एंड्रॉयड रिपेयर (सभी ब्रांड)<br>• चिप-लेवल / डेड / पानी वाला फोन<br>• सेकंड-हैंड स्मार्टफोन, वारंटी के साथ<br>• एक्सेसरीज़<br>• घर तक डिलीवरी (₹150)<br>• मोबाइल रिपेयरिंग ट्रेनिंग<br>जांच हमेशा फ्री।',
        pa: '🛠️ <b>ਸਾਡੀਆਂ ਸਰਵਿਸਾਂ</b><br>• ਆਈਫ਼ੋਨ ਰਿਪੇਅਰ<br>• ਐਂਡਰਾਇਡ ਰਿਪੇਅਰ (ਸਾਰੇ ਬ੍ਰਾਂਡ)<br>• ਚਿੱਪ-ਲੈਵਲ / ਡੈੱਡ / ਪਾਣੀ ਵਾਲਾ ਫ਼ੋਨ<br>• ਸੈਕੰਡ-ਹੈਂਡ ਸਮਾਰਟਫ਼ੋਨ, ਵਾਰੰਟੀ ਨਾਲ<br>• ਐਕਸੈਸਰੀਜ਼<br>• ਘਰ ਤੱਕ ਡਿਲੀਵਰੀ (₹150)<br>• ਮੋਬਾਈਲ ਰਿਪੇਅਰਿੰਗ ਟ੍ਰੇਨਿੰਗ<br>ਜਾਂਚ ਹਮੇਸ਼ਾ ਫ੍ਰੀ।'
      },
      chips: ['repair', 'status', 'course']
    },
    {
      id: 'thanks',
      k: ['thanks', 'thank you', 'thank', 'thx', 'dhanyawad', 'dhanyavad', 'shukriya', 'ok', 'okay', 'theek hai', 'धन्यवाद', 'शुक्रिया', 'ठीक है', 'ਧੰਨਵਾਦ', 'ਠੀਕ ਹੈ'],
      weak: true,
      a: {
        en: 'You’re welcome! 🙏 Anything else I can help with?',
        hi: 'आपका स्वागत है! 🙏 और कुछ मदद चाहिए?',
        pa: 'ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ! 🙏 ਹੋਰ ਕੋਈ ਮਦਦ ਚਾਹੀਦੀ ਹੈ?'
      },
      chips: MAIN_CHIPS
    }
  ];

  // ---------- Links ----------
  function waLink(text) { return 'https://wa.me/' + SHOP.wa + (text ? '?text=' + encodeURIComponent(text) : ''); }
  var LINKS = {
    call: function () { return { href: 'tel:' + SHOP.phone, t: { en: '📞 Call', hi: '📞 कॉल करें', pa: '📞 ਕਾਲ ਕਰੋ' } }; },
    wa: function () { return { href: waLink('Namaste, mujhe aapse baat karni hai.'), t: { en: '💬 WhatsApp', hi: '💬 WhatsApp', pa: '💬 WhatsApp' } }; },
    waCourse: function () { return { href: waLink('Namaste, mujhe mobile repairing course ki fees, duration aur batch timing janni hai.'), t: { en: '💬 Ask fees on WhatsApp', hi: '💬 फीस WhatsApp पर पूछें', pa: '💬 ਫ਼ੀਸ WhatsApp ਤੇ ਪੁੱਛੋ' } }; },
    waPhone: function () { return { href: waLink('Namaste, mujhe second-hand phone chahiye. Model: ___ Budget: ___'), t: { en: '💬 Ask on WhatsApp', hi: '💬 WhatsApp पर पूछें', pa: '💬 WhatsApp ਤੇ ਪੁੱਛੋ' } }; },
    map: function () { return { href: SHOP.map, t: { en: '🗺️ Open map', hi: '🗺️ मैप खोलें', pa: '🗺️ ਮੈਪ ਖੋਲ੍ਹੋ' } }; },
    book: function () { return { href: '/booking.html', same: true, t: { en: '📅 Book free diagnosis', hi: '📅 फ्री जांच बुक करें', pa: '📅 ਫ੍ਰੀ ਜਾਂਚ ਬੁੱਕ ਕਰੋ' } }; },
    iphone: function () { return { href: '/iphone-repair.html', same: true, t: { en: 'iPhone repair page', hi: 'आईफोन रिपेयर पेज', pa: 'ਆਈਫ਼ੋਨ ਰਿਪੇਅਰ ਪੇਜ' } }; },
    android: function () { return { href: '/android-repair.html', same: true, t: { en: 'Android repair page', hi: 'एंड्रॉयड रिपेयर पेज', pa: 'ਐਂਡਰਾਇਡ ਰਿਪੇਅਰ ਪੇਜ' } }; },
    training: function () { return { href: '/training.html', same: true, t: { en: 'Course details', hi: 'कोर्स की जानकारी', pa: 'ਕੋਰਸ ਦੀ ਜਾਣਕਾਰੀ' } }; },
    track: function () { return { href: '/track.html', same: true, t: { en: 'Open tracking page', hi: 'ट्रैकिंग पेज खोलें', pa: 'ਟ੍ਰੈਕਿੰਗ ਪੇਜ ਖੋਲ੍ਹੋ' } }; },
    review: function () { return { href: SHOP.review, t: { en: '⭐ Google review', hi: '⭐ Google रिव्यू', pa: '⭐ Google ਰਿਵਿਊ' } }; },
    insta: function () { return { href: SHOP.insta, t: { en: 'Instagram', hi: 'Instagram', pa: 'Instagram' } }; },
    yt: function () { return { href: SHOP.yt, t: { en: 'YouTube', hi: 'YouTube', pa: 'YouTube' } }; }
  };

  // ---------- Styles ----------
  var css = '' +
    '#ssb-btn{position:fixed;right:18px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:9000;display:flex;align-items:center;gap:8px;height:56px;padding:0 20px 0 16px;border:0;border-radius:99px;cursor:pointer;font:600 15px/1 Hind,system-ui,sans-serif;color:#fff;background:linear-gradient(180deg,#0E6E57,#0A5A48);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.4),0 14px 30px -10px rgba(7,61,49,.7);transition:transform .25s cubic-bezier(.3,1.6,.5,1)}' +
    '#ssb-btn:active{transform:scale(.95)}#ssb-btn svg{width:24px;height:24px;flex:none}' +
    '#ssb-btn .dot{position:absolute;top:6px;right:8px;width:11px;height:11px;border-radius:50%;background:#F4C430;box-shadow:0 0 0 2px #0A5A48}' +
    '#ssb-btn.seen .dot{display:none}' +
    '@media (max-width:720px){#ssb-btn{bottom:calc(92px + env(safe-area-inset-bottom,0px));right:14px;padding:0;width:52px;height:52px;justify-content:center}#ssb-btn .lbl{display:none}#ssb-btn.ssb-nodock{bottom:calc(18px + env(safe-area-inset-bottom,0px))}}' +
    '#ssb{position:fixed;right:18px;bottom:calc(88px + env(safe-area-inset-bottom,0px));z-index:9001;width:min(380px,calc(100vw - 24px));height:min(600px,calc(100vh - 120px));display:none;flex-direction:column;overflow:hidden;border-radius:22px;background:#F6FAF8;color:#0B1612;border:1px solid rgba(11,22,18,.1);box-shadow:0 30px 60px -20px rgba(7,61,49,.55);font:15px/1.5 Hind,system-ui,sans-serif}' +
    '#ssb.ssb-on{display:flex;animation:ssbIn .28s cubic-bezier(.2,.9,.3,1.2)}@keyframes ssbIn{from{opacity:0;transform:translateY(16px) scale(.97)}}' +
    '@media (max-width:720px){#ssb{right:8px;left:8px;width:auto;bottom:calc(8px + env(safe-area-inset-bottom,0px));height:calc(100% - 16px - env(safe-area-inset-bottom,0px));max-height:none}}' +
    '#ssb .hd{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;background:linear-gradient(135deg,#0A5A48,#073D31);color:#fff}' +
    '#ssb .hd img{width:38px;height:38px;border-radius:50%;background:#fff;object-fit:cover}' +
    '#ssb .hd b{display:block;font-size:16px;line-height:1.2}#ssb .hd small{opacity:.85;font-size:12.5px}' +
    '#ssb .hd small:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#4ADE80;margin-right:6px;vertical-align:1px}' +
    '#ssb .x{margin-left:auto;width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:22px;cursor:pointer}' +
    '#ssb .lg{display:flex;gap:2px;background:rgba(255,255,255,.14);border-radius:99px;padding:2px}' +
    '#ssb .lg button{border:0;background:none;color:#fff;font:600 12px Hind,sans-serif;padding:5px 8px;border-radius:99px;cursor:pointer}#ssb .lg button.on{background:#F4C430;color:#1b1500}' +
    '#ssb .bd{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}' +
    '#ssb .m{max-width:86%;padding:9px 13px;border-radius:16px;word-wrap:break-word}' +
    '#ssb .m.b{align-self:flex-start;background:#fff;border:1px solid rgba(11,22,18,.08);border-bottom-left-radius:5px}' +
    '#ssb .m.u{align-self:flex-end;background:#0A5A48;color:#fff;border-bottom-right-radius:5px}' +
    '#ssb .ls{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '#ssb .ls a{display:inline-flex;align-items:center;min-height:36px;padding:0 12px;border-radius:99px;background:#E3F1EC;color:#0A5A48;font-weight:600;font-size:14px;text-decoration:none}' +
    '#ssb .ls a.wa{background:#1FA855;color:#fff}' +
    '#ssb .ch{display:flex;flex-wrap:wrap;gap:6px;align-self:stretch}' +
    '#ssb .ch button{min-height:38px;padding:0 13px;border-radius:99px;border:1px solid #0A5A48;background:#fff;color:#0A5A48;font:600 14px Hind,sans-serif;cursor:pointer}' +
    '#ssb .ch button:hover{background:#E3F1EC}' +
    '#ssb .rp{margin-top:6px;padding:10px;border-radius:12px;background:#F2F7F5;border:1px solid rgba(11,22,18,.08)}' +
    '#ssb .rp .c{font-size:12px;color:#3F5149}#ssb .rp b{display:block}#ssb .rp .s{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:99px;font-size:13px;font-weight:700;background:#FFF3C4;color:#6B5200}' +
    '#ssb .rp .s.ok{background:#D5F5E3;color:#0A5A48}#ssb .rp .s.done{background:#E4E7E6;color:#3F5149}' +
    '#ssb .ty{align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:#fff;border-radius:16px;border:1px solid rgba(11,22,18,.08)}' +
    '#ssb .ty i{width:7px;height:7px;border-radius:50%;background:#7A8C85;animation:ssbT 1s infinite}#ssb .ty i:nth-child(2){animation-delay:.15s}#ssb .ty i:nth-child(3){animation-delay:.3s}' +
    '@keyframes ssbT{50%{transform:translateY(-4px);opacity:.5}}' +
    '#ssb form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(11,22,18,.08);background:#fff}' +
    '#ssb input{flex:1;min-width:0;height:46px;padding:0 14px;border-radius:99px;border:1px solid rgba(11,22,18,.18);font:16px Hind,system-ui,sans-serif;background:#F6FAF8;color:#0B1612}' +
    '#ssb input:focus{outline:2px solid #0A5A48;outline-offset:1px}' +
    '#ssb form button{width:46px;height:46px;border:0;border-radius:50%;background:#0A5A48;color:#fff;cursor:pointer;flex:none;display:flex;align-items:center;justify-content:center}' +
    '#ssb form .mic{background:#E3F1EC;color:#0A5A48}#ssb form .mic.rec{background:#D93025;color:#fff;animation:ssbPulse 1.2s infinite}' +
    '@keyframes ssbPulse{0%{box-shadow:0 0 0 0 rgba(217,48,37,.55)}100%{box-shadow:0 0 0 14px rgba(217,48,37,0)}}' +
    '#ssb .spk{width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:none;align-items:center;justify-content:center;flex:none}#ssb .spk.on{display:flex}' +
    '@media (prefers-color-scheme:dark){#ssb form .mic{background:#1C3A30;color:#9FF0D4}#ssb form .mic.rec{background:#D93025;color:#fff}}' +
    '@media (max-width:380px){#ssb .hd img{display:none}}' +
    '@media (prefers-color-scheme:dark){#ssb{background:#0E1916;color:#EEF4F1;border-color:rgba(255,255,255,.1)}#ssb .m.b,#ssb .ty{background:#18261F;border-color:rgba(255,255,255,.08)}' +
    '#ssb .ch button{background:#18261F;color:#7FE0C0;border-color:#38C29B}#ssb .ls a{background:#1C3A30;color:#9FF0D4}#ssb .ls a.wa{background:#1FA855;color:#fff}' +
    '#ssb form{background:#0E1916;border-color:rgba(255,255,255,.08)}#ssb input{background:#18261F;color:#EEF4F1;border-color:rgba(255,255,255,.18)}#ssb .rp{background:#14211C;border-color:rgba(255,255,255,.08)}#ssb .rp .c{color:#A6B9B0}}' +
    '@media (prefers-reduced-motion:reduce){#ssb.ssb-on{animation:none}#ssb .ty i{animation:none}}' +
    '@media print{#ssb,#ssb-btn{display:none!important}}';

  // ---------- Helpers ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function norm(s) {
    return ' ' + String(s || '').toLowerCase().replace(/[?!.,;:()"'’]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  }

  var box, body, input, btn, chipsEl = null;
  var mode = null;        // null | 'status' | 'repair_brand' | 'repair_model' | 'repair_problem'
  var lead = {};
  var lastLookup = 0;

  // ---------- Build ----------
  function build() {
    var st = el('style'); st.textContent = css; document.head.appendChild(st);

    btn = el('button');
    btn.id = 'ssb-btn'; btn.type = 'button';
    /* Pages without the mobile bottom tab bar: sit in the corner instead of floating high over content. */
    if (!document.querySelector('.dock')) btn.classList.add('ssb-nodock');
    btn.setAttribute('aria-label', L(UI.open));
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg><span class="lbl">' + esc(L(UI.open)) + '</span><span class="dot"></span>';
    try { if (sessionStorage.getItem('ssb_seen')) btn.classList.add('seen'); } catch (e) {}
    btn.addEventListener('click', toggle);
    document.body.appendChild(btn);

    box = el('div');
    box.id = 'ssb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', L(UI.title));
    box.innerHTML =
      '<div class="hd"><img src="/logo-128.png" alt="" width="38" height="38"><div><b>' + esc(L(UI.title)) + '</b><small>' + esc(L(UI.sub)) + '</small></div>' +
      '<div class="lg" role="group" aria-label="Language"><button type="button" data-l="en">EN</button><button type="button" data-l="hi">हिं</button><button type="button" data-l="pa">ਪੰ</button></div>' +
      '<button type="button" class="spk" aria-label="' + esc(L(UI.mute)) + '" title="' + esc(L(UI.mute)) + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>' +
      '<button type="button" class="x" aria-label="' + esc(L(UI.close)) + '">×</button></div>' +
      '<div class="bd" aria-live="polite"></div>' +
      '<form autocomplete="off"><input type="text" enterkeyhint="send" maxlength="300" aria-label="' + esc(L(UI.ph)) + '" placeholder="' + esc(L(UI.ph)) + '">' +
      '<button type="button" class="mic" hidden aria-label="' + esc(L(UI.mic)) + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>' +
      '<button type="submit" aria-label="' + esc(L(UI.send)) + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z"/></svg></button></form>';
    document.body.appendChild(box);

    body = box.querySelector('.bd');
    input = box.querySelector('input');
    box.querySelector('.x').addEventListener('click', toggle);
    box.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) return;
      input.value = '';
      voiceMode = false;
      stopSpeaking();
      handle(v);
    });
    setupVoice();
    box.querySelectorAll('.lg button').forEach(function (b) {
      if (b.getAttribute('data-l') === lang) b.classList.add('on');
      b.addEventListener('click', function () { switchLang(b.getAttribute('data-l')); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && box.classList.contains('ssb-on')) toggle();
    });
  }

  function switchLang(l) {
    stopVoice();
    lang = l;
    try { localStorage.setItem('preferredLang', l); } catch (e) {}
    if (typeof window.setLang === 'function') { try { window.setLang(l); } catch (e) {} }
    box.querySelectorAll('.lg button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-l') === l); });
    box.querySelector('.hd b').textContent = L(UI.title);
    box.querySelector('.hd small').textContent = L(UI.sub);
    input.placeholder = L(UI.ph);
    btn.querySelector('.lbl').textContent = L(UI.open);
    if (micBtn) micBtn.setAttribute('aria-label', L(UI.mic));
    box.querySelector('.spk').setAttribute('aria-label', L(UI.mute));
    mode = null;
    bot(L(UI.hello), null, MAIN_CHIPS);
  }

  var started = false;
  function toggle() {
    var open = !box.classList.contains('ssb-on');
    box.classList.toggle('ssb-on', open);
    btn.style.display = open ? 'none' : '';
    if (open) {
      btn.classList.add('seen');
      try { sessionStorage.setItem('ssb_seen', '1'); } catch (e) {}
      var l2 = getLang();
      if (!started) {
        started = true;
        if (l2 !== lang) lang = l2;
        bot(L(UI.hello), null, MAIN_CHIPS);
      }
      if (window.matchMedia('(min-width:721px)').matches) setTimeout(function () { input.focus(); }, 50);
    } else {
      stopVoice();
      btn.focus();
    }
  }

  // ---------- Messages ----------
  function scroll() { body.scrollTop = body.scrollHeight; }
  function clearChips() { if (chipsEl) { chipsEl.remove(); chipsEl = null; } }

  function user(text) {
    clearChips();
    body.appendChild(el('div', 'm u', esc(text)));
    scroll();
  }

  function bot(html, links, chips, delay) {
    clearChips();
    var ty = el('div', 'ty', '<i></i><i></i><i></i>');
    body.appendChild(ty); scroll();
    setTimeout(function () {
      ty.remove();
      var m = el('div', 'm b', html);
      if (links && links.length) {
        var ls = el('div', 'ls');
        links.forEach(function (k) {
          var d = typeof k === 'string' ? LINKS[k]() : k;
          var a = el('a', /wa\.me/.test(d.href) ? 'wa' : '', esc(L(d.t)));
          a.href = d.href;
          if (!d.same && !/^tel:/.test(d.href)) { a.target = '_blank'; a.rel = 'noopener'; }
          ls.appendChild(a);
        });
        m.appendChild(ls);
      }
      body.appendChild(m);
      try { speak(html); } catch (e) {}
      if (chips && chips.length) showChips(chips);
      scroll();
    }, delay == null ? 450 : delay);
  }

  function showChips(list) {
    clearChips();
    chipsEl = el('div', 'ch');
    list.forEach(function (c) {
      var label = typeof c === 'string' ? L(CHIPS[c]) : L(c.t);
      var b = el('button', '', esc(label));
      b.type = 'button';
      b.addEventListener('click', function () {
        user(label);
        if (typeof c === 'string') runChip(c); else c.go();
      });
      chipsEl.appendChild(b);
    });
    body.appendChild(chipsEl);
  }

  function runChip(id) {
    mode = null;
    if (id === 'status') return startStatus();
    if (id === 'repair') return startRepair(false);
    if (id === 'human') return answer(find('contact'));
    if (id === 'timing') return answer(find('timing'));
    if (id === 'course') return answer(find('course'));
    if (id === 'services') return answer(find('services'));
  }

  function find(id) { for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].id === id) return INTENTS[i]; }
  function answer(it) {
    if (it.run) return it.run();
    bot(L(it.a), it.links, it.chips || ['repair', 'status', 'human']);
  }

  // ---------- Samajhna (matching) ----------
  function match(text) {
    var s = norm(text), best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var score = 0;
      it.k.forEach(function (kw) {
        var k = kw.toLowerCase();
        // chhote English shabd poore shabd ki tarah milen ("hi" != "chip")
        var hit = /^[a-z ]{1,4}$/.test(k) ? s.indexOf(' ' + k.trim() + ' ') !== -1 : s.indexOf(k) !== -1;
        if (hit) score += k.length > 5 ? 2 : 1;
      });
      if (it.weak) score *= 0.6;
      if (it.boost && score) score *= it.boost;
      if (score > bestScore) { bestScore = score; best = it; }
    });
    return best;
  }

  function handle(text) {
    user(text);
    text = toAsciiDigits(text);
    var digits = text.replace(/\D/g, '');

    // Chal rahe flow
    if (mode === 'status') {
      if (/^(\+?91|0)?[6-9]\d{9}$/.test(digits)) return lookup(digits.slice(-10));
      if (digits.length >= 5) return bot(L({ en: 'Please enter a valid 10-digit mobile number.', hi: 'कृपया 10 अंकों का सही मोबाइल नंबर डालें।', pa: 'ਕਿਰਪਾ ਕਰਕੇ 10 ਅੰਕਾਂ ਦਾ ਸਹੀ ਮੋਬਾਈਲ ਨੰਬਰ ਪਾਓ।' }));
      mode = null;
    }
    if (mode === 'repair_model') { lead.model = text.slice(0, 80); return askProblem(); }
    if (mode === 'repair_problem') { lead.problem = text.slice(0, 200); return finishRepair(); }

    // Seedha 10-digit number likh diya to status dikha do
    if (/^(\+?91|0)?[6-9]\d{9}$/.test(digits) && digits.length <= 13 && text.replace(/[\d\s+\-]/g, '').length < 4) {
      return lookup(digits.slice(-10));
    }

    var it = match(text);
    if (it) return answer(it);
    mode = null;
    bot(L(UI.unknown), ['wa', 'call'], MAIN_CHIPS);
  }

  // ---------- Repair status ----------
  function startStatus() {
    mode = 'status';
    bot(L({
      en: 'Please type or say the <b>10-digit mobile number</b> you gave at the shop. I’ll show all your phones’ status.',
      hi: 'दुकान पर जो <b>10 अंकों का मोबाइल नंबर</b> लिखवाया था, वो टाइप करें या बोलें। आपके सभी फोन का स्टेटस दिखा दूंगा।',
      pa: 'ਦੁਕਾਨ ਤੇ ਜੋ <b>10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ</b> ਲਿਖਵਾਇਆ ਸੀ, ਉਹ ਟਾਈਪ ਕਰੋ ਜਾਂ ਬੋਲੋ। ਤੁਹਾਡੇ ਸਾਰੇ ਫ਼ੋਨਾਂ ਦਾ ਸਟੇਟਸ ਦਿਖਾ ਦੇਵਾਂਗਾ।'
    }));
    setTimeout(function () { input.setAttribute('inputmode', 'tel'); input.focus(); }, 500);
  }

  var ST = {
    'Received': { en: 'Received', hi: 'फोन प्राप्त हुआ', pa: 'ਫ਼ੋਨ ਪ੍ਰਾਪਤ ਹੋਇਆ' },
    'Diagnosing': { en: 'Being checked', hi: 'जांच हो रही है', pa: 'ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ' },
    'Repair in Progress': { en: 'Repair in progress', hi: 'रिपेयर चल रही है', pa: 'ਰਿਪੇਅਰ ਚੱਲ ਰਹੀ ਹੈ' },
    'Waiting for Part': { en: 'Waiting for part', hi: 'पार्ट का इंतज़ार', pa: 'ਪਾਰਟ ਦੀ ਉਡੀਕ' },
    'Ready for Pickup': { en: 'Ready for pickup ✅', hi: 'लेने के लिए तैयार ✅', pa: 'ਲੈਣ ਲਈ ਤਿਆਰ ✅' },
    'Delivered': { en: 'Delivered', hi: 'डिलीवर हो गया', pa: 'ਡਿਲੀਵਰ ਹੋ ਗਿਆ' },
    'Returned': { en: 'Returned', hi: 'वापस किया गया', pa: 'ਵਾਪਸ ਕੀਤਾ ਗਿਆ' }
  };
  var LOC = { en: 'en-IN', hi: 'hi-IN', pa: 'pa-IN' };
  function fmtDate(d) {
    if (!d) return '';
    var x = new Date(d);
    if (isNaN(x)) return esc(d);
    try { return x.toLocaleDateString(LOC[lang], { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return x.toDateString(); }
  }

  function lookup(mobile) {
    input.removeAttribute('inputmode');
    var now = Date.now();
    if (now - lastLookup < 3000) {
      return bot(L({ en: 'Please wait a moment and try again.', hi: 'थोड़ा रुककर दोबारा कोशिश करें।', pa: 'ਥੋੜ੍ਹਾ ਰੁਕ ਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।' }));
    }
    lastLookup = now;
    mode = null;
    var ty = el('div', 'ty', '<i></i><i></i><i></i>');
    clearChips(); body.appendChild(ty); scroll();

    fetch(SUPABASE_URL + '/rest/v1/rpc/track_repairs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY },
      body: JSON.stringify({ p_mobile: mobile })
    }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (data) {
      ty.remove();
      if (!data || data.ok !== true) {
        if (data && data.error === 'busy') {
          return bot(L({ en: 'Too many people are checking right now. Please try again in a few minutes.', hi: 'अभी बहुत लोग चेक कर रहे हैं। कृपया कुछ मिनट बाद कोशिश करें।', pa: 'ਹੁਣ ਬਹੁਤ ਲੋਕ ਚੈੱਕ ਕਰ ਰਹੇ ਹਨ। ਕੁਝ ਮਿੰਟ ਬਾਅਦ ਕੋਸ਼ਿਸ਼ ਕਰੋ।' }), ['call'], null, 0);
        }
        mode = 'status';
        return bot(L({ en: 'Please enter a valid 10-digit mobile number.', hi: 'कृपया 10 अंकों का सही मोबाइल नंबर डालें।', pa: 'ਕਿਰਪਾ ਕਰਕੇ 10 ਅੰਕਾਂ ਦਾ ਸਹੀ ਮੋਬਾਈਲ ਨੰਬਰ ਪਾਓ।' }), null, null, 0);
      }
      var reps = data.repairs || [];
      if (!reps.length) {
        return bot(L({
          en: 'No repair record found for this number. Maybe a different number was written at the shop — please call or WhatsApp us.',
          hi: 'इस नंबर पर कोई रिपेयर रिकॉर्ड नहीं मिला। शायद दुकान पर कोई दूसरा नंबर लिखा गया हो — कृपया कॉल या WhatsApp करें।',
          pa: 'ਇਸ ਨੰਬਰ ਤੇ ਕੋਈ ਰਿਪੇਅਰ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ। ਸ਼ਾਇਦ ਦੁਕਾਨ ਤੇ ਕੋਈ ਹੋਰ ਨੰਬਰ ਲਿਖਿਆ ਗਿਆ ਹੋਵੇ — ਕਾਲ ਜਾਂ WhatsApp ਕਰੋ।'
        }), ['call', 'wa'], ['status', 'repair'], 0);
      }
      var name = data.first_name ? esc(data.first_name) : '';
      var html = L({ en: 'Hello ' + name + ' 👋 Found ' + reps.length + ' repair(s):', hi: 'नमस्ते ' + name + ' 👋 आपके ' + reps.length + ' रिपेयर मिले:', pa: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ ' + name + ' 👋 ਤੁਹਾਡੇ ' + reps.length + ' ਰਿਪੇਅਰ ਮਿਲੇ:' });
      var anyReady = false;
      reps.slice(0, 5).forEach(function (r) {
        var cls = r.status === 'Ready for Pickup' ? 'ok' : (r.status === 'Delivered' || r.status === 'Returned' ? 'done' : '');
        if (r.status === 'Ready for Pickup') anyReady = true;
        html += '<div class="rp"><div class="c">' + esc(r.repair_code) + '</div><b>' + esc(r.device_model) + '</b>';
        if (r.problem) html += '<div>' + esc(r.problem) + '</div>';
        html += '<span class="s ' + cls + '">' + esc(L(ST[r.status]) || r.status) + '</span>';
        if (r.estimated_delivery && !cls) html += '<div class="c">' + esc(L({ en: 'Expected by', hi: 'अनुमानित डिलीवरी', pa: 'ਅਨੁਮਾਨਿਤ ਡਿਲੀਵਰੀ' })) + ': ' + esc(fmtDate(r.estimated_delivery)) + '</div>';
        if (r.public_note) html += '<div class="c">📝 ' + esc(r.public_note) + '</div>';
        if (r.warranty_until) html += '<div class="c">🛡️ ' + esc(L({ en: 'Warranty till', hi: 'वारंटी', pa: 'ਵਾਰੰਟੀ' })) + ': ' + esc(fmtDate(r.warranty_until)) + '</div>';
        html += '</div>';
      });
      if (anyReady) html += '<div style="margin-top:8px">' + L({ en: '🎉 Your phone is ready! Collect it from the shop (9 AM – 9 PM), or ask for home delivery (₹150).', hi: '🎉 आपका फोन तैयार है! दुकान से ले जाएं (सुबह 9 – रात 9), या घर डिलीवरी (₹150) मंगवाएं।', pa: '🎉 ਤੁਹਾਡਾ ਫ਼ੋਨ ਤਿਆਰ ਹੈ! ਦੁਕਾਨ ਤੋਂ ਲੈ ਜਾਓ (ਸਵੇਰੇ 9 – ਰਾਤ 9), ਜਾਂ ਘਰ ਡਿਲੀਵਰੀ (₹150) ਮੰਗਵਾਓ।' }) + '</div>';
      var links = ['track'];
      if (anyReady) links.push({ href: waLink('Namaste, mera phone (' + reps[0].repair_code + ') ready hai. Main lene aa raha/rahi hoon / home delivery chahiye.'), t: { en: '💬 Tell the shop', hi: '💬 दुकान को बताएं', pa: '💬 ਦੁਕਾਨ ਨੂੰ ਦੱਸੋ' } });
      else links.push('call');
      bot(html, links, ['repair', 'timing', 'human'], 0);
    }).catch(function () {
      ty.remove();
      bot(L({ en: 'Technical problem. Please check your internet and try again, or open the tracking page.', hi: 'तकनीकी समस्या। इंटरनेट चेक करके दोबारा कोशिश करें, या ट्रैकिंग पेज खोलें।', pa: 'ਤਕਨੀਕੀ ਸਮੱਸਿਆ। ਇੰਟਰਨੈੱਟ ਚੈੱਕ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਟ੍ਰੈਕਿੰਗ ਪੇਜ ਖੋਲ੍ਹੋ।' }), ['track', 'call'], ['status'], 0);
    });
  }

  // ---------- Repair enquiry (lead) -> WhatsApp ----------
  var BRANDS = ['iPhone', 'Samsung', 'Vivo', 'Oppo', 'Realme', 'Redmi / Xiaomi', 'OnePlus'];
  var PROBLEMS = [
    { v: 'Screen / display broken', t: { en: 'Screen broken', hi: 'स्क्रीन टूटी', pa: 'ਸਕਰੀਨ ਟੁੱਟੀ' } },
    { v: 'Touch not working', t: { en: 'Touch not working', hi: 'टच नहीं चल रहा', pa: 'ਟੱਚ ਨਹੀਂ ਚੱਲ ਰਿਹਾ' } },
    { v: 'Battery / backup problem', t: { en: 'Battery / backup', hi: 'बैटरी / बैकअप', pa: 'ਬੈਟਰੀ / ਬੈਕਅੱਪ' } },
    { v: 'Not charging', t: { en: 'Not charging', hi: 'चार्ज नहीं हो रहा', pa: 'ਚਾਰਜ ਨਹੀਂ ਹੋ ਰਿਹਾ' } },
    { v: 'Dead / not switching on', t: { en: 'Dead / not turning on', hi: 'डेड / चालू नहीं', pa: 'ਡੈੱਡ / ਚਾਲੂ ਨਹੀਂ' } },
    { v: 'Water damage', t: { en: 'Fell in water', hi: 'पानी में गिरा', pa: 'ਪਾਣੀ ਵਿੱਚ ਡਿੱਗਿਆ' } },
    { v: 'Camera problem', t: { en: 'Camera', hi: 'कैमरा', pa: 'ਕੈਮਰਾ' } },
    { v: 'Speaker / mic / sound', t: { en: 'Sound / mic', hi: 'आवाज़ / माइक', pa: 'ਆਵਾਜ਼ / ਮਾਈਕ' } },
    { v: 'Software / lock / FRP', t: { en: 'Software / lock', hi: 'सॉफ्टवेयर / लॉक', pa: 'ਸਾਫ਼ਟਵੇਅਰ / ਲਾਕ' } },
    { v: 'Back glass broken', t: { en: 'Back glass', hi: 'बैक ग्लास', pa: 'ਬੈਕ ਗਲਾਸ' } }
  ];

  function startRepair(askedPrice) {
    lead = {};
    mode = null;
    var pre = askedPrice ? L({
      en: 'The price depends on your exact model and the fault, so Ankush gives you the exact rate. The <b>diagnosis is free</b>. ',
      hi: 'रेट आपके मॉडल और खराबी पर निर्भर करता है, इसलिए सही रेट अंकुश जी बताएंगे। <b>जांच फ्री है</b>। ',
      pa: 'ਰੇਟ ਤੁਹਾਡੇ ਮਾਡਲ ਅਤੇ ਖ਼ਰਾਬੀ ਤੇ ਨਿਰਭਰ ਹੈ, ਇਸ ਲਈ ਸਹੀ ਰੇਟ ਅੰਕੁਸ਼ ਜੀ ਦੱਸਣਗੇ। <b>ਜਾਂਚ ਫ੍ਰੀ ਹੈ</b>। '
    }) : '';
    bot(pre + L({
      en: 'Let me prepare your enquiry. <b>Which phone brand?</b>',
      hi: 'चलिए आपकी पूछताछ तैयार करते हैं। <b>फोन कौन सी कंपनी का है?</b>',
      pa: 'ਚਲੋ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਤਿਆਰ ਕਰੀਏ। <b>ਫ਼ੋਨ ਕਿਹੜੀ ਕੰਪਨੀ ਦਾ ਹੈ?</b>'
    }), null, BRANDS.map(function (b) {
      return { t: { en: b }, go: function () { lead.brand = b; askModel(); } };
    }).concat([{ t: { en: 'Other', hi: 'कोई और', pa: 'ਕੋਈ ਹੋਰ' }, go: function () { lead.brand = ''; askModel(); } }]));
  }

  function askModel() {
    mode = 'repair_model';
    bot(L({
      en: 'Type the <b>model name</b> (e.g. ' + (lead.brand === 'iPhone' ? 'iPhone 13 Pro' : 'Vivo Y21') + '). If you don’t know, type “don’t know”.',
      hi: '<b>मॉडल का नाम</b> लिखें (जैसे ' + (lead.brand === 'iPhone' ? 'iPhone 13 Pro' : 'Vivo Y21') + ')। पता नहीं तो “पता नहीं” लिख दें।',
      pa: '<b>ਮਾਡਲ ਦਾ ਨਾਮ</b> ਲਿਖੋ (ਜਿਵੇਂ ' + (lead.brand === 'iPhone' ? 'iPhone 13 Pro' : 'Vivo Y21') + ')। ਪਤਾ ਨਹੀਂ ਤਾਂ “ਪਤਾ ਨਹੀਂ” ਲਿਖ ਦਿਓ।'
    }));
    setTimeout(function () { input.focus(); }, 500);
  }

  function askProblem() {
    mode = 'repair_problem';
    bot(L({ en: '<b>What is the problem?</b> Pick one or type it.', hi: '<b>फोन में क्या खराबी है?</b> चुनें या लिखें।', pa: '<b>ਫ਼ੋਨ ਵਿੱਚ ਕੀ ਖ਼ਰਾਬੀ ਹੈ?</b> ਚੁਣੋ ਜਾਂ ਲਿਖੋ।' }), null,
      PROBLEMS.map(function (p) { return { t: p.t, go: function () { lead.problem = p.v; finishRepair(); } }; }));
  }

  function finishRepair() {
    mode = null;
    var bw = (lead.brand || '').split(' ')[0].toLowerCase();
    var model = (lead.model || '').toLowerCase().indexOf(bw) === 0 ? lead.model : ((lead.brand || '') + ' ' + (lead.model || '')).trim();
    var msg = 'Namaste Shree Sawriya Solutions,\n' +
      'Mujhe phone repair ka rate / jaankari chahiye.\n' +
      'Phone: ' + (model || '-') + '\n' +
      'Problem: ' + (lead.problem || '-') + '\n' +
      '(Website chat se)';
    var tip = '';
    var p = (lead.problem || '').toLowerCase();
    if (/water|pani|पानी|ਪਾਣੀ/.test(p)) tip = L({ en: '<br>⚠️ Don’t charge it or switch it on again — bring it in quickly.', hi: '<br>⚠️ फोन को चार्ज या ऑन न करें — जल्दी दुकान पर लाएं।', pa: '<br>⚠️ ਫ਼ੋਨ ਨੂੰ ਚਾਰਜ ਜਾਂ ਔਨ ਨਾ ਕਰੋ — ਜਲਦੀ ਦੁਕਾਨ ਤੇ ਲਿਆਓ।' });
    bot(L({
      en: '✅ Done! Tap below to send your enquiry on WhatsApp — Ankush will reply with the exact rate and time.<br><b>Phone:</b> ' + esc(model || '-') + '<br><b>Problem:</b> ' + esc(lead.problem || '-'),
      hi: '✅ हो गया! नीचे दबाकर WhatsApp पर भेजें — अंकुश जी सही रेट और समय बताएंगे।<br><b>फोन:</b> ' + esc(model || '-') + '<br><b>खराबी:</b> ' + esc(lead.problem || '-'),
      pa: '✅ ਹੋ ਗਿਆ! ਹੇਠਾਂ ਦਬਾ ਕੇ WhatsApp ਤੇ ਭੇਜੋ — ਅੰਕੁਸ਼ ਜੀ ਸਹੀ ਰੇਟ ਅਤੇ ਸਮਾਂ ਦੱਸਣਗੇ।<br><b>ਫ਼ੋਨ:</b> ' + esc(model || '-') + '<br><b>ਖ਼ਰਾਬੀ:</b> ' + esc(lead.problem || '-')
    }) + tip, [
      { href: waLink(msg), t: { en: '💬 Send on WhatsApp', hi: '💬 WhatsApp पर भेजें', pa: '💬 WhatsApp ਤੇ ਭੇਜੋ' } },
      'book', 'call'
    ], ['timing', 'status']);
  }

  // ---------- Bol kar baat (voice) ----------
  // Sunna: SpeechRecognition (Chrome/Android/Edge/Safari). Bolna: speechSynthesis.
  // Dono browser ki apni free suvidha hain. Jo browser support na kare,
  // wahan mic button chhupa rehta hai aur bot pehle jaisa type karke chalta hai.
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis;
  var VOICE_LANG = { en: 'en-IN', hi: 'hi-IN', pa: 'pa-IN' };
  var micBtn = null, rec = null, listening = false, voiceMode = false;
  // Bolne ki queue: lamba jawab ek hi utterance me dene se Chrome/Android
  // par awaaz ~15 second ke baad beech me ruk/break ho jati hai, isliye
  // jawab chhote-chhote hisson me ek ke baad ek bola jata hai.
  var speakQueue = [], speakSeq = 0, speakTimer = null, resumeTimer = null, currentUtt = null;

  function toAsciiDigits(t) {
    return String(t).replace(/[\u0966-\u096F]/g, function (c) { return String(c.charCodeAt(0) - 0x0966); })
                    .replace(/[\u0A66-\u0A6F]/g, function (c) { return String(c.charCodeAt(0) - 0x0A66); });
  }

  function setupVoice() {
    micBtn = box.querySelector('.mic');
    var spk = box.querySelector('.spk');
    spk.addEventListener('click', function () { voiceMode = false; stopSpeaking(); });
    if (!SR) return;
    micBtn.hidden = false;
    micBtn.addEventListener('click', function () {
      if (listening) { try { rec.stop(); } catch (e) {} return; }
      startListening();
    });
    if (synth && synth.getVoices) { synth.getVoices(); if ('onvoiceschanged' in synth) synth.onvoiceschanged = function () { synth.getVoices(); }; }
  }

  function startListening() {
    stopSpeaking();
    // iOS: pehli baar bolne ki ijazat isi tap se milti hai
    if (synth && !voiceMode) { try { var u0 = new SpeechSynthesisUtterance(' '); u0.volume = 0; synth.speak(u0); } catch (e) {} }
    voiceMode = true;
    rec = new SR();
    rec.lang = VOICE_LANG[lang] || 'hi-IN';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    var finalText = '', gotAny = false, errored = false;
    rec.onstart = function () {
      listening = true;
      micBtn.classList.add('rec');
      micBtn.setAttribute('aria-label', L(UI.micStop));
      input.value = '';
      input.placeholder = L(UI.listening);
    };
    rec.onresult = function (e) {
      var interim = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      gotAny = true;
      input.value = (finalText + interim).trim();
    };
    rec.onerror = function (e) {
      errored = true;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { voiceMode = false; bot(L(UI.micDenied), null, null, 0); }
      else if (e.error === 'no-speech') bot(L(UI.micNone), null, null, 0);
      else if (e.error === 'language-not-supported' && rec.lang !== 'hi-IN') { bot(L(UI.micNone), null, null, 0); }
    };
    rec.onend = function () {
      listening = false;
      micBtn.classList.remove('rec');
      micBtn.setAttribute('aria-label', L(UI.mic));
      input.placeholder = L(UI.ph);
      var t = (finalText || (gotAny ? input.value : '')).trim();
      if (t) {
        input.value = '';
        handle(t);
      } else if (!errored) {
        bot(L(UI.micNone), null, null, 0);
      }
    };
    try { rec.start(); } catch (e) { listening = false; }
  }

  function pickVoice(code) {
    if (!synth || !synth.getVoices) return null;
    var vs = synth.getVoices(), base = code.split('-')[0], i;
    for (i = 0; i < vs.length; i++) if (vs[i].lang && vs[i].lang.replace('_', '-').toLowerCase() === code.toLowerCase()) return vs[i];
    for (i = 0; i < vs.length; i++) if (vs[i].lang && vs[i].lang.toLowerCase().indexOf(base) === 0) return vs[i];
    return null;
  }

  // Jawab ko bolne layak chhote hisson me todo: pehle sentence par,
  // phir bhi lamba ho to comma/space par. Har hissa ~140 akshar se
  // chhota rehta hai, taaki awaaz beech me break na ho.
  function chunkText(text) {
    var MAX = 140, sentences = [], parts = [], buf = '', i, ch;
    for (i = 0; i < text.length; i++) {
      ch = text[i];
      buf += ch;
      if ('।.!?'.indexOf(ch) !== -1) {
        // 0.5 / 9.30 jaise number ke beech wala dot sentence ka end nahi hai
        if (ch === '.' && /\d/.test(text[i - 1] || '') && /\d/.test(text[i + 1] || '')) continue;
        sentences.push(buf.trim());
        buf = '';
      }
    }
    if (buf.trim()) sentences.push(buf.trim());
    sentences.forEach(function (s) {
      while (s.length > MAX) {
        var head = s.slice(0, MAX + 1);
        var cut = Math.max(head.lastIndexOf(', '), head.lastIndexOf('; '), head.lastIndexOf(': '));
        if (cut < 40) cut = head.lastIndexOf(' ');
        cut = cut < 20 ? MAX : cut + 1;
        parts.push(s.slice(0, cut).trim());
        s = s.slice(cut).trim();
      }
      if (s) parts.push(s);
    });
    return parts.filter(function (p) { return !!p; });
  }

  function speakNext(seq, voice, code) {
    if (seq !== speakSeq) return;
    var spk = box ? box.querySelector('.spk') : null;
    if (!speakQueue.length) {
      currentUtt = null;
      if (resumeTimer) { clearInterval(resumeTimer); resumeTimer = null; }
      if (spk) spk.classList.remove('on');
      return;
    }
    var u = new SpeechSynthesisUtterance(speakQueue.shift());
    // Reference rakho: Chrome kabhi-kabhi chalti utterance ko bhool jata
    // hai aur awaaz beech me ruk jati hai.
    currentUtt = u;
    u.lang = voice ? voice.lang : code;
    if (voice) u.voice = voice;
    u.rate = lang === 'en' ? 1 : 0.95;
    var done = false;
    function next() { if (!done) { done = true; speakNext(seq, voice, code); } }
    u.onstart = function () { if (spk && seq === speakSeq) spk.classList.add('on'); };
    u.onend = next;
    u.onerror = function () {
      // Roki gayi (cancel) awaaz ka error queue ko aage na badhaye;
      // stopSpeaking seq badal deta hai, isliye yahan ruk jao.
      if (seq === speakSeq) next();
    };
    try { synth.speak(u); } catch (e) { next(); }
  }

  function speak(html) {
    if (!voiceMode || !synth) return;
    var d = document.createElement('div');
    d.innerHTML = String(html).replace(/<br\s*\/?>/gi, '. ').replace(/<\/(div|span)>/gi, '$&. ').replace(/<(div|b|span)\b/gi, ' $&');
    var text = (d.textContent || '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}\u{2B50}]/gu, '')
      .replace(/•/g, '').replace(/[“”"]/g, '').replace(/\s*–\s*/g, L({ en: ' to ', hi: ' से ', pa: ' ਤੋਂ ' }))
      .replace(/₹\s*/g, L({ en: 'rupees ', hi: 'रुपये ', pa: 'ਰੁਪਏ ' }))
      .replace(/\s*\/\s*/g, ' ').replace(/[()]/g, ' ').replace(/\+(?=\d)/g, '')
      .replace(/([।:!?])\s*\./g, '$1').replace(/(\.\s*){2,}/g, '. ').replace(/\s+/g, ' ').trim();
    if (!text) return;
    var code = VOICE_LANG[lang] || 'hi-IN';
    var v = pickVoice(code);
    // Punjabi aawaz har phone me nahi hoti; na ho to chup rehna behtar.
    // Voices abhi load na hui hon to faisla begin() me hoga.
    var voicesReady = !synth.getVoices || synth.getVoices().length > 0;
    if (!v && lang === 'pa' && voicesReady) return;
    var wasBusy = !!(synth.speaking || synth.pending);
    stopSpeaking();
    var seq = ++speakSeq;
    speakQueue = chunkText(text);
    if (!speakQueue.length) return;
    // Kuch browser bolte-bolte khud pause ho jate hain; pause dikhe to
    // resume karke awaaz wapas chalao.
    resumeTimer = setInterval(function () {
      if (synth && synth.paused) { try { synth.resume(); } catch (e) {} }
    }, 1000);
    function begin() {
      if (seq !== speakSeq) return;
      if (!v) v = pickVoice(code);
      if (!v && lang === 'pa') {
        speakQueue = [];
        if (resumeTimer) { clearInterval(resumeTimer); resumeTimer = null; }
        return;
      }
      speakNext(seq, v, code);
    }
    // cancel() ke turant baad speak() karne se Chrome/Safari kabhi-kabhi
    // nayi awaaz ko bhi kaat deta hai, isliye halki si der. Voices load
    // na hui hon to thoda aur ruko, warna Hindi jawab English awaaz me
    // padha jata hai aur awaaz tootti hui lagti hai.
    var delay = wasBusy ? 150 : 0;
    if (!voicesReady) delay = Math.max(delay, 600);
    if (delay) speakTimer = setTimeout(begin, delay);
    else begin();
  }

  function stopSpeaking() {
    speakSeq++;
    speakQueue = [];
    currentUtt = null;
    if (speakTimer) { clearTimeout(speakTimer); speakTimer = null; }
    if (resumeTimer) { clearInterval(resumeTimer); resumeTimer = null; }
    if (synth) { try { synth.cancel(); } catch (e) {} }
    if (box) box.querySelector('.spk').classList.remove('on');
  }

  function stopVoice() {
    if (listening && rec) { try { rec.abort(); } catch (e) {} }
    stopSpeaking();
  }

  // ---------- Start ----------
  function init() {
    build();
    // Doosre script se kholne ke liye: window.SSBot.open()
    window.SSBot = { open: function () { if (!box.classList.contains('ssb-on')) toggle(); } };
    if (/[?&#]chat\b/.test(location.search + location.hash)) window.SSBot.open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
