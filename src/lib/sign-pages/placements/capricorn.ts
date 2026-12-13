import type { SignPlacements } from "../placement-types";

// 2027 facts (Swiss Ephemeris, US Eastern, 13 Dec 2026): Capricorn season from the 21st of December
// 2026, New Moon in Capricorn 17°18' on the 7th of January, Venus in Capricorn from the 3rd of February
// to the 1st of March, lunar eclipse in Capricorn 25°48' on the 18th of July, Jupiter in Leo until the
// 26th of July then Virgo, Mars and Venus into Capricorn on the 25th of November, New Moon in Capricorn
// 5°50' on the 27th of December. Saturn (Capricorn's ruler) in Aries at about 8° to 28° squares
// Capricorn. Uranus in Gemini, Pluto in Aquarius. Eclipses in Aquarius on the 6th of February and
// 17th of August, total solar eclipse in Leo on the 2nd of August.
//
// Voice: Capricorn enjoys success instead of proving her worth. Dry, ambitious, secretly hilarious.

export const CAPRICORN_PLACEMENTS: SignPlacements = {
  sun: {
    line: "she's building something, and it's going to outlive all of us. 🏔️",
    search: "Capricorn Sun meaning for women: your light, your shadow, how you are in business, love and money, how you manifest and your Capricorn Sun 2027.",
    intro: "Saturn rules your Sun, the planet of structure, ambition and consequences, so you were born forty years old with a five-year plan and a pension. The Capricorn Sun woman builds things that LAST: a career, a reputation, a fortune, a legacy. You've also spent a lot of your life working twice as hard to be taken half as seriously, and proving yourself to people who were never going to be impressed anyway. The big Capricorn glow up is learning to ENJOY the mountain you've already climbed. 🥂",
    know: [
      { title: "You age backwards", body: "Capricorn is the sign that gets younger as she gets older. Life often feels heavy when you're young and lighter, richer and funnier as you succeed. Your best years are always ahead." },
      { title: "Achievement feeds your soul", body: "Goals, progress and respect matter to you deeply. Ticking off a milestone gives you a hit nothing else can match." },
      { title: "You carry everyone's backpack", body: "You're the responsible one, the one everyone leans on. Learning to put some of the weight DOWN is your biggest lesson." },
      { title: "Secretly the funniest person you know", body: "Behind the serious face sits one of the driest, most savage senses of humour in the zodiac. Let more people in on the joke." },
    ],
    light: [
      { title: "Ambition with follow-through", body: "You set big goals and actually hit them. People are in awe of what you can build from nothing." },
      { title: "Does what she says", body: "When you say it'll be done, it's done. People trust you completely." },
      { title: "Plays the long game", body: "You plan years ahead while everyone else is planning lunch." },
      { title: "Timeless class", body: "Your style, your manners and your presence never go out of fashion." },
    ],
    shadow: [
      { title: "All work, zero champagne", body: "You work so hard on the life you're building that you forget to actually live in it.", fix: "Book fun into the calendar like it's a board meeting. Joy is part of success." },
      { title: "Terrified of getting it wrong", body: "The pressure you put on yourself can stop you taking the risk at all.", fix: "Treat mistakes as data. Every successful woman you admire failed loudly first." },
      { title: "Competence as a hiding place", body: "You hide your feelings behind being capable, so nobody sees when you're drowning.", fix: "Let one trusted person see the soft side. You don't have to carry it all alone." },
    ],
    business: {
      body: [
        "You're the CEO, the strategist and the woman who builds something that lasts. Leadership, finance, law, property, management, consulting and businesses designed to scale all suit you. People trust your authority on sight.",
        "Your business thrives on structure, systems and a long-term plan. You're built for the slow climb to the top, and once you're up there, you STAY. Price like the authority you already are.",
      ],
      fits: ["the CEO", "the consultant", "finance + property", "leadership", "the long-term brand", "the authority in your field"],
    },
    money: "Saturn rules your sign, so you're built for long-term wealth. You save, invest and grow money steadily. The leak is under-enjoying it, so make sure some of it goes on things that bring you pure, frivolous joy. The eclipses in Aquarius on the 6th of February and 17th of August land in your 2nd house of money, so big changes to your income are coming in 2027. 💸",
    life: [
      { title: "What she wants in love", body: "A partner who's ambitious, reliable and respects your goals. Someone who builds a life with you and makes you laugh is your forever person." },
      { title: "Small, ancient friend group", body: "Friends you've had for decades. You're the one who gives the best career advice and reviews everyone's contracts." },
      { title: "Strong bones, good skin", body: "Your home should feel classic and timeless. Capricorn rules the bones, knees and skin, so strength training and great skincare are your best friends." },
    ],
    manifest: {
      body: "You manifest through structure and discipline, babe. Set a clear goal, make the plan, work it consistently and nothing can stop you. Patience is your magic, so trust the slow build and enjoy the view on the way up.",
      steps: [
        "Set one clear goal for 2027 with a number AND a deadline on it.",
        "Break it into quarterly, monthly and weekly steps (you'll enjoy this part far too much).",
        "Track the progress and celebrate every milestone with something lovely. 🍾",
      ],
    },
    year: [
      "2027 asks Capricorn to rebuild her foundations. Saturn, your ruling planet, is in Aries all year, squaring Capricorn. If your Sun is between about 8° and 28° Capricorn, Saturn tests your home life, your family and your emotional foundations, so build them strong.",
      "The New Moon in Capricorn on the 7th of January at 17°18' is your fresh start, and Venus in Capricorn from the 3rd of February to the 1st of March is a perfect window to ask for the raise. The lunar eclipse in Capricorn on the 18th of July at 25°48' is a big turning point in your career and the balance between work and home, especially for late-degree Capricorns.",
      "The eclipses in Aquarius on the 6th of February and 17th of August shake up your money. From the 26th of July Jupiter moves into Virgo, your 9th house of travel, study and big opportunities. Mars and Venus move into Capricorn on the 25th of November, and the New Moon in Capricorn on the 27th of December sets up a BIG 2028.",
    ],
    affirmation: "I build what lasts, I enjoy what I build, and I get better every single year.",
  },

  moon: {
    line: "feels safe when she's in control (always).",
    search: "Capricorn Moon meaning for women: your emotional light and shadow, what you need in love, business and money, how you manifest and your Cap Moon 2027.",
    intro: "A Capricorn Moon processes a breakup by reorganising her entire filing system, booking a personal trainer and getting promoted within the quarter. Classic astrology calls the Moon in Capricorn a challenging spot, which really means you learned to be emotionally self-sufficient very, very early, probably while everyone else was still being tucked in. You're strong, steady and terrifyingly capable, and your big emotional plot twist is discovering that being looked after is allowed, and that it feels AMAZING. 🖤",
    know: [
      { title: "You grew up fast", body: "Lots of Capricorn Moons took on responsibility young, the eldest-daughter energy, the one who kept the household running. It made you capable as hell, and it means rest and receiving are skills you're still learning in your thirties." },
      { title: "Productivity is your comfort food", body: "When you're stressed, getting something done makes you feel better, so you clean the oven at midnight. Just make sure it's not the ONLY thing that soothes you." },
      { title: "Feelings are processed in private", body: "You keep emotions locked in the vault until you've sorted them into neat, presentable conclusions. Being seen as weak is your least favourite thing on earth." },
      { title: "Stability is safety", body: "Savings, a plan, a pension and reliable people make your nervous system finally unclench." },
    ],
    light: [
      { title: "Unbreakable in a crisis", body: "You handle hard things with grace, make the phone calls and keep everyone else upright too." },
      { title: "The one people count on", body: "Emotionally and practically, you show up, every time, on time." },
      { title: "Wise beyond her years", body: "You handle emotions with perspective most people take decades of therapy to find." },
      { title: "Protects through provision", body: "You take care of people by building security for them, secretly paying for things nobody knows about." },
    ],
    shadow: [
      { title: "Pushing it all down", body: "You suppress emotions to stay productive, in control and \"fine\", which is a four-letter word in your case.", fix: "Give yourself ten minutes a day to just feel. Feelings make you human, and you're allowed to be one." },
      { title: "Working through the pain", body: "Work becomes a very respectable, very well-paid way to avoid feeling anything at all.", fix: "Notice when you're working to avoid feeling, then take a break and check in with yourself." },
      { title: "The harsh inner boss", body: "Your inner critic expects perfection on a deadline and gives zero performance bonuses.", fix: "Talk to yourself like a proud mentor would. You've achieved sooo much." },
    ],
    business: {
      body: [
        "You need work that builds toward something and gets recognised properly, title, salary and all. Leadership roles and structured environments where your effort counts suit you best, and chaotic startups with no job descriptions make your eye twitch.",
        "You're a natural leader, manager and strategist, steady in high-pressure situations when everyone else is crying in the toilets. Build rest into the plan as seriously as everything else.",
      ],
      fits: ["the leader", "the manager", "the strategist", "finance + business", "structured environments", "long-term projects"],
    },
    money: "Money is emotional safety for you, so savings, a plan and financial control keep you calm. Watch for money anxiety and overworking for security long after you're actually secure, and let yourself enjoy what you've earned, babe, the money's there to be lived in too. 💸",
    life: [
      { title: "Love that shows up", body: "A reliable, mature partner who builds a stable life with you. Safety means knowing they'll always turn up, pay their half and remember the bins." },
      { title: "Solid advice, always there", body: "You show up for your few loyal friends who've been around for years, with spreadsheets if needed." },
      { title: "Structure is soothing", body: "A calm, classic home, strength training, routine and eight hours of sleep keep you emotionally steady." },
    ],
    manifest: {
      body: "You manifest through steady effort. When you feel secure and have a clear plan, consistent action does the rest, like compound interest for your dreams. Patience and discipline are your manifesting magic.",
      steps: [
        "Write one clear, specific goal and the steps to get there.",
        "Take one small action every day, because consistency builds momentum.",
        "Celebrate each milestone, because recognising progress builds emotional safety. 🥂",
      ],
    },
    year: [
      "2027 asks the Capricorn Moon to build emotional foundations. Saturn in Aries squares Capricorn all year, so if your Moon is between about 8° and 28° Capricorn, you'll feel pressure around home, family and emotional security. It's an opportunity to build a home life that genuinely supports you.",
      "The New Moon in Capricorn on the 7th of January at 17°18' is your emotional fresh start, and the lunar eclipse in Capricorn on the 18th of July at 25°48' is a big emotional turning point, especially for late-degree Capricorn Moons.",
      "Mars and Venus move into Capricorn on the 25th of November, and the New Moon in Capricorn on the 27th of December at 5°50' sets up a powerful fresh start for 2028.",
    ],
    affirmation: "I'm allowed to rest, I'm allowed to feel, and I'm safe being cared for.",
  },

  rising: {
    line: "walks in like the boss, because she is the boss.",
    search: "Capricorn rising meaning for women: first impressions, your light and shadow, business, love, money, how you manifest and your Cap rising 2027 horoscope.",
    intro: "Capricorn rising has the bone structure of a woman who's about to fire someone very politely and then go for a lovely lunch. People meet authority, elegance and composure before you've said a word, and they sit up straighter without knowing why. Saturn rules your whole chart, so you were born looking forty and you'll be looking thirty at sixty, which is the best deal in the zodiac. In 2027 Saturn builds out your home and foundations while two eclipses rewrite your money. 🏛️",
    know: [
      { title: "People take you seriously on sight", body: "You come across as mature, capable and in control, and respect arrives before you've opened your mouth, which is very useful in rooms full of men." },
      { title: "Saturn is your chart ruler", body: "You grow into yourself over time. Your 30s and 40s are often your best years, and they just keep getting better, so ignore every \"by 25\" list ever written." },
      { title: "Those cheekbones", body: "Capricorn rising often has striking bone structure and a timeless, elegant look that ages like fine wine in a good cellar." },
      { title: "You fall for nurturers", body: "Cancer sits on your 7th house, so you attract caring, emotional, family-minded partners who soften you and make you soup when you're sick." },
    ],
    light: [
      { title: "Commanding presence", body: "People take you seriously and respect your authority instantly, without you having to raise your voice once." },
      { title: "Timeless elegance", body: "Your style is classic, refined and always exactly right for the room." },
      { title: "Reliable as gravity", body: "People trust you with important things because you always, always deliver." },
      { title: "Calm under fire", body: "You stay composed when everything's on fire, and people feel safe around you." },
    ],
    shadow: [
      { title: "Reads as cold", body: "Your composure can come across as distant or unapproachable, especially to people meeting you in work mode.", fix: "Let your humour and warmth out early. A smile goes a long way." },
      { title: "Carrying the world", body: "You can take on everything and everyone and forget to have any fun at all.", fix: "Schedule play into the week. Laughter is part of success." },
      { title: "Self-critical", body: "You can be very hard on yourself about how you look and perform, like a judge on a show nobody asked you to enter.", fix: "Celebrate your progress every single week, out loud." },
    ],
    business: {
      body: [
        "Your personal brand looks authoritative, professional and trustworthy, the kind of woman people hire for serious money. Clients see the expert, so lean into your experience and your results, and never undersell either.",
        "Libra rules your career house in whole sign houses, so behind the authority sits a love of beauty, partnership and fairness. Your career thrives in design, law, diplomacy and anything elegant.",
      ],
      fits: ["the authority", "the consultant", "design + aesthetics", "law + diplomacy", "the CEO", "the classic brand"],
    },
    money: "Aquarius rules your 2nd house of money in whole sign houses. The eclipses in Aquarius on the 6th of February and 17th of August land right there, and Pluto has been transforming your income since 2024. 2027 is a big turning point for how you earn, so innovative, community-led and tech-savvy income streams are your future, even if they feel a bit wild for a Capricorn. 💸",
    life: [
      { title: "Her soft spot", body: "Cancer on your 7th house pulls you toward nurturing, family-minded partners who help you feel safe enough to finally be vulnerable." },
      { title: "Gets everyone's life together", body: "Your friends respect and rely on you, and you're secretly the funniest one at the table." },
      { title: "Building the home of your dreams", body: "Aries rules your home in whole sign houses, and Saturn and Neptune are there all year, so 2027 is about building, buying or renovating your home. Your body loves strength training and excellent skincare." },
    ],
    manifest: {
      body: "You manifest through discipline and presence. Show up consistently as the woman you're becoming, with clear goals and structured action, and success becomes basically inevitable, like a very elegant tank.",
      steps: [
        "Write your ten-year vision, your one-year goal and your one-month step.",
        "Present yourself like the authority you're becoming: style, content, confidence.",
        "Track progress every week and adjust the strategy as you go. 📈",
      ],
    },
    year: [
      "2027 is a big home and money year for Capricorn rising. Saturn and Neptune sit in Aries, your 4th house of home and family, all year. Saturn asks you to build solid foundations (a home you love, family boundaries, emotional security), and Neptune adds the dream of a beautiful sanctuary.",
      "The eclipses in Aquarius on the 6th of February and 17th of August land in your 2nd house of money, shifting your income. Jupiter in Leo sits in your 8th house of shared money and investments until the 26th of July, then moves into Virgo, your 9th house of travel, study and big opportunities, until August 2028.",
      "The lunar eclipse in Capricorn on the 18th of July lands on your 1st house of self, a turning point in your identity. Mars and Venus move into Capricorn on the 25th of November.",
    ],
    affirmation: "I'm the authority, I build what lasts, and I let myself enjoy the view from the top.",
  },

  venus: {
    line: "loves with a plan, a strategy and a pension.",
    search: "Capricorn Venus meaning for women: how you love, your light and shadow in romance, your style, business and money, how you manifest and Cap Venus 2027.",
    intro: "Venus in Capricorn reads a dating profile like a business proposal, checks the five-year projections and swiftly removes anyone whose bio says \"just seeing where things go\". You love with loyalty, commitment and a long-term plan, and you've got zero patience for men who \"don't believe in labels\" but definitely believe in you paying for brunch. You want a partner who's serious about building a life, you attract money through hard work, strategy and patience, and you're far, FAR more romantic than anyone realises. 💍",
    know: [
      { title: "Built for the long haul", body: "Flings aren't really your thing. You want someone in it for decades, through recessions, renovations and his midlife crisis." },
      { title: "Respect is your love language", body: "You need a partner who respects your ambition, celebrates your promotions and treats you like the queen of the boardroom you are." },
      { title: "Ambition is hot", body: "Goals, drive and a plan are incredibly attractive to you. A man with a vision board and a savings account is basically foreplay." },
      { title: "Tailoring and timelessness", body: "Venus in Capricorn loves classic pieces, beautiful tailoring and quality over quantity, the coat you'll still wear in twenty years." },
    ],
    light: [
      { title: "Committed for life", body: "When you commit, you're in. Your partner can always count on you, rain or shine or tax season." },
      { title: "Builds the dream together", body: "You help your partner achieve their goals and build a life side by side, like a very romantic business merger." },
      { title: "Steady love", body: "You show up consistently, and your love feels as secure as a vault." },
      { title: "Classic elegance", body: "Your style and taste are timeless, refined and lowkey expensive." },
    ],
    shadow: [
      { title: "Heart behind a firewall", body: "You're slow to open up and cautious about showing feelings, which can make you seem colder than you are.", fix: "Let yourself be vulnerable with someone who's proven their loyalty." },
      { title: "Love as a spreadsheet", body: "You focus so much on practical compatibility that you forget the butterflies.", fix: "Schedule romance like you schedule work. Date nights are non-negotiable." },
      { title: "Career first, love later", body: "Ambition can push your relationship down to item twelve on the agenda.", fix: "Make your partner part of your goals and build the dream together." },
    ],
    business: {
      body: [
        "You're brilliant at luxury, finance, property, consulting and classic, timeless brands. Clients come for quality and expertise and stay for decades.",
        "Your brand should look premium, professional and trustworthy. Charge for your expertise, because authority is worth paying for and you've earned every penny of it.",
      ],
      fits: ["luxury + quality", "finance + property", "consulting", "timeless brands", "the premium offer", "the authority"],
    },
    money: "You attract money through hard work, strategy and patience, and you're brilliant at building long-term wealth. The leak is working too hard to enjoy it, so treat yourself to the luxuries you've earned, babe, the spa weekend is a business expense for your soul. 💸",
    life: [
      { title: "Her forever person", body: "Loyal, ambitious and reliable, serious about building a future with you and never, ever vague about it." },
      { title: "Classiest dinner parties", body: "Your friendships last decades and come with excellent career advice and better wine." },
      { title: "Quality pleasures", body: "An elegant, classic home. Your pleasures are fine dining, beautiful tailoring and luxury that lasts." },
    ],
    manifest: {
      body: "You manifest through commitment and strategy. Set clear love and money goals, work toward them consistently, and they arrive on schedule, like a very well-run project. Patience is your magic.",
      steps: [
        "Write your love and money goals with clear, specific details.",
        "Invest in one quality piece that represents the woman you're becoming.",
        "Commit to one consistent action toward your goal every week. 💎",
      ],
    },
    year: [
      "Your Venus return runs from the 3rd of February to the 1st of March, when Venus moves through Capricorn, your personal new year for love, money and beauty. It's the perfect window to ask for the raise, negotiate the deal and treat yourself to something classic.",
      "Mars and Venus move into Capricorn together on the 25th of November, bringing a second wave of magnetism and money energy before your birthday season. The lunar eclipse in Capricorn on the 18th of July brings a turning point in love, especially for late-degree Capricorn Venuses.",
      "Saturn in Aries squares Capricorn all year, asking Capricorn Venuses between about 8° and 28° to get crystal clear on what they really want in love and money.",
    ],
    affirmation: "I build a love that lasts, I deserve the best, and I let myself enjoy it.",
  },
};
