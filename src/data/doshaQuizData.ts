/**
 * Dosha Quiz Data
 * Complete Prakriti (Constitution) Assessment
 * Based on classical Ayurvedic texts
 */

export interface QuizQuestion {
  id: string;
  category: "physical" | "mental" | "digestive" | "lifestyle" | "behavioral";
  question: string;
  questionHi: string;
  questionMr: string;
  options: QuizOption[];
}

export interface QuizOption {
  text: string;
  textHi: string;
  textMr: string;
  dosha: "vata" | "pitta" | "kapha";
  score: number;
}

export interface DoshaScore {
  vata: number;
  pitta: number;
  kapha: number;
}

export interface DoshaProfile {
  primary: "vata" | "pitta" | "kapha";
  secondary?: "vata" | "pitta" | "kapha";
  percentage: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  constitution: "single" | "dual" | "tri-doshic";
}

export const DOSHA_QUIZ_QUESTIONS: QuizQuestion[] = [
  // PHYSICAL CHARACTERISTICS (15 questions)
  {
    id: "body_frame",
    category: "physical",
    question: "What is your body frame?",
    questionHi: "आपका शरीर का ढांचा कैसा है?",
    questionMr: "तुमची शरीराची रचना कशी आहे?",
    options: [
      {
        text: "Thin, light, difficulty gaining weight",
        textHi: "पतला, हल्का, वजन बढ़ाने में कठिनाई",
        textMr: "पातळ, हलकी, वजन वाढवण्यात अडचण",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Medium build, moderate weight",
        textHi: "मध्यम बनावट, सामान्य वजन",
        textMr: "मध्यम बांधा, मध्यम वजन",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Heavy, solid, tendency to gain weight easily",
        textHi: "भारी, ठोस, आसानी से वजन बढ़ना",
        textMr: "जड, घट्ट, सहज वजन वाढणे",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "skin_type",
    category: "physical",
    question: "How would you describe your skin?",
    questionHi: "आप अपनी त्वचा का वर्णन कैसे करेंगे?",
    questionMr: "तुम्ही तुमच्या त्वचेचे वर्णन कसे कराल?",
    options: [
      {
        text: "Dry, rough, thin, cool to touch",
        textHi: "सूखी, खुरदरी, पतली, छूने में ठंडी",
        textMr: "कोरडी, खडबडीत, पातळ, थंड",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Warm, oily, prone to rashes and inflammation",
        textHi: "गर्म, तैलीय, चकत्ते और सूजन की प्रवृत्ति",
        textMr: "उबदार, तैलकट, पुरळ व सूज येण्याची प्रवृत्ती",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Thick, oily, smooth, cool, pale",
        textHi: "मोटी, तैलीय, चिकनी, ठंडी, पीली",
        textMr: "जाड, तैलकट, गुळगुळीत, थंड, फिक्कट",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "hair_quality",
    category: "physical",
    question: "What is your hair like?",
    questionHi: "आपके बाल कैसे हैं?",
    questionMr: "तुमचे केस कसे आहेत?",
    options: [
      {
        text: "Dry, brittle, thin, dark",
        textHi: "सूखे, भंगुर, पतले, काले",
        textMr: "कोरडे, ठिसूळ, पातळ, काळे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Fine, oily, early graying or balding",
        textHi: "महीन, तैलीय, जल्दी सफेद या गंजे होना",
        textMr: "बारीक, तैलकट, लवकर पांढरे किंवा टक्कल",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Thick, oily, wavy, strong, lustrous",
        textHi: "मोटे, तैलीय, लहरदार, मजबूत, चमकदार",
        textMr: "जाड, तैलकट, लाटांदार, मजबूत, चमकदार",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "eyes",
    category: "physical",
    question: "Describe your eyes:",
    questionHi: "अपनी आँखों का वर्णन करें:",
    questionMr: "तुमच्या डोळ्यांचे वर्णन करा:",
    options: [
      {
        text: "Small, dry, active, nervous",
        textHi: "छोटी, सूखी, सक्रिय, घबराई",
        textMr: "लहान, कोरडे, सक्रिय, चंचल",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Sharp, penetrating, light-sensitive",
        textHi: "तेज, भेदक, प्रकाश के प्रति संवेदनशील",
        textMr: "तीक्ष्ण, भेदक, प्रकाशाला संवेदनशील",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Large, soft, loving, attractive",
        textHi: "बड़ी, मुलायम, प्यार भरी, आकर्षक",
        textMr: "मोठे, मऊ, प्रेमळ, आकर्षक",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "teeth_gums",
    category: "physical",
    question: "Your teeth and gums are:",
    questionHi: "आपके दांत और मसूड़े हैं:",
    questionMr: "तुमचे दात आणि हिरड्या आहेत:",
    options: [
      {
        text: "Crooked, brittle, receding gums",
        textHi: "टेढ़े, नाजुक, सिकुड़ते मसूड़े",
        textMr: "वाकडे, नाजूक, ओढळणाऱ्या हिरड्या",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Medium, yellowish, bleeding gums",
        textHi: "मध्यम, पीले, खून बहते मसूड़े",
        textMr: "मध्यम, पिवळसर, रक्तस्त्राव होणाऱ्या हिरड्या",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Strong, white, healthy gums",
        textHi: "मजबूत, सफेद, स्वस्थ मसूड़े",
        textMr: "मजबूत, पांढरे, निरोगी हिरड्या",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "joints",
    category: "physical",
    question: "Your joints are:",
    questionHi: "आपके जोड़ हैं:",
    questionMr: "तुमचे सांधे आहेत:",
    options: [
      {
        text: "Thin, prominent, crack easily",
        textHi: "पतले, उभरे हुए, आसानी से चटकते",
        textMr: "पातळ, उठावदार, सहज कडकडतात",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Loose, flexible, medium",
        textHi: "ढीले, लचीले, मध्यम",
        textMr: "सैल, लवचिक, मध्यम",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Large, well-lubricated, padded",
        textHi: "बड़े, अच्छी तरह चिकनाई युक्त, गद्देदार",
        textMr: "मोठे, चांगले वंगण घातलेले, गादीदार",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "nails",
    category: "physical",
    question: "Your nails are:",
    questionHi: "आपके नाखून हैं:",
    questionMr: "तुमची नखे आहेत:",
    options: [
      {
        text: "Dry, brittle, break easily",
        textHi: "सूखे, भंगुर, आसानी से टूटते",
        textMr: "कोरडी, ठिसूळ, सहज तुटतात",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Soft, pink, well-formed",
        textHi: "मुलायम, गुलाबी, अच्छी तरह बने",
        textMr: "मऊ, गुलाबी, चांगल्या आकाराची",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Thick, strong, smooth, shiny",
        textHi: "मोटे, मजबूत, चिकने, चमकदार",
        textMr: "जाड, मजबूत, गुळगुळीत, चमकदार",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "body_temperature",
    category: "physical",
    question: "Your body temperature preference:",
    questionHi: "आपकी शरीर के तापमान की प्राथमिकता:",
    questionMr: "तुमच्या शरीराच्या तापमानाची पसंती:",
    options: [
      {
        text: "Prefer warmth, dislike cold and wind",
        textHi: "गर्मी पसंद, ठंड और हवा नापसंद",
        textMr: "उबदारपणा आवडतो, थंडी व वारा आवडत नाही",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Prefer cool, dislike heat",
        textHi: "ठंडक पसंद, गर्मी नापसंद",
        textMr: "थंडपणा आवडतो, उष्णता आवडत नाही",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Adaptable, but prefer warm and dry",
        textHi: "अनुकूल, लेकिन गर्म और सूखा पसंद",
        textMr: "जुळवून घेणारा, परंतु उबदार व कोरडे आवडते",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "sweating",
    category: "physical",
    question: "Your sweating pattern:",
    questionHi: "आपका पसीना आने का पैटर्न:",
    questionMr: "तुमचा घाम येण्याचा पॅटर्न:",
    options: [
      {
        text: "Scanty, no odor",
        textHi: "कम, कोई गंध नहीं",
        textMr: "कमी, गंध नाही",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Profuse, hot, strong odor",
        textHi: "अधिक, गर्म, तेज गंध",
        textMr: "भरपूर, गरम, तीव्र गंध",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Moderate, cool, pleasant smell",
        textHi: "मध्यम, ठंडा, सुखद गंध",
        textMr: "मध्यम, थंड, सुखद वास",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "voice",
    category: "physical",
    question: "Your voice is:",
    questionHi: "आपकी आवाज़ है:",
    questionMr: "तुमचा आवाज आहे:",
    options: [
      {
        text: "Low, weak, hoarse",
        textHi: "कम, कमजोर, भर्राई",
        textMr: "कमी, कमकुवत, खवळलेला",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Sharp, penetrating, clear",
        textHi: "तेज, भेदक, स्पष्ट",
        textMr: "तीक्ष्ण, भेदक, स्पष्ट",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Deep, pleasant, melodious",
        textHi: "गहरी, सुखद, मधुर",
        textMr: "खोल, सुखद, मधुर",
        dosha: "kapha",
        score: 3,
      },
    ],
  },

  // DIGESTIVE CHARACTERISTICS (10 questions)
  {
    id: "appetite",
    category: "digestive",
    question: "Your appetite is:",
    questionHi: "आपकी भूख है:",
    questionMr: "तुमची भूक आहे:",
    options: [
      {
        text: "Variable, irregular, forget to eat",
        textHi: "परिवर्तनशील, अनियमित, खाना भूल जाना",
        textMr: "बदलणारी, अनियमित, खायला विसरणे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Strong, sharp, cannot skip meals",
        textHi: "तेज, तीव्र, भोजन छोड़ नहीं सकते",
        textMr: "मजबूत, तीव्र, जेवण वगळू शकत नाही",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Steady, can easily skip meals",
        textHi: "स्थिर, आसानी से भोजन छोड़ सकते",
        textMr: "स्थिर, सहज जेवण वगळू शकते",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "digestion",
    category: "digestive",
    question: "Your digestion is:",
    questionHi: "आपका पाचन है:",
    questionMr: "तुमचे पचन आहे:",
    options: [
      {
        text: "Irregular, gas, bloating",
        textHi: "अनियमित, गैस, सूजन",
        textMr: "अनियमित, गॅस, फुगणे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Quick, strong, can eat anything",
        textHi: "तेज, मजबूत, कुछ भी खा सकते",
        textMr: "जलद, मजबूत, काहीही खाऊ शकते",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Slow, heavy, prolonged",
        textHi: "धीमा, भारी, लंबा",
        textMr: "मंद, जड, दीर्घकाळ",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "thirst",
    category: "digestive",
    question: "Your thirst level:",
    questionHi: "आपकी प्यास का स्तर:",
    questionMr: "तुमच्या तहानेची पातळी:",
    options: [
      {
        text: "Variable, sometimes intense",
        textHi: "परिवर्तनशील, कभी तीव्र",
        textMr: "बदलणारी, कधी तीव्र",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Excessive, especially for cold drinks",
        textHi: "अत्यधिक, विशेष रूप से ठंडे पेय के लिए",
        textMr: "जास्त, विशेषतः थंड पेयांसाठी",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Scanty, can go without water",
        textHi: "कम, पानी के बिना रह सकते",
        textMr: "कमी, पाण्याशिवाय राहू शकते",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "bowel_movement",
    category: "digestive",
    question: "Your bowel movements are:",
    questionHi: "आपकी मल त्याग की क्रिया:",
    questionMr: "तुमची शौच क्रिया आहे:",
    options: [
      {
        text: "Irregular, dry, hard, constipation",
        textHi: "अनियमित, सूखा, कठोर, कब्ज",
        textMr: "अनियमित, कोरडे, कडक, बद्धकोष्ठता",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Regular, soft, loose, multiple times",
        textHi: "नियमित, मुलायम, ढीला, कई बार",
        textMr: "नियमित, मऊ, सैल, अनेक वेळा",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Heavy, slow, thick, sluggish",
        textHi: "भारी, धीमा, मोटा, सुस्त",
        textMr: "जड, मंद, जाड, आळशी",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "food_preference",
    category: "digestive",
    question: "You prefer foods that are:",
    questionHi: "आप ऐसे खाद्य पदार्थ पसंद करते हैं जो:",
    questionMr: "तुम्हाला असे अन्न आवडते जे:",
    options: [
      {
        text: "Warm, cooked, moist, grounding",
        textHi: "गर्म, पकाया हुआ, नम, स्थिर करने वाला",
        textMr: "उबदार, शिजवलेले, ओलसर, स्थिर करणारे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Cool, raw, fresh, light",
        textHi: "ठंडा, कच्चा, ताजा, हल्का",
        textMr: "थंड, कच्चे, ताजे, हलके",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Spicy, hot, dry, stimulating",
        textHi: "मसालेदार, गर्म, सूखा, उत्तेजक",
        textMr: "मसालेदार, गरम, कोरडे, उत्तेजक",
        dosha: "kapha",
        score: 3,
      },
    ],
  },

  // MENTAL & EMOTIONAL (12 questions)
  {
    id: "mind_nature",
    category: "mental",
    question: "Your mind is:",
    questionHi: "आपका मन है:",
    questionMr: "तुमचे मन आहे:",
    options: [
      {
        text: "Quick, restless, creative, anxious",
        textHi: "तेज, बेचैन, रचनात्मक, चिंतित",
        textMr: "जलद, अस्वस्थ, सर्जनशील, चिंताग्रस्त",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Sharp, focused, intelligent, critical",
        textHi: "तीक्ष्ण, केंद्रित, बुद्धिमान, आलोचनात्मक",
        textMr: "तीक्ष्ण, केंद्रित, बुद्धिमान, टीकाकार",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Calm, steady, slow, resistant to change",
        textHi: "शांत, स्थिर, धीमा, परिवर्तन प्रतिरोधी",
        textMr: "शांत, स्थिर, मंद, बदलास प्रतिरोधक",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "memory",
    category: "mental",
    question: "Your memory is:",
    questionHi: "आपकी याददाश्त है:",
    questionMr: "तुमची स्मरणशक्ती आहे:",
    options: [
      {
        text: "Quick to learn, quick to forget",
        textHi: "जल्दी सीखना, जल्दी भूलना",
        textMr: "लवकर शिकणे, लवकर विसरणे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Sharp, clear, focused",
        textHi: "तीक्ष्ण, स्पष्ट, केंद्रित",
        textMr: "तीक्ष्ण, स्पष्ट, केंद्रित",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Slow to learn, never forget",
        textHi: "धीमी से सीखना, कभी नहीं भूलना",
        textMr: "हळूहळू शिकणे, कधी विसरत नाही",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "speech_pattern",
    category: "mental",
    question: "Your speech is:",
    questionHi: "आपकी बोलने की शैली:",
    questionMr: "तुमची बोलण्याची शैली:",
    options: [
      {
        text: "Fast, talkative, rambling",
        textHi: "तेज, बातूनी, भटकना",
        textMr: "जलद, बडबड्या, भटकणारी",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Sharp, precise, argumentative",
        textHi: "तीक्ष्ण, सटीक, तर्कपूर्ण",
        textMr: "तीक्ष्ण, अचूक, वादात्मक",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Slow, thoughtful, monotonous",
        textHi: "धीमा, विचारशील, एक सुर",
        textMr: "मंद, विचारशील, नीरस",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "emotions",
    category: "mental",
    question: "When stressed, you feel:",
    questionHi: "तनाव में आप महसूस करते हैं:",
    questionMr: "तणावात तुम्हाला वाटते:",
    options: [
      {
        text: "Anxious, worried, fearful",
        textHi: "चिंतित, चिंतित, डरे हुए",
        textMr: "चिंताग्रस्त, काळजीत, भयभीत",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Angry, irritable, frustrated",
        textHi: "गुस्सा, चिड़चिड़ा, निराश",
        textMr: "रागावलेला, चिडलेला, निराश",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Withdrawn, depressed, lethargic",
        textHi: "पीछे हटा, उदास, सुस्त",
        textMr: "मागे हटलेला, उदास, आळशी",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "decision_making",
    category: "behavioral",
    question: "You make decisions:",
    questionHi: "आप निर्णय लेते हैं:",
    questionMr: "तुम्ही निर्णय घेता:",
    options: [
      {
        text: "Quickly, impulsively, change often",
        textHi: "जल्दी, आवेग में, अक्सर बदलते",
        textMr: "लवकर, आवेगाने, वारंवार बदलता",
        dosha: "vata",
        score: 3,
      },
      {
        text: "After analysis, stick to decisions",
        textHi: "विश्लेषण के बाद, निर्णयों पर टिके रहना",
        textMr: "विश्लेषणानंतर, निर्णयावर राहणे",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Slowly, after much deliberation",
        textHi: "धीरे-धीरे, बहुत सोच-विचार के बाद",
        textMr: "हळूहळू, खूप विचार केल्यानंतर",
        dosha: "kapha",
        score: 3,
      },
    ],
  },

  // LIFESTYLE & BEHAVIORAL (8 questions)
  {
    id: "sleep_pattern",
    category: "lifestyle",
    question: "Your sleep is:",
    questionHi: "आपकी नींद है:",
    questionMr: "तुमची झोप आहे:",
    options: [
      {
        text: "Light, interrupted, difficulty falling asleep",
        textHi: "हल्की, बाधित, सोने में कठिनाई",
        textMr: "हलकी, व्यत्यय, झोपायला अडचण",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Moderate, sound, need 6-8 hours",
        textHi: "मध्यम, गहरी, 6-8 घंटे चाहिए",
        textMr: "मध्यम, गाढ, ६-८ तास हवे",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Heavy, prolonged, hard to wake up",
        textHi: "भारी, लंबी, जागने में कठिनाई",
        textMr: "जड, दीर्घ, उठायला अडचण",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "dreams",
    category: "lifestyle",
    question: "Your dreams are:",
    questionHi: "आपके सपने हैं:",
    questionMr: "तुमची स्वप्ने आहेत:",
    options: [
      {
        text: "Active, flying, running, fearful",
        textHi: "सक्रिय, उड़ना, दौड़ना, डरावने",
        textMr: "सक्रिय, उडणे, धावणे, भयावह",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Colorful, passionate, violent",
        textHi: "रंगीन, भावुक, हिंसक",
        textMr: "रंगीबेरंगी, उत्कट, हिंसक",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Romantic, watery, few or none",
        textHi: "रोमांटिक, पानीदार, कम या कोई नहीं",
        textMr: "रोमँटिक, पाणीयुक्त, कमी किंवा नाही",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "activity_level",
    category: "lifestyle",
    question: "Your activity level is:",
    questionHi: "आपकी गतिविधि का स्तर:",
    questionMr: "तुमची क्रियाशीलता पातळी:",
    options: [
      {
        text: "Hyperactive, restless, tire easily",
        textHi: "अति सक्रिय, बेचैन, जल्दी थकना",
        textMr: "अतिसक्रिय, अस्वस्थ, लवकर थकणे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Moderate, purposeful, good stamina",
        textHi: "मध्यम, उद्देश्यपूर्ण, अच्छी सहनशक्ति",
        textMr: "मध्यम, उद्देशपूर्ण, चांगली सहनशक्ती",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Lethargic, slow, good endurance",
        textHi: "सुस्त, धीमा, अच्छी सहनशीलता",
        textMr: "आळशी, मंद, चांगली टिकाऊपणा",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "weather_preference",
    category: "lifestyle",
    question: "You feel best in:",
    questionHi: "आप सबसे अच्छा महसूस करते हैं:",
    questionMr: "तुम्हाला सर्वोत्तम वाटते:",
    options: [
      {
        text: "Warm, humid, calm weather",
        textHi: "गर्म, नम, शांत मौसम",
        textMr: "उबदार, दमट, शांत हवामान",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Cool, well-ventilated places",
        textHi: "ठंडे, अच्छी हवादार जगह",
        textMr: "थंड, चांगल्या हवेशीर ठिकाणी",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Warm, dry, breezy weather",
        textHi: "गर्म, सूखा, हवादार मौसम",
        textMr: "उबदार, कोरडे, वाऱ्याचे हवामान",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "exercise_preference",
    category: "lifestyle",
    question: "You prefer exercise that is:",
    questionHi: "आप व्यायाम पसंद करते हैं जो:",
    questionMr: "तुम्हाला व्यायाम आवडतो जो:",
    options: [
      {
        text: "Gentle, grounding (yoga, walking)",
        textHi: "कोमल, स्थिर (योग, चलना)",
        textMr: "सौम्य, स्थिर (योग, चालणे)",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Moderate, competitive (swimming, cycling)",
        textHi: "मध्यम, प्रतिस्पर्धी (तैराकी, साइकिलिंग)",
        textMr: "मध्यम, स्पर्धात्मक (पोहणे, सायकलिंग)",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Vigorous, stimulating (running, aerobics)",
        textHi: "जोरदार, उत्तेजक (दौड़ना, एरोबिक्स)",
        textMr: "जोरदार, उत्तेजक (धावणे, एरोबिक्स)",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "spending_habits",
    category: "behavioral",
    question: "Your spending habits:",
    questionHi: "आपकी खर्च करने की आदतें:",
    questionMr: "तुमच्या खर्चाच्या सवयी:",
    options: [
      {
        text: "Impulsive, spend on trifles",
        textHi: "आवेगशील, छोटी चीजों पर खर्च",
        textMr: "आवेगपूर्ण, तुच्छ गोष्टींवर खर्च",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Calculated, spend on quality",
        textHi: "गणना किया हुआ, गुणवत्ता पर खर्च",
        textMr: "मोजके, गुणवत्तेवर खर्च",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Conservative, save and accumulate",
        textHi: "रूढ़िवादी, बचत और संचय",
        textMr: "पुराणमतवादी, बचत आणि संचय",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "work_style",
    category: "behavioral",
    question: "Your work style is:",
    questionHi: "आपकी काम करने की शैली:",
    questionMr: "तुमची कामाची शैली:",
    options: [
      {
        text: "Creative, multi-tasking, start many things",
        textHi: "रचनात्मक, बहु-कार्य, कई चीजें शुरू करना",
        textMr: "सर्जनशील, बहु-कार्य, अनेक गोष्टी सुरू करणे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Focused, goal-oriented, finish on time",
        textHi: "केंद्रित, लक्ष्य-उन्मुख, समय पर समाप्त",
        textMr: "केंद्रित, ध्येय-केंद्रित, वेळेवर पूर्ण",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Steady, methodical, finish what you start",
        textHi: "स्थिर, पद्धतिगत, जो शुरू करते उसे समाप्त",
        textMr: "स्थिर, पद्धतशीर, सुरू केलेले पूर्ण करणे",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
  {
    id: "social_nature",
    category: "behavioral",
    question: "Socially, you are:",
    questionHi: "सामाजिक रूप से, आप हैं:",
    questionMr: "सामाजिकदृष्ट्या, तुम्ही आहात:",
    options: [
      {
        text: "Enthusiastic, make friends quickly but superficial",
        textHi: "उत्साही, जल्दी दोस्त बनाना लेकिन सतही",
        textMr: "उत्साही, लवकर मित्र बनवणे पण वरवरचे",
        dosha: "vata",
        score: 3,
      },
      {
        text: "Selective, few close friends, loyal",
        textHi: "चयनात्मक, कुछ करीबी दोस्त, वफादार",
        textMr: "निवडक, काही जवळचे मित्र, विश्वासू",
        dosha: "pitta",
        score: 3,
      },
      {
        text: "Easy-going, long-lasting friendships",
        textHi: "आसान स्वभाव, लंबे समय तक दोस्ती",
        textMr: "सहज स्वभाव, दीर्घकालीन मैत्री",
        dosha: "kapha",
        score: 3,
      },
    ],
  },
];

/**
 * Calculate Dosha Scores
 */
export function calculateDoshaScore(
  answers: Record<string, number>
): DoshaScore {
  const scores: DoshaScore = { vata: 0, pitta: 0, kapha: 0 };

  Object.entries(answers).forEach(([questionId, optionIndex]) => {
    const question = DOSHA_QUIZ_QUESTIONS.find((q) => q.id === questionId);
    if (question && question.options[optionIndex]) {
      const option = question.options[optionIndex];
      scores[option.dosha] += option.score;
    }
  });

  return scores;
}

/**
 * Determine Dosha Profile
 */
export function determineDoshaProfile(scores: DoshaScore): DoshaProfile {
  const total = scores.vata + scores.pitta + scores.kapha;
  const percentage = {
    vata: Math.round((scores.vata / total) * 100),
    pitta: Math.round((scores.pitta / total) * 100),
    kapha: Math.round((scores.kapha / total) * 100),
  };

  // Sort doshas by score
  const sorted = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .map(([dosha]) => dosha as "vata" | "pitta" | "kapha");

  const primary = sorted[0];
  const primaryPercentage = percentage[primary];
  const secondaryPercentage = percentage[sorted[1]];

  // Determine constitution type
  let constitution: "single" | "dual" | "tri-doshic";
  let secondary: "vata" | "pitta" | "kapha" | undefined;

  if (primaryPercentage >= 60) {
    constitution = "single";
  } else if (primaryPercentage + secondaryPercentage >= 80) {
    constitution = "dual";
    secondary = sorted[1];
  } else {
    constitution = "tri-doshic";
    secondary = sorted[1];
  }

  return {
    primary,
    secondary,
    percentage,
    constitution,
  };
}
