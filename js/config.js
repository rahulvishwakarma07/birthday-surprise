/* ==========================================================================
   BIRTHDAY SURPRISE CONFIGURATION — SAKSHI
   ==========================================================================
   Edit this single file to personalize every name, message, photo caption,
   gift reveal, quiz question, music path, and QR code URL.
   No other files need to be changed for normal personalization!
   ========================================================================== */

window.BIRTHDAY_CONFIG = {
  // Person & Event Info
  recipientName: "Sakshi",
  // Optional birthday date in "MM-DD" format (e.g. "12-27") to show a special
  // "Happy Birthday today!" greeting badge when opened on her actual birthday.
  // Set to "" to always show the warm timeless greeting.
  birthdayMonthDay: "12-27",

  // Privacy & QR Access Gate
  // The website stays locked behind a private welcome screen until Sakshi either:
  //   1. Opens the secret QR link containing `?access=<qrToken>`, OR
  //   2. Enters `secretCode` manually on the lock screen (case-insensitive).
  // Note: Because this is a static website with no backend server, this gate
  // keeps casual visitors out politely while keeping setup simple.
  privacy: {
    gateEnabled: true,
    qrToken: "sakshi-magic-27",
    secretCode: "SAKSHI27"
  },

  // Music Settings
  // Place your chosen MP3 file at the path below (recommended: soft instrumental).
  // If the file is missing, the website automatically plays a built-in gentle
  // Web Audio music-box lullaby so the Play button always works smoothly.
  music: {
    src: "assets/music/birthday-theme.mp3",
    title: "Birthday Music Box",
    subtitle: "Gentle melody",
    defaultVolume: 0.45
  },

  // Screen 1: Secret Birthday Invitation
  invitation: {
    whisper: "Someone has prepared a little world just for you...",
    heading: "Hey Sakshi! Something special is waiting for you. 💗",
    cta: "Unlock Your Surprise"
  },

  // Screen 2: Welcome Screen
  welcome: {
    eyebrow: "Chapter Two • A Quiet Beginning",
    heading: "Welcome to Your Little World, Sakshi!",
    message:
      "Today isn't just another day. It's a celebration of someone who makes this world a little more beautiful simply by being herself.",
    cta: "Begin the Journey"
  },

  // Screen 3: Birthday Celebration
  celebration: {
    eyebrow: "Make a Wish",
    heading: "Happy Birthday, Sakshi! 🎂",
    message:
      "May your smile always remain this beautiful, your dreams find their way to reality, and your life be filled with countless reasons to celebrate.",
    candleCount: 5,
    wishBanner: "All candles out! Close your eyes and make a wish, Sakshi... May it come true. ✨",
    celebrationHeadline: "Happy Birthday, Sakshi!"
  },

  // Screen 4: Her Memory Gallery — UNLIMITED PHOTOS (15 slots ready + live Upload!)
  // Replace assets/photos/sakshi-01.jpg ... sakshi-15.jpg or add unlimited more below.
  // Keep captions neutral until you write your own personal captions.
  gallery: {
    eyebrow: "3D Hanging Memory Gallery",
    heading: "Little Frames for Sakshi",
    subtitle:
      "Memories flowing gently on soft silk ribbons — hover or touch any photo to pause and bring it forward, or add unlimited new photos right here.",
    photos: [
      { src: "assets/photos/sakshi-01.jpg", label: "Frame 01", caption: "Add a favorite photo & personal caption in js/config.js", dateLabel: "Memory 01", rotation: -3.5 },
      { src: "assets/photos/sakshi-02.jpg", label: "Frame 02", caption: "Replace sakshi-02.jpg with a moment worth keeping", dateLabel: "Memory 02", rotation: 2.8 },
      { src: "assets/photos/sakshi-03.jpg", label: "Frame 03", caption: "Another chapter waiting for a real snapshot", dateLabel: "Memory 03", rotation: -2.1 },
      { src: "assets/photos/sakshi-04.jpg", label: "Frame 04", caption: "A sunlit spot reserved for a happy memory", dateLabel: "Memory 04", rotation: 3.4 },
      { src: "assets/photos/sakshi-05.jpg", label: "Frame 05", caption: "Replace sakshi-05.jpg inside assets/photos/", dateLabel: "Memory 05", rotation: -2.8 },
      { src: "assets/photos/sakshi-06.jpg", label: "Frame 06", caption: "A quiet smile waiting to be framed here", dateLabel: "Memory 06", rotation: 2.0 },
      { src: "assets/photos/sakshi-07.jpg", label: "Frame 07", caption: "Add a favorite candid snapshot in assets/photos/", dateLabel: "Memory 07", rotation: -3.1 },
      { src: "assets/photos/sakshi-08.jpg", label: "Frame 08", caption: "A special corner reserved for another memory", dateLabel: "Memory 08", rotation: 2.6 },
      { src: "assets/photos/sakshi-09.jpg", label: "Frame 09", caption: "Replace sakshi-09.jpg anytime — no limit!", dateLabel: "Memory 09", rotation: -1.9 },
      { src: "assets/photos/sakshi-10.jpg", label: "Frame 10", caption: "Keep growing this gallery year after year", dateLabel: "Memory 10", rotation: 3.0 },
      { src: "assets/photos/sakshi-11.jpg", label: "Frame 11", caption: "A golden-hour moment waiting for its picture", dateLabel: "Memory 11", rotation: -2.4 },
      { src: "assets/photos/sakshi-12.jpg", label: "Frame 12", caption: "Editable note — tell the story behind this frame", dateLabel: "Memory 12", rotation: 2.2 },
      { src: "assets/photos/sakshi-13.jpg", label: "Frame 13", caption: "Another joyful chapter ready for your photo", dateLabel: "Memory 13", rotation: -3.2 },
      { src: "assets/photos/sakshi-14.jpg", label: "Frame 14", caption: "Drop sakshi-14.jpg into assets/photos/", dateLabel: "Memory 14", rotation: 2.5 },
      { src: "assets/photos/sakshi-15.jpg", label: "Frame 15", caption: "Add as many more frames as you wish!", dateLabel: "Memory 15", rotation: -2.0 }
    ]
  },

  // Screen 5: The Happiness Jar (22 deeply warm, emotional, memorable messages)
  jar: {
    eyebrow: "Toys, Warmth & Honest Reminders",
    heading: "The Happiness Jar",
    subtitle: "Tap the glowing jar to draw a mystery toy companion and a note written from the heart.",
    notes: [
      "You deserve a kind of happiness that feels peaceful, gentle, and completely unhurried.",
      "Never forget how quietly your smile softens the heaviest days for the people lucky to know you.",
      "May every silent prayer you've whispered find its way back to you in the most beautiful form.",
      "You are deeply valued, wonderfully rare, and far more special than you ever give yourself credit for.",
      "Even on quiet, ordinary days when nothing feels grand, your presence still makes life brighter.",
      "May life surprise you with moments so sweet you catch yourself smiling at the memory months later.",
      "Please pause and feel proud of every storm you survived with grace and every gentle step you took.",
      "What is truly meant for you will never make you shrink — it will arrive with warmth, respect, and ease.",
      "Your kindness echoes far beyond what you see; the world genuinely feels softer with you in it.",
      "May your mornings wake up light with hope, and may your nights rest calm under protective grace.",
      "Never dim your authentic spark to fit inside someone else's small idea of who you should be.",
      "You deserve celebrations for the small brave things you do quietly, not just the big milestones.",
      "Here's to effortless laughter that makes your cheeks ache and reminds you how sweet life can be.",
      "Look at how far you've grown — the best chapters of your story are still waiting to be written.",
      "May divine grace guard your peace whenever the world around you feels loud or rushed.",
      "Thank you for simply being thoughtful, sincere, and beautifully yourself in an impatient world.",
      "Keep choosing the dreams, friendships, and places that treat your heart with gentle care.",
      "Every cloudy season passes — clearer pastel mornings and warmer sunlight always return to you.",
      "You deserve genuine loyalty, honest words, warm comfort, and laughter that feels like home.",
      "May new journeys hand you stories your future self will tell with sparkling eyes.",
      "Take one slow breath right now — you are doing so much better than your worries tell you.",
      "Keep shining softly, Sakshi. The blessings meant for you are already finding their path to your door."
    ]
  },

  // Screen 6: Mystery Gift Boxes
  gifts: [
    {
      id: "gift-1",
      tag: "Gift One",
      title: "A Sweet Birthday Wish",
      theme: "blush",
      effect: "hearts",
      heading: "For Your New Chapter",
      body:
        "May this coming year greet you gently, reward your hard work, surround you with genuine smiles, and bring moments so lovely you'll wish you could pause time just to savor them."
    },
    {
      id: "gift-2",
      tag: "Gift Two",
      title: "A Pocket Full of Compliments",
      theme: "lavender",
      effect: "stars",
      heading: "A Few Honest Reminders",
      compliments: [
        "Thoughtful in ways people quietly appreciate",
        "Effortlessly brings warmth into a room",
        "Deserving of gentle, joyful mornings",
        "Stronger and brighter than doubt ever suggests",
        "A wonderful reason to celebrate today",
        "Uniquely, gracefully, genuinely Sakshi"
      ]
    },
    {
      id: "gift-3",
      tag: "Gift Three",
      title: "A Special Hidden Message",
      theme: "gold",
      effect: "shimmer",
      heading: "Just Between These Sparkles",
      body:
        "Even on days when everything feels quiet or overwhelming, remember that there are people cheering for your happiness from afar. Wishing you calm skies, brave steps, warm chai or coffee, and endless reasons to smile this year. ✨"
    }
  ],

  // Screen 7: Personal & Interactive Birthday Quiz
  // Zero assumed preferences — every answer unlocks a tailored gift recommendation!
  quiz: {
    eyebrow: "A Little About Your Wishes",
    heading: "Your Birthday Dream Quiz",
    subtitle: "Pick whatever feels most like you — there are no wrong answers, and a surprise waits at the end!",
    questions: [
      {
        id: "travel",
        question: "Which is your dream travel destination?",
        options: [
          { label: "Cozy misty mountains & warm cafés", icon: "🏔️", rec: { title: "A Cozy Travel Journal", note: "For sketching views, saving café tickets, and capturing misty mornings." } },
          { label: "Sunny beaches & pastel sunsets", icon: "🌅", rec: { title: "A Sunset Picnic Basket", note: "Pastel blanket, sparkling drinks, and golden-hour playlists ready." } },
          { label: "Charming old cities & cobblestone streets", icon: "🏛️", rec: { title: "A Vintage Film Camera", note: "To freeze tiny balconies, bookshops, and golden afternoon corners." } },
          { label: "Dancing northern lights under starry skies", icon: "🌌", rec: { title: "A Starlight Projector Lamp", note: "Bring a glowing galaxy right into your room any night you wish." } }
        ]
      },
      {
        id: "gift",
        question: "What is your favourite kind of birthday gift?",
        options: [
          { label: "Handwritten letters & thoughtful keepsakes", icon: "💌", rec: { title: "A Custom Keepsake Memory Box", note: "A safe home for sweet notes, polaroids, and little treasures." } },
          { label: "Cozy hoodie, socks & favorite treats", icon: "🧸", rec: { title: "The Ultimate Cozy Comfort Kit", note: "Soft pastel hoodie, scented candle, and a box of favorite chocolates." } },
          { label: "A surprise day out or fun experience", icon: "🎟️", rec: { title: "A Mystery Adventure Voucher", note: "Good for one spontaneous café hop, movie night, or mini getaway." } },
          { label: "Aesthetic room décor & warm fairy lights", icon: "✨", rec: { title: "Dreamy Fairy-Light Room Set", note: "Warm twinkle lights and ceramic accents for your happiest corner." } }
        ]
      },
      {
        id: "happy",
        question: "What makes you happiest on an ordinary day?",
        options: [
          { label: "Unfiltered laughs with favorite people", icon: "😂", rec: { title: "A Game & Memory Night Pass", note: "Zero phones, endless snacks, and laughs that last way past midnight." } },
          { label: "Soft music & peaceful golden-hour walks", icon: "🎧", rec: { title: "A Personalized Chill Playlist", note: "Curated soft songs for evening strolls and quiet resets." } },
          { label: "Checking off a goal you worked hard for", icon: "🌟", rec: { title: "A Pastel Vision Board Kit", note: "Celebrate wins big and small as every new dream unfolds." } },
          { label: "Trying a pretty new café or dessert", icon: "🧁", rec: { title: "A Dessert Explorer Card", note: "Your official excuse to always order the prettiest cake on the menu." } }
        ]
      },
      {
        id: "power",
        question: "Which superpower would you choose?",
        options: [
          { label: "Instant teleportation anywhere", icon: "🪄", rec: { title: "Scratch-Off World Map", note: "Dream big and mark every corner of the world you want to visit." } },
          { label: "Pausing time during happy moments", icon: "⏳", rec: { title: "An Instant Polaroid Mini Pack", note: "The next best thing to freezing your favorite smiles forever." } },
          { label: "Understanding cute animals", icon: "🐾", rec: { title: "A Plush Companion & Mug", note: "Pure wholesome energy for cozy mornings and sunny moods." } },
          { label: "Making gentle wishes come true", icon: "🌠", rec: { title: "A Jar of Wish Ribbons", note: "Write down every spark of hope and watch this year unfold." } }
        ]
      },
      {
        id: "adventure",
        question: "What is your dream adventure?",
        options: [
          { label: "Watching sunrise above the clouds", icon: "☁️", rec: { title: "A Sunrise Hike Daypack", note: "Lightweight, aesthetic, and ready for breathtaking views." } },
          { label: "A road trip with the windows down & music", icon: "🚗", rec: { title: "Road-Trip Polaroid Album", note: "Save every stop, funny selfie, and scenic detour in one place." } },
          { label: "Visiting a glowing lantern festival", icon: "🏮", rec: { title: "Floating Lantern Wish Night", note: "A magical evening filled with warm light and quiet wishes." } },
          { label: "Stargazing far away from city lights", icon: "🔭", rec: { title: "A Stargazing Blanket & Guide", note: "Warm wool comfort for spotting constellations and shooting stars." } }
        ]
      }
    ],
    finalGiftMessage:
      "Whatever gifts life wraps for you this year, remember the very best one is simply seeing you genuinely happy, healthy, and surrounded by smiles. Happy Birthday, Sakshi! 🎀"
  },

  // Screen 8: Scratch-to-Reveal Surprise
  scratch: {
    eyebrow: "A Little Hidden Reminder",
    heading: "Scratch to Reveal Your Surprise",
    subtitle: "Use your finger or cursor to gently brush away the shimmering foil.",
    hiddenMessage:
      "Here's a little reminder: You deserve beautiful things, beautiful moments, and beautiful people around you. Never settle for less than happiness.",
    overlayPrompt: "Scratch gently to reveal ✨"
  },

  // Screen 9: The Birthday Letter
  letter: {
    eyebrow: "Read Slowly",
    heading: "A Letter For You",
    sealInitial: "S",
    content: `Dear Sakshi,

Some people make ordinary moments feel a little more special just by being themselves.

I hope this new chapter of your life brings you endless happiness, beautiful opportunities, unexpected adventures, and countless reasons to smile.

Never stop believing in yourself. Keep chasing your dreams, keep growing, and never forget how wonderful it is to be you.

May this birthday be the beginning of something truly beautiful.

Wishing you a lifetime of happiness, laughter, and magical little moments.

Happy Birthday, Sakshi! ❤️`
  },

  // Screen 10: Sacred Spiritual Blessings Sanctuary
  blessings: {
    eyebrow: "With Grace & Devotion",
    heading: "Divine Blessings for Your New Year",
    subtitle:
      "Light the diyas and tap each sacred card to receive heartfelt prayers and timeless grace for Sakshi's journey ahead.",
    diyaCount: 5,
    deities: [
      {
        id: "ganesh",
        name: "Shri Ganesh Ji",
        role: "Auspicious Beginnings & Wisdom",
        mantra: "ॐ गं गणपतये नमः",
        blessing:
          "May Lord Ganesha gently clear every obstacle from your path, bless every new beginning with clarity and success, and fill your life with wisdom, laughter, and steady peace."
      },
      {
        id: "radha-krishna",
        name: "Radha-Krishna",
        role: "Pure Joy, Harmony & Grace",
        mantra: "राधे कृष्णाय नमः",
        blessing:
          "May the serene melody of Shri Krishna's flute and the pure grace of Radha Rani fill your heart with selfless joy, gentle beauty, lasting peace, and moments that feel truly blessed."
      },
      {
        id: "shiva",
        name: "Mahadev",
        role: "Inner Strength & Protection",
        mantra: "ॐ नमः शिवाय",
        blessing:
          "May Bholenath always surround you with calm strength, unwavering courage, fearless faith, and quiet serenity — guiding you gracefully through every chapter ahead."
      },
      {
        id: "lakshmi-saraswati",
        name: "Maa Lakshmi & Saraswati",
        role: "Light, Knowledge & Abundance",
        mantra: "ॐ श्रीं ह्रीं सरस्वत्यै नमः",
        blessing:
          "May Maa Saraswati illuminate your mind with brilliance and purpose, and may Maa Lakshmi bless your days with abundance, warmth, prosperity, and a home always filled with light."
      }
    ]
  },

  // Screen 11: The Final Surprise
  finale: {
    whisper: "One Last Thing...",
    heading: "HAPPY BIRTHDAY SAKSHI!",
    paragraphs: [
      "Some surprises are temporary, but the happiness they create can stay in our hearts for a long time.",
      "I hope this little corner of the internet made your birthday a little more special.",
      "May every step of this new year stay protected by grace, warmed by smiles, and filled with magic. Keep smiling, Sakshi. 💗"
    ]
  },

  // QR Invitation Card Settings (qr-card.html)
  qr: {
    publicUrl: "https://birthday-surprise-nine-eta.vercel.app/",
    imagePath: "assets/images/birthday-qr.png",
    cardLines: [
      "A little surprise, made just for you.",
      "Scan to unlock your birthday magic. 🎀",
      "Happy Birthday, Sakshi!"
    ]
  },

  // Chapter Titles for Progress Map (11 Connected Chapters)
  chapters: [
    { num: 1, title: "Secret Invitation", icon: "mail" },
    { num: 2, title: "Welcome", icon: "sparkles" },
    { num: 3, title: "Birthday Cake", icon: "cake" },
    { num: 4, title: "Memory Gallery", icon: "image" },
    { num: 5, title: "Happiness Jar", icon: "heart" },
    { num: 6, title: "Mystery Gifts", icon: "gift" },
    { num: 7, title: "Dream Quiz", icon: "star" },
    { num: 8, title: "Scratch Surprise", icon: "wand" },
    { num: 9, title: "Birthday Letter", icon: "feather" },
    { num: 10, title: "Divine Blessings", icon: "diya" },
    { num: 11, title: "Night Sky Finale", icon: "moon" }
  ]
};

