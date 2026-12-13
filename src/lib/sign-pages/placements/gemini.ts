import type { SignPlacements } from "../placement-types";

// 2027 facts (Swiss Ephemeris, US Eastern, 13 Dec 2026): Uranus in Gemini all year, direct at 1°40'
// on the 8th of February and retrograde at 9°57' on the 15th of September. Gemini season from the
// 21st of May, New Moon in Gemini 13°58' on the 4th of June, Venus in Gemini from the 8th of June to
// the 2nd of July, Mercury retrograde from the 10th of June (6°21' Cancer) back into Gemini, direct at
// 27°28' Gemini on the 4th of July, Full Moon in Gemini 21°24' on the 13th of December. Jupiter in Leo
// until the 26th of July, then Virgo. Saturn and Neptune in Aries. Total solar eclipse in Leo on the
// 2nd of August.

export const GEMINI_PLACEMENTS: SignPlacements = {
  sun: {
    line: "two brilliant minds, one gorgeous body.",
    search: "Gemini Sun meaning for women: your light, your shadow, how you are in business, love and money, how you manifest and your Gemini Sun 2027.",
    intro: "Your Sun is the core of you, babe, and yours is ruled by Mercury, the planet of words, ideas and connection. The Gemini Sun woman is here to learn everything, talk to everyone and connect ideas nobody else would think to put together. You're curious, quick and endlessly interesting, and you need a life with enough variety to keep that beautiful brain fed.",
    know: [
      { title: "You're built for variety", body: "One job, one hobby or one version of yourself was never going to be enough. Having lots of interests is how you were designed, and the way you link them together is your genius." },
      { title: "Your mind needs food", body: "Boredom drains you faster than hard work. Feed your brain every day with books, podcasts, conversations and new places, and your mood follows." },
      { title: "Words are your magic", body: "Mercury gives you a gift for language. Writing, speaking, selling and storytelling come naturally, and they're often where your money and your joy meet." },
      { title: "Uranus is in your sign", body: "Uranus moved into Gemini in 2025 and stays until 2032, so your sign is in the middle of a huge reinvention. If you feel like you're becoming someone new, that's exactly what's happening." },
    ],
    light: [
      { title: "Brilliant communicator", body: "You can explain anything, talk to anyone and make a room laugh in under a minute. People leave conversations with you feeling more interesting themselves." },
      { title: "Endlessly curious", body: "You're always learning, which keeps you young, adaptable and fascinating for your whole life." },
      { title: "Quick thinker", body: "You solve problems fast, see angles other people miss and come up with ideas on the spot." },
      { title: "Social butterfly", body: "You know everyone and you love connecting people. Your network is one of your biggest assets." },
    ],
    shadow: [
      { title: "Scattered energy", body: "Too many tabs open, in your browser and your brain, means lots of starts and not enough finishes.", fix: "Pick a main project and two side projects, and write the rest on a someday list. Your variety needs a container." },
      { title: "Overthinking everything", body: "Your fast mind can spiral into anxiety, replaying conversations and imagining every possible outcome.", fix: "Get it out of your head and onto paper, then go for a walk. Your nervous system calms when your body moves." },
      { title: "Staying on the surface", body: "Moving fast can mean avoiding the deeper feelings, keeping things light so you don't have to go there.", fix: "Pick one person and one conversation a week to go deeper with. You're sooo much more than your wit, babe." },
    ],
    business: {
      body: [
        "In business you're the communicator, the connector and the ideas machine. You're brilliant at content, writing, podcasting, teaching, sales and anything that uses your voice. You can pivot faster than anybody, which makes you amazing at spotting trends early.",
        "Where you struggle is the long, slow, repetitive middle. Build a business with variety baked in, like several offers, lots of content formats or a team that handles the routine, so you can stay in the part that lights up your brain.",
      ],
      fits: ["the writer", "the podcaster", "the teacher", "the connector", "content + social", "the multi-hyphenate"],
    },
    money: "Money comes to you through your mind and your mouth: ideas, words, sales and connections. You do best with several income streams, because one source feels boring and risky to you. Your leak is spending on whatever's new and exciting, so set up an automatic savings transfer and let your curiosity play with the rest.",
    life: [
      { title: "In love", body: "You need a partner who's interesting, funny and genuinely your friend. Great conversation is foreplay for you, and someone who keeps learning alongside you keeps you interested for life." },
      { title: "In friendship", body: "You have friends in every corner of your life and you keep them all entertained. You're the one with the best gossip and the funniest voice notes." },
      { title: "At home + in your body", body: "Your home should be full of books, light and spaces to work from. Gemini rules the lungs, arms and hands, so breathwork, walking and writing by hand help you feel grounded." },
    ],
    manifest: {
      body: "A Gemini Sun manifests through words. When you write it, say it and talk about it like it's already happening, you program your mind and create openings through conversation. Your manifestation often arrives through someone you know, so tell people what you want.",
      steps: [
        "Write your goal in the present tense, three different ways, until one of them makes you smile.",
        "Say it out loud to one person this week, because the connection you need is often one conversation away.",
        "Read, listen to or learn from someone who already has it, so your brain believes it's possible.",
      ],
    },
    year: [
      "2027 is a reinvention year for every Gemini, babe. Uranus is in your sign all year, between about 1° and 10° Gemini, bringing sudden changes, wild opportunities and a whole new version of you. If your Sun is in the early degrees, you'll feel it most.",
      "Your birthday season starts on the 21st of May and your New Moon falls at 13°58' Gemini on the 4th of June, with Venus in your sign from the 8th of June to the 2nd of July, which makes early summer gorgeous for love, sales and starting something new. Mercury, your ruler, goes retrograde from the 10th of June to the 4th of July, so re-edit and relaunch rather than starting from scratch.",
      "Jupiter in Leo until the 26th of July grows your 3rd house of communication and content, so write, post, teach and speak, and the total solar eclipse in Leo on the 2nd of August opens a new chapter there too. From the 26th of July Jupiter moves into Virgo, your 4th house of home and family. The Full Moon in Gemini on the 13th of December shows you how much you've changed.",
    ],
    affirmation: "My curiosity is my gift, my words are my magic, and I'm allowed to be all of me.",
  },

  moon: {
    line: "you feel it by talking it through.",
    search: "Gemini Moon meaning for women: your emotional light and shadow, what you need in love, business and money, how you manifest and Gemini Moon 2027.",
    intro: "Your Moon is your emotional body, babe, and a Gemini Moon processes feelings through words. You talk it out, write it down and think it through before you can really feel it. You need mental stimulation to feel safe, and your mood can change as quickly as the conversation, which keeps life very interesting for you and everyone around you.",
    know: [
      { title: "You think your feelings", body: "You often understand an emotion in your head before you feel it in your body. That's how you process, and it's okay to name it before you feel it." },
      { title: "Talking helps you heal", body: "A long voice note, a chat with a friend or journaling clears your emotional system. Silence and isolation can make you spiral." },
      { title: "You need lots of input", body: "Your mood lifts with new places, new people and new ideas. Too much routine can make you feel flat." },
      { title: "Your nervous system is quick", body: "You pick up on everything around you, which can leave you overstimulated. Rest for you means less input as well as less doing." },
    ],
    light: [
      { title: "Emotionally articulate", body: "You can put words to feelings that other people struggle to name, which makes you an amazing friend and partner." },
      { title: "Light and playful", body: "Your humour carries you and everyone around you through hard times. You always find something to laugh about." },
      { title: "Adaptable", body: "You bounce back fast, adjust to change easily and rarely get stuck in one mood for long." },
      { title: "Great listener", body: "You're genuinely curious about how other people feel, and that curiosity makes them feel seen." },
    ],
    shadow: [
      { title: "Intellectualising feelings", body: "You can analyse an emotion so thoroughly you never actually feel it.", fix: "After you've talked it through, put your hand on your chest and ask where you feel it. Let the body catch up with the brain." },
      { title: "Anxious overthinking", body: "Your mind can run away with worst-case scenarios, especially at night.", fix: "Keep a notebook by the bed and do a brain dump before sleep. Get the thoughts out so your mind can rest." },
      { title: "Restless in relationships", body: "When things get too predictable, you can get bored or start looking around.", fix: "Bring the novelty into what you already have: new places, new ideas, new conversations with the same person." },
    ],
    business: {
      body: [
        "Emotionally you need work that keeps your mind busy and lets you talk to people. Anything too repetitive makes you restless and unhappy, so variety, travel and new projects are essential for your wellbeing at work.",
        "You're brilliant at reading people and communicating with them, so you thrive in roles with clients, teams or audiences. Content creation, writing, sales and teaching all feed your emotional need for connection.",
      ],
      fits: ["the communicator", "the content creator", "the teacher or coach", "sales + networking", "the project-based business", "lots of variety"],
    },
    money: "Your spending can follow your mood, especially on books, courses, gadgets and anything new. You earn best when your work feels interesting, so build income through your ideas and your voice. Keep your money organised in simple systems, because complicated budgets make you anxious and you'll avoid them.",
    life: [
      { title: "In love", body: "You need a partner who talks to you, laughs with you and keeps you mentally stimulated. Emotional safety for you means being able to say anything without being judged." },
      { title: "In friendship", body: "You're the friend with a hundred group chats and a story for every occasion. You need friends who can keep up with your thoughts and your plans." },
      { title: "At home + in your body", body: "Your home needs good wifi, good books and a corner for working and thinking. Breathwork and walks are your best emotional reset, and too much screen time can tip you into anxiety." },
    ],
    manifest: {
      body: "A Gemini Moon manifests by talking and writing it into being. The more clearly you can describe what you want, the faster it finds you. Your emotions shift fast, so you manifest best when you lock your intention in writing.",
      steps: [
        "Journal what you want like you're telling your best friend about it, with all the juicy details.",
        "Record a voice note to your future self describing your day once it's real.",
        "Read it or listen back when your mood dips, to reset your mind to the version of you that already has it.",
      ],
    },
    year: [
      "2027 brings a lot of emotional change, babe, because Uranus is moving through Gemini. If your Moon is between about 1° and 10° Gemini, Uranus crosses it this year, bringing sudden shifts in your home life, your feelings and your need for freedom.",
      "The New Moon in Gemini on the 4th of June at 13°58' is your emotional fresh start, with Venus in Gemini from the 8th of June to the 2nd of July making it a sweet, social stretch. Mercury retrograde from the 10th of June to the 4th of July brings old conversations back round, which can be healing.",
      "The Full Moon in Gemini on the 13th of December at 21°24' is a big emotional moment that shows you how much you've grown over the year. Let yourself feel it fully.",
    ],
    affirmation: "I can name my feelings and feel them too. My mind and my heart are friends.",
  },

  rising: {
    line: "you walk in already mid-sentence and fascinating.",
    search: "Gemini rising meaning for women: first impressions, your light and shadow, business, love, money, how you manifest and your Gemini rising 2027 horoscope.",
    intro: "Your rising sign shapes how people meet you, babe, and with Gemini rising people meet curiosity, wit and youthful energy. You look interested, interesting and ready for a chat. Mercury is your chart ruler, so wherever Mercury sits in your chart shows what your whole life is really about.",
    know: [
      { title: "People see you as clever and fun", body: "You come across as quick, chatty and easy to talk to. People open up to you instantly, which is wonderful and can sometimes be a lot." },
      { title: "Mercury runs your chart", body: "Find your Mercury in your chart, because its sign and house tell you how your mind works and where your life is heading." },
      { title: "You look young forever", body: "Gemini rising keeps a youthful face, a quick smile and a playful spirit for life. You're always the one who looks younger than you are." },
      { title: "Sagittarius is your partner sign", body: "Sagittarius sits on your 7th house, so you attract adventurous, honest, big-picture people who expand your world." },
    ],
    light: [
      { title: "Instant chemistry", body: "You can connect with anyone in minutes, which gets you into rooms other people spend years trying to reach." },
      { title: "Witty and charming", body: "Your sense of humour is magnetic, and people remember you as the funny, clever one." },
      { title: "Adaptable", body: "You can read a room and change your energy to suit it, which makes you brilliant in any social situation." },
      { title: "Always learning", body: "Your curiosity shows in how you move through the world, and it keeps your life full of fresh experiences." },
    ],
    shadow: [
      { title: "Seeming flaky", body: "Your quick energy and changing interests can make people think you're unreliable.", fix: "Be selective about what you promise. Fewer commitments, all kept, builds a reputation that matches your talent." },
      { title: "Hiding behind humour", body: "You use wit to deflect, so people don't always see the real feelings underneath.", fix: "Let one person a month see you without the jokes. Real connection lives under the banter." },
      { title: "Nervous energy", body: "Your mind and body can run on adrenaline, leaving you tired and wired.", fix: "Build in daily calm: breathwork, a phone-free walk, or ten minutes of silence. Your best ideas come when your mind gets space." },
    ],
    business: {
      body: [
        "Your personal brand is all about your voice and your ideas. You're brilliant on camera, on podcasts, in writing and anywhere people can hear you think. Your audience loves you because you're relatable, clever and genuinely interesting.",
        "With Gemini rising, Pisces rules your career house in whole sign houses, so behind the chatter there's a dreamy, creative, deeply intuitive career calling. Your work does best when it combines your words with something healing, artistic or spiritual.",
      ],
      fits: ["the podcaster or presenter", "the writer", "creative + spiritual work", "teaching", "social media", "the brand built on your voice"],
    },
    money: "With Gemini rising, Cancer rules your 2nd house of money in whole sign houses, which means your money is emotional and tied to safety. You earn best through work that nurtures people, and you feel richest when your home and family are secure. Save for security first and your bravery with money will grow.",
    life: [
      { title: "In love", body: "Sagittarius on your 7th house pulls you toward adventurous, funny, freedom-loving partners. You need someone who expands your world and treats life like one big adventure with you." },
      { title: "In friendship", body: "You're the social glue of your friendship group, introducing everyone and keeping the conversation alive. Saturn is in your 11th house of friends all year, so 2027 is about quality over quantity." },
      { title: "At home + in your body", body: "Virgo rules your home in whole sign houses, so your space needs to be clean, organised and practical to feel calm. Your nervous system loves walking, breathwork and time away from screens." },
    ],
    manifest: {
      body: "A Gemini rising manifests through conversation and connection. Your opportunities often come through who you know and what you say, so the more you share your dreams, the faster they arrive. Your words create your world.",
      steps: [
        "Write a short bio for the woman you're becoming, and update your profiles to match it.",
        "Tell three people what you're working toward this month. Connections are your fastest route.",
        "Speak about your goals in the present tense every day, in conversation and in your head.",
      ],
    },
    year: [
      "2027 is a total reinvention year for Gemini rising, babe. Uranus is in your 1st house of self all year, between about 1° and 10° Gemini, so your look, your identity and the way you show up are changing fast. If your rising degree is in that range, Uranus crosses it this year, and you might barely recognise yourself by the end of it in the best way.",
      "Saturn and Neptune in Aries sit in your 11th house of friends, community and big goals, asking you to choose your people carefully and commit to one long-term dream. Jupiter in Leo grows your 3rd house of communication until the 26th of July, so content, writing and speaking are hugely lucky, and the total solar eclipse in Leo on the 2nd of August opens a new chapter there.",
      "From the 26th of July Jupiter moves into Virgo, your 4th house of home and family, until August 2028, so the second half of the year is perfect for moving, buying a home or nesting. Your birthday season starts on the 21st of May.",
    ],
    affirmation: "I'm allowed to change, I'm allowed to grow, and every version of me is magic.",
  },

  venus: {
    line: "you fall for a brain before a face.",
    search: "Gemini Venus meaning for women: how you love, your light and shadow in romance, your style, business and money, how you manifest and Gemini Venus 2027.",
    intro: "Your Venus shows how you love, what you find beautiful and how money comes to you, babe. Venus in Gemini loves through conversation, laughter and mental chemistry. You need someone who can keep up with your mind, and you attract money through your ideas, your words and your ability to connect people.",
    know: [
      { title: "Conversation is foreplay", body: "If someone can't hold an interesting conversation, they've lost you. A great mind is the most attractive thing in the world to you." },
      { title: "You need variety in love", body: "Same restaurant, same chat, same routine bores you. You need a partner who keeps life fresh and playful." },
      { title: "You flirt with everyone", body: "Your charm is natural and it doesn't always mean anything. You just love connecting, and that's okay." },
      { title: "Your style is playful", body: "Gemini Venus loves mixing prints, changing up your look and having fun with fashion. You get bored of a uniform." },
    ],
    light: [
      { title: "Fun to be with", body: "You bring laughter, ideas and adventure to every relationship, and life with you is never boring." },
      { title: "Great communicator in love", body: "You can talk through anything, which makes your relationships honest and open." },
      { title: "Youthful romance", body: "You keep love playful and light, flirting with your partner years into the relationship." },
      { title: "Socially magnetic", body: "People are drawn to your charm, and your network brings you love, friendship and money." },
    ],
    shadow: [
      { title: "Commitment wobbles", body: "When love gets serious, you can get restless or start wondering about other options.", fix: "Remember that depth can be exciting too. Commit to exploring someone fully instead of looking for the next new thing." },
      { title: "Mixed signals", body: "Your changing moods and interests can leave partners confused about how you feel.", fix: "Say what you feel, clearly and often. Your words are your gift, so use them in love too." },
      { title: "Keeping it light", body: "You can avoid the deep, vulnerable conversations by keeping everything fun and surface.", fix: "Schedule one real conversation a week where you talk about feelings instead of plans or gossip." },
    ],
    business: {
      body: [
        "Your Venus makes you brilliant at selling through words. Copywriting, content, social media, podcasting and teaching are where your charm turns into money. People buy from you because you make them feel like they're chatting with a friend.",
        "You're perfect for businesses with variety: different products, different audiences, different platforms. Collaborations and partnerships light you up, so co-create, cross-promote and network, babe.",
      ],
      fits: ["copywriting + content", "social media", "teaching + workshops", "the collab queen", "events + networking", "anything with your voice"],
    },
    money: "You attract money through your mind and your connections. You do best with two or more income streams and a business that changes and grows with you. You can spend on impulse when something new catches your eye, so keep a fun-money budget and automate the savings.",
    life: [
      { title: "In love", body: "You need a partner who's your best friend, your favourite person to talk to and someone who's always up for something new. Lots of laughter and deep conversation keep you in love." },
      { title: "In friendship", body: "You're the friend who knows everyone, plans the fun and keeps the group chat alive. You love friendships full of banter and new adventures." },
      { title: "At home + in your body", body: "Your home looks best light, airy and full of books and interesting objects. Your pleasures are conversation, reading, short trips and anything new." },
    ],
    manifest: {
      body: "Venus in Gemini manifests through words and connection. When you write your desires, say them out loud and share them with the right people, love and money find you through conversation. Your network is your manifesting superpower.",
      steps: [
        "Write a love letter or a money letter from your future self, full of details.",
        "Tell your closest friends what you're calling in, because opportunities often arrive through them.",
        "Say yes to the invitation, the event or the new conversation, because the universe sends you blessings through people.",
      ],
    },
    year: [
      "2027 brings your Venus return, babe: Venus moves through Gemini from the 8th of June to the 2nd of July, which is your personal new year for love, money and beauty. Flirting, networking and selling all feel effortless, so put yourself in rooms full of new people.",
      "Uranus is in Gemini all year, between about 1° and 10°. If your Venus sits in those degrees, Uranus crosses it, bringing sudden love, surprise money and a big shake-up in what you value. Exciting, unpredictable and very freeing.",
      "Mercury retrograde from the 10th of June to the 4th of July overlaps your Venus return, so an ex or an old opportunity could come back round. The New Moon in Gemini on the 4th of June at 13°58' is a beautiful time to set your love and money intentions.",
    ],
    affirmation: "I am fascinating, I am wanted, and love and money find me through every conversation.",
  },
};
