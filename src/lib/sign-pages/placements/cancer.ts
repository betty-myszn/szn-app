import type { SignPlacements } from "../placement-types";

// 2027 facts (Swiss Ephemeris, US Eastern, 13 Dec 2026): Mercury retrograde from 6°21' Cancer on the
// 10th of June to the 4th of July. Cancer season from the 21st of June, Venus in Cancer from the 2nd to
// the 27th of July, New Moon in Cancer 11°57' on the 3rd of July, lunar eclipse in Capricorn 25°48' on
// the 18th of July. Saturn in Aries (8° to 28°) squares Cancer. Jupiter in Leo until the 26th of July,
// then Virgo. Total solar eclipse in Leo on the 2nd of August.

export const CANCER_PLACEMENTS: SignPlacements = {
  sun: {
    line: "the softest heart with the hardest shell.",
    search: "Cancer Sun meaning for women: your light, your shadow, how you are in business, love and money, how you manifest and your Cancer Sun 2027.",
    intro: "Your Sun is the core of you, babe, and yours is ruled by the Moon, the planet of feelings, home and care. The Cancer Sun woman is here to nurture, protect and create belonging, for her family, her friends and her clients. You feel EVERYTHING, you remember everything, and you build homes and communities where people feel safe enough to be themselves.",
    know: [
      { title: "Your feelings are your intelligence", body: "You read rooms, people and energy before anyone says a word. That sensitivity is information, sooo trust what you feel." },
      { title: "You need a safe base", body: "When your home life is calm, you can take on the world. When it's chaotic, everything else falls apart. Protect your nest, babe." },
      { title: "Your shell protects your softness", body: "You can seem guarded or moody at first, but that's your shell. Once someone's earned their way in, they get the warmest heart in the zodiac." },
      { title: "You move in tides", body: "The Moon rules you, so your energy rises and falls. Plan around your cycles instead of expecting yourself to be the same every day." },
    ],
    light: [
      { title: "The ultimate nurturer", body: "You make people feel looked after in a way nobody else can. Your care is felt in every meal, message and hug." },
      { title: "Fiercely protective", body: "Hurt someone you love and the claws come out. Your loyalty to your people is legendary." },
      { title: "Emotionally wise", body: "You understand feelings, yours and other people's, on a level most people never reach." },
      { title: "Memory like an elephant", body: "You remember the birthdays, the stories and the little details that make people feel special." },
    ],
    shadow: [
      { title: "Taking care of everyone but you", body: "You pour into everyone else until there's nothing left for yourself.", fix: "Put yourself on the care list FIRST. A nurtured Cancer nurtures better, babe." },
      { title: "Moodiness", body: "Your emotions shift like the tides, and the people around you can feel like they're walking on eggshells.", fix: "Name your mood out loud: \"I'm feeling low today, it's not about you.\" That simple sentence protects your relationships." },
      { title: "Holding onto the past", body: "Old hurts, old relationships and old memories can keep you from moving forward.", fix: "Write a letter to the past and burn it, bury it or tear it up. Honour what happened, then let yourself have a new chapter." },
    ],
    business: {
      body: [
        "In business you're the nurturer, the community builder and the one clients trust completely. You're brilliant at anything that cares for people: wellness, coaching, food, homes, family, hospitality and beauty. Your clients feel like family, and they stay for years.",
        "Your business works best when it feels safe and personal. Build a brand with warmth, intimacy and real connection, and protect your energy with clear boundaries around your time, because you'll give everything if you don't.",
      ],
      fits: ["the coach or healer", "the community builder", "food + hospitality", "homes + interiors", "family + women's businesses", "the brand people feel at home in"],
    },
    money: "Money is security for you, babe. You're a natural saver and you feel richest when there's a cushion in the bank and a beautiful home around you. You do best when money feels emotionally safe, so build your emergency fund first. Your leak is spending on other people, so make sure you're in your own budget too.",
    life: [
      { title: "In love", body: "You need a partner who's loyal, emotionally available and wants to build a home with you. Security, tenderness and feeling truly cared for are non-negotiable." },
      { title: "In friendship", body: "You're the mum of the friend group, the one with the snacks, the plasters and the good advice. You keep friends for life and they become family." },
      { title: "At home + in your body", body: "Your home is your heart, so make it cosy, beautiful and full of memories. Cancer rules the stomach and the breasts, so your gut health is tied to your emotions." },
    ],
    manifest: {
      body: "A Cancer Sun manifests through feeling. When you can feel the emotion of having it (the relief, the joy, the safety), you magnetise it. You're also deeply connected to the Moon, so New Moons and Full Moons are your manifesting superpowers.",
      steps: [
        "Write your intention on the New Moon and feel how good it will be when it's real.",
        "Create a little altar at home with things that represent what you're calling in.",
        "On the Full Moon, release what's in the way and thank the universe for what's already arrived.",
      ],
    },
    year: [
      "2027 asks Cancer to step into her power, babe. Saturn in Aries spends the year at a right angle to Cancer, moving from about 8° in January to almost 28° by August. If your Sun is in those degrees, Saturn challenges you to take your career and your public role seriously and build something lasting.",
      "Jupiter in Leo, your 2nd house of money, until the 26th of July makes the first half of the year sooo good for earning, raising prices and investing in yourself. The total solar eclipse in Leo on the 2nd of August lands in that same money house, opening a fresh chapter for your income and self-worth.",
      "Your birthday season starts on the 21st of June, the New Moon in Cancer falls at 11°57' on the 3rd of July and Venus is in Cancer from the 2nd to the 27th of July, which is a beautiful summer. The lunar eclipse in Capricorn on the 18th of July lights up your relationships, so a partnership reaches a turning point.",
    ],
    affirmation: "My softness is my strength, my home is my power, and I'm allowed to be cared for too.",
  },

  moon: {
    line: "you feel everything, and you feel it deeply.",
    search: "Cancer Moon meaning for women: your emotional light and shadow, what you need in love, business and money, how you manifest and Cancer Moon 2027.",
    intro: "Your Moon is your emotional body, babe, and the Moon rules Cancer, so this is the Moon at HOME: deeply feeling, intuitive and nurturing. A Cancer Moon has one of the most powerful emotional worlds in the zodiac. You feel everything, you remember everything, and you need a safe, loving home to feel like yourself.",
    know: [
      { title: "Your intuition is psychic-level", body: "You pick up on moods, energy and unspoken feelings instantly. Trust your gut, because it's rarely wrong." },
      { title: "Home is your emotional anchor", body: "A calm, beautiful home is essential for your mental health. Tension at home affects you more than tension anywhere else." },
      { title: "Family shapes you deeply", body: "Your relationship with your mum and your family is a huge part of your emotional story. Healing it is one of your life's big themes." },
      { title: "You need to feel needed", body: "Caring for people gives you purpose, but you also need to feel cared for. Let people show up for you." },
    ],
    light: [
      { title: "Deeply empathetic", body: "You can feel what people are going through without them saying a word, and you make them feel understood." },
      { title: "A born nurturer", body: "You know exactly how to comfort, feed and care for people. Your love is warm, protective and safe." },
      { title: "Loyal forever", body: "Once you love someone, you love them for life. Your loyalty is unshakeable." },
      { title: "Emotionally rich", body: "Your inner world is deep and beautiful, and it makes you creative, intuitive and wise." },
    ],
    shadow: [
      { title: "Taking things personally", body: "Your sensitivity can mean small comments hurt deeply and stay with you for days.", fix: "Before you react, ask whether it's really about you. Most of the time, it's about them." },
      { title: "Retreating into your shell", body: "When you're hurt, you withdraw, go quiet and expect people to know why.", fix: "Use one sentence to let people in: \"I'm hurting and I need some time.\" It keeps the connection open." },
      { title: "Over-giving", body: "You can give and give until you're running on empty, then feel resentful.", fix: "Fill your own cup first, every single day. The people who love you want you well." },
    ],
    business: {
      body: [
        "Emotionally you need work that feels meaningful and connected to caring for people. You thrive in nurturing roles and anything that lets you use your intuition. Cold, corporate environments drain you, so build a business that feels warm and personal.",
        "You're brilliant at building loyal communities because people feel safe with you. Your clients become your family, so protect your energy with boundaries and remember to charge properly for all that care.",
      ],
      fits: ["the healer", "the coach", "community + membership", "food + home", "anything family-focused", "intuitive work"],
    },
    money: "Your money mood is tied to your emotional security. When you feel safe, you're generous and abundant, and when you're anxious, you hold on tight. Keep a healthy emergency fund so your nervous system can relax, and remember to spend on yourself as well as your loved ones.",
    life: [
      { title: "In love", body: "You need a partner who's emotionally present, loyal and wants a real home with you. Feeling cherished, protected and deeply known is everything." },
      { title: "In friendship", body: "You're the friend who checks in, cooks dinner and remembers the anniversaries of hard days. Your friends feel like family." },
      { title: "At home + in your body", body: "Your home is your sanctuary and your emotional reset. Baths, water, cooking and time near the sea or a lake soothe your soul." },
    ],
    manifest: {
      body: "A Cancer Moon manifests through emotion and the Moon's cycles. You're naturally in tune with lunar energy, so New Moon intentions and Full Moon releases are incredibly powerful for you. When you feel safe and loved, you attract more of both.",
      steps: [
        "Set your intentions on the New Moon with feeling, writing how you'll feel when it's real.",
        "Take a moon bath, a salt bath or swim to cleanse your emotional energy.",
        "Release on the Full Moon: write down what you're letting go of and let it wash away.",
      ],
    },
    year: [
      "2027 is a big emotional year, babe. Saturn in Aries squares the Cancer Moon at degrees between about 8° and 28°, asking you to balance your home life with your ambitions. It can feel heavy, but it builds deep emotional strength and clearer boundaries.",
      "The New Moon in Cancer on the 3rd of July at 11°57' is your emotional fresh start, with Venus in Cancer from the 2nd to the 27th of July making it a soft, loving time. The lunar eclipse in Capricorn on the 18th of July, opposite Cancer, brings a turning point in your relationships and how you balance caring for others with caring for yourself.",
      "Mercury retrograde in Cancer from the 10th of June to the 4th of July brings old family conversations back round, and this time you can heal them.",
    ],
    affirmation: "My feelings are my wisdom, I am safe to feel them, and I am loved as deeply as I love.",
  },

  rising: {
    line: "you walk in soft and everyone feels at home.",
    search: "Cancer rising meaning for women: first impressions, your light and shadow, business, love, money, how you manifest and your Cancer rising 2027 horoscope.",
    intro: "Your rising sign shapes how people meet you, babe, and with Cancer rising people meet warmth, gentleness and care. You look approachable, kind and safe to talk to. The Moon is your chart ruler, so wherever the Moon sits in your chart shows what your whole life is reaching for, and your moods can shape your days more than most.",
    know: [
      { title: "People see you as caring", body: "Strangers tell you their life stories, kids love you and people feel instantly safe with you. That's a gift, and it means you need strong boundaries." },
      { title: "The Moon is your chart ruler", body: "Find your Moon in your chart, because its sign and house show your deepest needs and where your life really unfolds." },
      { title: "Your face shows everything", body: "Cancer rising often has an expressive, soft face that shows every emotion. People can read you even when you'd rather they couldn't." },
      { title: "Capricorn is your partner sign", body: "Capricorn sits on your 7th house, so you attract serious, ambitious, grounded partners who help you build something real." },
    ],
    light: [
      { title: "Approachable warmth", body: "People feel comfortable around you instantly, which brings you chances in love, friendship and business." },
      { title: "Intuitive first impressions", body: "You sense people's energy the moment you meet them, and your instincts are usually spot on." },
      { title: "Nurturing presence", body: "You make people feel looked after just by being in the room. Your care is felt." },
      { title: "Deep loyalty", body: "When you let someone in, you're theirs for life. People treasure you." },
    ],
    shadow: [
      { title: "Overly guarded", body: "Your shell can make you seem distant or moody to people who don't know you well.", fix: "Let your warmth show first, and your boundaries second. People will meet you with kindness." },
      { title: "Absorbing other people's energy", body: "You pick up on everyone's moods and can end up exhausted by other people's feelings.", fix: "Cleanse your energy every day: a shower, a walk, a minute of breathwork to shake off what isn't yours." },
      { title: "Hiding your ambition", body: "You can downplay your goals because you don't want to seem pushy.", fix: "Say what you want out loud. Your softness and your ambition can live in the same body." },
    ],
    business: {
      body: [
        "Your brand feels warm, safe and personal, which is pure gold in a world full of cold marketing. People buy from you because they trust you, so lean into your story, your values and your care.",
        "With Cancer rising, Aries rules your career house in whole sign houses, so behind the softness there's a fierce, independent, trailblazing ambition. You're meant to lead in your field, and 2027 is a HUGE career year for you.",
      ],
      fits: ["the founder", "the coach or healer", "the leader in a caring field", "community building", "the warm brand", "family-led business"],
    },
    money: "With Cancer rising, Leo rules your 2nd house of money in whole sign houses, so you earn by being seen, celebrated and creative. Your money grows when you put yourself front and centre. Jupiter is in Leo until the 26th of July 2027, which makes this a VERY lucky money year for you.",
    life: [
      { title: "In love", body: "Capricorn on your 7th house pulls you toward steady, ambitious, reliable partners. You want someone who protects you and builds a future with you, and the lunar eclipse in Capricorn on the 18th of July makes 2027 a turning-point year for partnerships." },
      { title: "In friendship", body: "You're the friend who makes everyone feel at home. Your friends come to you for comfort, home-cooked food and the best advice." },
      { title: "At home + in your body", body: "Libra rules your home in whole sign houses, so your space should be beautiful, balanced and harmonious. Your body loves water, baths and gentle movement." },
    ],
    manifest: {
      body: "A Cancer rising manifests through emotion, intuition and the Moon's cycles. When you follow your feelings and set intentions with the lunar calendar, you flow into what you want. Your softness is your magnetism, so lead with your heart.",
      steps: [
        "Track the Moon's phases and set intentions on every New Moon.",
        "Write how you want to FEEL in your dream life, and let your actions follow that feeling.",
        "Make your home a manifestation space: tidy, beautiful and full of things that represent your future.",
      ],
    },
    year: [
      "2027 is one of your biggest career years ever, babe. Saturn and Neptune sit in Aries, your 10th house of career and reputation, all year. Saturn asks you to build a career you're proud of, take on more responsibility and become known for your work. Neptune adds vision, creativity and a sense of calling.",
      "Jupiter in Leo, your 2nd house of money, until the 26th of July makes the first half of the year sooo good for earning and self-worth, and the total solar eclipse in Leo on the 2nd of August opens a new money chapter. From the 26th of July Jupiter moves into Virgo, your 3rd house of communication, so writing, teaching and content get lucky.",
      "The lunar eclipse in Capricorn on the 18th of July lights up your 7th house of partnership, bringing a turning point in a relationship or business partnership. Your birthday season starts on the 21st of June.",
    ],
    affirmation: "I lead with my heart, I'm allowed to be ambitious, and my softness makes me powerful.",
  },

  venus: {
    line: "you love like home and you love for life.",
    search: "Cancer Venus meaning for women: how you love, your light and shadow in romance, your style, business and money, how you manifest and Cancer Venus 2027.",
    intro: "Your Venus shows how you love, what you find beautiful and how money comes to you, babe. Venus in Cancer loves through care, protection and emotional safety. You want to build a home with someone, you love deeply and loyally, and you attract money through nurturing, home and family.",
    know: [
      { title: "You love by caring", body: "You show love by cooking, comforting and looking after people. That's your love language, and you need someone who receives it." },
      { title: "You need emotional safety", body: "You can't fall in love until you feel safe. A partner who's consistent and gentle is the one who unlocks your heart." },
      { title: "You're sentimental", body: "You keep the love notes, the photos and the ticket stubs. Memories are precious to you." },
      { title: "Your style is soft and romantic", body: "Venus in Cancer loves soft fabrics, vintage pieces, pearls and anything with a story. You dress for comfort and romance." },
    ],
    light: [
      { title: "Deeply devoted", body: "When you love someone, you love them with your whole heart and you stay through the hard times." },
      { title: "Nurturing partner", body: "You make your partner feel cared for, safe and at home. Your love is a soft landing." },
      { title: "Emotionally attuned", body: "You know what your partner needs before they do, and you give it with love." },
      { title: "Romantic", body: "You love dinners at home for two, love letters and anniversaries. Romance is in your bones." },
    ],
    shadow: [
      { title: "Clinginess", body: "Fear of losing someone can make you hold on too tightly or need lots of reassurance.", fix: "Build your own sense of safety first, with friends, routines and self-care, so love becomes a beautiful bonus on top of a life that already holds you." },
      { title: "Passive aggression", body: "Instead of saying you're hurt, you can go quiet, sulk or drop hints.", fix: "Say it directly: \"I felt hurt when you did that.\" You deserve to be heard, so speak up." },
      { title: "Mothering your partner", body: "You can slip into caretaking, which kills the romance and leaves you exhausted.", fix: "Let your partner look after you sometimes. Love is a two-way street." },
    ],
    business: {
      body: [
        "Your Venus makes you brilliant at businesses that nurture people. Food, hospitality, homes, interiors, beauty, family and wellness are perfect for you. Clients feel cared for and keep coming back.",
        "Your brand should feel warm, nostalgic and comforting. Tell stories, share your heart and build a loyal community, because people buy from you because of how you make them feel.",
      ],
      fits: ["food + hospitality", "interiors + home", "family + motherhood", "wellness", "vintage + heritage", "the community brand"],
    },
    money: "Venus in Cancer attracts money through care and home. You're a natural saver who feels richest with a full fridge and a beautiful home. Property, family businesses and anything that nurtures people are great for your money. Your leak is spending on others, so make sure you're receiving too.",
    life: [
      { title: "In love", body: "You need a partner who wants a home, a future and a family with you, whatever family means to you. Loyalty, tenderness and emotional availability are everything." },
      { title: "In friendship", body: "You're the friend who hosts dinners, remembers everyone's struggles and sends care packages. Your friends feel like family." },
      { title: "At home + in your body", body: "Your home is where your Venus shines, so fill it with photos, soft furnishings and beautiful things that hold memories. Baths, cooking and time by water are your pleasures." },
    ],
    manifest: {
      body: "Venus in Cancer manifests through emotion and home. When you feel nurtured and safe, you attract love and abundance. Your home is your manifesting altar, so make it beautiful and full of things that represent the love and money you want.",
      steps: [
        "Create a love or money corner at home with photos, symbols and things that feel like your future.",
        "Write how you want to FEEL in love and with money, and read it before bed.",
        "Nurture yourself the way you'd nurture someone you love, because the universe gives back what you give yourself.",
      ],
    },
    year: [
      "2027 brings your Venus return, babe: Venus moves through Cancer from the 2nd to the 27th of July, your personal new year for love, money and beauty. Romance, home and money all feel softer and easier, so let yourself be spoiled for once.",
      "The New Moon in Cancer on the 3rd of July at 11°57' falls right in the middle of your Venus return, which makes it a beautiful moment to set your love and money intentions. The lunar eclipse in Capricorn on the 18th of July brings a turning point in a relationship, so something commits or something completes.",
      "Saturn in Aries squares Cancer Venuses between about 8° and 28°, asking you to get serious about what you want in love and to stop accepting less than you deserve.",
    ],
    affirmation: "I am loved, I am safe, and I deserve to be cared for as deeply as I care.",
  },
};
