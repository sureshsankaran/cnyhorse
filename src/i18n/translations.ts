/**
 * Internationalization (i18n) Support
 * 
 * Provides multi-language support for the app (English and Tamil).
 */

export type Language = 'en' | 'ta';

export interface Translations {
  // Welcome Screen
  welcome: {
    title: string;
    subtitle: string;
    startButton: string;
  };
  // Quiz Screen
  quiz: {
    questionOf: string;
    back: string;
    next: string;
    seeResults: string;
  };
  // Result Screen
  result: {
    title: string;
    subtitle: string;
    element: string;
    traits: string;
    about: string;
    compatible: string;
    share: string;
    tryAgain: string;
  };
  // Questions
  questions: Array<{
    text: string;
    options: string[];
  }>;
  // Zodiac Animals
  zodiacAnimals: {
    [key: string]: {
      traits: string[];
      description: string;
    };
  };
  // Language selection
  language: {
    select: string;
    english: string;
    tamil: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    welcome: {
      title: 'Discover Your Chinese Zodiac',
      subtitle: 'Answer 5 questions to reveal which of the 12 Chinese zodiac animals matches your personality!',
      startButton: 'Start Quiz',
    },
    quiz: {
      questionOf: 'Question {current} of {total}',
      back: 'Back',
      next: 'Next',
      seeResults: 'See Results',
    },
    result: {
      title: 'Your Chinese Zodiac',
      subtitle: 'You are a...',
      element: 'Element',
      traits: 'Your Traits',
      about: 'About the {animal}',
      compatible: 'Best Compatible With',
      share: 'Share Result',
      tryAgain: 'Try Again',
    },
    questions: [
      {
        text: 'How do you typically approach new challenges?',
        options: [
          'I carefully analyze and plan before taking action',
          'I observe others first, then find my own creative solution',
          'I dive in headfirst with confidence and energy',
          'I take charge and lead others through the challenge',
        ],
      },
      {
        text: 'At a social gathering, you are most likely to:',
        options: [
          'Stay in the background and observe the conversations',
          'Have deep conversations with a few close friends',
          'Be the life of the party, making everyone laugh',
          'Organize activities and make sure everyone is included',
        ],
      },
      {
        text: 'When making important decisions, you rely most on:',
        options: [
          'Logic and careful analysis of all the facts',
          'My intuition and gut feelings',
          'The advice and input from people I trust',
          'My own instincts and past experiences',
        ],
      },
      {
        text: 'What quality do you value most in yourself?',
        options: [
          'My reliability and dedication to those I care about',
          'My creativity and ability to see things differently',
          'My ability to adapt and thrive in any situation',
          'My courage and willingness to take bold action',
        ],
      },
      {
        text: 'When working in a team, you prefer to:',
        options: [
          'Support others quietly and ensure harmony',
          'Contribute unique ideas and creative solutions',
          'Take the lead and coordinate the efforts',
          'Work independently but stay committed to the goal',
        ],
      },
    ],
    zodiacAnimals: {
      Rat: {
        traits: ['Quick-witted', 'Resourceful', 'Versatile', 'Kind'],
        description: 'Rats are clever and quick thinkers who are successful but content with a quiet and peaceful life. They are charming and can easily attract others with their wit and intelligence.',
      },
      Ox: {
        traits: ['Diligent', 'Dependable', 'Strong', 'Determined'],
        description: 'Oxen are known for their diligence, dependability, and strength. They are honest, earnest, and patient, with a strong devotion to work and family.',
      },
      Tiger: {
        traits: ['Brave', 'Confident', 'Competitive', 'Unpredictable'],
        description: 'Tigers are natural leaders who are brave, competitive, and confident. They are charming and well-liked by others, though they can be impetuous and restless.',
      },
      Rabbit: {
        traits: ['Gentle', 'Elegant', 'Alert', 'Responsible'],
        description: 'Rabbits are gentle, quiet, and elegant. They are kind-hearted, friendly, and sensitive, with a good memory and a strong sense of responsibility.',
      },
      Dragon: {
        traits: ['Confident', 'Ambitious', 'Intelligent', 'Enthusiastic'],
        description: 'Dragons are natural leaders who are not afraid to take risks. They are energetic, ambitious, and intelligent, with a magnetic personality that draws others to them.',
      },
      Snake: {
        traits: ['Wise', 'Intuitive', 'Elegant', 'Attentive'],
        description: 'Snakes are wise, intuitive, and sophisticated. They are analytical thinkers who prefer to work alone and have a natural elegance that makes them attractive to others.',
      },
      Horse: {
        traits: ['Energetic', 'Free-spirited', 'Warm-hearted', 'Enthusiastic'],
        description: 'Horses are energetic, free-spirited, and warm-hearted. They are active, animated, and love being in crowds. Their enthusiasm and cheerfulness are infectious.',
      },
      Goat: {
        traits: ['Calm', 'Creative', 'Gentle', 'Sympathetic'],
        description: 'Goats are calm, gentle, and creative. They have a strong sense of kindness and justice, and prefer to be in groups rather than alone. They are artistic and have good taste.',
      },
      Monkey: {
        traits: ['Clever', 'Curious', 'Playful', 'Witty'],
        description: 'Monkeys are clever, curious, and mischievous. They are fast learners who can master anything they set their minds to. Their wit and charm make them entertaining companions.',
      },
      Rooster: {
        traits: ['Observant', 'Hardworking', 'Courageous', 'Talented'],
        description: 'Roosters are observant, hardworking, and courageous. They are confident and talented, with excellent social skills. They take pride in their appearance and accomplishments.',
      },
      Dog: {
        traits: ['Loyal', 'Honest', 'Prudent', 'Kind'],
        description: 'Dogs are loyal, honest, and kind. They are reliable friends who value loyalty and honesty above all else. They have a strong sense of justice and are always ready to help others.',
      },
      Pig: {
        traits: ['Compassionate', 'Generous', 'Diligent', 'Sincere'],
        description: 'Pigs are compassionate, generous, and diligent. They have a beautiful personality and are blessed with good fortune. They are sincere and enjoy life to the fullest.',
      },
    },
    language: {
      select: 'Select Language',
      english: 'English',
      tamil: 'தமிழ்',
    },
  },
  ta: {
    welcome: {
      title: 'உங்கள் சீன ராசியை கண்டறியுங்கள்',
      subtitle: 'உங்கள் ஆளுமைக்கு பொருந்தும் 12 சீன ராசி விலங்குகளில் எது என்பதை கண்டறிய 5 கேள்விகளுக்கு பதிலளியுங்கள்!',
      startButton: 'வினாடி வினா தொடங்கு',
    },
    quiz: {
      questionOf: 'கேள்வி {current} / {total}',
      back: 'பின்னால்',
      next: 'அடுத்து',
      seeResults: 'முடிவுகளைக் காண்க',
    },
    result: {
      title: 'உங்கள் சீன ராசி',
      subtitle: 'நீங்கள் ஒரு...',
      element: 'மூலகம்',
      traits: 'உங்கள் குணங்கள்',
      about: '{animal} பற்றி',
      compatible: 'சிறந்த பொருத்தம்',
      share: 'முடிவை பகிர்',
      tryAgain: 'மீண்டும் முயற்சிக்கவும்',
    },
    questions: [
      {
        text: 'புதிய சவால்களை நீங்கள் எப்படி அணுகுவீர்கள்?',
        options: [
          'செயல்படுவதற்கு முன் கவனமாக ஆராய்ந்து திட்டமிடுவேன்',
          'முதலில் மற்றவர்களை கவனித்து, பின்னர் என் சொந்த படைப்பான தீர்வை கண்டறிவேன்',
          'நம்பிக்கையுடனும் ஆற்றலுடனும் நேரடியாக முன்னேறுவேன்',
          'பொறுப்பேற்று மற்றவர்களை சவாலை கடக்க வழிநடத்துவேன்',
        ],
      },
      {
        text: 'சமூக கூட்டத்தில், நீங்கள் பெரும்பாலும்:',
        options: [
          'பின்னணியில் இருந்து உரையாடல்களை கவனிப்பேன்',
          'சில நெருங்கிய நண்பர்களுடன் ஆழமான உரையாடல்கள் நடத்துவேன்',
          'விருந்தின் உயிர்நாடியாக இருந்து அனைவரையும் சிரிக்க வைப்பேன்',
          'நடவடிக்கைகளை ஒழுங்கமைத்து அனைவரும் சேர்க்கப்படுவதை உறுதி செய்வேன்',
        ],
      },
      {
        text: 'முக்கியமான முடிவுகளை எடுக்கும்போது, நீங்கள் அதிகம் நம்புவது:',
        options: [
          'தர்க்கம் மற்றும் அனைத்து உண்மைகளின் கவனமான பகுப்பாய்வு',
          'என் உள்ளுணர்வு மற்றும் மன உணர்வுகள்',
          'நான் நம்பும் நபர்களின் ஆலோசனை மற்றும் கருத்து',
          'என் சொந்த உள்ளுணர்வுகள் மற்றும் கடந்த அனுபவங்கள்',
        ],
      },
      {
        text: 'உங்களில் நீங்கள் அதிகம் மதிக்கும் குணம் எது?',
        options: [
          'நான் அக்கறை கொள்பவர்களுக்கான என் நம்பகத்தன்மை மற்றும் அர்ப்பணிப்பு',
          'என் படைப்பாற்றல் மற்றும் விஷயங்களை வித்தியாசமாக பார்க்கும் திறன்',
          'எந்த சூழ்நிலையிலும் தழைத்து வளரும் என் திறன்',
          'என் தைரியம் மற்றும் தைரியமான நடவடிக்கை எடுக்கும் விருப்பம்',
        ],
      },
      {
        text: 'குழுவில் பணிபுரியும்போது, நீங்கள் விரும்புவது:',
        options: [
          'மற்றவர்களை அமைதியாக ஆதரித்து நல்லிணக்கத்தை உறுதி செய்வது',
          'தனித்துவமான யோசனைகள் மற்றும் படைப்பான தீர்வுகளை பங்களிப்பது',
          'தலைமை தாங்கி முயற்சிகளை ஒருங்கிணைப்பது',
          'சுயாதீனமாக வேலை செய்வது ஆனால் இலக்கில் உறுதியாக இருப்பது',
        ],
      },
    ],
    zodiacAnimals: {
      Rat: {
        traits: ['புத்திசாலி', 'வளமான', 'பன்முகம்', 'இரக்கமுள்ள'],
        description: 'எலிகள் புத்திசாலிகள் மற்றும் விரைவான சிந்தனையாளர்கள், அவர்கள் வெற்றிகரமானவர்கள் ஆனால் அமைதியான மற்றும் சமாதானமான வாழ்க்கையில் திருப்தியடைகிறார்கள். அவர்கள் கவர்ச்சியானவர்கள் மற்றும் தங்கள் புத்தி மற்றும் நுண்ணறிவால் மற்றவர்களை எளிதில் ஈர்க்க முடியும்.',
      },
      Ox: {
        traits: ['விடாமுயற்சி', 'நம்பகமான', 'வலிமையான', 'உறுதியான'],
        description: 'மாடுகள் தங்கள் விடாமுயற்சி, நம்பகத்தன்மை மற்றும் வலிமைக்கு பெயர் பெற்றவை. அவை நேர்மையானவை, உண்மையானவை மற்றும் பொறுமையானவை, வேலை மற்றும் குடும்பத்திற்கு வலுவான அர்ப்பணிப்புடன்.',
      },
      Tiger: {
        traits: ['தைரியமான', 'நம்பிக்கையான', 'போட்டி', 'எதிர்பாராத'],
        description: 'புலிகள் இயற்கையான தலைவர்கள், அவர்கள் தைரியமானவர்கள், போட்டியானவர்கள் மற்றும் நம்பிக்கையானவர்கள். அவர்கள் கவர்ச்சியானவர்கள் மற்றும் மற்றவர்களால் விரும்பப்படுகிறார்கள், இருப்பினும் அவர்கள் அவசரமானவர்களாகவும் அமைதியற்றவர்களாகவும் இருக்கலாம்.',
      },
      Rabbit: {
        traits: ['மென்மையான', 'நேர்த்தியான', 'விழிப்பான', 'பொறுப்பான'],
        description: 'முயல்கள் மென்மையானவை, அமைதியானவை மற்றும் நேர்த்தியானவை. அவை இரக்கமுள்ளவை, நட்பானவை மற்றும் உணர்திறன் கொண்டவை, நல்ல நினைவாற்றல் மற்றும் வலுவான பொறுப்புணர்வுடன்.',
      },
      Dragon: {
        traits: ['நம்பிக்கையான', 'லட்சியமுள்ள', 'புத்திசாலி', 'உற்சாகமான'],
        description: 'டிராகன்கள் இயற்கையான தலைவர்கள், அவர்கள் அபாயங்களை எடுக்க பயப்படுவதில்லை. அவர்கள் ஆற்றல்மிக்கவர்கள், லட்சியமுள்ளவர்கள் மற்றும் புத்திசாலிகள், மற்றவர்களை ஈர்க்கும் காந்த ஆளுமையுடன்.',
      },
      Snake: {
        traits: ['ஞானமான', 'உள்ளுணர்வான', 'நேர்த்தியான', 'கவனமான'],
        description: 'பாம்புகள் ஞானமானவை, உள்ளுணர்வானவை மற்றும் நுட்பமானவை. அவை பகுப்பாய்வு சிந்தனையாளர்கள், தனியாக வேலை செய்ய விரும்புகின்றன மற்றும் மற்றவர்களை கவரும் இயற்கையான நேர்த்தியைக் கொண்டுள்ளன.',
      },
      Horse: {
        traits: ['ஆற்றல்மிக்க', 'சுதந்திர ஆன்மா', 'அன்பான', 'உற்சாகமான'],
        description: 'குதிரைகள் ஆற்றல்மிக்கவை, சுதந்திர ஆன்மா கொண்டவை மற்றும் அன்பானவை. அவை சுறுசுறுப்பானவை, உயிரோட்டமானவை மற்றும் கூட்டங்களில் இருக்க விரும்புகின்றன. அவற்றின் உற்சாகமும் மகிழ்ச்சியும் தொற்றிக்கொள்ளும்.',
      },
      Goat: {
        traits: ['அமைதியான', 'படைப்பான', 'மென்மையான', 'அனுதாபமுள்ள'],
        description: 'ஆடுகள் அமைதியானவை, மென்மையானவை மற்றும் படைப்பானவை. அவை இரக்கம் மற்றும் நீதியின் வலுவான உணர்வைக் கொண்டுள்ளன, தனியாக இருப்பதை விட குழுக்களில் இருக்க விரும்புகின்றன. அவை கலைஞர்கள் மற்றும் நல்ல ரசனை கொண்டவை.',
      },
      Monkey: {
        traits: ['புத்திசாலி', 'ஆர்வமுள்ள', 'விளையாட்டுத்தனமான', 'நகைச்சுவையான'],
        description: 'குரங்குகள் புத்திசாலிகள், ஆர்வமுள்ளவை மற்றும் குறும்புத்தனமானவை. அவை விரைவாக கற்றுக்கொள்பவை, மனதில் வைத்ததை எதையும் தேர்ச்சி பெற முடியும். அவற்றின் புத்தியும் கவர்ச்சியும் அவற்றை கேளிக்கையான நண்பர்களாக ஆக்குகின்றன.',
      },
      Rooster: {
        traits: ['கவனிக்கும்', 'கடின உழைப்பாளி', 'தைரியமான', 'திறமையான'],
        description: 'சேவல்கள் கவனிப்பவை, கடினமாக உழைப்பவை மற்றும் தைரியமானவை. அவை நம்பிக்கையானவை மற்றும் திறமையானவை, சிறந்த சமூக திறன்களுடன். அவை தங்கள் தோற்றம் மற்றும் சாதனைகளில் பெருமை கொள்கின்றன.',
      },
      Dog: {
        traits: ['விசுவாசமான', 'நேர்மையான', 'விவேகமான', 'இரக்கமுள்ள'],
        description: 'நாய்கள் விசுவாசமானவை, நேர்மையானவை மற்றும் இரக்கமானவை. அவை நம்பகமான நண்பர்கள், எல்லாவற்றிற்கும் மேலாக விசுவாசம் மற்றும் நேர்மையை மதிக்கின்றன. அவை வலுவான நீதி உணர்வைக் கொண்டுள்ளன மற்றும் எப்போதும் மற்றவர்களுக்கு உதவ தயாராக உள்ளன.',
      },
      Pig: {
        traits: ['இரக்கமுள்ள', 'தாராளமான', 'விடாமுயற்சி', 'நேர்மையான'],
        description: 'பன்றிகள் இரக்கமுள்ளவை, தாராளமானவை மற்றும் விடாமுயற்சியானவை. அவை அழகான ஆளுமையைக் கொண்டுள்ளன மற்றும் நல்ல அதிர்ஷ்டத்தால் ஆசீர்வதிக்கப்பட்டுள்ளன. அவை நேர்மையானவை மற்றும் வாழ்க்கையை முழுமையாக அனுபவிக்கின்றன.',
      },
    },
    language: {
      select: 'மொழியைத் தேர்ந்தெடுக்கவும்',
      english: 'English',
      tamil: 'தமிழ்',
    },
  },
};

// Element translations
export const elementTranslations: Record<Language, Record<string, string>> = {
  en: {
    Wood: 'Wood',
    Fire: 'Fire',
    Earth: 'Earth',
    Metal: 'Metal',
    Water: 'Water',
  },
  ta: {
    Wood: 'மரம்',
    Fire: 'நெருப்பு',
    Earth: 'பூமி',
    Metal: 'உலோகம்',
    Water: 'நீர்',
  },
};

// Animal name translations
export const animalNameTranslations: Record<Language, Record<string, string>> = {
  en: {
    Rat: 'Rat',
    Ox: 'Ox',
    Tiger: 'Tiger',
    Rabbit: 'Rabbit',
    Dragon: 'Dragon',
    Snake: 'Snake',
    Horse: 'Horse',
    Goat: 'Goat',
    Monkey: 'Monkey',
    Rooster: 'Rooster',
    Dog: 'Dog',
    Pig: 'Pig',
  },
  ta: {
    Rat: 'எலி',
    Ox: 'மாடு',
    Tiger: 'புலி',
    Rabbit: 'முயல்',
    Dragon: 'டிராகன்',
    Snake: 'பாம்பு',
    Horse: 'குதிரை',
    Goat: 'ஆடு',
    Monkey: 'குரங்கு',
    Rooster: 'சேவல்',
    Dog: 'நாய்',
    Pig: 'பன்றி',
  },
};

// Helper function to format strings with placeholders
export const formatString = (template: string, values: Record<string, string | number>): string => {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));
};
