/* ==========================================================================
   Authentic Bangladeshi Bengali Vocabulary for Kids Visiting Family
   ========================================================================== */
(function () {
  window.BanglaApp = window.BanglaApp || {};

  window.BanglaApp.CATEGORIES = [
    {
      id: 'family',
      title: 'Family',
      bengali: 'পরিবার',
      color: '#FF6B57',
      softBg: '#FFF1EE',
      icon: 'amma',
      stampTitle: 'Family Home',
      description: 'Meet grandparents, aunts, uncles & cousins!'
    },
    {
      id: 'greetings',
      title: 'Greetings',
      bengali: 'শুভেচ্ছা',
      color: '#0F9D8A',
      softBg: '#E6F8F5',
      icon: 'salam',
      stampTitle: 'Polite Traveler',
      description: 'Hello, thank you, yes, no & bye-bye'
    },
    {
      id: 'food',
      title: 'Yummy Food',
      bengali: 'খাবার',
      color: '#FFB703',
      softBg: '#FFF8E1',
      icon: 'aam',
      stampTitle: 'Mango Feast',
      description: 'Water, rice, mango, sweets & treats'
    },
    {
      id: 'trip',
      title: 'Bangladesh Trip',
      bengali: 'ভ্রমণ',
      color: '#0EA5E9',
      softBg: '#E8F7FF',
      icon: 'rickshaw',
      stampTitle: 'Dhaka Explorer',
      description: 'Airplane, rickshaw, river boat & rain'
    },
    {
      id: 'animals',
      title: 'Animals & Nature',
      bengali: 'প্রাণী ও প্রকৃতি',
      color: '#2EB872',
      softBg: '#E8FAF0',
      icon: 'bagh',
      stampTitle: 'Sundarbans Friend',
      description: 'Bengal tiger, cat, bird & water lily'
    },
    {
      id: 'feelings',
      title: 'Feelings & Needs',
      bengali: 'অনুভূতি',
      color: '#8B5CF6',
      softBg: '#F4EEFF',
      icon: 'bhalobashi',
      stampTitle: 'Big Heart',
      description: 'Hungry, thirsty, sleepy, happy & play'
    }
  ];

  window.BanglaApp.WORDS = [
    /* --- FAMILY (8) --- */
    { id: 'amma', category: 'family', bengali: 'আম্মা', phonetic: 'Am-ma', english: 'Mom', svg: 'amma', tip: 'Many Bangladeshi families say Amma or Ma for Mom.' },
    { id: 'abba', category: 'family', bengali: 'আব্বা', phonetic: 'Ab-ba', english: 'Dad', svg: 'abba', tip: 'Abba or Baba are both warm everyday words for Dad.' },
    { id: 'dadu', category: 'family', bengali: 'দাদু', phonetic: 'Dah-doo', english: 'Grandpa (Dad\'s side)', svg: 'dadu', tip: 'Dadu (or Dada) is Dad\'s father.' },
    { id: 'dadi', category: 'family', bengali: 'দাদি', phonetic: 'Dah-dee', english: 'Grandma (Dad\'s side)', svg: 'dadi', tip: 'Dadi (or Dadu) is Dad\'s mother.' },
    { id: 'nanu', category: 'family', bengali: 'নানু', phonetic: 'Nah-noo', english: 'Grandpa (Mom\'s side)', svg: 'nanu', tip: 'Nanu (or Nana) is Mom\'s father.' },
    { id: 'nani', category: 'family', bengali: 'নানি', phonetic: 'Nah-nee', english: 'Grandma (Mom\'s side)', svg: 'nani', tip: 'Nani is Mom\'s mother.' },
    { id: 'apu', category: 'family', bengali: 'আপু', phonetic: 'Ah-poo', english: 'Older Sister', svg: 'apu', tip: 'Used affectionately for older sisters and older female cousins.' },
    { id: 'bhaiya', category: 'family', bengali: 'ভাইয়া', phonetic: 'Bhai-ya', english: 'Older Brother', svg: 'bhaiya', tip: 'Used for older brothers and older male cousins too!' },

    /* --- GREETINGS (7) --- */
    { id: 'salam', category: 'greetings', bengali: 'আসসালামু আলাইকুম', phonetic: 'As-sa-la-mu A-lai-kum', english: 'Hello / Peace be upon you', svg: 'salam', tip: 'The most common warm greeting when visiting family in Bangladesh.' },
    { id: 'nomoshkar', category: 'greetings', bengali: 'নমস্কার', phonetic: 'No-mosh-kar', english: 'Hello', svg: 'nomoshkar', tip: 'A respectful traditional Bengali greeting with hands together.' },
    { id: 'bhalo', category: 'greetings', bengali: 'ভালো আছি', phonetic: 'Bha-lo ah-chee', english: 'I am good!', svg: 'bhalo', tip: 'Great answer when relatives ask "Kemon acho?" (How are you?).' },
    { id: 'dhonnobad', category: 'greetings', bengali: 'ধন্যবাদ', phonetic: 'Dhon-no-bad', english: 'Thank you', svg: 'dhonnobad', tip: 'Say Dhonnobad when someone hands you a gift or treat!' },
    { id: 'biday', category: 'greetings', bengali: 'বিদায়', phonetic: 'Bi-dai', english: 'Bye-bye', svg: 'biday', tip: 'Wave goodbye when leaving a relative\'s house.' },
    { id: 'haa', category: 'greetings', bengali: 'হ্যাঁ', phonetic: 'Haa', english: 'Yes', svg: 'haa', tip: 'Short and easy — nod and say "Haa!"' },
    { id: 'na', category: 'greetings', bengali: 'না', phonetic: 'Naa', english: 'No', svg: 'na', tip: 'Helpful when your tummy is full of mishti!' },

    /* --- YUMMY FOOD (8) --- */
    { id: 'pani', category: 'food', bengali: 'পানি', phonetic: 'Pah-nee', english: 'Water', svg: 'pani', tip: 'In Bangladesh, "Pani" is the everyday word for drinking water.' },
    { id: 'bhat', category: 'food', bengali: 'ভাত', phonetic: 'Bhaat', english: 'Rice', svg: 'bhat', tip: 'The heart of almost every Bangladeshi family meal.' },
    { id: 'aam', category: 'food', bengali: 'আম', phonetic: 'Aam', english: 'Mango', svg: 'aam', tip: 'Bangladesh is famous for sweet, juicy summer mangoes!' },
    { id: 'kola', category: 'food', bengali: 'কলা', phonetic: 'Ko-la', english: 'Banana', svg: 'kola', tip: 'You\'ll see tiny sweet bananas everywhere in Bangladesh.' },
    { id: 'mishti', category: 'food', bengali: 'মিষ্টি', phonetic: 'Mish-tee', english: 'Sweets', svg: 'mishti', tip: 'Family visits almost always include a box of delicious mishti!' },
    { id: 'dudh', category: 'food', bengali: 'দুধ', phonetic: 'Doodh', english: 'Milk', svg: 'dudh', tip: 'Warm milk at breakfast or bedtime.' },
    { id: 'ruti', category: 'food', bengali: 'রুটি', phonetic: 'Roo-tee', english: 'Flatbread', svg: 'ruti', tip: 'Soft homemade flatbread, popular for breakfast.' },
    { id: 'machh', category: 'food', bengali: 'মাছ', phonetic: 'Maach', english: 'Fish', svg: 'machh', tip: 'Bengalis love fish — "Maach-e Bhaat-e Bangali!"' },

    /* --- BANGLADESH TRIP (6) --- */
    { id: 'biman', category: 'trip', bengali: 'বিমান', phonetic: 'Bi-man', english: 'Airplane', svg: 'biman', tip: 'What takes us all the way across the sky to Dhaka!' },
    { id: 'rickshaw', category: 'trip', bengali: 'রিকশা', phonetic: 'Rik-sha', english: 'Rickshaw', svg: 'rickshaw', tip: 'Look for the bright painted art and ringing bells on Dhaka rickshaws!' },
    { id: 'nouka', category: 'trip', bengali: 'নৌকা', phonetic: 'Nou-ka', english: 'Boat', svg: 'nouka', tip: 'Bangladesh is a land of rivers filled with colorful wooden boats.' },
    { id: 'gari', category: 'trip', bengali: 'গাড়ি', phonetic: 'Gah-ree', english: 'Car', svg: 'gari', tip: 'Used for cars and rides around town.' },
    { id: 'bari', category: 'trip', bengali: 'বাড়ি', phonetic: 'Bah-ree', english: 'House / Home', svg: 'bari', tip: 'Visiting Dadu\'s bari or Nani\'s bari!' },
    { id: 'brishti', category: 'trip', bengali: 'বৃষ্টি', phonetic: 'Brish-tee', english: 'Rain', svg: 'brishti', tip: 'Warm tropical rain showers are a classic Bangladesh memory.' },

    /* --- ANIMALS & NATURE (7) --- */
    { id: 'bagh', category: 'animals', bengali: 'বাঘ', phonetic: 'Baagh', english: 'Tiger', svg: 'bagh', tip: 'The Royal Bengal Tiger is the national animal of Bangladesh!' },
    { id: 'biral', category: 'animals', bengali: 'বিড়াল', phonetic: 'Bi-ral', english: 'Cat', svg: 'biral', tip: 'Meow! Look for friendly neighborhood cats.' },
    { id: 'kukur', category: 'animals', bengali: 'কুকুর', phonetic: 'Koo-koor', english: 'Dog', svg: 'kukur', tip: 'Woof! A fun word for kids to practice.' },
    { id: 'pakhi', category: 'animals', bengali: 'পাখি', phonetic: 'Pah-khee', english: 'Bird', svg: 'pakhi', tip: 'Listen for singing birds on the balcony in the morning.' },
    { id: 'shapla', category: 'animals', bengali: 'শাপলা', phonetic: 'Shap-la', english: 'Water Lily', svg: 'shapla', tip: 'Shapla is the national flower of Bangladesh!' },
    { id: 'gach', category: 'animals', bengali: 'গাছ', phonetic: 'Gaach', english: 'Tree', svg: 'gach', tip: 'Mango trees, coconut trees, and banyan trees!' },
    { id: 'chad', category: 'animals', bengali: 'চাঁদ', phonetic: 'Chaand', english: 'Moon', svg: 'chad', tip: 'Children often call the moon "Chand Mama" (Uncle Moon)!' },

    /* --- FEELINGS & NEEDS (6) --- */
    { id: 'khida', category: 'feelings', bengali: 'খিদে লেগেছে', phonetic: 'Khi-da le-ge-che', english: 'I\'m hungry', svg: 'khida', tip: 'Tell Nani or Dadi this and delicious food will appear right away!' },
    { id: 'pipasha', category: 'feelings', bengali: 'পিপাসা লেগেছে', phonetic: 'Pi-pa-sha le-ge-che', english: 'I\'m thirsty', svg: 'pipasha', tip: 'Or simply say "Pani!" when you need a drink.' },
    { id: 'ghum', category: 'feelings', bengali: 'ঘুম', phonetic: 'Ghoom', english: 'Sleep / Sleepy', svg: 'ghum', tip: 'Helpful for jet lag and naptime during the trip!' },
    { id: 'khushi', category: 'feelings', bengali: 'খুশি', phonetic: 'Khoo-shee', english: 'Happy', svg: 'khushi', tip: 'Show a big smile when you say Khushi!' },
    { id: 'khela', category: 'feelings', bengali: 'চলো খেলি', phonetic: 'Cho-lo khe-li', english: 'Let\'s play!', svg: 'khela', tip: 'The magic phrase to make instant friends with cousins!' },
    { id: 'bhalobashi', category: 'feelings', bengali: 'ভালোবাসি', phonetic: 'Bha-lo-ba-shee', english: 'I love you', svg: 'bhalobashi', tip: 'Guaranteed to melt every grandparent\'s heart!' }
  ];

  window.BanglaApp.DEFAULT_WORDS = window.BanglaApp.WORDS.slice();

  window.BanglaApp.getCategoryById = function (id) {
    return window.BanglaApp.CATEGORIES.find(function (c) { return c.id === id; });
  };

  window.BanglaApp.getActiveWords = function () {
    if (window.BanglaApp.Storage && window.BanglaApp.Storage.getActiveWords) {
      return window.BanglaApp.Storage.getActiveWords();
    }
    return window.BanglaApp.WORDS;
  };

  window.BanglaApp.getWordsByCategory = function (categoryId) {
    return window.BanglaApp.getActiveWords().filter(function (w) { return w.category === categoryId; });
  };

  window.BanglaApp.getWordById = function (wordId) {
    return window.BanglaApp.getActiveWords().find(function (w) { return w.id === wordId; });
  };

  window.BanglaApp.getWordVisualHtml = function (word) {
    if (!word) return window.BanglaApp.getIllustration('star');
    var photoUrl = window.BanglaApp.Photos && window.BanglaApp.Photos.getCachedUrl(word.id);
    if (photoUrl) {
      return '<img class="custom-word-photo" src="' + photoUrl + '" alt="' + (word.english || word.phonetic || 'Word photo').replace(/"/g, '&quot;') + '">';
    }
    return window.BanglaApp.getIllustration(word.svg || 'star');
  };
})();
