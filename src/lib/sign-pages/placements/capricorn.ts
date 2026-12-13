import type { SignPlacements } from "../placement-types";

// 2027 facts (Swiss Ephemeris, US Eastern, 13 Dec 2026): Capricorn season from the 21st of December
// 2026, New Moon in Capricorn 17°18' on the 7th of January, Venus in Capricorn from the 3rd of February
// to the 1st of March, lunar eclipse in Capricorn 25°48' on the 18th of July, Jupiter in Leo until the
// 26th of July then Virgo, Mars and Venus into Capricorn on the 25th of November, New Moon in Capricorn
// 5°50' on the 27th of December. Saturn (Capricorn's ruler) in Aries at about 8° to 28° squares
// Capricorn. Uranus in Gemini, Pluto in Aquarius. Eclipses in Aquarius on the 6th of February and
// 17th of August, total solar eclipse in Leo on the 2nd of August.

export const CAPRICORN_PLACEMENTS: SignPlacements = {
  sun: {
    line: "she's building something, and it's going to last.",
    search: "Capricorn Sun meaning for women: your light, your shadow, how you are in business, love and money, how you manifest and your Capricorn Sun 2027.",
    intro: "Your Sun is the core of you, babe, and yours is ruled by Saturn, the planet of structure, ambition and real results. The Capricorn Sun woman is here to build something that lasts: a career, a reputation, a fortune and a legacy. You're disciplined, strategic and secretly hilarious, and you get better, richer and more gorgeous with every single year.",
    know: [
      { title: "You age like fine wine", body: "Capricorn is the sign that gets younger as she gets older. Life often feels heavier when you're young and lighter as you succeed." },
      { title: "Achievement feeds your soul", body: "Goals, progress and respect matter to you deeply. Hitting a milestone gives you a feeling nothing else can." },
      { title: "You carry a lot", body: "You're often the responsible one, the one everyone relies on. Learning to put some of it down is your big lesson." },
      { title: "Your humour is a secret weapon", body: "Behind the serious face is one of the driest, funniest minds in the zodiac. Let people see it more." },
    ],
    light: [
      { title: "Ambitious", body: "You set big goals and you achieve them. People are in awe of what you can build." },
      { title: "Reliable", body: "When you say you'll do something, it gets done. People trust you completely." },
      { title: "Strategic", body: "You plan for the long game and you're usually years ahead of everyone else." },
      { title: "Classy", body: "Your style, your manners and your presence are timeless and elegant." },
    ],
    shadow: [
      { title: "All work, no play", body: "You can work so hard that you forget to enjoy the life you're building.", fix: "Schedule fun like it's a business meeting. Joy is part of success, babe." },
      { title: "Fear of failure", body: "The pressure you put on yourself can make you avoid risks or hold back.", fix: "Reframe mistakes as data. Every successful woman you admire failed first." },
      { title: "Emotionally guarded", body: "You can hide your feelings behind competence, so nobody sees when you're struggling.", fix: "Let one trusted person see the soft side. You don't have to carry everything alone." },
    ],
    business: {
      body: [
        "In business you're the CEO, the strategist and the one who builds something that lasts. You're brilliant at leadership, finance, law, property, management, consulting and building businesses that scale. People trust your authority.",
        "Your business thrives on structure, systems and long-term planning. You're built for the slow climb to the top, and once you're there, you stay there. Price like the authority you are, babe.",
      ],
      fits: ["the CEO", "the consultant", "finance + property", "leadership + management", "the long-term brand", "the authority in your field"],
    },
    money: "Saturn rules your sign, so you're built for long-term wealth. You save, invest and build money slowly and steadily. Your leak is under-enjoying it, so make sure some of it goes on things that bring you pure joy. The eclipses in Aquarius on the 6th of February and 17th of August land in your 2nd house of money, so big changes to your income are coming in 2027.",
    life: [
      { title: "In love", body: "You need a partner who's ambitious, reliable and respects your goals. Someone who builds a life with you and makes you laugh is your forever person." },
      { title: "In friendship", body: "You have a small, trusted circle of friends you've known for years. You're the friend who gives the best career advice." },
      { title: "At home + in your body", body: "Your home should feel classic, structured and timeless. Capricorn rules the bones, knees and skin, so strength training and good skincare are your best friends." },
    ],
    manifest: {
      body: "A Capricorn Sun manifests through structure and discipline. When you set a clear goal, make a plan and work it consistently, nothing can stop you. Your patience is your magic, so trust the slow build.",
      steps: [
        "Set one clear goal for 2027 with a number AND a deadline on it.",
        "Break it into quarterly, monthly and weekly steps.",
        "Track your progress and celebrate every milestone, because Capricorn manifests through results.",
      ],
    },
    year: [
      "2027 asks Capricorn to rebuild her foundations, babe. Saturn, your ruling planet, is in Aries all year, squaring Capricorn. If your Sun is between about 8° and 28° Capricorn, Saturn tests your home life, your family and your emotional foundations, so build them strong.",
      "The New Moon in Capricorn on the 7th of January at 17°18' is your fresh start for the year, and Venus in Capricorn from the 3rd of February to the 1st of March is a beautiful window to ask for the raise. The lunar eclipse in Capricorn on the 18th of July at 25°48' is a big turning point in your career and the balance between work and home, especially for late-degree Capricorns.",
      "The eclipses in Aquarius on the 6th of February and 17th of August shake up your money. From the 26th of July Jupiter moves into Virgo, your 9th house of travel, study and big opportunities, until August 2028. Mars and Venus move into Capricorn on the 25th of November, and the New Moon in Capricorn on the 27th of December sets up a BIG 2028.",
    ],
    affirmation: "I build what lasts, I enjoy what I build, and I get better every single year.",
  },

  moon: {
    line: "you feel safe when you're in control.",
    search: "Capricorn Moon meaning for women: your emotional light and shadow, what you need in love, business and money, how you manifest and your Cap Moon 2027.",
    intro: "Your Moon is your emotional body, babe, and a Capricorn Moon feels safest when life is structured, stable and under control. Classic astrology calls the Moon in Capricorn a challenging spot, which really means you learned to be emotionally self-sufficient early. You're strong, steady and capable, and you're learning that being looked after is allowed too.",
    know: [
      { title: "You grew up fast", body: "Many Capricorn Moons had to take on responsibility young. That made you capable, and it also means you're learning to rest and receive." },
      { title: "Achievement soothes you", body: "When you're stressed, getting something done makes you feel better. Productivity is your comfort." },
      { title: "You feel in private", body: "You keep your emotions to yourself until you've processed them. You don't like being seen as weak." },
      { title: "Stability is your safety", body: "Financial security, a clear plan and reliable people make you feel emotionally safe." },
    ],
    light: [
      { title: "Emotionally strong", body: "You stay steady in a crisis and handle hard things with grace." },
      { title: "Reliable", body: "People know they can count on you, emotionally and practically." },
      { title: "Mature", body: "You handle emotions with wisdom and perspective beyond your years." },
      { title: "Protective", body: "You take care of the people you love by building security for them." },
    ],
    shadow: [
      { title: "Suppressing feelings", body: "You can push emotions down to stay productive and in control.", fix: "Give yourself permission to feel, even for ten minutes a day. Feelings don't make you weak." },
      { title: "Workaholism", body: "Work can become your way of avoiding emotions.", fix: "Notice when you're working to avoid feeling, and take a break to check in with yourself." },
      { title: "Hard on yourself", body: "Your inner critic can be harsh and demanding.", fix: "Speak to yourself like a proud mentor would. You've achieved sooo much." },
    ],
    business: {
      body: [
        "Emotionally you need work that feels meaningful and builds toward something. You thrive in leadership roles and structured environments where your effort is recognised.",
        "You're a natural leader, manager and strategist. Your emotional steadiness makes you brilliant in high-pressure situations, just make sure you rest too.",
      ],
      fits: ["the leader", "the manager", "the strategist", "finance + business", "structured environments", "long-term projects"],
    },
    money: "Money is emotional safety for you. You feel calmest when you have savings, a plan and financial control. Watch for money anxiety and over-working for security, and let yourself enjoy what you've earned.",
    life: [
      { title: "In love", body: "You need a partner who's reliable, mature and builds a stable life with you. Emotional safety means knowing they'll always show up." },
      { title: "In friendship", body: "You're the friend who gives solid advice and always shows up. You have a few loyal friends who've been there for years." },
      { title: "At home + in your body", body: "Your home should feel structured, calm and classic. Strength training, routine and good sleep help you feel emotionally stable." },
    ],
    manifest: {
      body: "A Capricorn Moon manifests through steady effort. When you feel secure and have a clear plan, you attract what you want through consistent action. Your patience and discipline are your manifesting magic.",
      steps: [
        "Write a clear, specific goal and the steps to get there.",
        "Take one small action every day, consistency builds momentum.",
        "Celebrate each milestone, because recognising your progress builds emotional safety.",
      ],
    },
    year: [
      "2027 asks the Capricorn Moon to build emotional foundations, babe. Saturn in Aries squares Capricorn all year, so if your Moon is between about 8° and 28° Capricorn, you'll feel pressure around home, family and emotional security. It's an opportunity to build a home life that genuinely supports you.",
      "The New Moon in Capricorn on the 7th of January at 17°18' is your emotional fresh start, and the lunar eclipse in Capricorn on the 18th of July at 25°48' is a big emotional turning point, especially for late-degree Capricorn Moons.",
      "Mars and Venus move into Capricorn on the 25th of November, and the New Moon in Capricorn on the 27th of December at 5°50' sets up a powerful emotional fresh start for 2028.",
    ],
    affirmation: "I am allowed to rest, I am allowed to feel, and I am safe being cared for.",
  },

  rising: {
    line: "you walk in like the boss, because you are.",
    search: "Capricorn rising meaning for women: first impressions, your light and shadow, business, love, money, how you manifest and your Cap rising 2027 horoscope.",
    intro: "Your rising sign shapes how people meet you, babe, and with Capricorn rising people meet authority, elegance and composure. You look capable, classy and like you mean business. Saturn is your chart ruler, so wherever Saturn sits in your chart shows where your life's real work lives, and in 2027 Saturn is in your 4th house of home.",
    know: [
      { title: "People see you as serious", body: "You come across as mature, capable and in control. People respect you instantly." },
      { title: "Saturn runs your chart", body: "Saturn is your chart ruler, so you grow into yourself with time. Your 30s and 40s are often your best years." },
      { title: "Your bone structure is iconic", body: "Capricorn rising often has striking cheekbones, a strong jaw and a timeless, elegant look." },
      { title: "Cancer is your partner sign", body: "Cancer sits on your 7th house, so you attract nurturing, emotional, caring partners who soften you." },
    ],
    light: [
      { title: "Commanding presence", body: "People take you seriously and respect your authority." },
      { title: "Timeless elegance", body: "Your style is classic, refined and always appropriate." },
      { title: "Reliable", body: "People trust you with important things because you always deliver." },
      { title: "Composed", body: "You stay calm under pressure, and people feel safe around you." },
    ],
    shadow: [
      { title: "Seeming cold", body: "Your composure can come across as distant or unapproachable.", fix: "Let your humour and warmth show early. A smile goes a long way." },
      { title: "Too serious", body: "You can carry the weight of the world and forget to have fun.", fix: "Schedule play into your week. Laughter is part of success." },
      { title: "Self-critical", body: "You can be very hard on yourself about how you look and perform.", fix: "Celebrate your progress every single week." },
    ],
    business: {
      body: [
        "Your personal brand looks authoritative, professional and trustworthy. Clients see you as the expert, so lean into your experience and your results.",
        "With Capricorn rising, Libra rules your career house in whole sign houses, so behind the authority sits a love of beauty, partnership and fairness. Your career thrives in design, law, diplomacy and anything elegant.",
      ],
      fits: ["the authority", "the consultant", "design + aesthetics", "law + diplomacy", "the CEO", "the classic brand"],
    },
    money: "With Capricorn rising, Aquarius rules your 2nd house of money in whole sign houses. The eclipses in Aquarius on the 6th of February and 17th of August land right there, and Pluto has been transforming your income since 2024. 2027 is a big turning point for how you earn, so innovative, community-led and tech-savvy income streams are your future.",
    life: [
      { title: "In love", body: "Cancer on your 7th house pulls you toward nurturing, emotional, family-minded partners. They help you soften and feel safe enough to be vulnerable." },
      { title: "In friendship", body: "You're the friend who gives solid advice and helps everyone get their life together. Your friends respect and rely on you." },
      { title: "At home + in your body", body: "Aries rules your home in whole sign houses, and Saturn and Neptune are there all year, so 2027 is about building, buying or renovating your home. Your body loves strength training and good skincare." },
    ],
    manifest: {
      body: "A Capricorn rising manifests through discipline and presence. When you show up consistently as the woman you're becoming, with clear goals and structured action, success is inevitable. Your consistency is your magic.",
      steps: [
        "Write your ten-year vision, then your one-year goal and your one-month step.",
        "Present yourself like the authority you're becoming, in your style, your content and your confidence.",
        "Track your progress every week and adjust your strategy as you go.",
      ],
    },
    year: [
      "2027 is a big home and money year for Capricorn rising, babe. Saturn and Neptune sit in Aries, your 4th house of home and family, all year. Saturn asks you to build solid foundations, a home you love, family boundaries and emotional security, and Neptune adds dreams of a beautiful sanctuary.",
      "The eclipses in Aquarius on the 6th of February and 17th of August land in your 2nd house of money, so your income goes through a big shift. Jupiter in Leo sits in your 8th house of shared money and investments until the 26th of July, then moves into Virgo, your 9th house of travel, study and big opportunities, until August 2028.",
      "The lunar eclipse in Capricorn on the 18th of July lands on your 1st house of self, a turning point in your identity. Capricorn season started on the 21st of December 2026, and Mars and Venus move into Capricorn on the 25th of November.",
    ],
    affirmation: "I am the authority, I build what lasts, and I let myself enjoy the view from the top.",
  },

  venus: {
    line: "you love with a plan and a long-term strategy.",
    search: "Capricorn Venus meaning for women: how you love, your light and shadow in romance, your style, business and money, how you manifest and Cap Venus 2027.",
    intro: "Your Venus shows how you love, what you find beautiful and how money comes to you, babe. Venus in Capricorn loves with loyalty, commitment and a long-term plan. You want a partner who's serious about building a life with you, and you attract money through hard work, strategy and patience.",
    know: [
      { title: "You love for the long term", body: "Flings aren't really your thing. You want a partner who's in it for the long haul." },
      { title: "Respect is your love language", body: "You need a partner who respects your ambitions and treats you like the queen you are." },
      { title: "You're attracted to ambition", body: "Someone with goals, drive and a plan is incredibly attractive to you." },
      { title: "Your style is classic", body: "Venus in Capricorn loves timeless pieces, tailoring, neutral colours and quality over quantity." },
    ],
    light: [
      { title: "Loyal and committed", body: "When you commit, you're in it for life. Your partner can always count on you." },
      { title: "Supportive", body: "You help your partner achieve their goals and build a life together." },
      { title: "Reliable", body: "You show up consistently, and your love is steady and secure." },
      { title: "Elegant", body: "Your style and taste are timeless, classy and refined." },
    ],
    shadow: [
      { title: "Guarded heart", body: "You can be slow to open up and cautious about showing your feelings.", fix: "Let yourself be vulnerable with someone who's proven their loyalty. Love needs openness." },
      { title: "Love as a transaction", body: "You can focus so much on practical compatibility that you forget about romance.", fix: "Schedule romance like you schedule work. Date nights matter." },
      { title: "Work over love", body: "Your ambition can mean putting your career before your relationship.", fix: "Make your partner part of your goals. Build the dream together." },
    ],
    business: {
      body: [
        "Your Venus makes you brilliant at luxury, finance, property, consulting and classic, timeless brands. You attract clients who value quality and expertise.",
        "Your brand should look premium, professional and trustworthy. Charge for your expertise, babe, because quality and authority are worth paying for.",
      ],
      fits: ["luxury + quality", "finance + property", "consulting", "timeless brands", "the premium offer", "the authority"],
    },
    money: "Venus in Capricorn attracts money through hard work, strategy and patience. You're brilliant at building long-term wealth. Your leak is working too hard to enjoy it, so make sure you treat yourself to the luxuries you've earned.",
    life: [
      { title: "In love", body: "You need a loyal, ambitious, reliable partner who's serious about building a future with you." },
      { title: "In friendship", body: "You're the friend with the best career advice and the classiest dinner parties. Your friendships last decades." },
      { title: "At home + in your body", body: "Your home should feel elegant, classic and timeless. Your pleasures are quality: fine dining, good tailoring and luxury that lasts." },
    ],
    manifest: {
      body: "Venus in Capricorn manifests through commitment and strategy. When you set clear goals for love and money and work toward them consistently, you attract what you want. Your patience is your magic.",
      steps: [
        "Write your love and money goals with clear, specific details.",
        "Invest in one quality piece that represents the woman you're becoming.",
        "Commit to one consistent action toward your goal every week.",
      ],
    },
    year: [
      "2027 brings your Venus return, babe: Venus moves through Capricorn from the 3rd of February to the 1st of March, your personal new year for love, money and beauty. It's a great window to ask for the raise, negotiate the deal and treat yourself to something classic.",
      "Mars and Venus move into Capricorn together on the 25th of November, bringing a second wave of magnetism and money energy right before your birthday season. The lunar eclipse in Capricorn on the 18th of July brings a turning point in love, especially for late-degree Capricorn Venuses.",
      "Saturn in Aries squares Capricorn all year, asking Capricorn Venuses between about 8° and 28° to get clear on what they really want in love and money.",
    ],
    affirmation: "I build a love that lasts, I deserve the best, and I let myself enjoy it.",
  },
};
