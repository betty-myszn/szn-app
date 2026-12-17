// The blog content store. Posts live here as typed data rather than as MDX files for the same
// reason the season pages do: everything stays type-checked, the build stays static, and a missing
// description or a broken category is a compile error rather than a page that quietly ships without
// a meta tag. Voice rules as everywhere else: cosmic coach, British spellings, no em dashes, and no
// rhetorical questions in the prose (real questions belong in the FAQ blocks, where they get a "?").
//
// SEO shape of each post: one primary query in the title, the same intent answered in the first
// paragraph (so the answer is above the fold for a featured snippet), then sections that cover the
// related long-tail, then FAQs that feed FAQPage structured data.

export interface BlogSection {
  heading: string;
  body: string[];
  /** Optional sub-entries rendered as h3s, e.g. one per zodiac sign inside a single section. Keeps
   *  a long reference list semantically nested under its h2 rather than flattening 12 more h2s
   *  into the page. */
  items?: { name: string; body: string }[];
}

export interface BlogFaq {
  question: string;
  answer: string;
}

// A contextual call to action, rendered inside the article rather than only at the bottom. Matched
// to what the post is actually about: a birth chart explainer sends you to calculate one, a piece
// about working with a season sends you into the membership. A generic footer CTA converts far
// worse than one that answers the question the reader is holding at that exact moment.
export interface BlogCta {
  heading: string;
  body: string;
  label: string;
  href: string;
}

export interface BlogImage {
  /** Path under /public. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

// The closing band's copy. Posts without one get the default free chart pitch.
export interface BlogClosing {
  heading: string;
  /** Tail of the heading, rendered in pink. */
  pink: string;
  body: string;
  label: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  /** H1 on the page. Written for a human. */
  title: string;
  /** <title> tag. Written for the search result, so it can differ from the H1. */
  metaTitle: string;
  description: string;
  category: CategorySlug;
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
  /** Exact moment a post written ahead goes public, e.g. a season guide set to the Sun's ingress.
   *  Until then it is missing from every list, the sitemap and its own URL (which 404s). Posts
   *  without one are public from publishedAt. */
  goLiveAt?: string;
  readingMinutes: number;
  /** One-line hook used on the hub and category pages. */
  excerpt: string;
  /** Answers the title's question immediately, for snippet eligibility. */
  intro: string[];
  sections: BlogSection[];
  /** Contextual CTA, rendered part-way through the article. */
  cta: BlogCta;
  faqs: BlogFaq[];
  /** Slugs of related posts, rendered as internal links. Internal linking is the whole game. */
  related: string[];
  /** Art beside the H1. Season posts reuse the season's dashboard hero so the two feel like one world. */
  heroImage?: BlogImage;
  /** 1200x630 share card. Falls back to the site card, which says nothing about the post. */
  ogImage?: BlogImage;
  /** Workshop ids from lib/workshops.ts, rendered as cards after the last section so the dates and
   *  titles come from the same schedule as /events rather than being retyped here. */
  workshops?: string[];
  closing?: BlogClosing;
}

export type CategorySlug =
  | "birth-chart"
  | "zodiac-signs"
  | "love"
  | "career-money"
  | "moon-transits";

export interface BlogCategory {
  slug: CategorySlug;
  name: string;
  /** H1 and nav label. */
  title: string;
  metaTitle: string;
  description: string;
  /** Intro paragraph on the category page, so it is not a bare list of links. */
  intro: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: "birth-chart",
    name: "Birth Chart Basics",
    title: "Birth Chart Basics",
    metaTitle: "Birth Chart Basics: How to Read Your Natal Chart",
    description:
      "Plain-English guides to reading your natal chart. What the planets, houses and angles actually mean, and how to make sense of your own.",
    intro:
      "Your birth chart is a map of the sky at the exact moment you were born, and it is the foundation everything else here is built on. These guides start from zero, no jargon assumed, and take you through what each part of the chart actually describes about your life.",
  },
  {
    slug: "zodiac-signs",
    name: "Zodiac Signs",
    title: "Zodiac Signs",
    metaTitle: "Zodiac Signs & Seasons Explained: Traits, Dates & Meanings",
    description:
      "What each zodiac sign actually means, beyond the horoscope stereotypes, plus season-by-season guides to what the sky is asking of you while the Sun moves through each one.",
    intro:
      "A sign is a flavour, not a personality test. These guides cover what each one is genuinely trying to do, why the same sign looks different in two people, and what each zodiac season is asking of all of us while the Sun moves through it.",
  },
  {
    slug: "love",
    name: "Love & Relationships",
    title: "Love & Relationships",
    metaTitle: "Astrology and Love: Venus, Compatibility & Relationships",
    description:
      "Venus signs, attraction patterns, compatibility done properly, and what your chart says about how you love and what you actually need.",
    intro:
      "Compatibility is more interesting than sun sign matching, and considerably more useful. These guides look at the placements that genuinely describe how you love, what you need to feel secure, and the patterns you keep repeating.",
  },
  {
    slug: "career-money",
    name: "Career & Money",
    title: "Career & Money",
    metaTitle: "Astrology for Career and Money: Midheaven, 2nd House & Purpose",
    description:
      "The placements that describe your work, your earning patterns and what you are here to be known for. Midheaven, second house, tenth house and north node.",
    intro:
      "Your chart will not tell you which job to take, and anyone claiming otherwise is guessing. What it does describe well is the conditions you work best under, the way money tends to move for you, and what you want to be known for.",
  },
  {
    slug: "moon-transits",
    name: "Moon & Transits",
    title: "Moon & Transits",
    metaTitle: "Moon Phases and Transits: What They Mean and How to Work With Them",
    description:
      "New moons, full moons, eclipses, retrogrades and nodal shifts. What is actually happening in the sky and what it means for how you plan.",
    intro:
      "Transits are the sky moving over your birth chart, and they are the reason astrology feels like timing rather than personality. These guides explain what each event is and, more importantly, what it is genuinely useful for.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  // Three long-form SEO posts expanded from Betty's Substack (Dec 2026). Each one upsells Rich B*tch
  // Rising with the facts from /rich-btch-rising only: opens Monday 11 Jan 2027, $333 a month, a group
  // call + a private 1:1 with Betty + the full MY SZN platform every month. Post 3 also points to the
  // 2027 session (/baddie-season-2027, $333 until 31 Dec 2026, normally $555) and the 2027
  // Manifestation Brunch pages (/baddie-coven/la, /baddie-coven/nyc, $88).
  {
    slug: "money-manifestation-7-hills",
    title: "Money Manifestation: 7 Hills I Will DIE On as a Money Manifestation Coach",
    metaTitle: "Money Manifestation: 7 Truths From a Money Coach",
    description:
      "Money manifestation for women who want to be RICH: 7 hills I will die on, from your 2nd house astrology and money spells to receiving and raising your prices.",
    category: "career-money",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 14,
    excerpt:
      "The seven money manifestation hills I will die on in a fur coat with champagne in one hand and an invoice in the other, from your money map of a birth chart to banning “oh you didn't have to”.",
    heroImage: {
      src: "/coven/baddie-money-pink.jpg",
      alt: "A baddie in a pink blazer surrounded by gold glitter dollar signs",
      width: 744,
      height: 726,
    },
    intro: [
      "Money manifestation is the practice of getting your beliefs, your energy, your astrology and your real-life money moves all pointing at the SAME big number, sooo that wanting money, charging for your work and receiving it start to feel completely normal in your body. I've spent years teaching women money, manifestation and astrology, and there are seven things I will NEVER stop saying, however many men in my comments tell me to calm down, be realistic or focus on gratitude instead.",
      "These are my hills, babeeee, and I will happily die on every single one of them in a fur coat, with a glass of champagne in one hand and an invoice in the other. 💸",
      "Fair warning: some of this might make you squirm. That squirm tends to mark the exact spot where you were taught to stay small, and we're about to go poking at it with a very pink, very sparkllllly stick.",
    ],
    sections: [
      {
        heading: "Why money manifestation feels sooo hard for women",
        body: [
          "Before the hills, let's talk about where your money mindset came from, because it was installed long before you ever saw a bank statement. Little girls get praised for sharing, for being modest, for being easy and for never making a fuss, while little boys get praised for winning. By the time we're grown, plenty of us can negotiate a brilliant deal for a friend and then freeze completely when it's our own rate on the table.",
          "Add generations of women who couldn't even get a credit card in their own name in the US until 1974, a culture that calls ambitious women cold and a whole beauty industry that profits from you feeling permanently unfinished, and you get a money mindset for women that was built on apology. Undercharging, over-giving, refusing help and feeling weirdly guilty about wanting nice things all grew from that same root.",
          "Money manifestation goes straight to the root. Your astrology shows how money is built to move through your life, the energy work clears out the guilt and the fear, and the real-life money moves (the price rise, the invoice, the yes to help) give your nervous system proof that MORE is safe. Here are the seven hills that hold the whole thing up, babe.",
        ],
      },
      {
        heading: "Hill 1: Wanting to be filthy rich is HOLY",
        body: [
          "From the moment we were little girls we were handed a very specific script about money. Good girls are modest, good girls are grateful for what they have, good girls don't talk about numbers and they definitely don't admit out loud that they want to be RICH, because that would make them shallow, selfish, unspiritual or, worst of all, “too much”.",
          "Babe, that script was written for somebody else's benefit. A woman with her own money can leave the relationship, start the business, move countries, fund her healing, look after her mother and say no to anything that feels wrong, which is exactly why the world has worked so hard to make her feel guilty for wanting it.",
          "Wanting to be rich means wanting freedom, safety, pleasure, beauty and choice. I genuinely can't think of anything more sacred than a fully resourced woman living the life she came here to live, and every dollar she holds gives her one more option and one less person she has to please.",
          "Your desire for more is written all over your birth chart, too. Venus shows what you find delicious, Jupiter shows where you're built to expand and your 2nd house shows what makes you feel safe and valued. When a Leo Venus wants to live lavishly or a Sagittarius Jupiter wants the first-class seat to Lisbon, that's her chart doing exactly what it was designed to do.",
          "Your homework: write the number. The real one, the one that makes your stomach flip, written in full with every single zero. Say it to your mirror, then to one friend you trust, then at the next family dinner between the main and the pudding, and if it makes Uncle Gary choke on his mashed potatoes, you're on exactly the right track. 💅",
        ],
      },
      {
        heading: "Hill 2: Your birth chart is a money map, sooo use it",
        body: [
          "The internet is full of money advice, and a huge amount of it was written by men in quarter-zips who think waking up at 4am and cutting out lattes counts as a personality. Their advice might work for them. It was built for their chart, their nervous system and their life, and you've been trying to squeeze yourself into it ever since.",
          "Your birth chart shows the way money wants to move through YOUR life, which is why astrology for money is one of my favourite things on earth to teach. Four placements do most of the talking.",
        ],
        items: [
          {
            name: "Venus: what you attract with ease",
            body: "Venus shows what you value, what you find beautiful and how you magnetise people and opportunities. It's the planet of attraction, so it describes the kind of money that comes to you through pleasure, charm and being exactly yourself.",
          },
          {
            name: "Jupiter: where your luck lives",
            body: "Jupiter shows where luck, growth and expansion are most eager to find you. Wherever it sits is where life tends to say YES, generously and repeatedly, sooo that's the area you push hardest on.",
          },
          {
            name: "Your 2nd house: how you earn and hold money",
            body: "Your 2nd house shows how you earn, how you spend and how you hold on to what comes in. The sign on it and any planets inside it describe your relationship with security and self-worth, which is why 2nd house astrology is where I'd start any money reading.",
          },
          {
            name: "Your Midheaven: what you're paid to be known for",
            body: "Your Midheaven shows the work you're here to be known (and paid) for. It's the public face of your money, the thing people happily hand over their card for once they see you doing it.",
          },
        ],
      },
      {
        heading: "How to read your money map (with examples)",
        body: [
          "Once you know those four placements, you stop wondering why the “proven system” made you miserable and start building a money life that feels like you. A Taurus Venus needs pleasure and slowness to receive, so the frantic launch model will drain her dry. A Sagittarius Jupiter tends to get richer every time she says yes to adventure, travel or teaching.",
          "A Scorpio 2nd house makes her money through depth, intimacy and transformation, so she'll feel flat forever if she tries to sell something shallow. A Gemini Midheaven might get paid to talk, write and connect ideas, and a Capricorn Midheaven tends to build slow, serious, long-lasting money with her name on it.",
          "Pull up [your free birth chart](/chart), find those four placements and write them on a Post-it stuck to your laptop. If you want the whole pattern read for you, the [Money Blueprint](/money-blueprint) goes deep on your money placements, and the [guide to the 12 houses](/blog/12-houses-in-astrology) explains exactly what each house rules. Put his map down, babe, anddddd pick up yours. 🪐",
        ],
      },
      {
        heading: "Hill 3: Raise your prices BEFORE you're ready",
        body: [
          "Babe, you will never feel ready. You'll never wake up one morning glowing with total certainty that you're finally worthy of charging double, so we're doing it before the confidence arrives.",
          "Women are trained to undercharge from the very first job, the very first babysitting gig, the very first time someone asked how much and we said a number and then immediately apologised for it. We discount before anyone asks. We throw in extras for free, and we explain our prices in three paragraphs as if we're on trial.",
          "Raising your prices before you feel ready is one of the fastest money manifestation moves there is, because it changes your real numbers and your self-worth in the same moment. You'll type the new number with one eye closed, your heart will pound and you'll be very tempted to add a little “but I can be flexible!!” at the end. Delete it, send the number on its own and let it sit there being gorgeous.",
          "Astrologically, look at Saturn. Saturn is the planet of self-respect and long-term worth, and wherever it sits in your chart is where you're asked to take yourself seriously. Saturn in or ruling your 2nd house can make pricing feel heavy for years, and the reward for facing it is money that LASTS.",
          "Pick one offer and add 20%, or double it if your gut just screamed yesss. Change it on your website today, quote it to the next new enquiry and give existing clients a date when the change kicks in. The confidence shows up after the first person says yes, and once you've been paid at your new level even once, your nervous system has proof that's worth more than a hundred affirmations. 🫠",
        ],
      },
      {
        heading: "Hill 4: “Oh you didn't have to” is BANNED",
        body: [
          "Receiving is a skill, and sooo many of us were trained out of it from birth. Someone compliments our dress and we tell them it was on sale. Someone offers to pay and we fight them for the bill like our lives depend on it, and someone offers help and we say “oh no, I'm fine!!” while we're drowning.",
          "That reflex is people-pleasing wearing a very convincing costume of politeness, and it's blocking your money, my love. Good girls were taught to be the giver, the helper and the one who needs nothing, because a girl with no needs is extremely convenient for everybody around her.",
          "When he offers to pay, the answer is yes. When a client wants to pay upfront, the answer is yes, and here's my Venmo. When a friend wants to treat you, you say thank you, you mean it and you stop there, with no mini speech about how she shouldn't have.",
          "Your Moon shows what makes you feel safe enough to receive, and Venus shows how you take in pleasure, love and money. A Virgo Moon might feel she has to earn everything twice before she accepts it, and a Capricorn Venus might only trust money she's worked herself into the ground for. Knowing your placements helps you spot the exact flavour of your refusal so you can catch it mid-sentence.",
          "Everrrrry time you refuse a gift, the universe takes notes and sends LESS. Practise on the small things for seven days: the coffee, the compliment, the free upgrade, the help with your bags. Say “thank you, I love that” and nothing else, then notice what turns up once you stop pushing it away. 💗",
        ],
      },
      {
        heading: "Hill 5: Money spells are a business strategy 🔮",
        body: [
          "I know, I know. Somewhere a man in a finance subreddit just felt a disturbance in the force.",
          "Women have been doing money magic for as long as there has been money, and women with rituals have historically made a lot of powerful men very nervous. Let them be nervous. Money spells work as a business strategy because ritual is focus: when you write your number every New Moon you know your number, and when you tend a money altar you look your money in the eye every single day.",
          "When you whisper your intention into a bay leaf, you've decided what you want so clearly that you'll recognise the opportunity the second it arrives. Here are four of my favourite money spells to start with.",
        ],
        items: [
          {
            name: "Cinnamon on the 1st of the month",
            body: "Blow a pinch of ground cinnamon across the threshold of your home on the 1st of every month while you say your monthly number out loud, inviting money to come in and make itself comfortable.",
          },
          {
            name: "A bay leaf in your wallet",
            body: "Write your monthly number on a dried bay leaf in gold pen and tuck it behind your cards, then swap it for a fresh one each New Moon (and a bigger number when you hit it).",
          },
          {
            name: "New Moon invoices",
            body: "On every New Moon, script your invoices by hand for the month ahead with the exact amounts you're calling in, the client names you'd love and a big “PAID” written across each one.",
          },
          {
            name: "A money altar",
            body: "A small space with a citrine, a green aventurine, some real cash and a photo of the life you're building, which you visit for two minutes every morning to check in with your number and your plan.",
          },
        ],
      },
      {
        heading: "When to do your money spells",
        body: [
          "Time your money magic with the Moon and with Venus. The New Moon is for planting the number, the Full Moon is for gratitude and releasing whatever's in the way, and Friday is Venus's day, the planet of money and pleasure, which makes it a gorgeous day for a weekly money date with yourself.",
          "Your chart shapes your spells too. Earth placements like a Taurus Venus or a Taurus Jupiter tend to love slow, sensual rituals with oils, flowers and real cash in their hands, air placements often love writing scripts and speaking affirmations out loud, and water placements tend to go deepest with baths, tears and full-body visualisation.",
          "Every rich witch I know has a money altar AND a Stripe account. The ritual is where she claims the money and the follow-up email is where she collects it, so do both, every single month.",
        ],
      },
      {
        heading: "Hill 6: Practise being rich RIGHT NOW",
        body: [
          "There's a version of you who already has the money. She has a different posture, she answers emails differently, she doesn't flinch when she checks her bank balance and she definitely doesn't save the good perfume for a special occasion that never comes.",
          "Your job is to rehearse her today, with whatever you already own. Wear the good perfume to the grocery store, drink your sparkling water out of a champagne glass and put on the silk pyjamas for absolutely no reason. Answer your emails like you own the building, and book the table with the view even if all you order is dessert. 🥂",
          "Spend nothing new, babe. These tiny rehearsals teach your body what the rich version of your life feels like, because your nervous system has to get comfortable with wealth before wealth feels safe enough to move in. If being rich feels foreign, scary or “not for women like me”, your body will find creative ways to keep it out, so make it familiar, make it delicious and make it normal.",
          "Your Sun and rising show how your rich self moves through a room, and your Venus shows her taste. A Leo rising's rich rehearsal might be a blowout and gold hoops, a Pisces Venus might be a long bath with oils and music, and a Virgo Sun might be a perfectly organised desk with fresh flowers on it. Build your rehearsals from your own placements and they'll feel deliciously like you.",
          "Pick three rich rituals this week, one for the morning, one for while you work and one for the evening, then repeat them every day for a full Moon cycle. By the end of the month, rich will feel a lot more like home.",
        ],
      },
      {
        heading: "Hill 7: Another baddie getting rich is YOUR receipt",
        body: [
          "We were raised to compete with each other: for the guy, for the job, for the one seat at the table they bothered to leave open for a woman. Patriarchy LOVES a scarcity story, because women who believe there isn't enough to go around are too busy side-eyeing each other to notice who's hoarding the pie.",
          "So when a woman you know hits six figures, SCREAM for her. Send flowers, share her launch, leave a gushing comment and tell her she deserves every cent, then mean it with your whole chest.",
          "If jealousy shows up first, that's okay, babe. Jealousy is desire that hasn't been given permission yet, and it points straight at what you want. Write down exactly what you envied (the price, the freedom, the confidence, the trip) and you'll have a crystal-clear list of what to call in next.",
          "Your 11th house rules friends, networks and the women you rise with, and Jupiter crossing it tends to bring lucky connections and introductions. Women with strong 11th house placements, or an Aquarius Moon or Venus, often make their money through community, so for them celebrating other women is a literal money strategy.",
          "Her success is proof that it's possible for women like you, right now, in this lifetime. Celebrating her loudly tells the universe you're a match for that level too, and it clears your own runway for take-off. ✈️",
        ],
      },
      {
        heading: "Money manifestation with me in your corner: Rich B*tch Rising",
        body: [
          "If any of these hills made you sit up a little straighter, I want you in Rich B*tch Rising, my money mastermind. It opens on Monday the 11th of January 2027 and it's $333 a month.",
          "Every month you get a group call with me, a private 1:1 with me and the full MY SZN platform, so your astrology, your manifestation work and your real-life money moves finally live in the same place. Your chart does the heavy lifting, and I'll be right there in your corner while you raise the prices, send the invoices and receive the money.",
          "[Join the Rich B*tch Rising waitlist](/rich-btch-rising) and I'll make sure you're first in, babe. 💸",
        ],
      },
    ],
    cta: {
      heading: "Quantum leap your money in 2027 💸",
      body: "Rich B*tch Rising is my money mastermind, opening on Monday the 11th of January 2027 at $333 a month: a group call with me, a private 1:1 with me and the full MY SZN platform, every single month.",
      label: "join the waitlist",
      href: "/rich-btch-rising",
    },
    closing: {
      heading: "ready to get",
      pink: "rich, witch.",
      body: "Rich B*tch Rising opens on Monday the 11th of January 2027. $333 a month for a group call with Betty, a private 1:1 with Betty and the full MY SZN platform. Join the waitlist to be first in.",
      label: "join the waitlist 💸",
      href: "/rich-btch-rising",
    },
    faqs: [
      {
        question: "What is money manifestation?",
        answer:
          "Money manifestation is the practice of aligning your beliefs, your energy and your actions with the amount of money you want to receive. It blends energy work like journalling, tapping, rituals and visualisation with practical moves like raising your prices and asking for what you want. Astrology adds timing and shows how money is built to flow in your own life.",
      },
      {
        question: "How do I start manifesting money as a beginner?",
        answer:
          "Start by writing down a specific monthly number and looking at it every day. Practise receiving in small ways, like accepting compliments and offers of help without arguing, and make one real money move this week, such as raising a price or sending an overdue invoice. Your free birth chart at itsmyszn.com/chart shows which money placements to work with next.",
      },
      {
        question: "Which house in astrology rules money?",
        answer:
          "The 2nd house rules the money you earn, your possessions and your sense of self-worth. The 8th house rules other people's money, such as clients, investments, inheritance and shared resources. Venus and Jupiter add detail about what you attract easily and where your luck tends to expand.",
      },
      {
        question: "Do money spells really work?",
        answer:
          "Money spells tend to work best as focus tools. A ritual makes you name your number, look at your money and decide exactly what you want, which makes you more likely to spot opportunities and act on them. Pair every spell with a real action, like an invoice, a pitch or a price rise.",
      },
      {
        question: "Why do I feel guilty about wanting money?",
        answer:
          "Many women were raised to see wanting money as shallow, selfish or unfeminine, so the guilt is learned conditioning, and anything learned can be unlearned. Shadow work, tapping and practising receiving in small ways all help your body feel safe with more. Wanting freedom, security and pleasure for yourself is a beautiful thing to want.",
      },
    ],
    related: ["how-to-manifest-a-10k-month", "how-to-make-2027-your-best-year", "12-houses-in-astrology"],
  },
  {
    slug: "how-to-manifest-a-10k-month",
    title: "How to Manifest a $10K Month: 7 Witchy AF Things I'd Do",
    metaTitle: "How to Manifest a $10K Month: 7 Witchy AF Steps",
    description:
      "How to manifest a $10K month with astrology, Human Design and money magic: your 2nd and 8th houses, your money blocks, Friday rituals and your future self.",
    category: "career-money",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 14,
    excerpt:
      "The full playbook for your first $10K month, from where your chart wants you to get PAID to the money thermostat in your nervous system. Save this for your rich baddie era, babeee.",
    heroImage: {
      src: "/coven/baddie-money-saturn.jpg",
      alt: "A baddie in black leather with Saturn and gold dollar signs",
      width: 682,
      height: 608,
    },
    intro: [
      "To manifest a $10K month you need three things working together: a chart-led plan for how YOU get paid, a nervous system that feels safe receiving ten thousand dollars, and real-world money moves (offers, prices and sales) that give that money somewhere to land. If a $10K month has been sitting on your vision board for a while now, looking pretty and doing absolutely nothing, this one is for you, babe.",
      "As girls we were raised on a very specific diet of money messages: be grateful, be modest, don't talk about it, don't ask for too much and let someone else handle the scary numbers. Sooo it makes total sense that the idea of you, personally, receiving $10,000 in a single month can feel slightly illegal. It's unfamiliar, that's all, and unfamiliar is something we can work with.",
      "Here are the seven witchy AF things I'd do if I were manifesting my first $10K month right now. Some are astrology, some are energy work, some are deeply practical, and every single one makes room in your life for MORE. ✨",
    ],
    sections: [
      {
        heading: "How to manifest a $10K month: start with the maths",
        body: [
          "Ten thousand dollars a month sounds like one giant mountain, and the maths turns it into a few very doable hills. Before any spell or any journal prompt, I'd sit down with a pen and work out exactly what a $10K month looks like in MY business, because your subconscious can't aim at a number it can't picture.",
          "A $10K month could be ten clients at $1,000, four clients at $2,500, twenty sessions at $500, or a hundred sales of a $100 digital product. It could be two $5,000 brand deals, or one $3,000 offer sold to three women plus a handful of smaller sales. Write out three or four versions, then circle the one that makes your body go “ooooh, yes”.",
          "That circled version becomes your money manifestation target. Every ritual, every bit of shadow work and every pricing decision in the rest of this post points at it, sooo you're never manifesting a vague cloud of “more”.",
        ],
      },
      {
        heading: "1. Find out where my chart wants me to get PAID",
        body: [
          "I'd get OBSESSED with my 2nd house, my 8th house and wherever Venus and Jupiter are lounging in my birth chart. That's the route money already wants to take to find me, sooo I'm done copying everyone else's.",
          "The internet is FULL of people selling the one true way to make money online, and half of it was built by people with completely different charts living completely different lives. Your chart shows your own route, and these four placements are where I'd look first.",
        ],
        items: [
          {
            name: "Your 2nd house: how you earn",
            body: "Your 2nd house shows how you earn, what you value and what makes you feel safe with money. Its sign describes your natural earning style, and any planets in it are big clues about what you're built to get paid for.",
          },
          {
            name: "Your 8th house: other people's money",
            body: "The 8th house rules other people's money: clients paying you, investments, shared resources, inheritance and those big transformational money moments. A strong 8th house tends to do well with high-ticket offers, deep 1:1 work, partnerships and anything that involves pooling resources.",
          },
          {
            name: "Venus: what you attract with ease",
            body: "Venus shows what you find delicious and what you attract with ease. It describes the kind of money that comes through pleasure, beauty, relationships and simply being yourself.",
          },
          {
            name: "Jupiter: where life says YES",
            body: "Jupiter shows where life tends to say YES to you, generously and repeatedly. Wherever it sits is where expansion comes easiest, sooo that's where you aim your biggest money moves.",
          },
        ],
      },
      {
        heading: "Venus in the 2nd house, Jupiter in the 8th and other money placements",
        body: [
          "Same goal, wildly different routes. Venus in the 2nd house tends to get paid for beauty, comfort, taste and quality, and with a Taurus Venus there it often thrives selling something slow, sensual and luxurious at a price that matches. A Gemini Jupiter in the 8th house might get rich through words, ideas and other people's platforms, like podcasts, collaborations and affiliate deals.",
          "A Scorpio 2nd house often makes money through depth, research, healing or transformation, and a Leo 8th house might attract big money through visibility, glamour and being the face of something. A Capricorn Jupiter tends to grow money slowly and seriously through structure, systems and long-term clients, and she gets richer every year she sticks with it.",
          "If you don't know your placements yet, pull up [your free chart](/chart) and look for those four things first. Write them down, stare at them and let them become your business plan, and if you want the full reading, the [Money Blueprint](/money-blueprint) goes through your money placements in depth. 🪐",
        ],
      },
      {
        heading: "2. Get realllllly f*cking intimate with my money blocks",
        body: [
          "I'd drag every belief I inherited about rich women, success and having MORE than my family out into the light. All of it: the aunt who said rich people are selfish, the ex who got weird when you got a promotion, the teacher who called you “too much” and the cultural script that says a good girl sacrifices and a rich woman must have done something shady to get there.",
          "Money blocks are sneaky, babe. They show up as you undercharging “just for now”, as you refunding someone who didn't even ask and as you feeling sick about a sale when you should be thrilled. Patriarchy did a very thorough job of teaching us that wanting money makes us less lovable, and plenty of us are still running that old software without realising it.",
          "Your chart points at the tender spots. Chiron shows your oldest wound, and when it touches your 2nd house, your Venus or your Jupiter, the money wound tends to be loud. Saturn shows where you were taught to feel restricted or not enough, and Pluto shows where money and power got tangled up in your family story.",
          "Then I'd do EFT tapping, hypnosis and shadow work until those beliefs pack their bags and leave. Tap on the guilt. Hypnotise the scarcity right out of your nervous system, and journal on who you'd disappoint if you got rich, then give yourself full permission to disappoint them. Byeeee. 👋",
          "Three prompts to start with: “What did the women in my family believe about money?”, “Who would be uncomfortable if I made $10K this month?” and “What would I have to stop pretending if I got rich?” Write until you surprise yourself, then tap on whatever made your chest tighten.",
        ],
      },
      {
        heading: "3. Run my business by my Human Design",
        body: [
          "I'd learn exactly how I'm designed to attract opportunities, sell my offers and use my energy. Your Human Design type shows how energy moves through you: whether you're built to respond, to initiate, to be invited or to take your time and sample the room before you decide.",
          "Sooo much of the hustle advice we've been fed was designed for one type of energy and then sold to all of us as the only way to succeed. If it's been draining you, there's a very good chance it was never your strategy to begin with, and you have full permission to stop forcing it, babe. Here's how Human Design money strategy tends to look for each type.",
        ],
        items: [
          {
            name: "Generators",
            body: "A Generator needs to feel that gut YES before she commits. Her money comes fastest when she responds to opportunities that light her up and lets go of the offers she only says yes to out of guilt.",
          },
          {
            name: "Manifesting Generators",
            body: "A Manifesting Generator is fast, multi-passionate and built to skip steps. She often makes money from several streams at once, and she gets to change her mind without apologising for it.",
          },
          {
            name: "Projectors",
            body: "A Projector thrives on recognition and invitation, on being the wise guide everyone wants to ask. Copying a Manifesting Generator's pace will have her burnt out before payday, so she sells best through deep expertise, high-value 1:1 work and being seen.",
          },
          {
            name: "Manifestors",
            body: "A Manifestor needs to inform people and then GO. She makes money by starting things, so she does well launching in bursts and resting hard in between.",
          },
          {
            name: "Reflectors",
            body: "A Reflector needs time, sometimes a whole Moon cycle, before the big decisions. Her money grows when she's in the right environment with the right people, so where she works matters as much as what she sells.",
          },
        ],
      },
      {
        heading: "Building your $10K month around your design",
        body: [
          "Look up your type, your strategy and your authority, then build your launches, your sales calls and your weekly schedule around them. Money tends to flow sooo much easier when you stop fighting your own wiring.",
          "A Projector might fill a $10K month with four high-ticket clients who came through referrals and invitations. A Generator might fill hers with a group programme she's genuinely obsessed with, and a Manifestor might do it in one fast, loud launch week followed by a very long lunch. Same number, three completely different months. ✨",
        ],
      },
      {
        heading: "4. Work with money magic every Friday",
        body: [
          "Friday belongs to Venus, the planet of money, pleasure and looking f*cking GOOD, sooo every Friday I'd turn my money practice into a little ritual date with myself.",
          "Money bowl refreshed with coins, a piece of citrine and a bay leaf with my monthly number written on it, or whatever feels juicy to you. Abundance oil on my wrists, good music, a good outfit and nothing practical on the agenda for at least twenty minutes.",
          "Then a long, deliciousss daydream about my obscenely rich future. Where I wake up, what I'm wearing, what the inbox looks like, the sales notifications stacking up and the flight I book without checking the price. Feel it in your body like it's already happened.",
          "Magic is focused intention with a little glamour added, and we were taught to call it silly because women with rituals have historically made a lot of people very nervous. Let them be nervous, babe. You're busy being magnetic. 💚",
          "To make your money magic ritual personal, look at your Venus sign. A fire Venus (Aries, Leo or Sagittarius) might want a dance party and a gold outfit, an earth Venus (Taurus, Virgo or Capricorn) might want real cash, flowers and a tidy money bowl, an air Venus (Gemini, Libra or Aquarius) might want to write and read her number out loud, and a water Venus (Cancer, Scorpio or Pisces) might want a bath and a full-body visualisation.",
        ],
      },
      {
        heading: "5. Find out how much money I feel safe receiving",
        body: [
          "I'd picture waking up to $10,000 in sales and clock everything my body does about it. Close your eyes and really see it: the notifications, the number in your account and the moment it sinks in.",
          "The thrill. The guilt. The fear of losing it. The pressure to do it againnnn.",
          "Your nervous system has a money thermostat, and it was set years ago by whatever felt normal in your house growing up. If your body reads $10K as dangerous, it'll find creative ways to keep you below it: the client who ghosts, the surprise bill, the sudden urge to give a friends and family discount to everyone you've ever met.",
          "Your Moon describes your emotional safety, and your 4th house describes the home you grew up in, so both are worth looking at here. A Capricorn Moon might have learned that money only comes through hard graft, and a Cancer Moon might feel she has to look after everyone else's needs before she's allowed to receive.",
          "THAT'S where the real work starts, babe. Breathe into the discomfort, tap on it and practise receiving in small ways every single day. Let someone buy you a coffee, take the compliment without arguing and accept the help, sooo your body learns that MORE is safe. 💸",
        ],
      },
      {
        heading: "6. Take business advice from my rich AF future self",
        body: [
          "Every morning I'd check in with the version of me who's already making $10K monthsss. She exists, babe. She's just a few decisions ahead of you.",
          "I'd journal what she sells, what she charges, who she hangs out with and what she's DONE putting up with. How her mornings look, what time she logs off, which DMs she doesn't bother answering and which clients she lovingly releases.",
          "Then I'd make her decisions TODAY. If she charges $2,000 for that offer, so do you. If she doesn't take calls at 9pm, neither do you, and if she takes Friday afternoons off for a long lunch and a massage, book it in right now.",
          "We were raised to wait until we'd earned it, until we were qualified enough, thin enough, ready enough. Your future self got rich by deciding, and you can start borrowing her confidence this morning. 👑",
          "For extra magic, use your astrology here too. Look at your Midheaven for how she's known and your North Node for where she's growing, then read the [Midheaven guide](/blog/midheaven-and-career) and write her a job description based on your own chart.",
        ],
      },
      {
        heading: "7. Hire a mentor who's already done it",
        body: [
          "I'd stop trying to DIY my way to $10K and get someone in my corner to spot my blind spots, hand me the strategy and call me higher every single month.",
          "Women are SO conditioned to do everything alone, to be the capable one, to never ask for help in case it looks like we can't cope. Meanwhile men in finance have had mentors, golf buddies and old boys' networks handing them shortcuts for centuries. You're allowed a shortcut too.",
          "Everything moves sooo much faster when someone else is holding the map. Someone who can see the money block you've been calling “being sensible”, who knows your chart and who can tell you this month is for launching and next month is for resting and plotting.",
          "When you choose a mentor, look for three things. She's done the thing you want to do, she can see your blind spots without making you feel small, and she gives you a rhythm (calls, check-ins, deadlines) so the plan turns into real life and real invoices.",
          "Your chart has a say here too. Your 9th house rules teachers and mentors, and Jupiter crossing it tends to bring the right guide at the right moment, while a strong Saturn often learns fastest with structure and accountability. Investing in support can feel terrifying for a woman raised to never spend on herself, which is exactly why it's such a powerful money manifestation move: it tells your nervous system you're worth backing.",
          "Hint: I know a girl. It's meeee. 💸",
        ],
      },
      {
        heading: "Ready to get rich, witch: Rich B*tch Rising",
        body: [
          "Rich B*tch Rising is my money mastermind for ambitious AF baddies who want to use astrology, Human Design, manifestation and reeeal strategy to get PAID. It opens on Monday the 11th of January 2027 and it's $333 a month.",
          "Every month you get a group call with me and a room full of ambitious baddies, a private 1:1 with me where we go deep on YOUR chart, YOUR numbers and YOUR next move, plus the full MY SZN platform, so your astrology is right there whenever you need it.",
          "If your first $10K month is on the list for 2027, I want to be in your corner for it, babe. [Join the Rich B*tch Rising waitlist](/rich-btch-rising) and I'll make sure you're first in. 💗",
        ],
      },
    ],
    cta: {
      heading: "Want me in your corner for your first $10K month 💸",
      body: "Rich B*tch Rising, my money mastermind, opens on Monday the 11th of January 2027 at $333 a month, with a group call, a private 1:1 with me and the full MY SZN platform every month.",
      label: "join the waitlist",
      href: "/rich-btch-rising",
    },
    closing: {
      heading: "your $10K month,",
      pink: "with me.",
      body: "Rich B*tch Rising opens on Monday the 11th of January 2027. $333 a month for a group call with Betty, a private 1:1 with Betty and the full MY SZN platform. Join the waitlist to be first in.",
      label: "join the waitlist 💸",
      href: "/rich-btch-rising",
    },
    faqs: [
      {
        question: "How do I manifest a $10K month?",
        answer:
          "Start by working out what $10K looks like in your business, for example ten clients at $1,000 or four at $2,500. Use your birth chart to see how you're built to earn, clear the money blocks that make big numbers feel unsafe and practise receiving every day. Then back it with real moves like raising your prices and making offers.",
      },
      {
        question: "What does the 8th house mean for money?",
        answer:
          "The 8th house rules other people's money, including client payments, investments, inheritance, debt and shared resources. A strong 8th house often does well with high-ticket offers, partnerships and deep transformational work. It also shows how comfortable you are with merging money and power with someone else.",
      },
      {
        question: "What does Venus in the 2nd house mean?",
        answer:
          "Venus in the 2nd house tends to attract money through beauty, pleasure, relationships, taste and quality. It often brings a natural ease with earning, alongside a love of nice things. The sign Venus is in shows the exact style, for example a Taurus Venus there often thrives selling luxury or comfort.",
      },
      {
        question: "How does Human Design help with making money?",
        answer:
          "Your Human Design type shows how your energy is built to work, so it helps you choose a way of making money that doesn't burn you out. Generators do best responding to what lights them up, Projectors do best through invitation and recognition, Manifestors do best initiating, and Reflectors need time before big decisions. Matching your launches and schedule to your type tends to make money feel easier.",
      },
      {
        question: "Why do I keep self-sabotaging when money comes in?",
        answer:
          "Your nervous system has a money comfort zone, set by what felt normal growing up, and it tends to pull you back to it when you earn more. That can look like ghosting clients, sudden bills or over-discounting. Tapping, shadow work and practising receiving in small ways help your body get used to bigger numbers.",
      },
    ],
    related: ["money-manifestation-7-hills", "how-to-make-2027-your-best-year", "midheaven-and-career"],
  },
  {
    slug: "how-to-make-2027-your-best-year",
    title: "How to Make 2027 Your Best Year Yet: More Money, Freedom and Joy",
    metaTitle: "How to Make 2027 Your Best Year Yet: Money + Astrology",
    description:
      "How to make 2027 your best year yet: a money number, a price rise, a freedom calendar, a pleasure list and the 2027 astrology to plan your big moves around.",
    category: "career-money",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 14,
    excerpt:
      "More money, more freedom, more joy. Six moves to make before the first week of January is out, plus the 2027 astrology to time your big plans around.",
    heroImage: {
      src: "/coven/baddie-2027-email-hero.jpg",
      alt: "Your 2027 starts now: Betty in pink sequins beside May and August 2027 calendars with the big dates circled",
      width: 1112,
      height: 1000,
    },
    intro: [
      "How to make 2027 your best year yet comes down to wanting MORE and then planning for it on purpose: more money, more freedom and more joy, each with one or two real moves you make before the first week of January is out, timed around your own astrology. That's the whole plan, babe, and by the end of this post you'll have a number, a price, a calendar, a clear-out, a pleasure list and a plan for your chart.",
      "The end of the year does something funny to us. Half the internet is selling you a brand new personality for January, the other half is telling you resolutions are pointless, and you're sitting there with a glass of something sparkly trying to work out what you actually want.",
      "Grab your planner, your favourite pen and something delicious to sip, because that's a whole year's worth of momentum before the leftovers are even finished. 🪩",
    ],
    sections: [
      {
        heading: "How to make 2027 your best year: start by wanting MORE",
        body: [
          "My answer for 2027 is MORE. More money, more freedom and more joy, in that order of planning and in whatever order they decide to arrive.",
          "Girls are raised to want a reasonable amount, to be grateful for what we've got and to never, ever look like we're asking for too much. We learn to shrink our wishlists before anyone else gets the chance to, sooo a lot of us step into a new year asking for a slightly better version of the last one.",
          "Consider this your official permission slip to want the lot, babe. Write three words at the top of a fresh page in your planner (money, freedom, joy) and underneath each one write the most outrageous version of what you'd love from 2027, without editing it down for anyone.",
          "The six moves below take those three words and turn them into decisions. Two for money, two for freedom and two for joy, with the astrology of 2027 woven through so the planets are on your side from the very first week.",
        ],
      },
      {
        heading: "More money: pick one 2027 money goal and make it real",
        body: [
          "Choose the exact amount you want to earn in 2027, divide it by twelve and put that monthly number somewhere you'll see it every single day. Lock screen, bathroom mirror, the top of your planner, or written in lipstick on the wardrobe if that's your vibe.",
          "Your bank account can't hit a target you've never named, babeeee. We were taught it's crass to talk numbers, that “comfortable” is a goal and that saying the big figure out loud is showing off, and that vagueness keeps you small.",
          "“More money” could mean an extra $200, and your subconscious will happily settle for exactly that. “$12,500 a month” gives it something real to aim for.",
          "Once you've got your monthly number, break it down: how many clients, how many sales, which offers and which months. Suddenly the dream has maths, and maths is very sexy. 💸",
          "Look at your 2nd house as you do it. The sign on your 2nd house and any planets inside it describe how you're built to earn, so a Leo 2nd house might plan her money goal around visibility and big moments, while a Virgo 2nd house might plan hers around systems and services that run like clockwork. Find yours on [your free birth chart](/chart) before you lock the number in.",
        ],
      },
      {
        heading: "More money: raise your prices before you feel ready",
        body: [
          "If you've been undercharging since 2023, January is your moment. Add 20%, send the invoice and let your nervous system catch up later, because ready is a feeling that shows up AFTER you do it.",
          "Undercharging is one of the most socially rewarded habits women have. We get praised for being “so reasonable”, “so generous” and “so easy to work with”, while the rent keeps going up and so does everyone else's rate. Your prices have been sitting there being polite for long enough.",
          "Send the new rates to new clients first if that feels easier, then give your existing clients a date when the change kicks in. The people who are meant to be with you will stay, and the ones who leave make room for the ones who pay properly. 🔥",
          "If your voice shakes when you say the new number, say it anyway. If you feel the urge to add a discount, a bonus or a long apologetic explanation, close the laptop, step outside for ten minutes and come back when the urge has passed. Your price is a full sentence, babe.",
          "Saturn spends the whole of 2027 in Aries, the sign of courage, independence and going first, which makes it a brilliant year for backing yourself and charging like you mean it. Saturn rewards the boundaries you hold for the long haul, so a price rise you stick to this year tends to keep paying you back.",
        ],
      },
      {
        heading: "More freedom: design the week you actually want",
        body: [
          "Which days you work, which days you don't, when the phone goes off and when the long lunches happen. Put it in your calendar first and fit everything else around it, because your calendar is your life, written down in advance.",
          "Sooo many of us build our weeks around everyone else's needs and then wonder why there's nothing left for us. That's the people-pleaser's calendar: back-to-back availability, no boundaries and rest only once you've collapsed. You're allowed to be unavailable, and you're allowed a Friday that belongs entirely to you.",
          "Sit down this week with a blank calendar and design your ideal seven days from scratch. Block the rest first, the pleasure second and the work third. It feels backwards for about five minutes, and then it feels like freedom. 🕊️",
          "Your Human Design and your Moon sign both have opinions here. A Projector usually needs far more rest than the hustle crowd will tell her, a Manifestor works in bursts and needs real recovery between them, and a Sagittarius or Aquarius Moon tends to feel trapped by a rigid nine-to-five, so build those needs in from the start.",
        ],
      },
      {
        heading: "More freedom: let go of one thing that's keeping you small",
        body: [
          "The client who drains you, the job you've outgrown, the habit of saying yes when you mean HELL no. Pick one and end it before the 31st of January 2027, because freedom LOVES a clear-out, bb.",
          "Women are taught that loyalty means staying, even when staying is costing us everything. Staying in the friendship that makes you feel small, with the client who pays late every single time, inside the commitment you made in 2021 when you were a completely different person.",
          "If you can't tell which one to pick, journal on three prompts: “What do I dread every single week?”, “What would I stop doing tomorrow if I knew nobody would be disappointed?” and “What am I keeping out of guilt?” The answer that makes your stomach drop is usually the one, babe.",
          "Your chart can help here too. Pluto, the planet of endings and rebirth, shows where you're built to let things die so something bigger can grow, and Saturn shows where you've been carrying responsibilities that were never yours to hold. Wherever they sit in your chart is a strong clue about what's ready to go.",
          "Pick one. Just one. Write the email, have the conversation, cancel the subscription or hand back the role you never wanted, then notice how much lighter you feel within a week and how quickly something better tends to arrive to fill the space. ✨",
          "Capricorn season, which runs until the 20th of January 2027, is made for this kind of clear-out. Capricorn is the sign of structure and long-term goals, and it's brilliant at deciding what stays and what goes, so read the [Capricorn season guide](/blog/capricorn-season-2026) and use these weeks to prune.",
        ],
      },
      {
        heading: "More joy: put pleasure on the to-do list",
        body: [
          "Book the trip, buy the flowers, take the 2pm bath and wear the good perfume for absolutely no reason at all. Joy gets scheduled with the same energy as your meetings, because happy baddies are magnetic and I don't make the rules.",
          "Pleasure has been sold to women as something we earn: after the house is clean, after everyone's fed, after the work is done, after we've lost the weight. The work is never done, babe, so if you wait until you've earned it you'll be waiting forever.",
          "Joy also happens to be wildly productive. You make better decisions when you're lit up, you sell better when you're glowing and you dream bigger when you remember how good life can feel. A joyful baddie is a dangerous baddie, in the very best way.",
          "Put three pleasures in your calendar every week, the same way you'd book a client call. Venus rules both money and pleasure for a reason, and the more you let yourself enjoy your life, the more good things tend to find you. 🪩",
          "Your Venus sign is your pleasure menu. A Taurus Venus might need a long dinner and fresh sheets, a Gemini Venus might need a new book and a gossip date, a Scorpio Venus might need something intense and private, and a Sagittarius Venus might need a plane ticket. The [Venus sign guide](/blog/venus-sign-and-how-you-love) goes through every sign, so build your list from yours.",
        ],
      },
      {
        heading: "More joy: get 2027 astrology for money on your side",
        body: [
          "Your 2027 has its own dates for money, love, travel and big moves. Once you know which months the big planets are crossing your chart, you can plan the launches, the trips and the price rises for the dates that back you, which is sooo much easier and sooo much more fun.",
          "Planning with the planets means you stop forcing things in the months that want you to rest, and you go all in on the months that are begging you to be seen. Here are the headline transits I'd have on my radar for 2027.",
        ],
        items: [
          {
            name: "Jupiter in Leo, then Virgo",
            body: "Jupiter, the planet of luck, growth and wealth, spends the first part of 2027 in Leo before moving into Virgo in late July. Leo Jupiter loves visibility, glamour and being seen, and Virgo Jupiter rewards skill, systems and services done beautifully, so the year tends to move from getting noticed to getting organised. Wherever Leo and Virgo fall in your chart is where that Jupiter wealth astrology lands for you.",
          },
          {
            name: "Saturn in Aries all year",
            body: "Saturn stays in Aries for the whole of 2027, asking you to back yourself, go first and build something that lasts on your own terms. It's a year for courage with a plan, and for the boundaries that protect your energy and your prices.",
          },
          {
            name: "The Leo eclipse in August",
            body: "The total solar eclipse in Leo on the 2nd of August 2027 is one of the big plot-twist moments of the year. Eclipses tend to speed things up and bring sudden openings, so it's worth knowing which house of your chart it lands in before you plan your summer.",
          },
        ],
      },
      {
        heading: "Plan your 2027 with your own chart",
        body: [
          "Your chart is yours alone, so your best months will look different from your best friend's. A Jupiter transit through your 2nd house might be your big money year while the same Jupiter is crossing her 7th house and bringing a business partner, so I'd look at yours personally before you lock in the big plans.",
          "Start with [your free birth chart](/chart) and note which houses Leo, Virgo and Aries fall in. Those are the areas of your life 2027 is turning the volume up on, and they're where to aim your launches, your price rises and your boldest asks.",
        ],
      },
      {
        heading: "A New Moon money ritual to open 2027",
        body: [
          "The New Moon in Capricorn on the 7th of January 2027 is the first New Moon of the year, and Capricorn is the sign of goals, money, status and building things that LAST. That makes it one of my favourite moments of the whole year to plant your 2027 money goal.",
          "Here's the ritual I'd do. Sit somewhere beautiful with your planner and your favourite drink, write your 2027 money number in full at the top of a fresh page, then underneath it write the monthly number, your new prices and the three pleasures you've booked for the month.",
          "Read it out loud like it's already true. Then fold the page, tuck a bay leaf inside it and keep it in your planner, opening it at every New Moon of the year to check in, celebrate what's landed and raise the number when you hit it. ✨",
          "Your Capricorn house matters here. Wherever Capricorn falls in your chart is where this New Moon plants its seeds, so a Capricorn 2nd house gets a money-heavy New Moon, a Capricorn 10th house gets a public, visible one and a Capricorn 5th house might be planting a creative project that pays.",
        ],
      },
      {
        heading: "Your 2027 best year checklist",
        body: [
          "Before the first week of January is out, here's what I'd want ticked off. Your yearly money number is written down and divided by twelve, and your monthly number is somewhere you'll see it every single day.",
          "One price has gone up, at least on your website and in your head. Your ideal week is blocked into your calendar with rest first, pleasure second and work third, and you've chosen the one thing you're letting go of before the 31st of January 2027.",
          "Three pleasures are booked for this week. You've pulled up your chart, noted where Leo, Virgo, Aries and Capricorn fall and circled the months you want to make your biggest moves.",
          "That's six decisions, babe, and every one of them makes the next eleven months easier. Screenshot this list, stick it inside your planner and tick it off out loud. 🪩",
        ],
      },
      {
        heading: "Your 2027, mapped out with me 🔮",
        body: [
          "If you want your 2027 planned around your actual chart, [Your Baddie Season: 2027](/baddie-season-2027) is for you. It's a private 90-minute session with me where we go through your personal year: what your astrology is lining up month by month, the dates for your big moves and exactly what you're manifesting next.",
          "You get your personalised 2027 report too, and we finish with a hypnosis activation to lock it alllll in. It's $333 until the 31st of December 2026, and normally $555.",
          "I'm also back IRL in LA and NYC for the 2027 Manifestation Brunch, babeeee: brunch, manifesting, your printed 2027 astrology guide made from YOUR chart and a table full of new baddie besties. [LA is on Sunday the 10th of January 2027](/baddie-coven/la) and [NYC is on Saturday the 16th of January 2027](/baddie-coven/nyc), at $88 a seat, with only a handful of seats in each city.",
        ],
      },
      {
        heading: "Make 2027 your best money year with Rich B*tch Rising",
        body: [
          "If 2027 is the year you want your money to quantum leap, I want you in Rich B*tch Rising, my money mastermind. It opens on Monday the 11th of January 2027 and it's $333 a month.",
          "Every month you get a group call with me, a private 1:1 with me and the full MY SZN platform, so your money number, your prices and your 2027 astrology all have somewhere to live and someone holding you to them.",
          "[Join the Rich B*tch Rising waitlist](/rich-btch-rising) and I'll make sure you're first in, babe. Here's to more money, more freedom and more joy. 💸",
        ],
      },
    ],
    cta: {
      heading: "Make 2027 your richest year yet 💸",
      body: "Rich B*tch Rising, my money mastermind, opens on Monday the 11th of January 2027 at $333 a month: a group call with me, a private 1:1 with me and the full MY SZN platform, every month.",
      label: "join the waitlist",
      href: "/rich-btch-rising",
    },
    closing: {
      heading: "more money, more freedom,",
      pink: "more joy.",
      body: "Rich B*tch Rising opens on Monday the 11th of January 2027. $333 a month for a group call with Betty, a private 1:1 with Betty and the full MY SZN platform. Join the waitlist to be first in.",
      label: "join the waitlist 💸",
      href: "/rich-btch-rising",
    },
    faqs: [
      {
        question: "How do I make 2027 my best year yet?",
        answer:
          "Pick one specific money number and break it into monthly targets, raise your prices in January and design a weekly calendar that protects your rest and pleasure. Let go of one thing that's keeping you small before the end of January. Then plan your big moves around your own 2027 astrology so you're working with your best months.",
      },
      {
        question: "What does 2027 astrology mean for money?",
        answer:
          "Jupiter, the planet of wealth and growth, is in Leo for the first part of 2027 and moves into Virgo in late July, while Saturn stays in Aries all year. That tends to favour visibility and confidence early on, then skill and systems later. Where those signs fall in your own chart shows which areas of your money life they touch.",
      },
      {
        question: "How do I set a money goal for 2027?",
        answer:
          "Choose the exact yearly amount you want to earn, divide it by twelve and keep that monthly number somewhere you'll see it every day. Then break it down into clients, sales and offers so the goal has real maths behind it. A specific number gives your plans and your subconscious something clear to aim for.",
      },
      {
        question: "When should I raise my prices in 2027?",
        answer:
          "January is a natural moment, because clients expect change at the start of a year. Apply the new price to new clients straight away and give existing clients a clear date when it kicks in. Saturn in Aries all year supports backing yourself and holding the price once it's set.",
      },
      {
        question: "Can astrology help me plan my year?",
        answer:
          "Yes. Transits show when the planets are crossing key parts of your chart, so you can time launches, price rises, trips and rest around the months that support them. Start with your free birth chart, then look at where Jupiter, Saturn and the year's eclipses land for you.",
      },
    ],
    related: ["money-manifestation-7-hills", "how-to-manifest-a-10k-month", "capricorn-season-2026"],
  },
  // The Bad B*tch Coven launch post. Facts match /baddie-coven: opens 9 Nov for 4 days, $44 a month
  // founding price, the 11/11 workshop with the future-self dress code. Backdated to 26 Oct on purpose.
  {
    slug: "the-baddie-coven",
    title: "The Bad B*tch Coven: An Online Coven for Women Who Want BIG, Magical Lives",
    metaTitle: "The Bad B*tch Coven: An Online Witchy Membership for Women",
    description:
      "The Bad B*tch Coven is an online coven for women into astrology, manifestation, money magic, witchcraft and shadow work. What's inside, the 11/11 manifestation workshop and the $44 founding price.",
    category: "career-money",
    publishedAt: "2026-10-26",
    updatedAt: "2026-10-26",
    readingMinutes: 6,
    excerpt:
      "An online coven for women who want to live BIG lives, manifest outrageous things and make seriouuuus money, with a monthly circle, a platform written for your chart and a whole coven of baddies doing it with you.",
    intro: [
      "The Bad B*tch Coven is my online coven for women who want to live BIG lives, manifest outrageous things, make seriouuuus money and become completely obsessed with their own lives, with a live coven circle every month, a personalised platform written for your birth chart and Human Design, and a whole coven of baddies cheering you on from every corner of the world.",
      "It opens on 9 November for four days only, founding witches get in at $44 a month, locked in for as long as they stay, and our FIRST EVER coven event is the 11/11 manifestation workshop, so if you've been craving magic, money and women who actually GET you, babe, this is your invitation. 🦄",
    ],
    sections: [
      {
        heading: "Why I created the Bad B*tch Coven",
        body: [
          "For years I watched brilliant, gifted, wildly magical women shrink themselves to fit into lives that were waaaay too small for them, waiting for permission, ignoring their gut and keeping their weirdest, most magnetic parts hidden because somewhere along the way they learned that being too much was dangerous.",
          "I wanted somewhere those women could come home to, a place where knowing your chart, casting a money spell, raising your prices and crying at a full moon are all celebrated out loud, so I built it, and I called it the Bad B*tch Coven because that's exactly who we are when we stop hiding.",
        ],
      },
      {
        heading: "What we do inside the coven",
        body: ["Everything inside the coven comes back to one thing: becoming MORE of who you already are, and building the life you came here to live."],
        items: [
          { name: "🪐 Astrology and self-discovery", body: "Birth chart deep dives, Human Design experiments and the astrology of each month, turned into real decisions about your money, your love life, your career and your creativity, so you go from googling your placements at 1am to understanding exactly how your chart works." },
          { name: "🌑 Shadow work", body: "We go gently but deeeeply into the beliefs you inherited, the good-girl conditioning and the versions of yourself you've been performing for other people, so you can set the boundary, say the true thing and feel MORE like yourself than you have in years." },
          { name: "💸 Manifestation and money magic", body: "Money bowls, prosperity rituals and manifestation experiments sit right alongside raising your prices, negotiating your salary, investing and receiving without flinching, because we LOVE a witch with financial independence." },
          { name: "🕯️ Witchcraft and rituals", body: "Moon rituals, candle magic, tarot, spellwork and seasonal celebrations, with the history and symbolism behind each practice so you can make your own magic with total confidence." },
          { name: "🪩 Sisterhood", body: "A coven of women who celebrate your wins, get your particular brand of weird and send voice notes screaming YESSSSS every time you level up, through every single reinvention." },
        ],
      },
      {
        heading: "What you get every month",
        body: ["Here's what a month inside the coven holds, babe."],
        items: [
          { name: "One live coven circle", body: "Once a month the whole coven gathers live to work with that month's magic together, share what's moving and leave with our power turned UP." },
          { name: "Your personalised platform", body: "A platform built around YOUR birth chart and Human Design, so the astrology of the month, your season and everything you open is written for you, every single day." },
          { name: "astrotapping™", body: "We take the theme of each month's astrology and tap it into your body with astrotapping™, so you EMBODY the sky instead of just reading about it." },
          { name: "Moon rituals and shadow work prompts", body: "Lunar rituals for every new and full moon, plus personalised reflection prompts for the parts of yourself you've kept hidden, with plenty of self-compassion." },
          { name: "The coven chat rooms", body: "Private chat rooms, open all month long, where you share your wins, ask about your astrology, celebrate breakthroughs and recommend the book that changed your life." },
        ],
      },
      {
        heading: "Our first ever event: the 11/11 manifestation workshop",
        body: [
          "11/11 is my most FAVOURITE date of the entire year, because eleven is a master number and 11/11 is a double master number, which means the universe has her order pad out and she is taking requests at full volume, so of course the coven's very first event is an 11/11 manifestation workshop, with candles lit, wishlists out and the most outrageous version of our lives on ordeeeer.",
          "The dress code is your FUTURE SELF. Whatever you're manifesting, show up dressed as the version of you who already has it, the CEO, the millionaire, the bride, the one sipping champagne on her villa balcony, and we'll call her in together. 💅",
          "The 11/11 workshop is for coven members, so join while the coven is open from 9 November and you're in.",
        ],
      },
      {
        heading: "You'll feel right at home here if…",
        body: ["Read these and notice how many make you grin."],
        items: [
          { name: "Your ideal evening", body: "Involves tarot cards, a creative project, delicious snacks and women who make you laugh until your face hurts." },
          { name: "You know your Big Three", body: "By heart, and you're DYING to know what the rest of your chart says about you." },
          { name: "You want your OWN money", body: "Along with independence, pleasure, ambition and whatever wonderfully unconventional life you want to create." },
          { name: "You've cried at a full moon", body: "Journalled about it and then sent screenshots of the journal to the group chat." },
          { name: "You want your people", body: "A group of women who are ambitious, compassionate, creative, interesting and just the right amount of unhinged." },
        ],
      },
      {
        heading: "Founding witch pricing",
        body: [
          "Founding witches pay $44 a month, locked in for as long as you stay, for your monthly coven circle, your personalised platform with the astrology of every season, the rituals, the prompts and the coven chat rooms.",
          "The coven opens on 9 November for four days only, founding spots are limited and the price goes up once they're gone, so [get on the waitlist](/baddie-coven) and you'll hear the second we open. 🪄",
        ],
      },
    ],
    cta: {
      heading: "Your coven is calling, babe",
      body: "The Bad B*tch Coven opens on 9 November for four days only, at $44 a month for founding witches, with the 11/11 manifestation workshop as our first ever event.",
      label: "join the waitlist",
      href: "/baddie-coven",
    },
    closing: {
      heading: "your coven is",
      pink: "calling.",
      body: "Opens 9 November for four days only. Founding witches lock in $44 a month for as long as they stay, and our first ever event is the 11/11 manifestation workshop.",
      label: "join the waitlist 🦄",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "What is the Bad B*tch Coven?",
        answer:
          "An online coven for women into astrology, Human Design, manifestation, money magic, witchcraft and shadow work, with a live coven circle every month, a personalised platform written for your chart and private chat rooms with the rest of the coven.",
      },
      {
        question: "When does the Bad B*tch Coven open?",
        answer: "It opens on 9 November 2026 for four days only, and the waitlist hears first.",
      },
      {
        question: "How much does the Bad B*tch Coven cost?",
        answer: "Founding witches pay $44 a month, locked in for as long as they stay. Founding spots are limited, and the price goes up once they're gone.",
      },
      {
        question: "Is the Bad B*tch Coven online?",
        answer: "Yes, so you can join from anywhere in the world. We're also bringing it into real life with the LA Bad B*tch Coven, which is priced separately.",
      },
      {
        question: "I'm a total beginner. Can I join?",
        answer: "YESSS. Curiosity is the only requirement, and you don't need any witchy tools beyond a notebook and that candle you've been saving.",
      },
      {
        question: "What should I wear to the 11/11 workshop?",
        answer: "Come dressed as your future self, the version of you who already has everything you're manifesting.",
      },
    ],
    related: ["north-node-and-life-purpose", "big-three-sun-moon-rising", "scorpio-season-2026"],
    heroImage: {
      src: "/coven/baddie-moon-crown.jpg",
      alt: "A baddie in a pink puff-sleeve top, hand on hip",
      width: 534,
      height: 574,
    },
    ogImage: {
      src: "/coven/og-my-szn-women.jpg",
      alt: "The Bad B*tch Coven: your coven is calling. Opens 9 November for 4 days, $44 founding price.",
      width: 1200,
      height: 630,
    },
  },
  // Podcast episode write-ups. Each one sends readers to its /podcast/[slug] page, which holds the
  // player, and covers the episode's themes in enough depth to rank on its own.
  {
    slug: "reinvent-yourself-gala-darling",
    title: "How to Reinvent Yourself (as Many Times as You Want) with Gala Darling",
    metaTitle: "How to Reinvent Yourself: Gala Darling on Self-Love, Money & Manifesting",
    description:
      "Gala Darling joins the MY SZN podcast for Scorpio season to talk reinvention, radical self-love, tapping, her Sagittarius stellium, being a Manifestor and why money means nothing if you hate your life.",
    category: "career-money",
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-02",
    readingMinutes: 5,
    excerpt:
      "Gala Darling on reinvention, radical self-love, money, freedom and becoming THAT b*tch, plus what her Sagittarius stellium and Manifestor design say about all of it.",
    heroImage: {
      src: "/podcast/gala-darling.jpg",
      alt: "MY SZN the podcast, Scorpio season: Becoming THAT b*tch with Gala Darling and Betty Andrews",
      width: 1200,
      height: 675,
    },
    ogImage: {
      src: "/podcast/gala-darling.jpg",
      alt: "Becoming THAT b*tch with Gala Darling on the MY SZN podcast",
      width: 1200,
      height: 675,
    },
    intro: [
      "You can reinvent yourself as many times as you want, babe, and this week's guest on the MY SZN podcast has built a whole life on proving it. [Gala Darling](/podcast/becoming-that-bitch-gala-darling) is a bestselling author, a radical self-love queen, the founder of High Vibe Honey and an OG internet icon who has spent nearly two decades showing women how to live on their own f*cking terms, and in this Scorpio season episode we get into exactly how she keeps doing it.",
      "This one is a full-circle moment for me, because I have followed Gala since her fashion blogging days, I have been a High Vibe Honey member for years and I have tapped with her for almost as long, and her tapping genuinely changed my life. Having her on the podcast is the universe universe-inggggg in real time.",
    ],
    sections: [
      {
        heading: "Why Scorpio season is made for reinvention",
        body: [
          "Scorpio is the sign of death and rebirth, the eighth house energy that lets an old version of you fall away so a bigger one can rise, which is why we recorded this conversation for [Scorpio season](/blog/scorpio-season-2026). Reinvention in Gala's world means breaking out of the boxes you built for yourself (the niche, the aesthetic, the job title, the version of you everyone got used to) and letting a whole new era of creativity, comedy and self-expression in.",
          "We talk about moving cities, refusing society's expectations of women, building a personal brand that grows with you, finding your people and why sometimes the most powerful move available is burning down the version of your life you've outgrown.",
        ],
      },
      {
        heading: "Radical self-love and the power of tapping",
        body: [
          "Gala shares her own transformation and how tapping (EFT, the practice of tapping on acupressure points while you speak to what you are feeling) became the backbone of loving every fabulous part of yourself, including the parts you were taught to hide.",
          "Tapping is also the root of astrotapping™, the way I pair tapping with what is happening in your chart, so if this part of the episode lights you up, start with [your free birth chart](/chart) and see which placements are asking for the most love right now.",
        ],
      },
      {
        heading: "Gala's chart: a Sagittarius stellium, Aquarius rising and a rebellious Lilith",
        body: [
          "A stellium is three or more planets packed into one sign, so Gala's Sagittarius stellium turns up the volume on everything Sagittarius rules: freedom, travel, big ideas, publishing, teaching and saying the outrageous true thing out loud. Put that under an Aquarius rising, the sign of the rebel and the originator, and you get a woman who was always going to do it her own way, in public.",
          "Her Lilith (the point in the chart that shows where you refuse to be tamed) adds the rebellious streak, and we talk about how all three show up in her life and her work. If you have never looked at your own [big three](/blog/big-three-sun-moon-rising), this is your sign.",
        ],
      },
      {
        heading: "Two Manifestors on freedom, creativity and REST",
        body: [
          "Gala and I are both Manifestors in Human Design, the type built to start things, to move on impulse and to need far more rest than the world expects, so we compare notes on what it is like to have 700 ideas before breakfast. Gala explains what being a Manifestor has taught her about freedom, creativity and resting without guilt.",
          "Your own Human Design type sits next to your astrology inside MY SZN, so you can see exactly how your energy is built to work.",
        ],
      },
      {
        heading: "Money, success and freedom (plus Paris Hilton)",
        body: [
          "Manifesting the money matters, and Gala is clear that making more of it means very little if you are miserable inside the life you've created. We talk about building success around freedom first, then letting the dollars follow.",
          "Gala also tells the story of spending time at Paris Hilton's house and what it taught her about magnetic women, who refuse to fit into anyone else's expectations and get richer and more themselves for it.",
        ],
      },
      {
        heading: "Becoming THAT b*tch",
        body: [
          "The whole episode lands here: following your wildest ideas, expressing every single part of your personality and having the audacity to create whatever life you actually want. Your next era is calling, babe, and she has VERY expensive taste. [Watch the full episode here](/podcast/becoming-that-bitch-gala-darling) and follow Gala at @galadarling.",
        ],
      },
    ],
    cta: {
      heading: "Become THAT b*tch with a whole coven behind you",
      body: "The Bad B*tch Coven is where you take the podcast into your own life: your chart, your season, your rituals and a circle of baddies cheering on every reinvention.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    closing: {
      heading: "your next era, read for",
      pink: "your chart",
      body: "Find out where reinvention, money and freedom live in your own birth chart, then bring it into the Bad B*tch Coven with a circle of women doing it with you.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "Who is Gala Darling?",
        answer:
          "Gala Darling is a bestselling author, radical self-love teacher, founder of the High Vibe Honey membership and an OG internet icon who started out as a fashion blogger. She teaches tapping and has spent nearly two decades helping women live on their own terms.",
      },
      {
        question: "Where can I watch the Gala Darling MY SZN podcast episode?",
        answer:
          "The full episode, Becoming THAT B*TCH: Be MORE YOU, Manifest $$$ & Give ZERO F*CKS with Gala Darling, is on the MY SZN podcast page at itsmyszn.com/podcast and on YouTube.",
      },
      {
        question: "What is a Manifestor in Human Design?",
        answer:
          "A Manifestor is one of the five Human Design types, built to initiate and start new things. Manifestors work in bursts of energy, need plenty of rest and do best when they inform the people around them before they act.",
      },
    ],
    related: ["magnetic-af-ayana-forbes", "scorpio-season-2026", "big-three-sun-moon-rising"],
  },
  {
    slug: "magnetic-af-ayana-forbes",
    title: "How to Be Magnetic: Dark Feminine Energy, Pleasure and Money with Ayana Forbes",
    metaTitle: "How to Be Magnetic: Dark Feminine Energy & Glamour Magic with Ayana Forbes",
    description:
      "Ayana Forbes, founder of The Risen Goddess Collective, joins the MY SZN podcast for Scorpio season to talk magnetism, money, the dark feminine, glamour magic and letting go of shame.",
    category: "love",
    publishedAt: "2026-10-27",
    updatedAt: "2026-10-27",
    readingMinutes: 5,
    excerpt:
      "Ayana Forbes on becoming magnetic AF: pleasure, money, Lilith and the dark feminine goddesses, glamour magic and dropping shame for good.",
    heroImage: {
      src: "/podcast/ayana-forbes.jpg",
      alt: "MY SZN the podcast, Scorpio season: Magnetic AF with Ayana Forbes and Betty Andrews",
      width: 1200,
      height: 670,
    },
    ogImage: {
      src: "/podcast/ayana-forbes.jpg",
      alt: "How to be magnetic AF with Ayana Forbes on the MY SZN podcast",
      width: 1200,
      height: 670,
    },
    intro: [
      "Being magnetic comes from owning your desires, prioritising your pleasure and loving the parts of yourself you were taught to hide, and this Scorpio season episode of the MY SZN podcast goes all the way into how. My guest is [Ayana Forbes](/podcast/magnetic-af-ayana-forbes), spiritual guide and founder of The Risen Goddess Collective, who brings ancient goddess wisdom into real modern life so women can take back their power, their pleasure and their money.",
      "Ayana has lived multiple lives (exotic dancer, getting sober, building businesses, divorce, then finding the goddess archetypes that healed her) and she shares every bit of it, including how she moved out of shame and into the version of herself who refuses to shrink for anyone.",
    ],
    sections: [
      {
        heading: "Magnetism, money and manifestation",
        body: [
          "Ayana's whole approach starts with pleasure. We talk about why self-worth, enjoying your life and letting yourself feel good are part of how abundance actually finds you, and why a woman who is having a delicious time draws money, people and opportunities towards her.",
          "This is the same thread that runs through Scorpio season, the eighth house energy of shared money, desire and power, so pair this episode with the [Scorpio season guide](/blog/scorpio-season-2026) and the [Taurus full moon](/blog/full-moon-in-taurus-2026), your money moon of the season.",
        ],
      },
      {
        heading: "The dark feminine: Lilith, Hecate, Hathor and Aphrodite",
        body: [
          "We go deep into working with the goddesses, from Lilith (who shows where you refuse to be tamed) and Hecate (the witch at the crossroads) to Hathor (joy, music and sensual pleasure) and Aphrodite (love, beauty and desire). Ayana explains how each one helps you love the parts of you that were labelled too much.",
          "Lilith lives in your birth chart too, so once you have [your free chart](/chart), look up her sign and house and you will see exactly where your untamed self is asking to be let out.",
        ],
      },
      {
        heading: "Glamour magic and sexual power",
        body: [
          "Glamour magic is beauty as ritual: getting ready with intention, mirror work and becoming your own muse. Ayana shares how she uses it to step into her sexual power, and how that energy spills into everything else she creates.",
          "Your Venus sign describes your own style of beauty and pleasure, so [read up on your Venus](/blog/venus-sign-and-how-you-love) and build your rituals around it.",
        ],
      },
      {
        heading: "F*ck the patriarchy (and people-pleasing)",
        body: [
          "We talk about dropping the male gaze, releasing the shame you were handed and setting boundaries without apologising, which is where the magnetism really kicks in. This one is for the witches, the goddesses and every woman who has ever been called TOO MUCH. [Listen to the full episode here](/podcast/magnetic-af-ayana-forbes) and follow Ayana at @therisengoddess.",
        ],
      },
    ],
    cta: {
      heading: "Bring your magnetism into the Bad B*tch Coven",
      body: "Your chart, your season, monthly rituals and a coven of baddies who love you at full volume, all in one place.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    closing: {
      heading: "your magnetism, read for",
      pink: "your chart",
      body: "See where your Lilith, your Venus and your pleasure live in your own birth chart, then work with them every season inside the Bad B*tch Coven.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "Who is Ayana Forbes?",
        answer:
          "Ayana Forbes is a spiritual guide and the founder of The Risen Goddess Collective. She teaches women to work with goddess archetypes to reclaim their power, pleasure and money.",
      },
      {
        question: "Where can I listen to the Ayana Forbes MY SZN podcast episode?",
        answer:
          "How to be MAGNETIC AF: Less Shame, More Pleasure & More Money with Ayana Forbes is on Spotify, Apple Podcasts and the MY SZN podcast page at itsmyszn.com/podcast.",
      },
      {
        question: "What is the dark feminine?",
        answer:
          "The dark feminine is the side of feminine energy linked to desire, rage, intuition, sexuality and power, often worked with through goddesses such as Lilith and Hecate. Working with it means accepting the parts of yourself you were taught to hide.",
      },
    ],
    related: ["reinvent-yourself-gala-darling", "venus-sign-and-how-you-love", "scorpio-season-2026"],
  },
  // Mercury retrograde in Scorpio. Stations from lib/sky-bank.ts (Rx 20°58' Scorpio 07:12 UTC 24 Oct,
  // direct 5°02' Scorpio 15:53 UTC 13 Nov); shadow dates and the cazimi (14:30 UTC 4 Nov) computed
  // from the same Swiss Ephemeris. Backdated to Wednesday 28 Oct on purpose.
  {
    slug: "mercury-retrograde-scorpio-2026",
    title: "Mercury Retrograde in Scorpio 2026: What It Means, What to Do and What to Avoid",
    metaTitle: "Mercury Retrograde October-November 2026: Dates, Meaning & What to Do",
    description:
      "Mercury is retrograde in Scorpio from 24 October to 13 November 2026, with Venus retrograde alongside it. The exact dates, the shadow period, what to look out for, what to do and what not to do, plus what it means for every sign.",
    category: "moon-transits",
    publishedAt: "2026-10-28",
    updatedAt: "2026-11-02",
    readingMinutes: 9,
    excerpt:
      "Mercury is retrograde in Scorpio until 13 November with Venus retrograde right beside her, so secrets are spilling, exes are texting and every conversation is going DEEEEP. The dates, the do's, the don'ts and what it means for your sign, babe. 🦂",
    intro: [
      "Okayyyy baddies, Mercury is retrograde in Scorpio from Saturday 24 October to Friday 13 November 2026, moonwalking backwards from 20°58' Scorpio to 5°02' Scorpio, which means three whole weeks of rereading, renegotiating, revisiting and FINALLY saying the thing you've been swallowing, in the sexiest, most secretive, most private-investigator sign of the entire zodiac. 🦂",
      "Venus is retrograde at the exact same time, so your love life, your bank account and your sense of what you're worth are ALL up for review, and the move here is to stop panicking about your Wi-Fi, slow right down and use this as your excuse to clean up every person, habit and money leak that's been draining your magic before Mercury turns direct and you get to go full speed again. 💅",
    ],
    sections: [
      {
        heading: "Mercury retrograde 2026 dates and times",
        body: [
          "Screenshot these, babe. Every date comes from the same Swiss Ephemeris that powers every chart inside MY SZN, New York time first, with the UK and LA right beside it.",
        ],
        items: [
          { name: "Pre-shadow begins: 4 October", body: "Mercury first crossed 5° Scorpio on 4 October, so the conversation, the contract, the person or the feeling that popped up from then onwards is part of this storyline, and it's almost definitely coming back for a sequel." },
          { name: "Mercury stations retrograde: 24 October", body: "Exact at 3:12am in New York on Saturday 24 October (8:12am in the UK and 12:12am in LA), at 20°58' Scorpio, AKA the moment the group chat got weird." },
          { name: "The cazimi reset: 4 November", body: "Mercury meets the Sun right in the middle of the retrograde on the morning of Wednesday 4 November in New York (afternoon in the UK), and this is your lightbulb day, when the fog lifts and you suddenly SEE what this whole saga has been teaching you. Keep your notes app open allll day. ✨" },
          { name: "Mercury stations direct: 13 November", body: "Exact at 10:53am in New York on Friday 13 November (3:53pm in the UK and 7:53am in LA), at 5°02' Scorpio, and Venus turns direct later that SAME day, so the whole sky exhales at once." },
          { name: "Post-shadow ends: 30 November", body: "Mercury gets back to 20°58' Scorpio on 30 November, so let your big launches, signatures and life-changing decisions marinate until then if you possibly can." },
        ],
      },
      {
        heading: "What Mercury retrograde actually means",
        body: [
          "Mercury rules your mind, your mouth, your messages, your contracts, your tech, your travel and every single deal you make, and roughly three times a year she looks like she's moving backwards from where we're standing on Earth, so everything she rules slows down, doubles back and demands a second look.",
          "That's why emails vanish, plans flip at the last minute, your laptop freezes mid-pitch and the ex you blocked in 2023 suddenly reappears with a 'hey stranger', and it's also why retrogrades are POWERFUL for anything starting with RE: reviewing, rewriting, reconnecting, renegotiating, reclaiming and releasing. 🔁",
        ],
      },
      {
        heading: "Why Mercury retrograde in Scorpio hits different",
        body: [
          "Scorpio is the sign of secrets, sex, power, shared money, psychology and total transformation, so when the planet of communication goes backwards here, the small talk is OVER and the conversations become the ones that change everything: the confession, the money talk with your partner, the truth about why you really walked away. 🖤",
          "Mercury stays in Scorpio for the entire retrograde, so these three weeks have ONE flavour, and it's depth. Hidden information floats to the surface, you can see straight through anyone performing for you and your intuition gets so sharp it's borderline witchy, which makes this a STUNNING time for shadow work, therapy, research and getting to the bottom of anything that's felt murky.",
          "With Venus retrograde alongside her, slipping back from Scorpio into Libra on 25 October, the review covers your relationships and your money too, so expect the past to show up in your heart AND your bank account at the same time, babe.",
        ],
      },
      {
        heading: "What to look out for",
        body: ["Here's where this retrograde loves to show up, so you can clock it the second it happens. 👀"],
        items: [
          { name: "🔮 Secrets spilling", body: "Scorpio hides things and retrograde Mercury digs them right back up, so the receipts you weren't meant to see, or the truth you've been sitting on yourself, are verrrry likely to surface." },
          { name: "💌 Exes and old flames", body: "With Venus retrograde too, the person you swore you were SO over may slide into your DMs fishing for closure, a second chance or simply your attention, and you get to decide from your throne whether they deserve a reply." },
          { name: "💸 Money mix-ups", body: "Scorpio rules shared money, debts, taxes and investments, so keep an eye out for invoice errors, late payments, surprise fees and wildly confusing chats about who owes who." },
          { name: "🔥 Power struggles", body: "Words cut deeper under a Scorpio retrograde, tempers spark faster and people blurt out things they mean but would normally keep locked away, so pick your battles like the queen you are." },
          { name: "📱 Tech and travel chaos", body: "The classics still apply, so back up your phone, leave extra time at the airport and screenshot every booking like your sanity depends on it." },
        ],
      },
      {
        heading: "What to do during Mercury retrograde",
        body: ["This is your season to go back, clean up and get CLEAR, so use these three weeks on purpose, babe. 🧹"],
        items: [
          { name: "Do your shadow work", body: "Journal on the stories you inherited about power, sex, money and trust, because Scorpio Mercury hands you the exact words for things you've only ever felt in your body, and naming them is how you take your power back." },
          { name: "Read the small print like a lawyer", body: "Reread every contract twice, ask the awkward questions and get every agreement in writing, especially anything involving shared money, loans or investments." },
          { name: "Finish what you started", body: "Pick up the half-written book, the course you bought and never opened and the launch you shelved, because unfinished business LOVES getting finished under a retrograde." },
          { name: "Reconnect on YOUR terms", body: "Message the old friend, the former client or the mentor you lost touch with, and let the past bring you something FABULOUS for once." },
          { name: "Get rich-girl honest about money", body: "Audit your subscriptions, chase every unpaid invoice, look at your debts with total honesty and plan your 2027 price rise, all from clarity rather than panic. 💰" },
          { name: "Rest like it's your job", body: "Retrogrades are heavy on the brain, so sleep more, say no more often and let your mind catch up with everything this year has thrown at you." },
        ],
      },
      {
        heading: "What not to do during Mercury retrograde",
        body: ["You're allowed to do allll of these, babe, they just go sooo much smoother after 13 November, or even better, after 30 November. 🙅‍♀️"],
        items: [
          { name: "Rush-signing a big contract", body: "If you absolutely have to sign, read every line, ask every question and get a second pair of eyes on it before your pen touches paper." },
          { name: "Buying a new phone, laptop or car", body: "Mercury rules all three, so wait for her to turn direct, or keep every receipt and warranty like they're love letters." },
          { name: "Launching something brand new", body: "Relaunching, rebranding or reopening something you've done before is PERFECT retrograde energy, while a totally fresh launch thrives once Mercury goes direct." },
          { name: "Running back to the ex for comfort", body: "The nostalgia is REAL under a double retrograde, so make the reunion prove itself after 13 November before you hand over your heart again, babe." },
          { name: "Sending the 2am text", body: "Scorpio Mercury will gift you the most devastating sentence you've ever written, so type it in your notes app, sleep on it and decide in daylight with a face mask on. 🌙" },
          { name: "Assuming you know what they meant", body: "Clarify everything, confirm every plan and ask people what they actually meant, because messages are landing sideways right now." },
        ],
      },
      {
        heading: "Journal prompts for Mercury retrograde in Scorpio",
        body: ["Light a candle, write fast, write messy and keep it completely private, Scorpio style. 🕯️"],
        items: [
          { name: "The truth I keep almost saying", body: "Write the thing you've rehearsed in the shower a hundred times, exactly how you'd say it if there were zero consequences." },
          { name: "Where I handed over my power", body: "List the people, habits and money patterns holding more of your power than they deserve, then write how you're snatching each one back." },
          { name: "The unfinished business", body: "Name the project, conversation or relationship that never got its ending, and write the ending YOU choose for it now." },
        ],
      },
      {
        heading: "What Mercury retrograde in Scorpio means for every sign",
        body: [
          "Read for your rising sign first, because it tells you which house this retrograde is moving through, then read for your sun sign as your second layer. ♏",
        ],
        items: [
          { name: "Aries", body: "Your house of shared money, intimacy and other people's resources gets the retrograde, so debts, taxes, investments and the money conversation with your partner all want a second look. Slow down with the numbers and let the deep emotional talk happen too, warrior queen." },
          { name: "Taurus", body: "Partnership is where this plays out for you, so a lover, a client or a business partner circles back with unfinished business. Listen more than you speak, then say EXACTLY what you need without softening a single word." },
          { name: "Gemini", body: "Mercury is your ruler and she's reviewing your house of work, health and routines, so expect the schedule to wobble and your body to beg for rest. Fix the systems that keep failing you instead of white-knuckling through." },
          { name: "Cancer", body: "Romance, creativity and joy are under review, so an old flame, an old hobby or a creative project you abandoned comes back to life. Play with it again before you decide what deserves a place in your next chapter." },
          { name: "Leo", body: "Home and family carry this one for you, so family conversations, a move, a renovation or something about your roots needs a rethink. Old family stories are ready to be rewritten in your own glorious words." },
          { name: "Virgo", body: "As one of Mercury's own signs, you feel this loudly in your house of voice, siblings, neighbours and short trips, so messages go astray and your words carry extra weight. Proofread everything, then use the time to write something brutally honest." },
          { name: "Libra", body: "Your own money, income and self-worth are in the spotlight, with Venus, your ruler, retrograde too, so invoices, pricing and spending habits need a clear-eyed review. Raise those rates once both planets are direct on 13 November." },
          { name: "Scorpio", body: "The whole retrograde is happening in YOUR sign, so you are the project. How you show up, how you speak up and who you're becoming are all being rewritten, so give yourself full permission to change your mind about who you want to be." },
          { name: "Sagittarius", body: "This moves through your most private house of rest, dreams and the subconscious, so old memories and buried feelings rise up, usually at 3am. Rest, journal and keep a notebook beside the bed for the downloads." },
          { name: "Capricorn", body: "Friends, community and long-term dreams get reviewed, so an old friendship or a group you left reappears and a goal you shelved starts calling your name again. Decide which circles truly deserve your energy in 2027." },
          { name: "Aquarius", body: "Career and reputation are where Mercury doubles back, so a past employer, an old pitch or a professional decision returns for round two. Polish your plans now and take the big public leap after 13 November." },
          { name: "Pisces", body: "Your beliefs, your studies and your travel plans get rearranged, so triple check bookings and revisit the course or teaching you started and never finished. A big dream about your future comes back louder than ever." },
        ],
      },
      {
        heading: "Do this retrograde with a coven behind you",
        body: [
          "Retrogrades are SO much easier when you know exactly where they land in your own chart, and that's what the Bad B*tch Coven is for: a platform written for YOUR birth chart and Human Design, so every retrograde, full moon and eclipse is explained for you, plus a live coven circle every month, rituals for every new and full moon and a whole coven of baddies to voice note the second your ex texts. 📲",
          "The Bad B*tch Coven opens on 9 November for four days only, and founding witches lock in $44 a month for as long as they stay. Our FIRST EVER event is the 11/11 manifestation workshop, two days before Mercury and Venus both turn direct, so you get to call in everything you want for 2027 right as the sky starts moving forward again. [Join the Bad B*tch Coven](/baddie-coven) and do this retrograde with us, babe. 🦄",
        ],
      },
    ],
    cta: {
      heading: "Your retrograde, read for YOUR chart",
      body: "Inside the Bad B*tch Coven every retrograde, full moon and eclipse is written for your birth chart, with a live coven circle every month and a coven of baddies on speed dial. Opens 9 November for four days, $44 a month for founding witches.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    closing: {
      heading: "do this retrograde with",
      pink: "your coven.",
      body: "The Bad B*tch Coven opens 9 November for four days only. Founding witches lock in $44 a month for as long as they stay, and our first ever event is the 11/11 manifestation workshop.",
      label: "join the bad b*tch coven 🦄",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "When is Mercury retrograde in 2026?",
        answer:
          "The last Mercury retrograde of 2026 runs from 24 October to 13 November, entirely in Scorpio. It stations retrograde at 20°58' Scorpio at 3:12am New York time on 24 October and turns direct at 5°02' Scorpio at 10:53am New York time on 13 November.",
      },
      {
        question: "When does the Mercury retrograde shadow period end?",
        answer:
          "The pre-shadow began on 4 October, when Mercury first reached 5° Scorpio, and the post-shadow ends on 30 November, when Mercury returns to 20°58' Scorpio, the degree where the retrograde began.",
      },
      {
        question: "What does Mercury retrograde in Scorpio mean?",
        answer:
          "It brings hidden information, secrets and deep conversations to the surface, and asks you to review shared money, intimacy, power dynamics and anything left unfinished. It's an excellent time for shadow work, research and honest conversations.",
      },
      {
        question: "What should you not do during Mercury retrograde?",
        answer:
          "Avoid rushing big contracts, buying new tech or a car, launching something brand new or making assumptions about what people mean. If you have to do any of these, read everything twice and keep every receipt.",
      },
      {
        question: "Is Venus retrograde at the same time?",
        answer:
          "Yes. Venus is retrograde from 3 October to 13 November 2026, moving from Scorpio back into Libra, so love, money and self-worth are under review alongside communication. Both planets turn direct on 13 November.",
      },
      {
        question: "Should I read for my sun sign or rising sign?",
        answer:
          "Rising sign first, because it tells you which house of your chart the retrograde moves through. Your sun sign works as a second read, or as your main one if you don't know your birth time.",
      },
    ],
    related: ["scorpio-season-2026", "full-moon-in-taurus-2026", "the-baddie-coven"],
  },
  // Cancer full moon, the last full moon of 2026, written 17 Dec 2026 to sell the Cancer Full Moon report
  // (/reports/full-moon-cancer). Swiss Ephemeris: Moon 2°13' Cancer, exact 01:28 UTC 24 Dec = 8:28pm 23 Dec New York,
  // Neptune 1°39' Aries square the Moon and Sun (orb 0°34'), Saturn 8° Aries, Capricorn New Moon 7 Jan 2027 3:00pm New York.
  {
    slug: "full-moon-in-cancer-2026",
    title: "Full Moon in Cancer 2026: The Last Full Moon of the Year Brings You Home",
    metaTitle: "Full Moon in Cancer December 2026: Meaning, Date, Ritual + Every Sign",
    description:
      "The Cancer full moon on 23 December 2026 lands at 2°13' Cancer, exactly square Neptune, two days after the solstice. The meaning, the Cold Moon, a release ritual, journal prompts and what it means for every sign.",
    category: "moon-transits",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 8,
    excerpt:
      "The last full moon of 2026 lands in Cancer, the sign of home, family and feeling safe, two days after the solstice. The meaning, the ritual and what it means for your sign.",
    intro: [
      "The full moon in Cancer lands at 2°13' Cancer on Wednesday 23 December 2026, exact at 8:28pm New York time (5:28pm in Los Angeles and 1:28am on Thursday 24 December in the UK), with the Sun sitting opposite at 2°13' Capricorn. It's the last full moon of 2026, the December Cold Moon, arriving two days after the winter solstice, and it shines a big, glowing spotlight on home, family, your body and what you need to feel safe enough to receive.",
      "Cancer rules where you come from and Capricorn rules what you're building, so this moon stretches right across the axis of your private life and your public ambitions, and with Neptune squaring it almost to the minute, it's asking you to put down everything you've been carrying for other people before you walk into 2027, babe.",
    ],
    sections: [
      {
        heading: "Why the Cancer full moon matters so much this year",
        body: [
          "Every full moon puts the Sun and Moon in opposite signs, and Capricorn season always opens with a full moon in Cancer, so the year ends in a tender tug of war between home and career, between being held and holding it all together.",
          "Cancer is the cardinal water sign ruled by the Moon herself, so this is the Moon in her own home, at her most emotional, most intuitive and most protective. Feelings run deep this week, memories come up out of nowhere and your body tells you very clearly what (and who) feels safe.",
          "Capricorn, on the Sun's side, wants structure, results and a five-year plan, and it arrives right as everyone is trying to wrap up the year, finish the work and get home for the holidays. This full moon is the reminder that your success means nothing if you're running on empty, so it asks you to look after yourself as well as you look after everyone else.",
        ],
      },
      {
        heading: "The themes of the Cancer full moon",
        body: ["Whatever has been growing in these five areas of your life since the Cancer new moon in July reaches its fullest point this week, so notice where each one shows up for you."],
        items: [
          { name: "Home and family", body: "Cancer is the sign of your home, your roots and the family you were born into (and the one you chose), so family patterns, holiday dynamics and where you live all come into sharp focus right when you're spending more time with them." },
          { name: "Emotional safety", body: "This moon shows you exactly where you feel safe and where you've been bracing, so notice who you relax around and who leaves you exhausted, because your nervous system is giving you the answer." },
          { name: "Mothering and caretaking", body: "The caretaker story gets LOUD under a Cancer moon. If you're the one who remembers every birthday, holds everyone's feelings and never asks for help, this is the moment to give some of that care back to yourself." },
          { name: "Receiving", body: "Cancer is a sign that receives, so this moon shows you where you've been blocking love, help and money by doing it all yourself, and where you're ready to let it land." },
          { name: "Letting go", body: "Full moons are for releasing, and crabs famously hold on, so this is the moment to loosen your grip on the guilt, the old family rules and the version of you who had to earn her rest." },
        ],
      },
      {
        heading: "What you need to know about this full moon",
        body: ["Every time here is New York time, from the same Swiss Ephemeris that powers every chart inside MY SZN."],
        items: [
          { name: "It's exactly square Neptune", body: "Neptune sits at 1°39' Aries, square both the Moon and the Sun within a degree, forming a cardinal T-square across Cancer, Capricorn and Aries. Neptune is the planet of dreams, intuition and dissolving, so boundaries may feel blurry and emotions extra big this week, and it's a beautiful moon for letting old stories dissolve, as long as you check the facts before making any big decisions." },
          { name: "It's two days after the solstice", body: "The Sun moved into Capricorn on 21 December, the darkest point of the year in the northern hemisphere, so this full moon lights up the first days of the light coming back. It's perfect for closing 2026 properly before you start planning the next year." },
          { name: "Mercury moves into Capricorn on Christmas Day", body: "Mercury enters Capricorn at 1:22pm on 25 December, so once the feelings have landed, your mind gets practical and strategic. Feel it on the 23rd, then make the plan after Christmas." },
          { name: "Mars stations retrograde on 10 January", body: "Mars turns retrograde in Virgo on 10 January, so use the window between this full moon and the Capricorn new moon on 7 January to rest, review and choose your 2027 goals, then build them slowly once Mars slows down." },
        ],
      },
      {
        heading: "A Cancer full moon release ritual",
        body: [
          "Make it soft and make it cosy. Run a bath with salts, put on your softest pyjamas and get comfortable somewhere you feel completely safe, because Cancer energy loves a ritual done at home, close to the water.",
          "Write down everything you're done carrying into 2027: the guilt, the family expectations, the people you mother who never mother you back and every rule about having to earn your rest. Read it out loud, then tear it up and wash your hands, letting the water take it all away.",
          "Then write a second list of what you want to receive in 2027, from love and help to money and rest, and read it out loud like it's already yours. Keep it in [your MY SZN journal](/journal) so it sits right next to your chart.",
        ],
      },
      {
        heading: "Journal prompts for the Cancer full moon",
        body: ["Write fast, write honestly and don't edit a single word until you've finished."],
        items: [
          { name: "What I'm done carrying", body: "List every responsibility, feeling or expectation you've picked up for someone else this year, and circle the ones you're giving back." },
          { name: "Where I feel safe", body: "Write about the people, places and moments where your body fully relaxes, then write down how to have more of them in 2027." },
          { name: "How I'll mother myself", body: "Write the care you give everyone else, then write how you'll give that same care to yourself before the Capricorn new moon on 7 January." },
        ],
      },
      {
        heading: "Cancer full moon affirmations",
        body: ["Say them out loud, write them on your mirror or keep them in [your affirmations deck](/affirmations)."],
        items: [
          { name: "I am safe to receive love, help and money.", body: "For every time you've done it all yourself." },
          { name: "I give myself the care I give everyone else.", body: "For the caretaker who never gets looked after." },
          { name: "I release what was never mine to carry.", body: "For the family stories and guilt you're done with." },
        ],
      },
      {
        heading: "What the Cancer full moon means for every sign",
        body: [
          "Read for your rising sign first, because it tells you which house this full moon lands in, then read for your sun sign as a second layer.",
        ],
        items: [
          { name: "Aries", body: "This lands at the base of your chart in your house of home, family and roots, with Neptune in your own sign squaring it, so something about where you live or a family pattern comes to a head. Your career has had a lot of you this year, and home wants you back." },
          { name: "Taurus", body: "This lands in your house of voice, siblings and your everyday world, so the conversation you've been avoiding is ready to happen. Say the true thing kindly, and say it before the new year." },
          { name: "Gemini", body: "This lands in your house of money, income and self-worth, so your earnings and what you think you deserve come into focus. Notice where you've been giving discounts on yourself, and stop." },
          { name: "Cancer", body: "This is YOUR full moon, landing in your own sign and your house of self, so you see yourself clearly, body, needs and all. A chapter of looking after everyone else is complete, and it's your turn to be looked after." },
          { name: "Leo", body: "This lands in your most private house of rest, endings and the subconscious, so dreams get vivid and old feelings rise up to be released. Rest is the assignment over the holidays, and your intuition is LOUD." },
          { name: "Virgo", body: "This lands in your house of friends, community and big dreams, so a group or a wish you've held for years reaches a point of clarity. Look closely at which friends feel like home and which ones drain you." },
          { name: "Libra", body: "This lands at the top of your chart in your house of career and reputation, so something professional peaks, finishes or finally gets seen. Celebrate how far you've come before you set the next goal." },
          { name: "Scorpio", body: "This lands in your house of travel, study, beliefs and big adventures, so a belief you were raised with is ready for an upgrade. A trip, a course or a whole new philosophy for 2027 comes into focus." },
          { name: "Sagittarius", body: "This lands in your house of shared money, intimacy and other people's resources, so debts, joint finances or an emotional truth inside a close bond come to the surface. Going deep pays off for you this week." },
          { name: "Capricorn", body: "With the Sun in your own sign and this moon in your house of partnership, a relationship, a client or a business partner reaches a moment of truth. The balance between what you give and what you get back becomes impossible to ignore." },
          { name: "Aquarius", body: "This lands in your house of work, routines and health, so your daily life gets an audit. Your workload, your body and your habits reach a point where something shifts towards more rest and more care." },
          { name: "Pisces", body: "This lands in your house of creativity, romance and joy, so a creative project, a love affair or your relationship with fun comes into full bloom. Let yourself enjoy what you've made, babe." },
        ],
      },
      {
        heading: "The Lineage Plot Twist: your Cancer full moon, written for YOUR chart",
        body: [
          "Your sign gives you the headline, and your birth chart gives you the whole story, because this full moon lands in one exact house of your chart and sets off your own planets in a way nobody else's does.",
          "The Lineage Plot Twist is my end-of-year emotional liberation experience: your personalised Cancer Full Moon report, written by hand from your birth chart, showing exactly where she lands for you, your natal Moon and 4th house, the inherited patterns worth exploring and what you're releasing before 2027, plus my emotional liberation healing experience with EFT tapping and a future-self manifestation activation.",
          "Your lineage can have a plot twist, babe. We're leaving the generational baggage in 2026, because we've got some BIGGGGG lives to live.",
          "It's $66, there are only 10, and your report arrives within 48 hours of your birth details landing. [Claim your Lineage Plot Twist here](/reports/full-moon-cancer), babe.",
        ],
      },
    ],
    cta: {
      heading: "Your lineage can have a plot twist, babe",
      body: "Your personalised Cancer Full Moon report written from your birth chart, plus my emotional liberation healing experience and future-self manifestation activation. $66, only 10.",
      label: "get my report",
      href: "/reports/full-moon-cancer",
    },
    closing: {
      heading: "walk into 2027 held, rested and",
      pink: "ready",
      body: "The Lineage Plot Twist: your personalised Cancer Full Moon report, my emotional liberation healing experience and a future-self manifestation activation. $66, only 10.",
      label: "get my report 🌕",
      href: "/reports/full-moon-cancer",
    },
    faqs: [
      {
        question: "When is the full moon in Cancer 2026?",
        answer:
          "It's exact at 2°13' Cancer on 23 December 2026 at 8:28pm New York time, which is 5:28pm in Los Angeles and 1:28am on 24 December in the UK. Its energy is felt across the couple of days either side.",
      },
      {
        question: "What does the Cancer full moon mean?",
        answer:
          "It highlights home, family, emotional safety, caretaking and receiving, set against Capricorn's themes of career, structure and ambition. It's a moment to release what you've been carrying for other people and give yourself the care you give everyone else.",
      },
      {
        question: "Is the December 2026 full moon the Cold Moon?",
        answer:
          "Yes. The December full moon is traditionally called the Cold Moon, and in 2026 it falls in Cancer two days after the winter solstice, making it the last full moon of the year.",
      },
      {
        question: "What should I do on the Cancer full moon?",
        answer:
          "Rest, do a soft release ritual at home, journal about what you're done carrying and write down what you want to receive in 2027. With Neptune squaring this moon, check the facts before any big decisions and make your plans after Mercury enters Capricorn on 25 December.",
      },
      {
        question: "Should I read for my sun sign or rising sign?",
        answer:
          "Rising sign first, because it determines which house of your chart the full moon falls in. Your sun sign works as a second read, or as your main one if you don't know your birth time. For the exact house and planets in your own chart, get the personalised Cancer Full Moon report.",
      },
    ],
    related: ["capricorn-season-2026", "new-moon-vs-full-moon", "full-moon-in-taurus-2026"],
    heroImage: {
      src: "/signs/cancer.jpg",
      alt: "Cancer artwork: a woman in profile with a gold crab in her hair, a gold moon behind her and the word Cancer across a shell",
      width: 1200,
      height: 604,
    },
  },
  // Taurus full moon, the first lunation of Scorpio season. Degrees and times from the same Swiss
  // Ephemeris (Moon 2°45' Taurus, exact 04:11 UTC 26 Oct, Pluto 3°06' Aquarius square to the minute).
  {
    slug: "full-moon-in-taurus-2026",
    title: "Full Moon in Taurus 2026: Your Money Moon in Scorpio Season",
    metaTitle: "Full Moon in Taurus 2026: Meaning, Date & What It Means for You",
    description:
      "The Taurus full moon on 26 October 2026 lands at 2°45' Taurus in Scorpio season, square Pluto with Venus retrograde. The meaning, themes, rituals and what it means for every sign.",
    category: "moon-transits",
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-23",
    readingMinutes: 8,
    excerpt:
      "The first full moon of Scorpio season lands in Taurus, the sign of money, worth and pleasure, exactly square Pluto. The themes, the timing and what it means for your sign.",
    intro: [
      "The full moon in Taurus lands at 2°45' Taurus on Monday 26 October 2026, exact at 12:11am New York time (9:11pm on Sunday 25 October in Los Angeles and 4:11am in the UK), with the Sun sitting opposite at 2°45' Scorpio. It's the first full moon of [Scorpio season](/blog/scorpio-season-2026), and it shines a big, glowing spotlight on money, self-worth, pleasure and how much you actually let yourself receive.",
      "Taurus rules what you own and Scorpio rules what you share, so this moon stretches right across the axis of your money, your body, your desire and your power, and with Pluto squaring it almost to the minute, it's asking you to get honest about what you're worth and then charge like you mean it, babe.",
    ],
    sections: [
      {
        heading: "Why a Taurus full moon in Scorpio season hits different",
        body: [
          "Every full moon puts the Sun and Moon in opposite signs, and Scorpio season always delivers its full moon in Taurus, so the two signs end up in a delicious tug of war between having and merging, between the money in your own account and the money, intimacy and power you share with other people.",
          "Taurus is the fixed earth sign ruled by Venus, the sign of your body, your bank balance, your senses, your values and the slow, luxurious pleasure of building something that lasts. The Moon is exalted in Taurus, which means she's at her most comfortable and most nourished here, so emotions this week land in the body first: in your appetite, your cravings, your spending and the moment your nervous system finally relaxes because you feel safe.",
          "Scorpio, on the Sun's side, wants depth, truth and transformation, and this year it arrived with Mercury retrograde in Scorpio and Venus retrograde too, so everything you'd normally keep in a locked drawer is ready to come up for air under a verrrry bright moon.",
        ],
      },
      {
        heading: "The themes of the Taurus full moon",
        body: ["Whatever has been growing in these five areas of your life since the spring reaches its fullest point this week, so notice where each one shows up for you."],
        items: [
          { name: "Money and receiving", body: "Taurus is the sign of your own money, your income and your sense of what you deserve, so this full moon shows you exactly where you've been undercharging, overgiving or playing small with your prices, and where you're ready to let MOOOORE in." },
          { name: "Self-worth", body: "Your worth and your net worth love to get tangled up together, and this moon untangles them, showing you which money stories were handed to you by your family and which ones actually belong to the rich baddie you're becoming." },
          { name: "Pleasure and the body", body: "Taurus wants you fed, rested, touched and adorned, so notice where you've been denying yourself pleasure until you've somehow 'earned' it, and give yourself some of it now." },
          { name: "Stability and security", body: "Something you've been building for a while reaches a point of fullness, whether that's your savings, your client list, your home or a relationship, and you get to see clearly which parts are solid and which parts have been propped up with hope." },
          { name: "Letting go", body: "Full moons are for releasing, and Taurus is famously stubborn, so this is the moment to loosen your grip on the habit, the price point, the possession or the person you've outgrown and have kept purely because it feels familiar." },
        ],
      },
      {
        heading: "What you need to know about this full moon",
        body: ["Every time here is New York time, from the same Swiss Ephemeris that powers every chart inside MY SZN."],
        items: [
          { name: "It's exactly square Pluto", body: "Pluto sits at 3° Aquarius, square both the Moon and the Sun almost to the minute, forming a fixed T-square across Taurus, Scorpio and Aquarius. Pluto is the planet of power, control and total transformation, so the money and worth themes this week arrive with real intensity, along with a huge opportunity to take your power back from whatever, or whoever, has been holding onto it." },
          { name: "Venus, the ruler of Taurus, is retrograde", body: "Venus rules this moon and she's retrograde until 13 November, having slipped back into Libra on 25 October, which makes this the perfect moon for reviewing what you value, what you charge and what you spend. Raise your prices, cancel the subscriptions you never use and save the big luxury purchase for after Venus turns direct." },
          { name: "Mercury is retrograde in Scorpio", body: "Mercury turned retrograde at 20°58' Scorpio on 24 October, so reread the contract, double check the invoice and let money conversations happen slowly and honestly. Old money stories and old financial loose ends are likely to come back for a second look, and you get to deal with them properly this time." },
          { name: "It's early in the sign", body: "At 2° Taurus this moon carries fresh, raw energy, so the feelings may arrive first and the understanding a day or two later. Pay attention to whatever comes up between Sunday and Tuesday, because that's the real message." },
        ],
      },
      {
        heading: "How to work with the Taurus full moon",
        body: [
          "Make it sensual and make it rich. Light a candle, run a bath, put on something that feels expensive against your skin and sit down with your bank statements and your journal, because Taurus energy loves a ritual you can touch, taste and smell.",
          "Write down every money belief you inherited, circle the ones you're ready to release and burn them safely, or tear them up and throw them away. Then write the number you're calling in, the price you're raising and the pleasure you're giving yourself this month, and read the whole list out loud like you already have it.",
          "Earth rituals land beautifully under this moon, so bury a coin in a plant pot, carry a piece of pyrite or rose quartz in your purse, or charge your crystals in the moonlight on Sunday or Monday night. Take your intentions into [your MY SZN journal](/journal) so they sit right next to your chart.",
        ],
      },
      {
        heading: "Journal prompts for the Taurus full moon",
        body: ["Write fast, write honestly and don't edit a single word until you've finished."],
        items: [
          { name: "What I'm really worth", body: "Write the number you'd charge if you knew, without a shadow of doubt, that you were worth it, then write down exactly what stops you charging it right now." },
          { name: "The money story I'm done with", body: "Write the sentence about money you heard most growing up, then rewrite it the way a rich baddie would say it." },
          { name: "The pleasure I've been postponing", body: "List five pleasures you keep saving for 'one day' and choose one to give yourself before the new moon in Scorpio on 9 November." },
        ],
      },
      {
        heading: "Taurus full moon affirmations",
        body: ["Say them out loud, write them on your mirror or keep them in [your affirmations deck](/affirmations)."],
        items: [
          { name: "I am worthy of receiving more than I ever thought possible.", body: "For every time you've talked yourself down on price." },
          { name: "Money flows to me easily, and I let it stay.", body: "For saving, investing and keeping what you earn." },
          { name: "My pleasure is a priority, and my body is safe.", body: "For the Taurus moon that wants you fed, rested and adorned." },
        ],
      },
      {
        heading: "What the Taurus full moon means for every sign",
        body: [
          "Read for your rising sign first, because it tells you which house this full moon lands in, then read for your sun sign as a second layer.",
        ],
        items: [
          { name: "Aries", body: "This lands in your house of money, income and self-worth, so it's an all-out money moon for you, babe. Your prices, your pay and your sense of what you deserve come into sharp focus, and this is your moment to ask for MORE." },
          { name: "Taurus", body: "This is YOUR full moon, landing in your own sign and your house of self, so you see yourself clearly, body, style and all. A chapter of how you show up is complete, and the version of you who knows her worth is ready to step forward." },
          { name: "Gemini", body: "This lands in your most private house of rest, endings and the subconscious, so your money and worth stories surface through dreams, your body and feelings that arrive before the words do. Rest is the assignment, and your intuition is LOUD." },
          { name: "Cancer", body: "This lands in your house of friends, community and big dreams, so a group, a network or a wish you've held for years reaches a point of clarity. Look closely at who's genuinely invested in your rise and which circles deserve your energy." },
          { name: "Leo", body: "This lands at the top of your chart in your house of career and reputation, so something professional peaks, finishes or finally gets seen. Your ambition is fully lit, and you get to decide what you want to be known (and paid) for." },
          { name: "Virgo", body: "This lands in your house of travel, study, beliefs and publishing, so a belief about money or success is ready for an upgrade. A course, a trip, a teaching opportunity or a big idea about your future comes into focus." },
          { name: "Libra", body: "This lands in your house of shared money, intimacy and other people's resources, so debts, investments, joint finances or an emotional truth inside a close bond come to the surface. Going deep pays off for you this week." },
          { name: "Scorpio", body: "With the Sun in your own sign and this moon in your house of partnership, a relationship, a client or a business partner reaches a moment of truth. The balance between what you give and what you get back becomes impossible to ignore." },
          { name: "Sagittarius", body: "This lands in your house of work, routines and health, so your daily life gets an audit. Your workload, your body and the way you earn day to day reach a point where something shifts towards more ease and more pleasure." },
          { name: "Capricorn", body: "This lands in your house of creativity, romance and joy, so a creative project, a love affair or your whole relationship with fun comes into full bloom. Let yourself enjoy what you've built, babe." },
          { name: "Aquarius", body: "This lands at the base of your chart in your house of home, family and roots, with Pluto in your own sign squaring it, so a family money pattern or something about where you live comes up to be transformed, and your foundations get stronger for it." },
          { name: "Pisces", body: "This lands in your house of voice, ideas and communication, so the thing you've been wanting to say, write, post or pitch is ready. Your words have real earning power this week." },
        ],
      },
      {
        heading: "Come and moonifest with me, LIVE",
        body: [
          "I'm celebrating this full moon with BAD B*TCHES MOONIFEST, my brand new money, magic and manifestation workshop, live online on Monday 26 October at 6:30pm UK time (2:30pm in New York and 11:30am in LA), while the Taurus moon is still beautifully full.",
          "Every baddie who books gets her own 7-10 page astrology report written from her birth chart, covering how this full moon hits her chart, her money and self-worth themes, personalised shadow work, journal prompts, affirmations and Full Moon rituals, and it lands in her inbox before we go live. On the night we do Taurus Full Moon astrology, money manifestation, releasing money blocks, shadow work, money magic and EFT tapping or guided hypnosis together, and the full replay is yours to keep if you can't make it live.",
          "It's $44, and you'll want to [book by Sunday 25 October](/events/bad-bitches-moonifest) so I can write your report in time. Come get RICHHH in every way with me, babe.",
        ],
      },
    ],
    cta: {
      heading: "Your Taurus full moon, written for YOUR chart",
      body: "Book BAD B*TCHES MOONIFEST and get your own 7-10 page report showing exactly where this full moon lands in your chart, plus the live money workshop and the full replay, all for $44.",
      label: "I'm ready to moonifest",
      href: "/events/bad-bitches-moonifest",
    },
    closing: {
      heading: "come moonifest with me this",
      pink: "taurus full moon",
      body: "Your own 7-10 page astrology report, the live money, magic and manifestation workshop on Monday 26 October at 6:30pm UK and the full replay, all for $44.",
      label: "I'm ready to moonifest 💸",
      href: "/events/bad-bitches-moonifest",
    },
    faqs: [
      {
        question: "When is the full moon in Taurus 2026?",
        answer:
          "It's exact at 2°45' Taurus on 26 October 2026 at 12:11am New York time, which is 9:11pm on 25 October in Los Angeles and 4:11am on 26 October in the UK. Its energy is felt across the couple of days either side.",
      },
      {
        question: "What does the Taurus full moon mean?",
        answer:
          "It highlights money, self-worth, pleasure, the body and security, set against Scorpio's themes of shared resources, intimacy and power. It's a moment to see clearly what you're worth and release whatever has been blocking you from receiving.",
      },
      {
        question: "Why is the full moon in Taurus during Scorpio season?",
        answer:
          "A full moon always falls in the sign opposite the Sun, so while the Sun moves through Scorpio each year, the full moon lands in Taurus.",
      },
      {
        question: "What should I do on the Taurus full moon?",
        answer:
          "Release old money stories, review your prices and your spending, and do a grounded, sensual ritual that celebrates what you already have. With Venus retrograde, save big impulse purchases until she turns direct on 13 November.",
      },
      {
        question: "Should I read for my sun sign or rising sign?",
        answer:
          "Rising sign first, because it determines which house of your chart the full moon falls in. Your sun sign works as a second read, or as your main one if you don't know your birth time.",
      },
    ],
    related: ["scorpio-season-2026", "new-moon-vs-full-moon", "full-moon-in-aquarius-2026"],
    heroImage: {
      src: "/events/taurus-full-moon.jpg",
      alt: "Taurus full moon artwork: a silver-haired woman with Taurus horns, pink dollar signs and gold stars on lilac",
      width: 854,
      height: 494,
    },
  },
  // Every date and degree below comes from the app's own Swiss Ephemeris (lib/sky-bank.ts for the
  // lunations and stations, ingresses computed the same way), in New York time to match the calendar.
  // The next four season guides, written ahead and held back by goLiveAt. From Capricorn 2026 on they
  // go live 7 to 10 days BEFORE the Sun enters the sign (Betty, 15 Dec 2026), so they're indexed
  // before people start searching. Future guides: set goLiveAt about 10 days before the ingress.
  {
    slug: "scorpio-season-2026",
    title: "It's Scorpio Season, Baby: Your Scorpio Season 2026 Guide",
    metaTitle: "Scorpio Season 2026: Dates, Mercury Retrograde & Themes",
    description:
      "Scorpio Season 2026 runs 23 October to 22 November. The key dates, Mercury and Venus retrograde, both moons, journal prompts and affirmations for the season.",
    category: "zodiac-signs",
    publishedAt: "2026-10-23",
    updatedAt: "2026-10-23",
    goLiveAt: "2026-10-23T09:37:00Z",
    readingMinutes: 5,
    excerpt:
      "Mercury and Venus are both retrograde as the season opens, so Scorpio season starts in the deep end. The dates, the themes, the journal prompts and the affirmations.",
    intro: [
      "It's Scorpio season, baby, and the planets are about to get verrrry interested in everything you keep behind closed doors. Scorpio Season 2026 begins when the Sun enters Scorpio at 5:37am New York time on Friday 23 October and runs until the Sun moves into Sagittarius at 2:23am on Sunday 22 November, and it opens with Mercury stationing retrograde the very next morning while Venus is still retrograde from [Libra season](/blog/libra-season-2026), so this season starts in the deep end.",
      "Scorpio is the fixed water sign, ruled traditionally by Mars and in modern astrology by Pluto, and it governs intimacy, trust, desire, shared money, power and transformation. Libra season asked whether your relationships felt fair, and Scorpio season goes underneath them to find out what is really driving the whole thing.",
    ],
    sections: [
      {
        heading: "Scorpio Season 2026 key dates",
        body: ["Every time below is New York time, from the same Swiss Ephemeris that powers every chart inside MY SZN."],
        items: [
          {
            name: "24 October: Mercury stations retrograde in Scorpio",
            body: "Mercury turns retrograde at 20°58' Scorpio at 3:12am and stays there until 13 November, so reread before you send, research before you sign and let the conversations that matter happen slowly.",
          },
          {
            name: "25 and 26 October: Venus backs into Libra, then the Taurus full moon",
            body: "Venus, still retrograde, slides back into Libra at 5:09am on 25 October. The full moon follows at 2°45' Taurus at 12:11am on 26 October, lighting up the axis between what you own and what you share.",
          },
          {
            name: "9 November: new moon in Scorpio",
            body: "The new moon lands at 16°53' Scorpio at 2:02am, the most private, potent reset of the year for intentions around desire, intimacy, money and power.",
          },
          {
            name: "13 November: Mercury and Venus both turn direct",
            body: "Mercury stations direct at 5°02' Scorpio at 10:53am and Venus at 22°51' Libra at 7:27pm, so the planets of thinking and loving start moving forward on the same day, and the decisions you have been circling for weeks get clear enough to make.",
          },
        ],
      },
      {
        heading: "What Scorpio season is about",
        body: [
          "Scorpio belongs to the eighth house, the part of the chart that holds sex, death, rebirth, debt, inheritance, other people's money and the psychological stuff you usually save for your therapist. Its energy is intense, loyal, private and magnetic, and this is the season when you can smell bullsh*t from across the room, your own included.",
          "With Mercury retrograde for the first three weeks, old feelings, old patterns and old money stories come back up for review, and the gift is getting to look at them with the lights on. Scorpio rewards the woman who is willing to look her jealousy, her control and her fear of being seen in the eye and turn all of it into power, which makes this the best month of the year for shadow work.",
        ],
      },
      {
        heading: "Journal prompts for Scorpio season",
        body: [
          "Write these fast, by candlelight if you are feeling witchy, and without editing. Take them into [your MY SZN journal](/journal), where every entry sits next to your chart and your season.",
        ],
        items: [
          { name: "The want you keep private", body: "Write about the desire you have never said out loud, and what your life would look like if you went after it fully." },
          { name: "Where your power leaks", body: "List the people, habits and money patterns that leave you drained, then circle the one you will deal with before the new moon on 9 November." },
          { name: "The version of you ready to go", body: "Scorpio is death and rebirth, so write a short goodbye letter to a version of you who has done her job, and thank her before you let her go." },
        ],
      },
      {
        heading: "Scorpio season affirmations",
        body: ["Say them out loud, write them on the mirror or keep them in [your affirmations deck](/affirmations), which changes with the season and your sun sign."],
        items: [
          { name: "I am safe to be seen all the way through.", body: "For the real you that usually stays behind a locked door." },
          { name: "My desire is information, and I trust it.", body: "For every want you were taught to feel guilty about." },
          { name: "I release what I have outgrown, and I rise.", body: "For the rebirth Scorpio is famous for." },
        ],
      },
      {
        heading: "Your Scorpio season inside MY SZN",
        body: [
          "[Your personalised season guide](/your-season) shows which house Scorpio lights up in your chart, which matters SO much this year because Mercury retrograde plays out in that same part of your life, and [your moon readings](/your-season/moon) take the Taurus full moon and the Scorpio new moon through your own placements.",
          "For the money side of Scorpio, pair the [Venus Money meditation](/meditations/venus-money) with the [money affirmations subliminal](/subliminals), one for the deeeep inner work and one to play on repeat while you live your life. Pluto, Scorpio's modern ruler, is explained in full in the [Pluto in Aquarius class](/events/astrology), live workshop dates land on [the workshops page](/events), every class you miss waits in [the replay vault](/events/replays), and the [chat rooms](/community) are where you process all of it with women living through the same transits.",
        ],
      },
    ],
    cta: {
      heading: "See exactly where Scorpio season lands in YOUR chart",
      body: "Inside MY SZN, Scorpio season, Mercury retrograde and both moons are read against your own placements, so you know which part of your life is going deep, and the Bad B*tch Coven gives you the rituals, workshops and a circle of baddies to go there with.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    closing: {
      heading: "your scorpio season, read for",
      pink: "your chart",
      body: "Your full chart, your personalised Scorpio season guide, Mercury retrograde read through your own houses, plus monthly rituals and live workshops inside the Bad B*tch Coven, all yours the moment you join.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "When does Scorpio season 2026 start and end?",
        answer:
          "Scorpio season 2026 starts when the Sun enters Scorpio at 5:37am New York time on 23 October and ends when the Sun moves into Sagittarius at 2:23am New York time on 22 November 2026.",
      },
      {
        question: "When is Mercury retrograde in Scorpio in 2026?",
        answer:
          "Mercury stations retrograde at 20°58' Scorpio on 24 October 2026 and turns direct at 5°02' Scorpio on 13 November 2026, the same day Venus ends her retrograde in Libra.",
      },
      {
        question: "When is the new moon in Scorpio in 2026?",
        answer: "The Scorpio new moon is on 9 November 2026 at 16°53' Scorpio, exact at 2:02am New York time.",
      },
    ],
    related: ["libra-season-2026", "new-moon-vs-full-moon", "12-houses-in-astrology"],
  },
  {
    slug: "sagittarius-season-2026",
    title: "It's Sagittarius Season, Baby: Your Sagittarius Season 2026 Guide",
    metaTitle: "Sagittarius Season 2026: Dates, Jupiter Retrograde & Themes",
    description:
      "Sagittarius Season 2026 runs 22 November to 21 December. The key dates, the Gemini full moon, Jupiter retrograde, journal prompts and affirmations for the season.",
    category: "zodiac-signs",
    publishedAt: "2026-11-22",
    updatedAt: "2026-11-22",
    goLiveAt: "2026-11-22T07:23:00Z",
    readingMinutes: 5,
    excerpt:
      "After a deeeep Scorpio season, Sagittarius throws the windows open. The dates, the themes, Jupiter's retrograde, the journal prompts and the affirmations.",
    intro: [
      "It's Sagittarius season, baby, and after a month of [Scorpio season](/blog/scorpio-season-2026) intensity the planets finally want to have some FUN. Sagittarius Season 2026 begins when the Sun enters Sagittarius at 2:23am New York time on Sunday 22 November and runs until the winter solstice, when the Sun moves into Capricorn at 3:50pm on Monday 21 December.",
      "Sagittarius is the mutable fire sign ruled by Jupiter, the planet of luck, growth, wisdom and more-is-more, and it governs travel, study, belief, adventure and the big-picture life you are building towards. This year Jupiter stations retrograde in Leo on 12 December, right in the middle of his own season, so you get to expand your horizons and then check that the life you are expanding into is the one you really want.",
    ],
    sections: [
      {
        heading: "Sagittarius Season 2026 key dates",
        body: ["Every time below is New York time, from the same Swiss Ephemeris that powers every chart inside MY SZN."],
        items: [
          {
            name: "24 and 25 November: the Gemini full moon, then Mars enters Virgo",
            body: "The full moon lands at 2°20' Gemini at 9:53am on 24 November, so information arrives fast and updates what you thought you knew. Mars moves into Virgo at 6:37pm the next day and gets practical, which is perfect for turning a big idea into an actual plan.",
          },
          {
            name: "4 and 6 December: Venus returns to Scorpio and Mercury enters Sagittarius",
            body: "Venus, now direct, moves back into Scorpio at 3:12am on 4 December to finish what her retrograde started. Mercury enters Sagittarius at 3:33am on 6 December, and conversations get bolder, funnier and much more honest.",
          },
          {
            name: "8 December: new moon in Sagittarius",
            body: "The new moon lands at 16°56' Sagittarius at 7:51pm, one of the most optimistic resets of the year for intentions around travel, study, teaching, publishing or simply saying yes to more life.",
          },
          {
            name: "10 and 12 December: Saturn and Neptune turn direct, Jupiter turns retrograde",
            body: "Saturn stations direct at 7°55' Aries at 6:31pm on 10 December and Neptune at 1°36' Aries at 5:17pm on 12 December. That same evening Jupiter stations retrograde at 27°01' Leo at 7:56pm, staying retrograde until 12 April 2027, so luck turns inward while the structures around you start moving again.",
          },
        ],
      },
      {
        heading: "What Sagittarius season is about",
        body: [
          "Sagittarius rules the ninth house, the part of the chart that holds long-distance travel, higher learning, philosophy, faith, publishing and the meaning you make of your life. Its symbol is the archer, half woman and half horse, aiming an arrow at something far beyond where she is standing, and that is the energy of this season: restless, generous, curious, outrageously honest and allergic to small thinking.",
          "The shadow is a classic too. Sagittarius can promise more than it delivers, bolt from anything that smells like commitment and turn \"I'm just being honest\" into a licence to be careless. With Jupiter retrograde from 12 December, the move is to expand on purpose, choosing the adventure, the course or the belief that genuinely grows you over every shiny new thing that says yes.",
        ],
      },
      {
        heading: "Journal prompts for Sagittarius season",
        body: [
          "Sagittarius thinks out loud, so let these run long. Write them in [your MY SZN journal](/journal), where your entries sit beside your chart and your season.",
        ],
        items: [
          { name: "The life that feels too big", body: "Describe the version of your life that feels slightly too big to say out loud: where you live, what you do, who is with you and how free you feel." },
          { name: "The belief you have outgrown", body: "List three beliefs about money, love or yourself that you inherited rather than chose, then rewrite each one into something you want to believe from now on." },
          { name: "Your next adventure", body: "Name one adventure you could take before the year ends, a trip, a class, a new city or a new room to walk into, and the date you will book it." },
        ],
      },
      {
        heading: "Sagittarius season affirmations",
        body: ["Say them out loud, write them on the mirror or keep them in [your affirmations deck](/affirmations), which changes with the season and your sun sign."],
        items: [
          { name: "Life is expanding to meet me.", body: "For the version of you who is ready for more." },
          { name: "I am free to change my mind and my direction.", body: "For the beliefs you are ready to outgrow." },
          { name: "My luck grows every time I back myself.", body: "For Jupiter, who loves a woman who bets on herself." },
        ],
      },
      {
        heading: "Your Sagittarius season inside MY SZN",
        body: [
          "[Your personalised season guide](/your-season) shows which house Sagittarius lights up for you, and Jupiter's retrograde reads completely differently depending on where Leo falls in [your astrology chart](/my-chart). Both moons are read against your placements in [your moon readings](/your-season/moon), and Sagittarius loves a goal with a horizon on it, so the new moon on 8 December is the night to set one in [your goals](/goals).",
          "For the manifesting side, the [Quantum Manifesting meditation](/meditations/quantum-manifesting) takes you to the timeline where the big life already exists, and the [general astrology classes](/events/astrology) are made for the sign that loves to learn. Live workshop dates land on [the workshops page](/events), every past class lives in [the replay vault](/events/replays), and the [chat rooms](/community) are where you find your travel buddies, study partners and fellow optimists.",
        ],
      },
    ],
    cta: {
      heading: "See exactly where Sagittarius season lands in YOUR chart",
      body: "Inside MY SZN, Sagittarius season, Jupiter's retrograde and both moons are read against your own placements, so you know exactly where your life is ready to expand, and the Bad B*tch Coven gives you the rituals, workshops and a circle of baddies to go big with.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    closing: {
      heading: "your sagittarius season, read for",
      pink: "your chart",
      body: "Your full chart, your personalised Sagittarius season guide, Jupiter read through your own houses, plus monthly rituals and live workshops inside the Bad B*tch Coven, all yours the moment you join.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "When does Sagittarius season 2026 start and end?",
        answer:
          "Sagittarius season 2026 starts when the Sun enters Sagittarius at 2:23am New York time on 22 November and ends at the winter solstice, when the Sun moves into Capricorn at 3:50pm New York time on 21 December 2026.",
      },
      {
        question: "When is Jupiter retrograde in 2026?",
        answer:
          "Jupiter stations retrograde at 27°01' Leo on 12 December 2026 and turns direct at 16°59' Leo on 12 April 2027. Jupiter rules Sagittarius, so the retrograde begins in the middle of his own season.",
      },
      {
        question: "When is the new moon in Sagittarius in 2026?",
        answer: "The Sagittarius new moon is on 8 December 2026 at 16°56' Sagittarius, exact at 7:51pm New York time.",
      },
    ],
    related: ["scorpio-season-2026", "north-node-and-life-purpose", "new-moon-vs-full-moon"],
  },
  {
    slug: "saturn-neptune-direct-aries-2026",
    title: "Saturn and Neptune Go Direct in Aries: What December 2026 Means for You",
    metaTitle: "Saturn & Neptune Direct in Aries December 2026: Meaning & Your Chart",
    description:
      "Saturn turns direct at 7°55' Aries on 10 December 2026 and Neptune at 1°37' Aries on 12 December, while Jupiter turns retrograde in Leo. The dates, the meaning, the story of 2026 and what it means for every rising sign.",
    category: "moon-transits",
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    readingMinutes: 11,
    excerpt:
      "The two planets that rewrote 2026 both turn forward in Aries this weekend. The dream you've been seeing gets clearer, the work starts to stick, and here's exactly where it lands for your rising sign.",
    intro: [
      "Okayyy baddies, this is a big weekend. Saturn turned direct at 7°55' Aries on Thursday the 10th of December, and Neptune turns direct at 1°37' Aries on Saturday the 12th, two days apart, in the same sign, after five months of both planets going backwards. The same evening Neptune turns forward, Jupiter turns retrograde in Leo until April.",
      "In plain language: the dream you've been half-seeing all year comes into focus (that's Neptune), and the effort you put into it starts to stick (that's Saturn), while your luck asks you to check the dream belongs to you (that's Jupiter). Below are the exact dates, the story of how we got here, what each planet is doing and what it all means for your rising sign. For the exact house in your own chart, [the Saturn and Neptune page](/saturn-neptune-direct) reads it for you.",
    ],
    sections: [
      {
        heading: "Saturn and Neptune direct in Aries: the key dates",
        body: ["Every time below is New York time, from the same Swiss Ephemeris that powers every chart inside MY SZN."],
        items: [
          { name: "20 February 2026: Saturn and Neptune meet at 0°45' Aries", body: "The first meeting of these two planets since 1989, and this time at the very first degree of the zodiac. Their last meeting was exact on the 13th of November 1989, four days after the Berlin Wall came down." },
          { name: "7 July and 27 July: both planets turn retrograde", body: "Neptune stationed retrograde at 4°25' Aries on the 7th of July and Saturn at 14°45' Aries on the 27th, which opened five months of review." },
          { name: "10 December, 6:31pm: Saturn turns direct at 7°55' Aries", body: "Saturn starts moving forward again and will re-cross the degrees it covered this spring over the coming months. It stays in Aries until the 13th of April 2028." },
          { name: "12 December, 5:17pm: Neptune turns direct at 1°37' Aries", body: "Neptune starts moving forward again. It stays in Aries until 2039, so this is the start of a long chapter, not a passing mood." },
          { name: "12 December, 7:56pm: Jupiter turns retrograde at 27°01' Leo", body: "Jupiter goes backwards until the 12th of April 2027, which turns luck and growth inward for four months." },
        ],
      },
      {
        heading: "The story of 2026, in three parts",
        body: [
          "To understand this weekend you need the whole year. In February, Saturn and Neptune met at the start of Aries. Saturn is structure, time, commitment and results. Neptune is dreams, intuition, imagination and spirituality. When the two meet, the collective dream changes, and the old structures that held the previous dream start to dissolve. A lot of us felt that this spring as a huge pull towards a new life, a new identity or a new direction, often before we had any idea how to get there.",
          "Then in July both planets turned retrograde. For five months they went back over the same degrees, and for many of us that felt like the plan going foggy, the motivation dipping or something we'd started falling apart. That was the review. The dreams that were fantasy dissolved, and the ones that were real kept coming back, however many times you tried to talk yourself out of them.",
          "Now both planets turn forward in Aries within two days of each other. Whatever survived the review is yours to build. For the first time since July, the slowest, heaviest planets in the sky are moving in the same direction you want to go.",
        ],
      },
      {
        heading: "What Saturn direct in Aries means",
        body: [
          "Saturn is the planet of structure, discipline, time and results. In Aries, the sign of the self, courage and first moves, Saturn asks you to build yourself on purpose. The bold version of your life is only half the story here: Saturn wants the habits, the boundaries and the decisions that make it last.",
          "While Saturn was retrograde, a lot of effort seemed to go nowhere. Direct, the work starts to show. Saturn is a slow planet and rewards consistency over intensity, so the results build step by step, and they tend to be the kind that stay. This is the energy for committing to one real thing and seeing it through to the end, especially something you've been starting and restarting all year.",
          "At its best, Saturn in Aries feels like discipline that comes from self-respect and courage with a plan behind it. The shadow is being harsh with yourself, forcing things to happen faster than they can, or going it alone because asking for help feels like weakness. Saturn will test you either way, so make the structures kind ones.",
        ],
      },
      {
        heading: "What Neptune direct in Aries means",
        body: [
          "Neptune is the planet of dreams, intuition, imagination and spirituality, and in Aries it dreams about YOU: who you could become, a brand-new self you can see before anyone else can. Neptune will be in Aries until 2039, so this is a long chapter of reinventing identity, for each of us and for the collective.",
          "Retrograde Neptune made the picture blurry. Direct Neptune sharpens it. The vision that kept coming back between July and now is the one to trust, and your intuition gets louder and easier to act on.",
          "At its best, Neptune in Aries is faith in your own path and a vision of yourself that pulls you forward. The shadow is escaping into the fantasy, waiting to feel ready before you move, or feeling unsure who you are once the old labels fall away. If that's you, it's a sign the old identity has done its job, and you're allowed to take your time getting to know the new one.",
        ],
      },
      {
        heading: "Why Saturn and Neptune together matter",
        body: [
          "Neptune alone can dream forever without building anything. Saturn alone can build forever without any magic in it. Together, the dream gets a skeleton. This is one of the best combinations there is for making a vision real, as long as you give it time.",
          "Both planets are in Aries, so the dream and the structure are about you: your identity, your courage and the life you're brave enough to claim. Saturn is now about six degrees ahead of Neptune, which means the two are separating. The meeting has happened, and now each of us gets to build on what it showed us.",
        ],
      },
      {
        heading: "Jupiter retrograde in Leo: the luck check",
        body: [
          "The same evening Neptune turns direct, Jupiter turns retrograde at 27°01' Leo until the 12th of April 2027. Jupiter is luck, growth and expansion, and in Leo it's all about being seen, creativity and joy. Retrograde, the growth happens on the inside first.",
          "This is a gift with this weekend's timing. As Saturn and Neptune ask you to commit to a dream, Jupiter asks whether that dream is yours or the one that would get the most applause. Use the next four months to build confidence from the inside, so that when Jupiter turns direct in April the growth you claim is the right growth.",
        ],
      },
      {
        heading: "Who feels Saturn and Neptune direct the most",
        body: [
          "Everyone has Aries somewhere in their chart, so everyone feels this in one area of life (more on that below). You tend to feel it most strongly if you have planets or angles in the early degrees of the cardinal signs, roughly 0° to 15° of Aries, Cancer, Libra or Capricorn, because Saturn and Neptune are moving across those degrees.",
          "Aries suns, moons and risings with birthdays or birth times in that range can feel it as a whole identity rebuild. Libras can feel it through partners and the people they sign with, Cancers through career and reputation, and Capricorns through home and family. Not sure what's in your chart? [Get your free birth chart](/chart) and you'll see in under a minute.",
        ],
      },
      {
        heading: "What Saturn and Neptune direct in Aries mean for your rising sign",
        body: [
          "Find your rising sign below. It tells you which house Aries rules in your chart, which is the area of life where you'll feel this weekend. For the exact house from your birth time, [the Saturn and Neptune page](/saturn-neptune-direct) reads your own chart.",
        ],
        items: [
          { name: "Aries rising: you, your body and your identity", body: "This one is about YOU. Neptune has been showing you a new self you could grow into, and Saturn now asks you to become her on purpose: how you look, how you introduce yourself, how you carry yourself into a room. Pick one change to your identity you've been dreaming about and commit to it for the next 90 days." },
          { name: "Taurus rising: your inner world, rest and spirituality", body: "Neptune feels at home here, and Saturn asks for a real practice: meditation, therapy, dream journaling or time alone. This is preparation for Saturn crossing your rising sign from April 2028, so pick one spiritual practice and keep it every day for a month." },
          { name: "Gemini rising: your friends, your community and your future", body: "Neptune is showing you the community you belong in, and Saturn asks you to commit to it and show up for the people who get you. Join the group, build the audience or host the gathering, and keep showing up." },
          { name: "Cancer rising: your career, your reputation and your legacy", body: "Neptune is showing you the career that would feel like a calling, and Saturn turns direct to help you build it step by step, in public. Make one visible career move: apply, pitch, launch or raise your price." },
          { name: "Leo rising: travel, study, teaching and what you believe", body: "Neptune is pulling you towards a bigger worldview, and Saturn asks you to make it real: the course, the book, the move abroad, the thing you want to teach. Book, enrol or start writing before the end of the year." },
          { name: "Virgo rising: shared money, intimacy and deep healing", body: "Neptune dissolves old fears around money and closeness, and Saturn wants the paperwork done: the debt plan, the contract, the investment you keep putting off. Sort one shared money thing you've been avoiding." },
          { name: "Libra rising: love, partnership and who you sign with", body: "Neptune is showing you what a dreamy partnership could feel like, and Saturn asks for real commitment and real standards. The relationships built for you get stronger, and the fantasies show their cracks. Write your non-negotiables and hold one of them this month." },
          { name: "Scorpio rising: your daily routine, your work and your body", body: "Neptune has been showing you a softer, more spiritual way to live your days, and Saturn turns direct to make that the routine. Build one daily ritual that feels like the woman you're becoming, and keep it." },
          { name: "Sagittarius rising: pleasure, romance, creativity and joy", body: "Neptune wants you making art and falling for life, and Saturn asks you to make room for it on purpose. Joy counts as a commitment now, so put play in your calendar like it's a meeting with your biggest client." },
          { name: "Capricorn rising: your home, your family and your roots", body: "Neptune is showing you the home you dream about, and Saturn turns forward to help you build it, whether that's the move, the renovation or new boundaries with family. Take one practical step towards the home you can see in your head." },
          { name: "Aquarius rising: your voice, your ideas and how you share them", body: "Neptune wants you writing, speaking and channelling, and Saturn wants it on a schedule. Commit to one regular thing: a weekly post, a newsletter, a podcast episode or a class." },
          { name: "Pisces rising: your money and your worth", body: "Neptune is dissolving the old number you thought you were worth, and Saturn wants a real structure under the new one: your prices, a savings habit, an income stream you can count on. Write the income you're dreaming of, then the one boring system that gets you there." },
        ],
      },
      {
        heading: "What to do this weekend",
        body: ["Three moves, one for each planet. Do them on Saturday evening if you can, between Neptune turning direct and Jupiter turning retrograde."],
        items: [
          { name: "Name the dream that survived", body: "Write down the dream that kept coming back between July and now, even when you tried to talk yourself out of it. That's the one Neptune is pointing at." },
          { name: "Give it one structure", body: "A date, a budget, a weekly habit or a person you report to. Saturn rewards one real commitment far more than ten vague plans." },
          { name: "Let it be slow", body: "Saturn re-crosses the degrees it covered this spring over the next few months, so the results build step by step. Keep going on the days nothing seems to move." },
        ],
      },
      {
        heading: "What to avoid",
        body: [
          "Skip the all-or-nothing launch. Saturn direct is about steady building, and a giant overnight overhaul tends to collapse by February. Watch for Neptune's fog too: if a plan only works in your head, add one real-world detail before you commit money to it. Be careful with yourself as well. Saturn in Aries can turn into self-criticism fast, so if your inner voice gets harsh, treat that as a sign to slow down and ask for support.",
        ],
      },
      {
        heading: "Journal prompts for Saturn and Neptune direct",
        body: ["Write them in [your MY SZN journal](/journal), where your entries sit beside your chart."],
        items: [
          { name: "The dream that came back", body: "The dream that kept coming back this year, even when I tried to talk myself out of it, is…" },
          { name: "The me I can already see", body: "The version of my life I can see before anyone else can looks like…" },
          { name: "One structure", body: "One structure that would make this dream real: a date, a budget, a habit or a person…" },
          { name: "What fell apart", body: "What fell apart between July and December, and what it taught me…" },
        ],
      },
      {
        heading: "Saturn and Neptune inside MY SZN",
        body: [
          "Inside the Bad B*tch Coven, every transit is read through your own houses, so you know exactly which part of your life Saturn and Neptune are rebuilding, plus a live coven circle with me every month and a coven of baddies building their 2027 alongside you. The [Coven calendar](/coven/calendar) has a ritual, an intention and a journal prompt for each of this weekend's stations.",
        ],
      },
    ],
    cta: {
      heading: "See exactly where Saturn and Neptune land in YOUR chart",
      body: "The Saturn and Neptune page reads your own birth chart and shows the house this weekend is rebuilding, with your move for it.",
      label: "read it for my chart",
      href: "/saturn-neptune-direct",
    },
    closing: {
      heading: "read 2027 against",
      pink: "your chart",
      body: "Your full chart, every transit read through your own houses, a live coven circle with Betty every month and a coven of baddies building alongside you, inside the Bad B*tch Coven.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    faqs: [
      { question: "When does Saturn go direct in 2026?", answer: "Saturn turns direct at 7°55' Aries on 10 December 2026 at 6:31pm New York time, after going retrograde at 14°45' Aries on 27 July." },
      { question: "When does Neptune go direct in 2026?", answer: "Neptune turns direct at 1°37' Aries on 12 December 2026 at 5:17pm New York time, after going retrograde at 4°25' Aries on 7 July." },
      { question: "How long is Saturn in Aries?", answer: "Saturn entered Aries for good on 14 February 2026 and stays until 13 April 2028, when it moves into Taurus." },
      { question: "How long is Neptune in Aries?", answer: "Neptune entered Aries for good on 27 January 2026 and stays until 2039." },
      { question: "When did Saturn and Neptune last meet?", answer: "Saturn and Neptune met at 0°45' Aries on 20 February 2026. Before that, their last meeting was in Capricorn in 1989, exact on 3 March, 24 June and 13 November that year." },
      { question: "Is Jupiter retrograde in December 2026?", answer: "Yes. Jupiter turns retrograde at 27°01' Leo on 12 December 2026 at 7:56pm New York time and turns direct on 12 April 2027." },
    ],
    related: ["sagittarius-season-2026", "12-houses-in-astrology", "big-three-sun-moon-rising"],
  },
  {
    slug: "capricorn-season-2026",
    title: "It's Capricorn Season, Baby: Your Capricorn Season 2026 Guide",
    metaTitle: "Capricorn Season 2026: Dates, Mars Retrograde & Themes",
    description:
      "Capricorn Season 2026 runs 21 December to 20 January 2027. The key dates, the Cancer full moon, the Capricorn new moon, Mars retrograde, journal prompts and affirmations.",
    category: "zodiac-signs",
    // Live 6 days early (Betty, 15 Dec 2026) so Google has it indexed before searches peak.
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    goLiveAt: "2026-12-15T17:00:00Z",
    readingMinutes: 5,
    excerpt:
      "The solstice opens the season of the CEO. The dates, the themes, Mars retrograde in Virgo, the journal prompts and the affirmations for building a 2027 that lasts.",
    intro: [
      "It's Capricorn season, baby, and the planets are about to get verrrry serious about your ambitions, in the hottest possible way. Capricorn Season 2026 begins on the winter solstice, when the Sun enters Capricorn at 3:50pm New York time on Monday 21 December, and runs until the Sun moves into Aquarius at 2:29am on Wednesday 20 January 2027, carrying you over the new year and straight into the first big decisions of 2027.",
      "Capricorn is the cardinal earth sign ruled by Saturn, the planet of time, structure, mastery and commitment, and it governs your career, your reputation and the things you build slowly enough that they last. After the expansion of [Sagittarius season](/blog/sagittarius-season-2026), this is where you pick the dream that matters most and put a plan, a budget and a calendar behind it.",
    ],
    sections: [
      {
        heading: "Capricorn Season 2026 key dates",
        body: ["Every time below is New York time, from the same Swiss Ephemeris that powers every chart inside MY SZN."],
        items: [
          {
            name: "23 and 25 December: the Cancer full moon, then Mercury enters Capricorn",
            body: "The [full moon](/blog/full-moon-in-cancer-2026) lands at 2°13' Cancer at 8:28pm on 23 December, right before the holidays, lighting up the axis between home and career, where you come from and what you are building. Mercury moves into Capricorn at 1:22pm on 25 December, and your end-of-year review gets beautifully strategic.",
          },
          {
            name: "6 and 7 January: Chiron direct, Venus into Sagittarius and the Capricorn new moon",
            body: "Chiron stations direct at 26°15' Aries at 6:00am on 6 January. On 7 January Venus enters Sagittarius at 3:53am and the new moon lands at 17°18' Capricorn at 3:24pm, the strongest new moon of the year for goals you intend to keep.",
          },
          {
            name: "10 January: Mars stations retrograde in Virgo",
            body: "Mars turns retrograde at 10°25' Virgo at 7:59am and stays retrograde until 1 April, slipping back into Leo on 21 February, so work, routines and health go under review and refining beats pushing.",
          },
          {
            name: "13 January: Mercury enters Aquarius",
            body: "Mercury moves into Aquarius at 1:05am and your thinking turns towards the future, your community and the ideas that feel bigger than you.",
          },
        ],
      },
      {
        heading: "What Capricorn season is about",
        body: [
          "Capricorn rules the tenth house, the highest point of the chart, which describes your career, your public image, your authority and the legacy you want to leave. Its symbol is the sea goat, a creature that climbs mountains with the tail of a fish, and that is Capricorn's secret: under all the discipline lives a deeply emotional, deeply ambitious woman who wants her life to mean something. Your own [midheaven](/blog/midheaven-and-career) shows the career story this season is talking to.",
          "The shadow is workaholism, coldness and the belief that rest has to be earned. With Saturn direct in Aries since 10 December and Mars retrograde in Virgo from 10 January, the message about pace is clear: commit to the big goal, then build it at a speed your body can actually sustain.",
        ],
      },
      {
        heading: "Journal prompts for Capricorn season",
        body: [
          "Capricorn likes a plan on paper, so write these properly in [your MY SZN journal](/journal), where you can read them back next December and see exactly what you built.",
        ],
        items: [
          { name: "Your 2027 headline", body: "Write the headline you want people to read about you at the end of 2027, then the three decisions you would make in January for it to come true." },
          { name: "Success in your own words", body: "Write down who taught you what success looks like, then write your own definition, with your pleasure and your peace included." },
          { name: "What you are building", body: "Describe your life as a house under construction: the foundations, the finished rooms, the rooms still waiting and the one you want to live in by next winter." },
        ],
      },
      {
        heading: "Capricorn season affirmations",
        body: ["Say them out loud, write them on the mirror or keep them in [your affirmations deck](/affirmations), which changes with the season and your sun sign."],
        items: [
          { name: "I build a life that lasts, one decision at a time.", body: "For the long game Capricorn plays so well." },
          { name: "Rest is part of my strategy.", body: "For the woman who keeps forgetting she is allowed to stop." },
          { name: "I am the authority in my own life.", body: "For every time you waited for permission." },
        ],
      },
      {
        heading: "Your Capricorn season inside MY SZN",
        body: [
          "[Your personalised season guide](/your-season) shows where Capricorn sits in your chart, so you know whether this season is building your career, your money, your home or your relationships. The new moon on 7 January is the night to set your 2027 goals in [your goals](/goals), and the [challenge board](/challenges) gives you a little daily structure to stay consistent once the new year sparkle wears off.",
          "Saturn rules Capricorn, so if you are anywhere between 27 and 30 the [Saturn return class](/events/astrology) is essential viewing this season. The [Venus Money meditation](/meditations/venus-money) and the [money affirmations subliminal](/subliminals) keep your money mindset rising while you plan, live workshop dates land on [the workshops page](/events), and every past class is waiting in [the replay vault](/events/replays).",
        ],
      },
    ],
    cta: {
      heading: "See exactly where Capricorn season lands in YOUR chart",
      body: "Inside MY SZN, Capricorn season, Mars retrograde and both moons are read against your own placements, so you know exactly which part of your life you are building, and the Bad B*tch Coven gives you the rituals, workshops and a circle of baddies to build it with.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    closing: {
      heading: "your capricorn season, read for",
      pink: "your chart",
      body: "Your full chart, your personalised Capricorn season guide, Mars retrograde read through your own houses, plus monthly rituals and live workshops inside the Bad B*tch Coven, all yours the moment you join.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "When does Capricorn season 2026 start and end?",
        answer:
          "Capricorn season starts at the winter solstice, when the Sun enters Capricorn at 3:50pm New York time on 21 December 2026, and ends when the Sun moves into Aquarius at 2:29am New York time on 20 January 2027.",
      },
      {
        question: "When is Mars retrograde in 2027?",
        answer:
          "Mars stations retrograde at 10°25' Virgo on 10 January 2027 and turns direct at 20°55' Leo on 1 April 2027, moving back into Leo on 21 February along the way.",
      },
      {
        question: "When is the new moon in Capricorn?",
        answer: "The Capricorn new moon is on 7 January 2027 at 17°18' Capricorn, exact at 3:24pm New York time.",
      },
    ],
    related: ["sagittarius-season-2026", "midheaven-and-career", "12-houses-in-astrology"],
  },
  {
    slug: "aquarius-season-2027",
    title: "It's Aquarius Season, Baby: Your Aquarius Season 2027 Guide",
    metaTitle: "Aquarius Season 2027: Dates, Solar Eclipse & Themes",
    description:
      "Aquarius Season 2027 runs 20 January to 18 February. The key dates, the solar eclipse in Aquarius, Mercury retrograde, journal prompts and affirmations for the season.",
    category: "zodiac-signs",
    // Live 10 days before the ingress so Google has it indexed before searches peak.
    publishedAt: "2027-01-10",
    updatedAt: "2027-01-10",
    goLiveAt: "2027-01-10T14:00:00Z",
    readingMinutes: 5,
    excerpt:
      "A solar eclipse in Aquarius, Pluto and the North Node in the sign, and Uranus turning direct. The dates, the themes, the journal prompts and the affirmations.",
    intro: [
      "It's Aquarius season, baby, and the future is officially calling. Aquarius Season 2027 begins when the Sun enters Aquarius at 2:29am New York time on Wednesday 20 January and runs until the Sun moves into Pisces at 4:33pm on Thursday 18 February, with a solar eclipse in Aquarius on 6 February sitting right in the middle, the second Aquarius eclipse in under a year.",
      "Aquarius is the fixed air sign, ruled traditionally by Saturn and in modern astrology by Uranus, and it governs community, friendship, technology, innovation, freedom and the future you want to help build. With Pluto settled in Aquarius until 2044 and [the North Node](/blog/north-node-and-life-purpose) here too, the collective is already being pulled towards Aquarian themes, and this season brings them right to your front door.",
    ],
    sections: [
      {
        heading: "Aquarius Season 2027 key dates",
        body: ["Every time below is New York time, from the same Swiss Ephemeris that powers every chart inside MY SZN."],
        items: [
          {
            name: "22 January: full moon in Leo",
            body: "The full moon lands at 2°14' Leo at 7:17am, lighting up the axis between your individuality and your community, the spotlight and the group chat, so something you have made wants to be seen.",
          },
          {
            name: "31 January and 3 February: Mercury enters Pisces, Venus enters Capricorn",
            body: "Mercury moves into Pisces at 8:25pm on 31 January and your thinking gets dreamier and more intuitive. Venus enters Capricorn at 9:30am on 3 February, and love and money get loyal, serious and expensive-looking in the best way.",
          },
          {
            name: "6 February: solar eclipse in Aquarius",
            body: "The new moon lands at 17°37' Aquarius at 10:56am, close enough to the North Node to become a solar eclipse. Eclipses happen when a new or full moon falls near the nodes, the points where the Moon's path crosses the Sun's, and a North Node solar eclipse is a portal for beginnings that pull you towards your future.",
          },
          {
            name: "8 and 9 February: Uranus turns direct, Mercury turns retrograde",
            body: "Uranus, Aquarius's modern ruler, stations direct at 1°40' Gemini at 7:29am on 8 February. Mercury stations retrograde at 5°58' Pisces at 12:36pm on 9 February, backs into Aquarius on 18 February and turns direct on 3 March.",
          },
        ],
      },
      {
        heading: "What Aquarius season is about",
        body: [
          "Aquarius rules the eleventh house of friends, networks, communities and hopes for the future, and its symbol is the water bearer pouring out knowledge for everybody. Its energy is original, rebellious, humanitarian and gloriously weird, and it gets restless the second life starts to feel like a template someone else designed. This season rewards the woman who lets herself be different and finds the people who love her for exactly that.",
          "The shadow is detachment: intellectualising feelings instead of feeling them, keeping everyone at a cool distance and confusing independence with never needing anybody. With Mars retrograde in Virgo the whole season, action is slower and more considered, so let the eclipse show you the future and give yourself the time to build towards it properly.",
        ],
      },
      {
        heading: "Journal prompts for Aquarius season",
        body: [
          "Aquarius journals best when it gets to dream about the future, so let these be wild. Write them in [your MY SZN journal](/journal), where they sit beside your chart and your season.",
        ],
        items: [
          { name: "A day one year from now", body: "Write a day in your life twelve months from today, from the moment you wake up to the moment you fall asleep, including who you talk to, what you create and how free you feel." },
          { name: "Your people", body: "List the people who make you feel most like yourself and the communities you want to belong to next, then write one way you will show up for them this month." },
          { name: "The rule you are ready to break", body: "Write down a rule you have been living by that never really fit you, and what you would do instead if you let yourself be completely original." },
        ],
      },
      {
        heading: "Aquarius season affirmations",
        body: ["Say them out loud, write them on the mirror or keep them in [your affirmations deck](/affirmations), which changes with the season and your sun sign."],
        items: [
          { name: "My difference is my magic.", body: "For the parts of you that never fit the template." },
          { name: "The future I want is already on its way to me.", body: "For the eclipse on 6 February." },
          { name: "I belong with people who celebrate the real me.", body: "For the friendships Aquarius season is calling in." },
        ],
      },
      {
        heading: "Your Aquarius season inside MY SZN",
        body: [
          "[Your personalised season guide](/your-season) shows which house the eclipse lands in for you, which tells you what part of your life it is opening, and [your Human Design chart](/human-design) adds the other half of the picture, how you are designed to move towards it. The [Pluto in Aquarius class](/events/astrology) is basically required viewing this season, and the [Quantum Manifesting meditation](/meditations/quantum-manifesting) is made for a North Node eclipse, connecting you to the timeline where your future self already lives.",
          "Aquarius is the sign of community, so get into the [chat rooms](/community) and find your people, then keep the eclipse alive in [your goals](/goals) long after 6 February. Live workshop dates land on [the workshops page](/events), and every class you miss waits in [the replay vault](/events/replays).",
        ],
      },
    ],
    cta: {
      heading: "See exactly where the Aquarius eclipse lands in YOUR chart",
      body: "Inside MY SZN, Aquarius season, the solar eclipse and Mercury retrograde are read against your own placements, so you know which part of your life the future is knocking on, and the Bad B*tch Coven gives you the rituals, workshops and a circle of baddies to answer it with.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    closing: {
      heading: "your aquarius season, read for",
      pink: "your chart",
      body: "Your full chart, your personalised Aquarius season guide, the eclipse read through your own houses, plus monthly rituals and live workshops inside the Bad B*tch Coven, all yours the moment you join.",
      label: "join the bad b*tch coven",
      href: "/baddie-coven",
    },
    faqs: [
      {
        question: "When does Aquarius season 2027 start and end?",
        answer:
          "Aquarius season 2027 starts when the Sun enters Aquarius at 2:29am New York time on 20 January and ends when the Sun moves into Pisces at 4:33pm New York time on 18 February 2027.",
      },
      {
        question: "When is the solar eclipse in Aquarius in 2027?",
        answer:
          "The solar eclipse is on 6 February 2027 at 17°37' Aquarius, exact at 10:56am New York time. It falls near the North Node, which is what turns this new moon into an eclipse.",
      },
      {
        question: "When is Mercury retrograde in February 2027?",
        answer:
          "Mercury stations retrograde at 5°58' Pisces on 9 February 2027, moves back into Aquarius on 18 February and turns direct at 20°55' Aquarius on 3 March 2027.",
      },
    ],
    related: ["capricorn-season-2026", "north-node-and-life-purpose", "new-moon-vs-full-moon"],
  },
  {
    slug: "libra-season-2026",
    title: "It's Libra Season, Baby: Your Libra Season 2026 Guide",
    metaTitle: "Libra Season 2026: Dates, Themes & Venus Retrograde",
    description:
      "Libra Season 2026 runs 22 September to 23 October. The key dates, the Aries full moon, Venus retrograde, the themes to work with and Libra's shadow side.",
    category: "zodiac-signs",
    publishedAt: "2026-09-22",
    updatedAt: "2026-10-01",
    readingMinutes: 15,
    excerpt:
      "Venus, Libra's own ruler, stations retrograde halfway through the season. The dates, the themes, the shadow side and how to make this your Venus era.",
    heroImage: {
      src: "/libra-moon-full.png",
      alt: "A woman in pink heart shaped sunglasses laughing in front of a full moon, surrounded by pink orchids, with the Libra scales glyph",
      width: 998,
      height: 994,
    },
    ogImage: {
      src: "/libra-season-2026-og.jpg",
      alt: "It's Libra szn, baby: the Libra Season 2026 guide from MY SZN",
      width: 1200,
      height: 630,
    },
    intro: [
      "It's Libra season, baby, and the sky is about to get verrrry interested in your relationships, your standards, your aesthetic and exactly what you think you deserve. Libra Season 2026 begins when the Sun enters Libra at 8:05pm New York time on Tuesday 22 September, right on the September equinox, and it runs until the Sun moves into Scorpio at 5:37am on Friday 23 October. In between there is an Aries full moon on 26 September, Venus stationing retrograde on 3 October, a Libra new moon on 10 October and Pluto turning direct on 15 October, so this is a Libra season with a LOT going on.",
      "Libra is the cardinal air sign ruled by Venus, the planet of love, money, beauty, pleasure and value, which is why every Libra season moves the collective attention onto the space between you and other people. This year Venus herself turns retrograde halfway through, the first Venus retrograde to begin in Libra season since October 2018, and that turns the whole month into a deeeep review of what you value, who you value, and whether the life you are living is priced at what you are actually worth.",
    ],
    sections: [
      {
        heading: "When is Libra Season 2026?",
        body: [
          "The Sun enters Libra at 8:05pm Eastern on Tuesday 22 September 2026, which is 5:05pm in Los Angeles and already 1:05am on Wednesday 23 September in London, and that is why you will see both dates floating around online. Libra season then runs for just over a month, until the Sun crosses into Scorpio at 5:37am Eastern on Friday 23 October.",
          "That first moment is also the September equinox, when day and night are almost exactly the same length all over the world. Autumn begins in the northern hemisphere and spring in the southern, and the sky hands us a literal balance point at the very moment the sign of the scales begins. Astrologers call Libra a cardinal sign because it opens a season of the year, and cardinal signs are the initiators of the zodiac, so Libra's balance is an active one: she starts the conversation, makes the ask, sets the table and creates the harmony she wants to live in.",
        ],
      },
      {
        heading: "What Libra season is about: love, money, beauty and the ask",
        body: [
          "Libra is ruled by Venus, and Venus is the planet of attraction in every sense: who you are drawn to, what you find beautiful, what you will pay for, what you think you are worth and how much pleasure you allow yourself to have. In the earth sign Taurus, Venus is sensual and material, all silk sheets and savings accounts. In Libra, an air sign, she becomes social, relational and aesthetic, so this is the season where love, taste and fairness get talked about, negotiated and decided between people.",
          "Libra is also the natural ruler of the seventh house, the part of the chart that describes committed partnerships of every kind: lovers, spouses, business partners, clients, collaborators and the contracts that hold them together. The themes that come up for all of us this month are relationships, agreements, standards, beauty, balance and fairness, and the quiet question running underneath every one of them is whether the deals you are living inside still feel fair to you.",
          "The energy is gorgeous when you work with it. Libra season loves a date, a dinner party, a new perfume, a gallery on a Sunday, a hard conversation handled with grace and an agreement that finally reflects what you want. It rewards the woman who says what she wants early and kindly, and it gets reaaally uncomfortable for the woman who keeps editing her wants down so that everyone else can stay comfortable.",
        ],
      },
      {
        heading: "Libra Season 2026 key dates",
        body: [
          "Every date and time below is in New York time, calculated from the same Swiss Ephemeris that powers every chart inside MY SZN, so you can put them straight into your calendar.",
        ],
        items: [
          {
            name: "22 September: the Sun enters Libra on the equinox",
            body: "At 8:05pm the Sun crosses into Libra and the equinox marks the balance point of the year. A beautiful night to reset your space, light a candle and decide what balance would genuinely look like in your life for the next month, because Libra likes her intentions pretty AND specific.",
          },
          {
            name: "26 September: full moon in Aries",
            body: "The full moon lands at 3°37' Aries at 12:48pm, within a degree of Neptune, with the Sun trining Pluto a few hours earlier. It is the moment of the season where the ME energy of Aries lights up the WE energy of Libra, so the desires you have been editing down come up to the surface, loudly.",
          },
          {
            name: "27 September: Mars enters Leo",
            body: "Mars joins Jupiter in Leo at 10:48pm and stays until 25 November. Romance, creative projects and anything that puts you on a stage get a huge shot of fire, and your tolerance for being overlooked drops to roughly zero, bb.",
          },
          {
            name: "30 September and 4 October: Mercury moves into Scorpio, then into its shadow",
            body: "Mercury enters Scorpio at 7:44am on 30 September and conversations get deeper, more private and a little more suspicious. From 4 October he is walking over the exact degrees he will retrace when he stations retrograde on 24 October, so read the contract properly, back up your files and say the thing clearly the first time.",
          },
          {
            name: "3 October: Venus stations retrograde in Scorpio",
            body: "Venus turns retrograde at 8°29' Scorpio at 3:15am and stays retrograde until 13 November, sliding back into Libra on 25 October along the way. This is the headline of the whole season, so it gets its own section below.",
          },
          {
            name: "10 October: new moon in Libra",
            body: "The only new moon in Libra this year lands at 17°21' Libra at 11:50am, applying to a sextile with Jupiter in Leo. Later that evening Venus squares Mars, which puts a little heat and friction under whatever you decide to begin.",
          },
          {
            name: "15 October: Sun sextile Jupiter and Pluto stations direct",
            body: "One of the luckiest days of the season, with the Sun and Jupiter in an easy, generous sextile in the early hours. Pluto then stations direct at 3°04' Aquarius at 10:40pm after five months of retrograde, and whatever has felt stuck around power, control or reinvention starts moving forward again. Mars trines Saturn the next morning too, which is excellent for doing the brave thing in a way that lasts.",
          },
          {
            name: "21 October: Sun trine the North Node",
            body: "The Sun trines [the North Node](/blog/north-node-and-life-purpose) in Aquarius, the direction the collective is growing towards for the next eighteen months or so: community, the future, your people and ideas bigger than any single relationship. A gorgeous day for anything that links your love life, your friendships or your work to a larger vision.",
          },
          {
            name: "23 October: the Sun enters Scorpio",
            body: "Libra season closes at 5:37am and Scorpio season begins, with Mercury stationing retrograde the next day, Venus backing into Libra on 25 October and a Taurus full moon on 26 October. The review that Libra season starts keeps rolling well into November.",
          },
        ],
      },
      {
        heading: "Venus retrograde 2026: the big story of this Libra season",
        body: [
          "Venus rules Libra, so when she stations retrograde in the middle of Libra season the whole month takes on her agenda. A retrograde is the apparent backwards motion a planet makes from our point of view on Earth, and Venus does it less often than any other personal planet, roughly once every eighteen months for about six weeks. This one runs from 3 October to 13 November 2026, beginning at 8°29' Scorpio, where Venus is at her most intense and least comfortable, and ending at 22°51' Libra, the sign she rules.",
          "While Venus is retrograde in Scorpio, love and money get deeeep. Scorpio rules intimacy, trust, shared resources, debt, power and everything you would rather not say out loud at brunch, so this is the part of the retrograde where you might get the ick from somebody who had you feral six months ago, realise that chemistry has kept you attached waaaay longer than the relationship deserved, or find that shared money (the joint account, the business split, the thing you lent a friend in 2024) needs an honest conversation.",
          "Venus also moves in an eight year rhythm, so this retrograde is a near perfect repeat of the one that began on 5 October 2018. Cast your mind back to autumn 2018, to who you were dating, what you were earning, what you thought you deserved and what you found beautiful, and you will often find the storyline this retrograde has come back to finish.",
          "Venus retrograde has a reputation for bringing exes back, and while nobody can promise you that (or threaten you with it), what it reliably brings back is your own pattern: the type you keep choosing, the price you keep charging, the version of love you keep accepting as the best on offer. That is the gold, because once you can see the pattern clearly you get to make a different choice, and your own [Venus sign](/blog/venus-sign-and-how-you-love) tells you a lot about which pattern is yours.",
          "The move during a Venus retrograde is to re-value. Go through your prices, your subscriptions and the places your money leaks out each month. Pull out the clothes, the music, the perfume and the style you loved before you started dressing for somebody else's approval. Return to the creative project you abandoned, and say the thing in the relationship you have been avoiding, gently and clearly, then let the answer tell you what you need to know.",
        ],
      },
      {
        heading: "The Aries full moon on 26 September",
        body: [
          "Any full moon in Libra season falls in Aries, the opposite sign, and it lights up the axis between me and we. The Sun in Libra is focused on the relationship, the harmony and the other person, while the Moon in Aries is fiery, impatient, ballsy and entirely focused on what SHE wants, so this is the moment where the needs you have been politely postponing demand a seat at the table.",
          "This year it lands at 3°37' Aries at 12:48pm New York time, within a degree of Neptune, with the Sun trining Pluto. Neptune dissolves boundaries and illusions, so this moon can show you where you have been living inside a fantasy about a person, a plan or your own limits, and just as often it gives you a dreamy, spiritual clarity about what you desire. Pluto backs the whole thing with power, which makes it a potent full moon for reclaiming the wants you watered down to make yourself easier to choose.",
          "It is also the day we are doing Call In Your Venus Era live inside MY SZN, at 11:30am Los Angeles time, under a moon that is already full. More on that at the end.",
        ],
      },
      {
        heading: "The Libra new moon on 10 October",
        body: [
          "The new moon in Libra lands at 17°21' Libra at 11:50am New York time on Saturday 10 October, the only new moon of 2026 in the sign of the scales. [New moons are for beginnings](/blog/new-moon-vs-full-moon), and a Libra new moon opens a fresh chapter in how you love, how you partner, what you find beautiful and what you allow yourself to receive.",
          "This one comes with a twist, because its ruler, Venus, is retrograde in Scorpio and squares Mars in Leo later that evening. The intentions that land best under it bring something back to you: your standards, your style, your pleasure, your self-respect, the version of you who got a little lost keeping everyone else comfortable. With the new moon applying to a sextile with Jupiter in Leo, the glow up you commit to here has real room to grow over the following month.",
        ],
      },
      {
        heading: "What to look forward to this Libra season",
        body: [
          "For all the review energy, this is a genuinely funnnnn month. Mars joins Jupiter in Leo from 27 September, and with two of the boldest planets in the sign of the heart, romance, creativity, play and self-expression all get turned up. Dates feel like events again, getting dressed feels like a creative act, and the flirting is BACK.",
          "The Sun's trine to Uranus on 28 September brings the kind of unexpected invitation or idea that changes your plans in the best way, and the Sun's sextile to Jupiter on 15 October is one of the most generous days of the season for asking, pitching, celebrating and saying yes to something that feels bigger than you. The same day Pluto stations direct, handing back a sense of personal power that has been on hold since it turned retrograde in May.",
          "And then there is Libra's own gift, which is beauty. This is the season to make your home feel incredible, buy the flowers, book the facial, host the dinner, play the record and wear the lipstick to the supermarket, because beauty works best as a daily practice. Venus retrograde also makes it a brilliant time to fall back in loooove with what you already own, which your bank account will appreciate.",
        ],
      },
      {
        heading: "The shadow side of Libra season",
        body: [
          "Every sign has a shadow, and Libra's is sneaky because it looks so nice. The shadow side of Libra season is keeping the peace at your own expense, agreeing your way out of your own needs so that nobody has to feel any friction except you. It shows up as people pleasing, as saying yes when your whole body said no, and as the \"I don't mind, you choose\" that you absolutely do mind about.",
          "Indecision is the other classic. Libra can see every side of everything, and when that gift runs on fear it turns into fence sitting, where every choice gets delayed because every choice might disappoint somebody. Then there is mirroring, where you slowly become whoever the person across from you wants you to be, the scorekeeping that happens when fairness becomes a ledger, and the perfectionism that uses beauty as armour so nobody gets close enough to see the mess.",
          "With Venus retrograde in Scorpio this year, the shadow gets a little darker and more psychological. Jealousy, comparison, possessiveness and power games around love and money can flare up, especially wherever you have been giving more than you get and resenting it. That resentment is information. It shows you exactly which deal needs renegotiating.",
          "The medicine is simple and uncomfortable in equal measure. Say your real preference out loud at least once this season, in a room where you would usually default to whatever keeps things smooth, and watch the room survive it. Every honest preference you voice teaches your nervous system that you can be loved and have an opinion at the same time.",
        ],
      },
      {
        heading: "How Libra Season 2026 lands in your chart",
        body: [
          "The collective sky gives everyone the same weather, and your birth chart decides which room of your life it rains in. Libra season lights up whichever house Libra occupies in your chart, and Venus retrograde plays out mainly through the house holding Scorpio, which is where love, money and value get their review. Venus retrograde in your eighth house is intimacy, trust, shared money and power, while the same retrograde in your tenth is career, reputation and public image, a completely different story.",
          "Use your rising sign for the quick version below (your sun sign works as a rough guide if you do not know your rising), then [calculate your full chart](/chart) to see the exact houses, your own Venus sign and every planet this season touches. If houses are new to you, [the 12 houses guide](/blog/12-houses-in-astrology) walks through each one.",
        ],
        items: [
          {
            name: "Aries rising",
            body: "Relationships are the whole story for you this month, with Libra moving through your seventh house of partnership and the Aries full moon landing in your first. Venus retrograde then moves through your eighth house, bringing intimacy, trust and shared money in for a proper review.",
          },
          {
            name: "Taurus rising",
            body: "Venus rules your chart, so her retrograde is personal: your body, your pleasure and what you are willing to settle for all get re-evaluated. Libra lights your sixth house of routines, health and daily work, and the retrograde itself runs through your seventh, putting a committed relationship or business partnership under the microscope.",
          },
          {
            name: "Gemini rising",
            body: "Flirting is back on the menu, as Libra lights your fifth house of romance, creativity and pleasure and makes this one of your most playful seasons of the year. With Venus retrograde in your sixth, the review happens in your workload, your daily habits and the routines that either nourish your body or drain it.",
          },
          {
            name: "Cancer rising",
            body: "Home is where the Libra energy lands for you, in your fourth house, so your space, your family and the emotional foundations of your life want to feel more beautiful and more balanced. Venus retrograde in your fifth brings an old creative passion, a past romance or a forgotten source of joy back for a second look.",
          },
          {
            name: "Leo rising",
            body: "Mars and Jupiter are both in your first house now, so you walk into this season with serious main character energy. Libra lights your third house of conversations and ideas, while Venus retrograde in your fourth turns the review inward, towards home, family and where you feel safe enough to soften.",
          },
          {
            name: "Virgo rising",
            body: "Libra season is money season for you, moving through your second house of income, self-worth and what you value. Venus retrograde in your third reviews the way you talk about yourself, which makes it a powerful time to rewrite the scripts you use about your prices and your needs.",
          },
          {
            name: "Libra rising",
            body: "Happy season to YOU, bb. The Sun moves through your first house, the Libra new moon on 10 October is your personal new year, and Venus is your chart ruler, so her retrograde through your second house of money and self-worth is a deep review of what you believe you deserve to earn and receive.",
          },
          {
            name: "Scorpio rising",
            body: "Rest is part of your glow up this month, because Libra moves through your twelfth house of dreams, solitude and everything happening behind the scenes. The retrograde itself sits in your first house, making your appearance, your self-image and the way you present yourself to the world the focus of the review.",
          },
          {
            name: "Sagittarius rising",
            body: "The season shows you who your people really are, with Libra lighting your eleventh house of friends, community and future plans. Venus retrograde in your twelfth brings up old feelings, private longings and patterns in love you would usually rather leave alone, which is exactly why they are worth the time.",
          },
          {
            name: "Capricorn rising",
            body: "Career is in the spotlight, with Libra lighting your tenth house of reputation, ambition and professional partnerships. Venus retrograde in your eleventh reviews your friendships, networks and the communities you belong to, a good time to invest in the connections that feed you.",
          },
          {
            name: "Aquarius rising",
            body: "The North Node sits in your first house for the next eighteen months or so, and Libra season moves through your ninth house of travel, study and big beliefs. Your tenth house holds the retrograde, so career, reputation and what you want to be known for get the review.",
          },
          {
            name: "Pisces rising",
            body: "Things get deep and magnetic for you, with Libra season in your eighth house of intimacy, shared money and transformation. Venus retrograde moves through your ninth, reviewing your beliefs about love and money, what you are studying and the bigger adventures you keep putting off.",
          },
        ],
      },
      {
        heading: "Your Libra season workshops inside MY SZN",
        body: [
          "Reading about Libra season is lovely. Living it with your own chart open in front of you, in a room full of women doing the same work, is where things ACTUALLY change, and that is what MY SZN is for. It is the astrology-backed manifestation mastermind for ambitious women: three months, a private 1:1 with Betty every month, group coaching with astrotapping™ (our blend of journaling, EFT tapping and somatic work, layered over your chart) every season, a small cohort and a personalised season guide read against your own birth chart and Human Design every time the Sun changes sign.",
          "This Libra season we have already met live once. Call In Your Venus Era, on Saturday 26 September at 11:30am Los Angeles time, is a manifestation workshop under the Aries full moon for calling in more money, love, pleasure and everything you actually f*cking want. We dive into your personal Venus placement and what it reveals about your relationship with money, attraction and desire, then use Future Self work and embodiment to start becoming the version of you who gets to have it.",
          "Then on Thursday 8 October at 7am Los Angeles time (10am New York, 3pm UK), two days before the Libra new moon, the founding intake of MY SZN starts live, together.",
          "Call In Your Venus Era has already happened, and the full replay is waiting in [the replay vault](/events/replays) whenever you want to call her in again. The [general astrology classes](/events/astrology) on Saturn returns and Pluto in Aquarius sit in the workshops menu too, and the [Venus Money meditation](/meditations/venus-money) is the perfect companion to a Venus retrograde.",
        ],
      },
    ],
    cta: {
      heading: "See exactly where Libra season lands in YOUR chart",
      body: "Inside MY SZN, Libra season, Venus retrograde and both moons are read against your own placements, so you know which part of your life is getting the glow up and which part is getting the review. Apply for the cohort and it opens up the moment you're in.",
      label: "apply for MY SZN",
      href: "/membership",
    },
    workshops: ["libra-szn-workshop-1"],
    closing: {
      heading: "your libra season, read for",
      pink: "your chart",
      body: "Your full chart, your personalised Libra season guide, Venus retrograde read through your own houses, private coaching with Betty and the cohort, all yours the moment you're in.",
      label: "apply for MY SZN",
      href: "/membership",
    },
    faqs: [
      {
        question: "When does Libra season 2026 start and end?",
        answer:
          "Libra season 2026 starts when the Sun enters Libra at 8:05pm New York time on 22 September, which is 1:05am on 23 September in the UK, and ends when the Sun moves into Scorpio at 5:37am New York time on 23 October 2026.",
      },
      {
        question: "What is Libra season about?",
        answer:
          "Libra is the cardinal air sign ruled by Venus, so Libra season focuses on relationships, partnerships, beauty, balance, fairness and self-worth. It asks whether the agreements you live inside still reflect what you want and what you are worth.",
      },
      {
        question: "When is Venus retrograde in 2026?",
        answer:
          "Venus stations retrograde at 8°29' Scorpio on 3 October 2026 and turns direct at 22°51' Libra on 13 November 2026, moving back into Libra on 25 October along the way. It is a review of love, money, beauty and what you value.",
      },
      {
        question: "When is the full moon in Aries in 2026?",
        answer:
          "The Aries full moon is on 26 September 2026 at 3°37' Aries, exact at 12:48pm New York time. It sits within a degree of Neptune, with the Sun trine Pluto, and it lights up the balance between your own desires and your relationships.",
      },
      {
        question: "When is the new moon in Libra in 2026?",
        answer:
          "The Libra new moon is on 10 October 2026 at 17°21' Libra, exact at 11:50am New York time. With Libra's ruler Venus retrograde, it is a powerful new moon for re-committing to your standards, your style and your pleasure.",
      },
      {
        question: "What is the shadow side of Libra season?",
        answer:
          "People pleasing, indecision, conflict avoidance, mirroring other people and keeping the peace at your own expense. With Venus retrograde in Scorpio in 2026, jealousy, comparison and power struggles around love and money can surface too.",
      },
      {
        question: "How will Libra season affect me personally?",
        answer:
          "It depends on your birth chart. Libra season activates the house Libra occupies in your chart, and Venus retrograde plays out mainly through the house holding Scorpio, so the same season can focus one person on relationships and another on career, money or home.",
      },
    ],
    related: ["venus-sign-and-how-you-love", "new-moon-vs-full-moon", "12-houses-in-astrology"],
  },
  {
    slug: "12-houses-in-astrology",
    title: "The 12 Houses in Astrology and What Each One Means",
    metaTitle: "The 12 Houses in Astrology: What Each House Means",
    description:
      "A plain-English guide to the 12 astrological houses, what each one rules, how to find yours, and why houses matter more than your sun sign for reading a chart.",
    category: "birth-chart",
    publishedAt: "2026-08-01",
    updatedAt: "2026-08-01",
    readingMinutes: 11,
    excerpt:
      "The twelve areas of life your chart divides itself into, what each house rules, and why the same planet behaves completely differently depending on which one it lands in.",
    intro: [
      "The twelve houses in astrology are the twelve areas of life your birth chart is divided into: identity, money, communication, home, creativity, health, partnership, intimacy, belief, career, community and the inner world. The planets describe what part of you is operating, the signs describe how that energy behaves, and the houses tell you where in your actual life it shows up.",
      "Houses are the reason two people with the same sun sign live completely different lives. A Leo sun in the second house takes that need to be recognised and pours it into earning, worth and what she builds with her own hands. The same Leo sun in the tenth house takes it straight to career, visibility and public reputation. Same planet, same sign, two very different lives.",
      "The houses are calculated from your birth time and birth place rather than your birth date, which is why an accurate time matters so much. The wheel rotates roughly one degree every four minutes, so being a couple of hours out can move most of your placements into different houses and change the whole reading.",
    ],
    sections: [
      {
        heading: "What the houses in a birth chart actually are",
        body: [
          "A birth chart is a circle representing the sky at your exact moment of birth, seen from your exact place of birth. That circle gets divided into twelve segments, and those segments are the houses. They are numbered anticlockwise from the left-hand side of the wheel, starting at your [rising sign](/blog/big-three-sun-moon-rising), which marks the beginning of the first house.",
          "The houses are fixed frames rather than moving parts. The first house is always about identity and arrival, the seventh is always about partnership, the tenth is always about career and public life, in every chart ever cast. What changes from person to person is which zodiac sign sits on each house and which planets happen to be sitting inside it.",
          "That distinction is the one most people miss at the start. Signs are the flavour, houses are the location. Aries is a way of doing things, the first house is a part of your life. When someone says a placement is in Aries in the fourth house, they are telling you that a fast, direct, confrontational energy is playing out specifically in your home and family life.",
          "There is one more piece worth knowing before the list. The sign sitting on the edge of each house, called the cusp, has a ruling planet, and wherever that ruling planet sits in your chart becomes part of the story of that house. It is how an area of life with no planets in it still has plenty to say.",
        ],
      },
      {
        heading: "Houses, signs and planets: how the three fit together",
        body: [
          "Every interpretation you will ever read comes from combining three simple layers. The planet tells you which function of you is involved. The sign tells you the style it operates in. The house tells you the area of life it operates on.",
          "Take Venus, which governs love, values, beauty and receiving. Venus in Capricorn describes someone who expresses affection through commitment, reliability and building something that lasts. Put that Venus in the fifth house and it shows up in romance, creativity and pleasure, with a preference for the slow burn over the whirlwind. Put the same Venus in the second house and it shows up as an eye for quality, an instinct for turning taste into income, and a very clear sense of what she is worth being paid.",
          "This is also why an empty sign is not a gap and an empty house is not a void. You are never reading one factor alone. You are reading a planet, in a sign, in a house, making angles to other planets, and the honest interpretation is whatever survives all four layers at once.",
          "A useful habit while you learn: say it out loud as a sentence. My Mars, which is drive and anger, in Pisces, which is soft and indirect, in the eleventh house, which is friendship and community. That already tells you something real about how you handle conflict inside a group.",
        ],
      },
      {
        heading: "The 12 astrological houses explained, one by one",
        body: [
          "Each house below lists the sign that naturally rules it in the classic system, which is a useful shortcut for remembering its themes rather than a statement about your own chart. The sign on your personal house cusp is almost certainly different.",
          "Find your own houses first if you can, then read the entries that hold your planets. Reading all twelve in the abstract is interesting, reading the four that actually contain your placements is where it becomes about you.",
        ],
        items: [
          {
            name: "First house: identity and presence",
            body: "Naturally linked to Aries and Mars, the first house begins at your rising sign and governs self-image, first impressions, appearance and how you arrive anywhere. It is the entrance to your chart, so anything placed here comes with initiating energy and wants to lead rather than follow. A planet in the first house behaves almost like a second rising sign, and its qualities become part of how people read you within seconds of meeting you. If you keep getting misread by people, this is usually the house to look at.",
          },
          {
            name: "Second house: money, worth and values",
            body: "Naturally linked to Taurus and Venus, the second house covers earned income, possessions, self-worth and what makes you feel secure enough to relax. It is specifically what you build with your own hands, as distinct from the eighth house, which covers shared and inherited resources. Planets here describe your instinctive relationship with earning, spending and pricing yourself, usually long before you have consciously worked out what that relationship is. Most money blocks turn out to be worth blocks wearing a spreadsheet as a disguise.",
          },
          {
            name: "Third house: voice, mind and communication",
            body: "Naturally linked to Gemini and Mercury, the third house runs the everyday mind: how you speak, write, post and think, plus siblings, short journeys and your immediate local world. It is the practical cousin of the ninth house, so this is the actual sentences you say rather than your grand philosophy. Planets landing here tend to make someone noticeably curious, talkative or restless in that placement's particular flavour. Energy here wants to be expressed rather than polished into silence.",
          },
          {
            name: "Fourth house: home, family and roots",
            body: "Sitting at the very bottom of the chart wheel and naturally linked to Cancer and the moon, the fourth house governs your home, your family of origin and the emotional patterns you learned before you had language for them. It is the psychological floor everything else is built on, and it is the most private house in the chart, so what happens here rarely gets performed for an audience. When this house feels solid, you can afford to risk more everywhere else. Healing that starts here tends to change everything stacked on top of it.",
          },
          {
            name: "Fifth house: creativity, romance and joy",
            body: "Naturally linked to Leo and the sun, the fifth house governs anything created purely for the pleasure of it: art, self-expression, flirtation, play, performance and, classically, children. This is the ego expressing itself for joy rather than for survival or duty, which is why it is the first thing to get cut when life gets busy and the first thing that needs restoring when someone feels flat. Planets here describe what genuinely delights you rather than what you have been told should. Neglecting this house dims the whole chart.",
          },
          {
            name: "Sixth house: routines, health and work",
            body: "Naturally linked to Virgo and Mercury, the sixth house governs the unglamorous machinery of daily life: health, habits, routines and the day-to-day experience of work, as opposed to the tenth house's career reputation. It is the house of maintenance and devotion, the small repeated acts that either build a life or erode one. Planets here describe your relationship with discipline, service and your own body's signals. Real change gets built in this house rather than in grand gestures.",
          },
          {
            name: "Seventh house: partnership and one-to-one relationships",
            body: "Sitting directly opposite the first house and naturally linked to Libra and Venus, the seventh house governs committed one-to-one relationships, marriage, business partnerships and open conflict with named people. Because it mirrors the first house, it is read as showing what you are drawn to complete in yourself through somebody else. Planets here describe the qualities you consistently attract into close partnership, which are not always the qualities you consciously believe you want. This is the house that teaches you through other people.",
          },
          {
            name: "Eighth house: intimacy, transformation and shared resources",
            body: "Naturally linked to Scorpio and Pluto, with Mars as traditional co-ruler, the eighth house governs everything that happens when two lives or two bank accounts genuinely merge: intimacy, inheritance, investments, debt, tax and psychological transformation. It has a reputation for intensity because it deals with what you do not fully control alone, including other people's money and your own mortality. Planets here tend to run deep, private and slow to reveal themselves. This house was never built for small talk.",
          },
          {
            name: "Ninth house: belief, travel and higher learning",
            body: "Naturally linked to Sagittarius and Jupiter, the ninth house governs the big-picture mind: long-distance travel, higher education, publishing, teaching and the belief systems that give your life meaning. Where the third house is your everyday local mind, the ninth wants to know why rather than just what. Planets here often describe what you build your worldview around and where you go looking for answers when the ordinary ones stop working. This is the house where life gets bigger.",
          },
          {
            name: "Tenth house: career, reputation and legacy",
            body: "Sitting at the very top of the chart wheel opposite the fourth house, naturally linked to Capricorn and Saturn, the tenth house governs your public reputation, career direction and long-term legacy. Its cusp is your [midheaven](/blog/midheaven-and-career), the version of you that exists in other people's minds before they have met you personally. It is the most public house in the chart, the direct opposite of the fourth house's private foundations. Planets landing here shape what you become known for, often years before you would have chosen it consciously.",
          },
          {
            name: "Eleventh house: friendship, community and the future",
            body: "Naturally linked to Aquarius and Uranus, with Saturn as traditional co-ruler, the eleventh house governs friendships, networks, audiences, causes and your hopes for the future. These are the people you choose rather than the family you were born into, which makes it a more collective house than the deeply personal seventh. Planets here describe the kind of community that genuinely energises you and the future you are building towards with other people. Your network really does function as net worth in this house.",
          },
          {
            name: "Twelfth house: the inner world, rest and release",
            body: "The final house before the cycle begins again, naturally linked to Pisces and Neptune, the twelfth house governs the subconscious, spirituality, rest, endings and everything that happens behind the scenes rather than in public view. It is called the house of hidden things because whatever sits here operates below your conscious awareness until you deliberately go looking for it. Planets here often describe a gift or a sensitivity that someone spends the first half of life not fully recognising as theirs. Rest is not optional in this house, it is the method.",
          },
        ],
      },
      {
        heading: "Angular, succedent and cadent houses",
        body: [
          "The twelve houses are also grouped into three sets of four, and the grouping tells you how loudly a placement tends to announce itself.",
          "The angular houses are the first, fourth, seventh and tenth, sitting on the four angles of the chart. These are the most visible and the most action-oriented, and a planet in an angular house tends to be a headline rather than a footnote. If somebody has three planets clustered near an angle, you will usually notice within ten minutes of meeting them.",
          "The succedent houses are the second, fifth, eighth and eleventh. These are about consolidating, holding and building on what the angular houses started, so they deal with resources, creativity, shared assets and community. Energy here is steadier and slower to shift.",
          "The cadent houses are the third, sixth, ninth and twelfth. These are about processing, adapting, learning and letting go. Placements here work more internally, which is why a cadent-heavy chart can look quiet from the outside while a huge amount is happening underneath.",
          "None of these groups is better than another. Angular placements are more obvious, cadent placements are more reflective, and a chart weighted heavily towards one of them tells you something real about the pace someone naturally moves at.",
        ],
      },
      {
        heading: "Empty houses do not mean an empty life",
        body: [
          "You have twelve houses and around ten planets, so at least two or three houses will always be empty. That is normal, and it does not mean that area of your life is doomed to be dull or difficult.",
          "An empty house simply has no planet permanently parked in it, so you read it a different way. Start with the sign on the cusp, which tells you the style you bring to that area. Then find that sign's ruling planet elsewhere in your chart, because wherever it sits is where the story of that house is actually being written.",
          "A worked example: if Sagittarius sits on your seventh house cusp, its ruler is Jupiter. If your Jupiter is in the second house, your partnerships are tied up with money, values and security, and a partner is likely to change your financial life in some concrete way. The seventh house is empty, and the reading is still rich.",
          "Transits fill empty houses too. When a slower planet like Saturn or Jupiter moves through a house you have nothing in, that area of life gets its turn in the spotlight for a year or several, which is one of the ways a quiet part of your chart suddenly becomes the main plot.",
        ],
      },
      {
        heading: "House systems and why two sites can give you different houses",
        body: [
          "There is more than one method for slicing the wheel into twelve, and different calculators default to different ones. That is the usual explanation when one site tells you your Venus is in the ninth house and another puts it in the tenth.",
          "Placidus is the most widely used modern system and the default in most software. It divides the chart by time rather than by equal space, which produces houses of noticeably different sizes and can make one house very large at higher latitudes. Whole sign is the older system and is enjoying a serious revival: each house is exactly one zodiac sign, so if your rising sign is Virgo then the whole of Virgo is your first house, the whole of Libra is your second, and so on. Equal house splits the circle into twelve exact thirty-degree segments measured from the ascendant.",
          "The practical advice is to pick one, learn your chart in it, and only then experiment. Whole sign is the kinder starting point because the boundaries are clean and nothing lands awkwardly on a cusp. Placidus gives more nuance once you know what you are looking at. What matters far more than the system is that your birth time is accurate, because every one of them depends on it.",
          "If a placement sits within a degree or two of a house boundary, hold it loosely and read both houses. Charts have edges, and a planet sitting right on one genuinely tends to behave like it belongs to both.",
        ],
      },
      {
        heading: "How to read your own houses in ten minutes",
        body: [
          "Pull up your chart and write down which house each of your personal planets sits in: sun, moon, Mercury, Venus and Mars. Those five describe your identity, emotional needs, mind, values and drive, and knowing where each of them operates is most of a working chart reading.",
          "Next, look for concentration. Two or more planets in a single house, sometimes called a stellium when there are three or more, tell you that area of life carries a disproportionate amount of your energy and will keep returning as a theme whether or not you choose it. This is often the clearest thing in a whole chart.",
          "Then check your angles. The sign and any planets on your first house cusp shape how you arrive, and the sign and any planets on your tenth house cusp shape what you become known for. Those two points carry more weight than almost anything else in the wheel.",
          "Finally, follow one ruler. Pick the house you are most curious about, find the sign on its cusp, find that sign's ruling planet, and see where it sits. That single move is the difference between listing your houses and actually [reading your chart](/blog/how-to-read-your-birth-chart).",
        ],
      },
      {
        heading: "Read your houses inside MY SZN",
        body: [
          "Knowing what the twelve houses mean is the foundation. Seeing what yours are actually doing, in combination, with the signs and rulers they came with, is the part that changes decisions.",
          "Inside [MY SZN](/membership) your whole chart is read back to you house by house, in plain English, with the sign on each cusp and the ruler's placement already worked out, plus what current transits are moving through each area of your life right now. Your chart is a complete system rather than a stack of labels, and the houses are what turn it from a personality description into a map of where things are genuinely happening.",
        ],
      },
    ],
    cta: {
      heading: "Find out which houses your planets are in",
      body: "Reading the twelve houses in the abstract is useful, reading your own is where it lands. Calculate your free birth chart and see the sign on every house cusp and exactly which planets sit where, then come back to the list below and read your own four or five.",
      label: "get your free birth chart",
      href: "/chart",
    },
    faqs: [
      {
        question: "What are the 12 houses in astrology?",
        answer:
          "The twelve houses are the twelve areas of life a birth chart is divided into: identity, money and worth, communication, home and family, creativity and romance, health and routines, partnership, intimacy and shared resources, belief and travel, career and reputation, community and the future, and the inner world. The planets describe what is happening, the signs describe how, and the houses describe where in your life it plays out.",
      },
      {
        question: "How do I find out which houses my planets are in?",
        answer:
          "You need your birth date, your exact birth time and your birth place, then any accurate chart calculator will show the house position of every planet. Birth time is essential, because the houses rotate roughly one degree every four minutes and an hour of error can shift most of your placements into different houses.",
      },
      {
        question: "Which house in astrology is the most important?",
        answer:
          "The first, fourth, seventh and tenth are known as the angular houses and tend to carry the most weight, because they sit on the four angles of the chart and describe identity, foundations, partnership and public life. Beyond that, the most important house in your own chart is usually whichever one holds the most planets, since that is where your energy concentrates.",
      },
      {
        question: "What does an empty house mean in astrology?",
        answer:
          "An empty house means no planet is permanently placed there, which is normal because there are twelve houses and only around ten planets. You read it through the zodiac sign on the house cusp and the position of that sign's ruling planet elsewhere in your chart, plus any transits currently moving through it.",
      },
      {
        question: "Why do different websites show my planets in different houses?",
        answer:
          "Because they are using different house systems. Placidus divides the chart by time and is the most common default, whole sign gives each house exactly one zodiac sign, and equal house splits the circle into twelve thirty-degree segments from the ascendant. Pick one system, learn your chart in it, and expect placements near a house boundary to read as both.",
      },
      {
        question: "What does it mean to have several planets in one house?",
        answer:
          "Three or more planets in a single house is often called a stellium, and it means that area of life carries an outsized share of your attention, energy and personal development. Those themes tend to repeat throughout your life and frequently become central to your purpose, your biggest challenges or your defining decisions.",
      },
      {
        question: "Can I know my houses without a birth time?",
        answer:
          "Not reliably. Without a birth time you can still read which signs your planets are in, but the entire house structure and your rising sign depend on the time and place of birth. If your time is unknown, a birth certificate, hospital record or a family member's memory narrowed to within an hour or two is worth chasing.",
      },
    ],
    related: ["how-to-read-your-birth-chart", "what-is-a-birth-chart", "big-three-sun-moon-rising"],
  },
  {
    slug: "full-moon-in-aquarius-2026",
    title: "Full Moon in Aquarius 2026: What It Means for Every Sign",
    metaTitle: "Full Moon in Aquarius 2026: What It Means for Your Sign",
    description:
      "The Aquarius full moon on 29 July 2026 lights up what you have been carrying alone. Here is what it means, what to do with it, and how it lands for all 12 signs.",
    category: "moon-transits",
    publishedAt: "2026-07-29",
    updatedAt: "2026-07-29",
    readingMinutes: 8,
    excerpt:
      "The Aquarius full moon arrives with the nodes freshly on the Leo and Aquarius axis. What it means, and how it lands for every sign.",
    intro: [
      "The full moon in Aquarius falls on 29 July 2026, at 6 degrees of Aquarius, opposite the Sun in Leo. A full moon is the peak of the lunar cycle, the point where the Moon is fully lit and things become visible whether or not you went looking for them. This one is asking about the space between who you are and who you are to everybody else.",
      "It carries extra weight this year because the lunar nodes have just moved onto the Leo and Aquarius axis, the same line this full moon is sitting on. That makes it less of a routine monthly marker and more of an early, loud signal of the eighteen month story now beginning.",
    ],
    sections: [
      {
        heading: "What a full moon in Aquarius actually does",
        body: [
          "Every full moon puts the Sun and Moon in opposite signs, so it always reads as a tension between two things that both want something. Here it is Leo and Aquarius: the individual and the collective, being adored and being useful, your own name and everybody else's.",
          "Aquarius is the sign of the group, the network, the system and the future. When the Moon is full here, what tends to surface is everything you have been feeling about where you belong. Friendships get clarified. Group dynamics that have stopped working become impossible to keep ignoring. The distance between the version of you a community expects and the version you actually are becomes visible.",
          "The Leo side matters just as much, because that is where the Sun is. Something in you wants to be seen as yourself, not as a function of the group. This full moon is where those two needs stop coexisting politely and ask to be reconciled.",
        ],
      },
      {
        heading: "Why this one is bigger than usual",
        body: [
          "The lunar nodes shifted onto the Leo and Aquarius axis just days ago, which means the collective growth direction for the next eighteen months runs along exactly the line this full moon is illuminating. A full moon on a fresh nodal axis works like an opening statement.",
          "It sits at 6 degrees, early in the sign, which tends to feel raw and unfiltered rather than refined. Expect the themes to arrive as feeling first and understanding later.",
          "Practically, this is a good moment to notice what comes up rather than to act on all of it immediately. Full moons show you the situation. They are rarely the best moment to make the irreversible decision about it.",
        ],
      },
      {
        heading: "What to do with it",
        body: [
          "Look at what became visible in the two or three days around it, because that is the actual message. A friendship that suddenly feels one-sided, a group you have outgrown, a piece of work you have been hiding, a want you have been embarrassed by.",
          "Full moons are for completing and releasing rather than starting. If something has been overdue to end, this is the window where ending it feels less like a decision and more like an acknowledgement. If something has been building, this is where it becomes undeniable.",
          "The Aquarius instruction underneath all of it is fairly plain: stop editing yourself down to stay acceptable to a room you have already outgrown.",
        ],
      },
      {
        heading: "What the Aquarius full moon means for every sign",
        body: [
          "Read for your rising sign first, because that is what determines which house this full moon actually lands in. If you do not know it, read for your sun sign.",
        ],
        items: [
          { name: "Aries", body: "This lands in your house of friendship, community and the future. Expect clarity about which people are genuinely walking towards the same thing as you. A group, a network or a long-held ambition reaches a point of honesty. Something about who you spend your energy on is asking to change." },
          { name: "Taurus", body: "This lands at the very top of your chart, in your house of career and public life. What you are known for, and whether it still matches who you are, becomes visible. A professional situation reaches a conclusion, or your ambition finally says what it actually wants out loud." },
          { name: "Gemini", body: "This lands in your house of belief, study and the wider world. Something you have believed for a long time is asking to be updated. Travel, a course, a publishing or teaching opportunity, or a genuine change of mind. Your perspective widens, sometimes uncomfortably." },
          { name: "Cancer", body: "This lands in your house of intimacy, shared resources and what is under the surface. Money you share with someone, a debt, an investment, or an emotional truth you have been managing rather than saying. Depth is the whole assignment here, and avoiding it costs more than facing it." },
          { name: "Leo", body: "This lands squarely in your house of partnership, with the Sun in your own sign opposite it. The tension between what you need and what someone close to you needs is fully lit. A relationship, business partnership or one-to-one dynamic reaches a point of clarity that has been coming for a while." },
          { name: "Virgo", body: "This lands in your house of daily routine, work and health. The way you have been living day to day gets audited. A job, a habit, a workload or a health pattern reaches the point where it either changes or breaks. Small, practical adjustments matter more than dramatic ones." },
          { name: "Libra", body: "This lands in your house of creativity, romance and joy. What genuinely delights you becomes visible, along with how long you have been postponing it. A creative project, a romance, or the simple question of whether your life currently contains any pleasure that is not productive." },
          { name: "Scorpio", body: "This lands at the base of your chart, in your house of home, family and roots. Something about where you live, or the family patterns you carry, comes to light. This one is felt privately before it is understood. Foundations are the theme, both literal and emotional." },
          { name: "Sagittarius", body: "This lands in your house of voice, ideas and everyday communication. Something you have been sitting on wants to be said or published. Conversations land differently now, and the thing you have been drafting privately is ready to be heard by somebody else." },
          { name: "Capricorn", body: "This lands in your house of money, values and self-worth. Your income, your rates or your sense of what you deserve reaches a point of clarity. This is often where undercharging becomes impossible to keep justifying, and where you see what you actually value." },
          { name: "Aquarius", body: "This is your full moon, landing in your own sign and your house of identity. You see yourself clearly, which is both the gift and the difficulty. Something about how you present, what you are called, or who you have been performing as reaches its natural conclusion. A genuine reset of self." },
          { name: "Pisces", body: "This lands in your most private house, the one of rest, endings and the inner world. This is a quiet full moon for you rather than a loud one. Something is finishing beneath the surface, and the useful response is rest and reflection rather than action. Pay attention to your dreams this week." },
        ],
      },
    ],
    cta: {
      heading: "See exactly where this full moon lands in your chart",
      body: "Your birth chart shows the exact house this full moon is lighting up, which tells you the part of your life to act on while it's here.",
      label: "get your free birth chart",
      href: "/chart",
    },
    faqs: [
      {
        question: "When is the full moon in Aquarius 2026?",
        answer:
          "It is exact on 29 July 2026, at 6 degrees of Aquarius, with the Sun opposite in Leo. Its effects are generally felt across the two or three days either side.",
      },
      {
        question: "What does a full moon in Aquarius mean?",
        answer:
          "It highlights the tension between the individual and the collective: being seen as yourself versus belonging to a group. Friendships, communities and your sense of where you fit tend to become clear.",
      },
      {
        question: "Why is this full moon more significant than usual?",
        answer:
          "Because the lunar nodes have just moved onto the Leo and Aquarius axis, so this full moon sits on the same line as the collective growth direction for the next eighteen months.",
      },
      {
        question: "Should I read for my sun sign or rising sign?",
        answer:
          "Rising sign first, because it determines which house of your chart the full moon actually falls in. Your sun sign works as a second read if you do not know your birth time.",
      },
      {
        question: "What should I do on a full moon?",
        answer:
          "Full moons are for completing, deciding and releasing rather than starting. Notice what becomes visible in the days around it, since that is usually the real message, and leave the biggest irreversible decisions until just after.",
      },
    ],
    related: ["new-moon-vs-full-moon", "north-node-and-life-purpose", "leo-season-2026"],
  },
  {
    slug: "leo-season-2026",
    title: "Leo Season 2026: It's Time to Become the Main Character",
    metaTitle: "Leo Season 2026: Astrology Guide to Confidence, Visibility & Success",
    description:
      "Discover what Leo Season 2026 means for your zodiac sign, how to work with the astrology, and how to become your most confident, visible, magnetic self.",
    category: "zodiac-signs",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    readingMinutes: 9,
    excerpt:
      "Leo Season arrives alongside a Saturn retrograde and a nodal shift into Leo and Aquarius. Here is what that means, and how to work with it.",
    intro: [
      "Leo Season 2026 is here, and if you've felt that little voice inside you getting louder over the past few weeks, asking for more visibility, more confidence and a life that actually reflects who you're becoming, you're probably already feeling this shift. Every single year, the Sun moves into Leo, bringing a completely different flavour of energy, one that encourages us to stop hiding in the background, take ourselves more seriously and finally allow ourselves to enjoy the life we're building instead of constantly waiting until we've achieved the next goal before we're allowed to celebrate.",
      "This year's Leo Season feels even more significant because it arrives alongside some of the biggest astrological shifts we've experienced in years. Saturn has just stationed retrograde in Aries, asking us to revisit our foundations before rushing into the future, while the Lunar Nodes have shifted into the Leo and Aquarius axis, beginning an entirely new eighteen month chapter around authenticity, leadership, visibility, creativity and the courage to become the person you've always known you could be.",
    ],
    sections: [
      {
        heading: "What does Leo Season actually mean?",
        body: [
          "Leo is ruled by the Sun, and in astrology the Sun represents your identity, your confidence, your life force and the unique qualities that you're here to express throughout your lifetime. During Leo Season, every single one of us receives an invitation to reconnect with those parts of ourselves that may have become buried underneath responsibilities, self doubt, people pleasing or the endless pressure to fit into somebody else's expectations.",
          "Many people assume Leo energy is simply about being loud or wanting attention, but that's a huge misunderstanding of what this sign is actually here to teach us. Healthy Leo energy has very little to do with performing for other people and everything to do with expressing yourself so honestly that you naturally inspire others to do the same. Sometimes that looks like launching a business, putting yourself on camera, asking for the promotion, raising your prices or finally sharing the creative project you've been sitting on for years. Other times it simply looks like walking into a room without immediately making yourself smaller.",
          "The question Leo Season asks all of us is beautifully simple. If fear wasn't making your decisions, what would your life actually look like?",
        ],
      },
      {
        heading: "Why this Leo Season feels different",
        body: [
          "This isn't just another Leo Season where we all feel a little more confident for a few weeks before moving on. The astrology surrounding this particular season suggests that many of us are standing at the beginning of a completely different chapter, one that's likely to unfold over the next eighteen months as the Lunar Nodes travel through Leo and Aquarius.",
          "The South Node moving through Aquarius asks us to release the versions of ourselves that have hidden inside groups, sought validation from communities that no longer fit, worried about what everybody else thinks or dimmed our light because shining too brightly felt uncomfortable. At the very same time, [the North Node](/blog/north-node-and-life-purpose) in Leo begins pulling us towards a future where we're encouraged to create, lead, express ourselves more fully and stop waiting for permission from other people before deciding we're ready.",
          "For many people, this will feel uncomfortable before it feels exciting because stepping into visibility almost always requires leaving behind an older identity that once kept you safe. That's exactly why so many friendships, careers, communities and long held beliefs can begin shifting around this time. You're changing, and naturally your life begins changing alongside you.",
        ],
      },
      {
        heading: "Saturn retrograde is slowing things down for a reason",
        body: [
          "As if the nodal shift wasn't enough, Saturn has also stationed retrograde in Aries, creating an energy that can initially feel frustrating if you're eager to move quickly. Projects may slow down, plans might need another round of edits, unexpected responsibilities can suddenly appear and opportunities you thought would happen immediately may ask for a little more patience than you'd originally hoped.",
          "Although this can feel incredibly annoying in the moment, Saturn has never been interested in quick wins. Saturn wants sustainability. It wants strong foundations. It wants you to build something that still exists years from now instead of something that collapses because you skipped the important work at the beginning.",
          "If you've experienced delays recently, try viewing them through a different lens. Perhaps life isn't saying no. Perhaps life is simply asking you to become the version of yourself who's fully capable of holding everything you're asking for before it arrives.",
        ],
      },
      {
        heading: "The shadow side of Leo Season",
        body: [
          "Every zodiac sign carries both incredible gifts and lessons, and Leo is no exception. When we're embodying the highest expression of Leo, we become generous, creative, playful, inspiring and deeply connected to our authentic selves. When we're operating from the shadow side, however, it's very easy to become attached to external validation instead of genuine self worth.",
          "This is often when comparison creeps in. We start obsessing over follower counts, wondering why someone else's business appears to be growing faster than ours, questioning whether we're good enough to post the video, launch the offer or share our opinions because somebody somewhere might disagree.",
          "Ironically, the more energy we spend trying to be liked by everyone, the less magnetic we become. Real confidence has never come from universal approval. It comes from repeatedly choosing to show up as yourself, even when that feels vulnerable, trusting that the people who are meant for your work will naturally find you.",
        ],
      },
      {
        heading: "How to work with Leo Season",
        body: [
          "Leo Season rewards courageous action, which makes this one of the most supportive times of year to become more visible in whatever way feels aligned for you. Start the podcast you've been talking about for months. Launch the business idea that's been sitting in your notes app. Finally book the photoshoot. Put your face on your website. Wear the outfit you've been saving for a special occasion. Raise your prices if you already know you're undercharging. Apply for the opportunity that feels slightly out of reach.",
          "None of these actions require you to suddenly become fearless. Confidence has never been something you're born with. Confidence is built every single time you do the thing your nervous system tells you to avoid. Eventually your brain collects enough evidence that being seen isn't actually dangerous, and what once felt terrifying slowly starts becoming normal.",
          "Leo Season is also an incredible time to remember that your joy isn't a distraction from your success, it's often the very thing that creates it. The more connected you are to what lights you up, the easier it becomes to attract the right opportunities, people and ideas into your life. Your creativity is trying to tell you something this season, so stop dismissing it as unrealistic and start treating it like the guidance it actually is.",
        ],
      },
      {
        heading: "Your birth chart changes everything",
        body: [
          "This is where personalised astrology becomes so powerful because no two people will experience Leo Season in exactly the same way. For one person, Leo may activate their career and public visibility. For somebody else, it may highlight relationships, creativity, children, home life, finances or spirituality. The collective astrology gives us the weather forecast, but [your personal birth chart](/chart) tells you exactly where that weather is landing in your own life.",
          "Understanding your chart allows you to work with these transits instead of feeling like life is simply happening to you. Rather than wondering why somebody else seems to be having a completely different experience of Leo Season, you begin understanding that your chart has its own unique story, timeline and invitations for growth.",
          "When you understand your chart, you stop following advice that was designed for everyone else. You stop forcing yourself into business strategies, career paths and life decisions that were never aligned for you in the first place. Instead, you begin working with your own natural strengths, your own timing and your own energetic blueprint, which is where astrology becomes far more than something interesting to read. It becomes a practical tool that helps you make better decisions in every area of your life.",
        ],
      },
      {
        heading: "Questions to reflect on this Leo Season",
        body: [
          "As you move through the next few weeks, spend some time reflecting on where life is gently encouraging you to become bigger instead of smaller. Ask yourself where you've been waiting for permission, which parts of your personality you've hidden because they once felt unsafe and what version of yourself you're becoming behind the scenes. Think about what Future You would choose if she wasn't worried about disappointing anyone else, and allow those answers to guide your decisions throughout the season.",
          "You might also ask yourself which dreams you've been putting on hold because they feel too big, too unrealistic or too visible. Leo reminds us that every successful business, every incredible piece of art and every person who inspires millions all began with someone choosing to believe in an idea before anybody else did.",
        ],
      },
      {
        heading: "Ready to stop reading about your astrology and actually start living it?",
        body: [
          "Knowing that Leo Season is all about confidence, visibility and becoming the main character is one thing. Knowing exactly how that shows up in your birth chart, where you're being asked to take bigger risks, where your next opportunities are hiding and what this season is actually trying to teach you is something completely different. That's exactly why I created MY SZN.",
          "Inside MY SZN, you'll receive a personalised astrology platform built around your unique birth chart, so every season, every major transit and every piece of guidance is tailored specifically to you, and you'll understand exactly how the current astrology is influencing your career, confidence, relationships, money, purpose and personal growth.",
          "Alongside your personalised portal, you'll also become part of a private community of women who are committed to becoming the highest version of themselves, with live coaching, astrology workshops, community chat rooms, personalised seasonal guidance and practical tools that help you actually apply your chart to your everyday life instead of simply reading about it.",
        ],
      },
      {
        heading: "Join us for our upcoming live workshops",
        body: [
          "Your membership also includes access to our live seasonal coaching workshops, where we'll dive much deeper into the astrology and, more importantly, how to use it to create real change in your life.",
          "Become the Main Character. Leo Season is asking every single one of us to stop hiding, become more visible and finally own our gifts. In this live coaching workshop we'll explore exactly how Leo Season is activating your birth chart, where you're being called to step up, what's keeping you playing small and the practical mindset and astrology shifts that help you become the woman you're here to be.",
          "Aquarius Full Moon: Your Next Chapter Begins. Just a few weeks later we'll come together again for our Aquarius Full Moon workshop, where we'll explore one of the biggest collective shifts of 2026. With the Lunar Nodes now moving through Leo and Aquarius, this Full Moon marks the beginning of an entirely new chapter around your purpose, your friendships, your future, your visibility and the legacy you're here to create. You'll leave understanding exactly what this new eighteen month cycle means for you personally and how to work with it instead of feeling left behind by it.",
          "If you're ready to stop consuming astrology and start living it, I'd absolutely love to welcome you inside MY SZN. Your future self is already waiting.",
        ],
      },
    ],
    cta: {
      heading: "See exactly where Leo Season lands in your chart",
      body: "The collective astrology is the weather forecast. Your birth chart tells you which part of your life the weather is actually landing in, and that is the difference between reading this and using it.",
      label: "get your free birth chart",
      href: "/chart",
    },
    faqs: [
      {
        question: "What does Leo Season mean in astrology?",
        answer:
          "Leo is ruled by the Sun, which represents your identity, confidence and life force. Leo Season is an annual invitation to reconnect with the parts of yourself buried under responsibilities, self doubt or people pleasing, and to express yourself more honestly.",
      },
      {
        question: "Why does Leo Season 2026 feel more significant?",
        answer:
          "Because it arrives alongside two major shifts: Saturn stationing retrograde in Aries, which asks you to revisit your foundations, and the Lunar Nodes moving into the Leo and Aquarius axis, which begins an entirely new eighteen month chapter around visibility, creativity and authenticity.",
      },
      {
        question: "What does the North Node in Leo mean?",
        answer:
          "It pulls us towards creating, leading and expressing ourselves more fully without waiting for permission. The South Node in Aquarius asks us to release hiding inside groups, seeking validation from communities that no longer fit, and dimming our light to stay comfortable.",
      },
      {
        question: "Why does Leo Season feel uncomfortable at first?",
        answer:
          "Stepping into visibility usually means leaving behind an older identity that once kept you safe. That is why friendships, careers and long held beliefs often shift during this period. You are changing, so your life changes alongside you.",
      },
      {
        question: "How will Leo Season affect me personally?",
        answer:
          "It depends entirely on your birth chart. For one person Leo activates career and public visibility, for another it highlights relationships, creativity, home life or money. The collective astrology is the weather forecast, and your chart tells you where that weather is landing.",
      },
    ],
    related: ["north-node-and-life-purpose", "big-three-sun-moon-rising", "new-moon-vs-full-moon"],
  },
  {
    slug: "what-is-a-birth-chart",
    title: "What Is a Birth Chart? A Beginner's Guide",
    metaTitle: "What Is a Birth Chart? Beginner's Guide to Your Natal Chart",
    description:
      "A birth chart is a map of the sky at the moment you were born. Here is what it shows, what you need to calculate one, and how to start reading yours.",
    category: "birth-chart",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    readingMinutes: 7,
    excerpt:
      "The map of the sky at the exact moment you were born, and what each part of it is actually describing.",
    intro: [
      "A birth chart, also called a natal chart, is a map of where every planet sat in the sky at the exact moment and place you were born. It is calculated from three pieces of information: your date of birth, your time of birth, and the place you were born.",
      "What makes it personal is the time. Two people born on the same day in the same city have almost identical planet positions, but if they were born six hours apart, their houses and their rising sign are completely different, and that changes how the whole chart is read.",
    ],
    sections: [
      {
        heading: "The three parts of every chart",
        body: [
          "Every birth chart is built from the same three ingredients, and once you can name them the chart stops looking like a wheel of symbols.",
          "The planets are the what. Each one governs a different function: the sun is your core identity, the moon is your emotional world, Venus is how you love and what you value, Mars is how you pursue things. The signs are the how. A planet in Aries behaves differently to the same planet in Pisces, because the sign colours the way that function expresses itself. The houses are the where. There are twelve of them, and they divide your chart into areas of life: money, home, relationships, career, and so on.",
          "Put together, you read them as one sentence. Venus in Scorpio in the seventh house means the way you love (Venus) is intense and all-or-nothing (Scorpio) and it plays out primarily through committed one-to-one relationships (seventh house).",
        ],
      },
      {
        heading: "Why your birth time matters so much",
        body: [
          "The rising sign, also called the ascendant, is the sign that was coming up over the eastern horizon at your moment of birth. It changes roughly every two hours, which is why an accurate birth time matters more than any other detail.",
          "Your rising sign sets where every house starts, so getting the time wrong does not shift one small thing, it rotates the entire chart. A placement that should sit in your career house can end up in your home house, and the reading changes completely.",
          "If you genuinely do not know your birth time, you can still read the planets and the signs usefully. You just cannot rely on the houses or the rising sign, and any honest astrologer will tell you the same. Birth certificates, hospital records and, in some countries, public records offices are the usual places to find it.",
        ],
      },
      {
        heading: "The big three, and why everyone starts there",
        body: [
          "Your sun, moon and rising are called [the big three](/blog/big-three-sun-moon-rising) because between them they cover identity, inner life and first impressions, which is most of what people want to know at the start.",
          "The sun is who you are becoming and what lights you up. The moon is what you need to feel safe, and how you process feeling. The rising is the version of you that arrives in a room first, the way strangers read you before you have said anything.",
          "It is genuinely common for people to feel that their sun sign description does not fit. Usually that is because they are reading the sun on its own, when their moon and rising are doing a lot of the visible work.",
        ],
      },
      {
        heading: "What a birth chart cannot do",
        body: [
          "A chart does not predict events with certainty, it does not tell you who to marry, and it does not override your choices. Anyone selling that is selling something else.",
          "What it does well is describe patterns: the conditions you thrive in, the places you reliably get stuck, the kind of work that suits you, and the timing of periods when a particular theme is genuinely louder than usual. Used properly it is a self-knowledge tool with excellent timing built in.",
        ],
      },
    ],
    cta: {
      heading: "Calculate your birth chart free",
      body: "Reading about charts only gets you so far. Put in your date, time and place of birth and see your own planets, houses and angles worked out properly, no sign-up needed.",
      label: "get your free birth chart",
      href: "/chart",
    },
    faqs: [
      {
        question: "What do I need to calculate my birth chart?",
        answer:
          "Your date of birth, your time of birth as precisely as you can get it, and your place of birth. The time determines your rising sign and your house placements, so it matters more than people expect.",
      },
      {
        question: "What if I do not know my birth time?",
        answer:
          "You can still read your planets and signs accurately. Your houses and rising sign will be unreliable, so treat anything that depends on them as provisional. Birth certificates and hospital records are the usual way to find the time.",
      },
      {
        question: "Is a birth chart the same as a natal chart?",
        answer:
          "Yes. Birth chart, natal chart and astrology chart all describe the same thing, a map of the sky at the moment you were born.",
      },
      {
        question: "Why does my sun sign not feel like me?",
        answer:
          "Usually because your moon and rising signs are doing more of the visible work. Your sun is your core direction rather than your whole personality, and reading all three together tends to feel far more accurate.",
      },
    ],
    related: ["big-three-sun-moon-rising", "how-to-read-your-birth-chart", "12-houses-in-astrology"],
  },
  {
    slug: "big-three-sun-moon-rising",
    title: "Your Big Three: Sun, Moon and Rising Signs Explained",
    metaTitle: "Sun, Moon and Rising Signs Explained: Understanding Your Big Three Birth Chart Placements",
    description:
      "Discover what your sun, moon and rising signs really mean, why they are the foundation of your birth chart, and how understanding your big three can completely transform the way you understand yourself.",
    category: "birth-chart",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-29",
    readingMinutes: 9,
    excerpt:
      "Identity, emotional world and first impressions. What your sun, moon and rising each govern, why they can feel like three different people, and how they work together as one.",
    intro: [
      "If you have ever downloaded your birth chart, looked at the colourful wheel full of symbols and immediately felt overwhelmed, you are in very good company, because almost everyone starts in exactly the same place. One minute you think astrology is simply about knowing you are a Libra or a Capricorn, and the next you are looking at planets, houses, degrees, aspects and symbols in what feels like an entirely different language.",
      "The good news is you do not need to understand your whole [birth chart](/blog/what-is-a-birth-chart) overnight. Every experienced astrologer starts in the same place, with your big three: your sun sign, your moon sign and your rising sign. Together they describe who you are beneath the expectations you have picked up throughout life, what you need emotionally in order to thrive, and the energy other people instinctively feel when they meet you.",
      "The mistake many people make is believing their sun sign is their entire personality, which is exactly why so many eventually decide astrology does not fit them. Reducing yourself to one zodiac sign is a little like describing an entire city by looking at a single street. It gives you a glimpse, but it misses almost everything that makes the place unique.",
    ],
    sections: [
      {
        heading: "Why they are called your big three",
        body: [
          "Your birth chart contains far more than three placements. Every planet sits in a zodiac sign, every planet falls into one of [the twelve houses](/blog/12-houses-in-astrology), and every planet forms mathematical relationships with the others through aspects, creating a detailed blueprint of your strengths, your challenges, your purpose and the themes you meet throughout your lifetime.",
          "You also have your midheaven, which speaks to your public life and career, your north node, which points towards where your soul is growing, your south node, which reveals old patterns you are here to outgrow, and Chiron, which highlights your deepest wound and greatest gift, alongside asteroids, progressions and current transits that keep shaping your experience.",
          "There is a reason almost every astrologer begins with the big three: these three placements influence nearly every experience you have. Your sun describes your identity. Your moon describes your emotional landscape. Your rising describes how you move through the world.",
          "Once you understand those three pieces, the rest of your chart begins fitting together like a puzzle that finally makes sense. Instead of a collection of disconnected placements, you start recognising how each one supports, challenges or strengthens another part of your personality.",
        ],
      },
      {
        heading: "Your sun sign: the woman you are continually becoming",
        body: [
          "Your sun sign is the placement most people already know, because it is set by your date of birth and forms the basis of newspaper horoscopes. The sun represents your identity, your life force, your purpose, your confidence, your vitality and the qualities your soul keeps encouraging you to develop.",
          "One of the biggest misconceptions is that your sun sign perfectly describes who you already are. In reality, your sun often represents who you are growing into. Think back to who you were at eighteen compared with today, more confident expressing yourself, clearer on what genuinely matters, less interested in becoming the version other people expected. That is your sun beginning to shine more brightly.",
          "The sun is not interested in helping you fit in, it is interested in helping you become authentic. A Leo sun is not simply here to enjoy attention, they are learning to express their creativity without apologising for taking up space. A Virgo sun is not here to be endlessly productive, they are learning to refine their gifts so they genuinely improve the lives of others. A Pisces sun is not simply emotional, they are here to develop compassion and intuition while learning where healthy boundaries matter as much as kindness.",
          "This is also why people often feel more connected to their sun sign as they move into their thirties and forties. With every year that passes, we strip away more conditioning, release identities that no longer fit, and grow more comfortable expressing the qualities our sun has been encouraging all along.",
        ],
      },
      {
        heading: "Your moon sign: the emotional blueprint nobody else can see",
        body: [
          "While your sun represents the conscious part of your personality, your moon governs the deeply personal emotional world that usually stays hidden beneath the surface. It describes your instincts, your subconscious habits, your emotional needs, your inner child and the things that help you feel safe when life becomes uncertain.",
          "If your sun is the version of yourself you confidently introduce to the world, your moon is the person sitting at home after everyone else has gone. It becomes most visible under stress: the part of you that decides whether you reach out for support or pull away, whether you need conversation or solitude, whether you process emotions immediately or carry them for weeks before talking about them.",
          "A Cancer moon may naturally seek comfort through family, familiar spaces and emotional connection. A Gemini moon often processes emotions by talking them through. An Aquarius moon might need space before opening up, processing feelings through observation and perspective. A Scorpio moon often feels everything with extraordinary intensity while revealing very little on the surface. None of these is healthier than another, they are simply different emotional languages.",
          "Once you understand your moon sign, you stop trying to regulate your nervous system in ways designed for somebody else, and start building a life that genuinely supports how you are wired. That usually leads to healthier relationships, stronger boundaries and a much deeper sense of emotional self trust.",
        ],
      },
      {
        heading: "Your rising sign: the lens your whole life unfolds through",
        body: [
          "Your rising sign, also known as your ascendant, is one of the most fascinating and important placements in your chart, and unlike your sun sign it needs your exact birth time to calculate accurately. It was the sign rising over the eastern horizon at the exact moment you took your first breath, long viewed as the beginning of your unique relationship with the world around you.",
          "People often hear the rising sign is about first impressions, and that is true, it shapes your natural body language, your personal style, the energy you radiate and how you approach unfamiliar environments. A Leo rising may appear confident and charismatic before they have even introduced themselves. A Capricorn rising often gives an impression of maturity and competence, even young. A Libra rising frequently comes across as approachable, charming and socially aware.",
          "But your rising sign goes much deeper than appearances, because it sets the framework for your entire chart. The ascendant determines where every single house begins, which means it decides which area of life every planet operates through. Your career, relationships, finances, friendships, family and creativity are all interpreted through the structure your rising sign creates.",
          "This is why two people can both be Libra suns yet live completely different lives. One person's Libra sun may fall in the tenth house of career and public recognition, while another's activates the fourth house of home and emotional foundations. The sun is the same, the expression is completely different. That is the power of the rising sign.",
        ],
      },
      {
        heading: "When your big three seem to contradict each other",
        body: [
          "One of the most reassuring things to discover is that you were never supposed to feel like just one zodiac sign. Human beings are wonderfully complex, and your big three often explain why you have felt pulled in different directions throughout your life.",
          "You might have an Aries sun constantly dreaming up new ideas, a Pisces moon that feels deeply sensitive beneath the surface, and a Virgo rising that carefully analyses every decision before acting. Or a Capricorn sun that is incredibly ambitious, a Sagittarius moon that needs freedom and adventure, and a Cancer rising that nurtures everyone around them first. These placements are not competing, they are collaborating.",
          "Different parts of your personality naturally step forward in different situations. Your rising sign often takes the lead when you meet new people or step into unfamiliar environments. Your moon becomes more visible in intimate relationships and emotionally vulnerable moments. Your sun gradually grows stronger as you build confidence and move towards the person you are here to become.",
          "Learning to recognise which part of yourself is leading at any given moment creates an extraordinary level of self awareness, because you stop expecting every part of your personality to behave the same way all the time.",
        ],
      },
      {
        heading: "Your big three are only the beginning of your story",
        body: [
          "Understanding your sun, moon and rising signs will completely change the way you see yourself, and they are still only the opening chapter of a rich and beautifully detailed chart. Your Mercury explains how you communicate, think and learn. Your Venus reveals how you experience love, beauty, relationships and even money. Your Mars shows how you pursue your goals. Your Jupiter highlights where opportunity and abundance naturally flow. Your Saturn reveals the lessons that ultimately become your greatest strengths.",
          "Your north node points towards the future your soul is growing into, while your south node reveals the patterns you are gently being encouraged to release. Then come the houses, aspects, progressions and transits, which explain why different seasons of your life activate different parts of you, and why certain years feel completely transformative while others are quieter periods of integration.",
          "This is why astrology is so much more than personality typing. Done properly, it is a roadmap for understanding yourself with greater compassion, making decisions that genuinely align with who you are, and recognising the timing of your life instead of constantly fighting against it.",
        ],
      },
    ],
    cta: {
      heading: "Discover your own big three inside MY SZN",
      body: "Reading about your sun, moon and rising signs is a brilliant place to begin, but seeing how those placements interact inside your own birth chart is where astrology truly comes alive. MY SZN is built around your exact birth details, with personalised insight into your big three, your houses, your money, your relationships, your purpose, your confidence and the transits shaping your life right now, plus live seasonal coaching workshops and a community of women stepping into their next chapter together.",
      label: "explore MY SZN",
      href: "/membership",
    },
    faqs: [
      {
        question: "What are the big three in astrology?",
        answer:
          "Your sun sign, moon sign and rising sign. They cover core identity, emotional needs and first impressions, which is why they are the standard starting point for reading a chart.",
      },
      {
        question: "Which of the big three is most important?",
        answer:
          "They do different jobs, so none outranks the others. The rising sign is structurally the most significant, because it determines the house placement of everything else in your chart.",
      },
      {
        question: "Do I need my birth time for my big three?",
        answer:
          "You need it for your rising sign, and often for your moon if you were born on a day the moon changed sign. Your sun sign only needs your date of birth.",
      },
    ],
    related: ["what-is-a-birth-chart", "how-to-read-your-birth-chart", "venus-sign-and-how-you-love"],
  },
  {
    slug: "how-to-read-your-birth-chart",
    title: "How to Read Your Birth Chart, Step by Step",
    metaTitle: "How to Read Your Birth Chart Step by Step: A Beginner's Guide",
    description:
      "Learn how to read your birth chart in five clear steps, from your sun, moon and rising signs to houses, aspects, repeating patterns and current transits.",
    category: "birth-chart",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-29",
    readingMinutes: 8,
    excerpt:
      "The order to read a chart in, in five layers, so you build a real picture instead of drowning in symbols on the very first look.",
    intro: [
      "Most people open their birth chart, stare at it for a few minutes and close the tab, because they are trying to understand every symbol, planet, house, aspect, degree and sign at exactly the same time. A chart holds dozens of pieces of information, and given equal attention from the start they seem to contradict one another until the whole thing feels more confusing than useful.",
      "You might read that your sun makes you confident, your moon makes you private, your rising makes you appear calm and your Mars suggests you act impulsively, then wonder which one is the real you. They are all describing different functions within the same person, and the way to see how they fit is to read the chart in the right order.",
      "The easiest way to read a chart is in layers. Start with your big three, move into the houses, explore the aspects between your planets, find the themes that repeat, and only then look at timing through transits. Each layer refines the one before it rather than replacing it.",
    ],
    sections: [
      {
        heading: "Before you begin: what your birth chart actually shows",
        body: [
          "Your birth chart is a map of the sky at the exact moment and place of your birth, showing where the sun, moon and planets sat across the twelve zodiac signs and twelve houses. It also shows the angles those planets made to one another, known as aspects, which tell you whether different parts of your personality work together naturally or create a tension that asks for growth.",
          "There is a simple formula underneath all of it. The planets describe what part of you is operating. The signs describe how that energy behaves. The houses describe where in your life it shows up. The aspects describe how those parts interact with one another.",
          "Venus, for example, represents love, attraction, values, beauty and receiving, but Venus in Aries expresses those themes very differently from Venus in Pisces. In the tenth house, Venus may tie relationships and values closely to career and public identity, while in the fourth house it may pour that same energy into beauty, comfort and emotional security at home.",
          "Once you understand this formula, a chart stops being intimidating, because you are no longer memorising hundreds of disconnected meanings. You are learning to combine four simple layers into one clear interpretation.",
        ],
      },
      {
        heading: "Step one: begin with your big three",
        body: [
          "Start by finding your sun sign, moon sign and rising sign, often called [your big three](/blog/big-three-sun-moon-rising) because they describe the broadest and most recognisable layers of your personality. Your sun is your core identity, confidence and purpose. Your moon is your emotional needs, instincts and what helps you feel safe. Your rising, or ascendant, is the energy you bring into new situations and the lens the rest of your chart operates through.",
          "Rather than reading these as three separate horoscopes, combine them into one sentence. You might be a Libra sun who wants harmony and meaningful connection, with an Aquarius moon that needs independence and breathing room, while a Leo rising makes you appear expressive and comfortable with attention you may privately not feel.",
          "That single sentence already tells you more than any one sign could on its own, because it shows the difference between your conscious identity, your private emotional world and the energy people meet first. It also explains why you might identify strongly with some parts of your sun sign and feel disconnected from others: a sensitive water moon can soften a bold fire sun, and an earth rising can make an imaginative air sun look far more practical and reserved. You do not need to force your big three into one perfectly consistent personality, because people are not perfectly consistent. The goal is to see which part of you tends to lead in different situations.",
        ],
      },
      {
        heading: "Step two: find which houses your planets sit in",
        body: [
          "Once you have the broad shape, look at which house each planet sits in. [The twelve houses](/blog/12-houses-in-astrology) divide the chart into twelve areas of life, from identity, money and communication to home, relationships, career and spirituality. The planet tells you which energy is involved, the house tells you where it becomes most active.",
          "Mars in the second house may drive you to earn, build independence and defend your values, while Mars in the seventh brings that same intensity into relationships and conflict. Jupiter in the tenth may expand career and visibility, while Jupiter in the fourth may bring growth through family, property and building a home that genuinely supports you.",
          "This is often where people have their first real moment of recognition, because house placements explain why some areas of life carry far more energy and drama than others. Several planets clustered in one house, sometimes called a stellium, tell you that area carries disproportionate importance and will keep returning as a theme, whether you choose it or life keeps placing it in front of you.",
          "Do not panic about empty houses. An empty house does not mean that area will never matter. It simply has no natal planets permanently emphasising it, so you read the sign on the house cusp and then find that sign's ruling planet elsewhere in the chart for the rest of the story.",
        ],
      },
      {
        heading: "Step three: understand the aspects between your planets",
        body: [
          "Once you know your planets, their signs and their houses, look at the aspects between them, the angles they form. Aspects describe how the different parts of your personality communicate, cooperate, compete or create pressure.",
          "A conjunction sits two planets close together, blending their functions so tightly they can be hard to separate. A trine shows energy flowing easily, creating natural talents you may barely notice. A sextile also supports cooperation, though it usually asks for more conscious effort before its opportunities pay off. Squares and oppositions create more friction: a square puts two functions at an uncomfortable angle, while an opposition pulls between two sides of the chart, often surfacing through relationships.",
          "Hard aspects are not punishments and they do not mean you are doomed to struggle. They show the parts of you that need more awareness and active development, which is exactly why they so often become sources of strength. A Mercury square can bring early challenges with communication and then produce someone unusually precise and powerful with language. A Mars square can bring frustration and then generate enormous determination, because some part of you refuses to leave the tension unresolved.",
          "Easy aspects describe abilities you take for granted. Harder aspects describe where you have built skill, resilience and self awareness. Both matter, and neither should be read in isolation from the rest of the chart.",
        ],
      },
      {
        heading: "Step four: look for the patterns that repeat",
        body: [
          "This is the step that separates reading a chart from listing one, because an accurate interpretation depends on noticing which themes appear again and again, and giving those more weight than isolated details.",
          "Start with the balance of elements. Fire brings action, confidence and instinct. Earth brings practicality, patience and a focus on tangible results. Air brings thought, communication and perspective. Water brings emotion, intuition and depth. A chart heavy in one element leans naturally on that mode, while a missing element often describes something you develop more consciously or seek through relationships.",
          "Then look at the modalities. Cardinal signs initiate, fixed signs sustain, mutable signs adapt. A heavily cardinal chart may start endless projects but struggle to maintain them, strong fixed energy may have staying power but resist necessary change, and a mutable chart may adapt beautifully while finding it hard to commit to one direction.",
          "Then look for repetition across everything: repeated signs, several planets in one house, multiple planets ruled by the same planet, recurring themes across your big three, houses and aspects. If communication shows up through a Gemini moon, Mercury on the ascendant, several third house planets and a strong Mercury aspect, communication is no longer a small detail, it is one of the chart's headlines. Anything the chart says three different ways deserves serious attention, while something that appears once is supporting detail. The chart has a hierarchy, and repetition shows you what sits near the top.",
        ],
      },
      {
        heading: "Step five: check the timing through transits",
        body: [
          "Your natal chart never changes, because it records the exact sky you were born under, but the planets keep moving and forming new relationships with your placements. Those ongoing movements are transits, and they are what turn astrology from personality description into timing.",
          "A transit activates part of your natal chart for a period, bringing certain themes closer to the surface. The [moon](/blog/new-moon-vs-full-moon) may activate a placement for a few hours, while Saturn, Uranus, Neptune or Pluto can influence one area for months or years. That difference in speed matters: a short lunar transit may colour a single day, while Saturn crossing your sun, moon, ascendant or midheaven can mark a much larger period of restructuring and maturity.",
          "When reading a transit, start with which natal planet or house is being activated, then consider the transiting planet and the aspect it is making. Jupiter crossing your tenth house may bring expansion and opportunity around career, while Saturn through the same area may ask for commitment, patience and stronger foundations. Neither is automatically good or bad, the value is in understanding the energy present and responding to it consciously.",
          "This is where astrology becomes genuinely practical, because you stop expecting every week to produce the same results. Some periods support launching and visibility, others are better for reviewing, repairing, resting or finishing what is already in motion. Your chart is the blueprint, transits show which room currently has all the lights switched on.",
        ],
      },
      {
        heading: "How to bring everything together",
        body: [
          "Once you have moved through all five steps, resist the urge to write a paragraph about every placement. Summarise instead, using a few central themes that reflect the patterns you found. Begin with the big three and the relationship between identity, emotions and presentation. Add the most occupied houses to show where your energy concentrates. Include the strongest aspects for the major internal dynamics, then name any repeated signs, elements, planets or topics.",
          "A useful interpretation might sound like this: this is someone who appears confident and expressive but privately needs independence and emotional space, whose career, visibility and communication are major life themes, with a strong Saturn pattern showing that confidence is built through discipline, patience and learning to trust their own authority.",
          "That summary might come from ten or fifteen placements, but it brings them into something you can actually use. A good chart reading helps you see the pattern beneath the detail, it should not leave you with forty disconnected labels and a bigger identity crisis than the one you started with.",
        ],
      },
      {
        heading: "Read your chart inside MY SZN",
        body: [
          "Learning to read your own chart can change how you understand your personality, relationships, money, career and emotional patterns, but most people still reach a point where they know the individual meanings and cannot see how it all fits together. That is where personalised astrology comes in, because it reads your placements together as one chart and shows you how each one works on the others.",
          "Inside [MY SZN](/membership), the platform is built around your own birth chart, helping you understand your big three, house placements, money patterns, relationships, confidence, purpose and current transits without decoding the whole thing alone. You also get seasonal guidance, live coaching workshops and practical support for using your chart when you make decisions and build your future. Your chart is not a collection of random labels, it is a complete system, and once you can read the pattern you start seeing yourself with a clarity that changes everything.",
        ],
      },
    ],
    cta: {
      heading: "Read along with your own chart",
      body: "This process is dramatically easier with your chart open in front of you than in the abstract. Calculate yours free, then work through the five steps above using your own placements, writing down your big three first and marking any house with several planets in it.",
      label: "calculate my chart",
      href: "/chart",
    },
    faqs: [
      {
        question: "What order should I read a birth chart in?",
        answer:
          "Begin with your sun, moon and rising signs, then look at the house placement of each planet before moving into aspects, repeated themes and current transits. Reading in layers gives each new piece of information a clear context and stops smaller details overwhelming the main story.",
      },
      {
        question: "Are hard aspects like squares and oppositions bad?",
        answer:
          "Squares and oppositions create friction, but friction often produces growth, determination and highly developed skills. These aspects usually describe the areas you have had to work on most consciously, which is why they frequently become some of your greatest strengths later in life.",
      },
      {
        question: "What does it mean if I have several planets in one house?",
        answer:
          "A cluster of planets in one house means that area of life carries a great deal of your attention, energy and personal development. The themes of that house are likely to appear repeatedly and may become central to your purpose, challenges or major life decisions.",
      },
      {
        question: "Is an empty house a bad sign?",
        answer:
          "No. An empty house does not mean nothing will happen in that area of life. You interpret it through the zodiac sign on the house cusp, the location of that sign's ruling planet, and any transits moving through the house over time.",
      },
      {
        question: "Do I need an exact birth time?",
        answer:
          "An accurate birth time matters most for your rising sign and house placements, because both can change considerably through the day. You can still learn from your planetary signs without a birth time, but you lose much of the chart's structure and personal detail.",
      },
      {
        question: "How long does it take to learn to read a birth chart?",
        answer:
          "You can start reading your own chart usefully within a few focused hours, especially when you follow a clear order instead of memorising everything at once. Reading other people's charts fluently takes longer, because interpretation needs practice, pattern recognition and the ability to read someone without leaning on what you already know about yourself.",
      },
    ],
    related: ["what-is-a-birth-chart", "big-three-sun-moon-rising", "12-houses-in-astrology"],
  },
  {
    slug: "venus-sign-and-how-you-love",
    title: "What Your Venus Sign Says About How You Love",
    metaTitle: "Venus Sign Meaning: What It Says About How You Love",
    description:
      "Your Venus sign describes how you give and receive affection, what you find attractive and what you value. Here is how to read it properly.",
    category: "love",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    readingMinutes: 6,
    excerpt:
      "Venus governs how you love, what you are drawn to, and what makes you feel valued. It is far more useful than sun sign compatibility.",
    intro: [
      "Your Venus sign describes how you love: the way you show affection, what you find attractive, what makes you feel appreciated, and what you consider valuable. It is the placement to read first for anything relationship related.",
      "It is a far better guide than sun sign compatibility, because Venus is specifically about relating, whereas [your sun sign](/blog/big-three-sun-moon-rising) is about identity. Two people whose sun signs supposedly clash can be extremely compatible if their Venus placements understand each other.",
    ],
    sections: [
      {
        heading: "What Venus actually governs",
        body: [
          "Venus rules attraction, affection, pleasure, taste and worth. In a chart it answers two questions at once: how you love, and what you believe you deserve.",
          "That second half is why Venus keeps turning up in conversations about self-worth and money as well as romance. What you value and what you accept are closely linked, and Venus sits at the join.",
        ],
      },
      {
        heading: "Venus by element, the quickest useful read",
        body: [
          "Fire Venus signs (Aries, Leo, Sagittarius) love openly and enthusiastically. They want passion, pursuit and to be visibly chosen, and they lose interest when things get lukewarm.",
          "Earth Venus signs (Taurus, Virgo, Capricorn) love through consistency and action. They show it by turning up, doing the practical thing, and building something that lasts. Grand declarations impress them less than reliability.",
          "Air Venus signs (Gemini, Libra, Aquarius) need mental connection and conversation. They fall for a mind, want to be genuinely interested, and struggle with intensity that leaves no room to breathe.",
          "Water Venus signs (Cancer, Scorpio, Pisces) love deeply and merge quickly. They want emotional safety, depth and to be let all the way in, and they feel surface-level connection as a kind of rejection.",
        ],
      },
      {
        heading: "Why the house matters as much as the sign",
        body: [
          "Venus in the fifth house wants romance, play and being delighted. The same Venus sign in the tenth house channels the same energy into status, public life and being admired for what you do.",
          "If your Venus sign description has never quite landed, the house is usually the missing piece. It tells you where this way of loving actually plays out.",
        ],
      },
      {
        heading: "Venus in every sign, explained",
        body: [
          "Your Venus sign is the how of loving: the way affection comes out of you, and the way you most easily recognise it coming back. Find yours below.",
        ],
        items: [
          { name: "Venus in Aries", body: "You love directly and fast. Attraction hits immediately, you would rather say it than wonder, and the chase genuinely excites you. You need a partner who keeps some spark and independence alive, because the thing that dulls this Venus quickest is a relationship with nothing left to pursue." },
          { name: "Venus in Taurus", body: "You love slowly, physically and loyally. Touch, food, comfort and consistency are how affection registers for you, and you show it by showing up the same way every day. You need steadiness and sensuality, and you struggle badly with hot-and-cold behaviour." },
          { name: "Venus in Gemini", body: "You fall for a mind. Conversation is foreplay, curiosity is affection, and you need to stay interested to stay in love. Variety and mental stimulation keep you engaged, and the fastest way to lose you is to become predictable and stop talking." },
          { name: "Venus in Cancer", body: "You love protectively and emotionally. You nurture the people you care about, you remember everything, and you need to feel safe before you can properly open. You want to be someone's home, and you need reassurance more than you tend to admit." },
          { name: "Venus in Leo", body: "You love wholeheartedly and generously, and you want to be adored back. Romance, effort and being visibly chosen matter to you, and none of that is vanity, it is how you know it is real. You wilt in relationships where affection is quiet, ironic or withheld." },
          { name: "Venus in Virgo", body: "You love through usefulness. You show it in the practical, unglamorous things: the noticed detail, the sorted problem, the way you make someone's life work better. You need appreciation for that effort, and you can be hard on yourself and on the people you love." },
          { name: "Venus in Libra", body: "You love beautifully and fairly. Harmony, courtesy and genuine partnership matter to you, and you are unusually good at making someone feel considered. Your risk is conceding too much to keep the peace, so the growth is saying the true thing before the resentment builds." },
          { name: "Venus in Scorpio", body: "You love intensely and all the way in. Surface-level connection reads as rejection to you, and you want the real, private version of a person. You need loyalty and depth, and you feel betrayal for a long time, so trust is slow and worth everything once given." },
          { name: "Venus in Sagittarius", body: "You love freely and adventurously. You want a partner who is also a co-conspirator, someone to learn with and go places with, literally or otherwise. Space is not rejection for you, it is oxygen, and you disappear from anything that starts feeling like an obligation." },
          { name: "Venus in Capricorn", body: "You love seriously and for the long term. You show affection through commitment, reliability and building something real, and you are not especially interested in anything with no future in it. You can be slow to open, and you value being someone's safe, permanent thing." },
          { name: "Venus in Aquarius", body: "You love as a best friend first. You need mental connection, freedom and a partner who genuinely celebrates the strange parts of you rather than tolerating them. Conventional romance can feel performative to you, and you attach to people who let you stay fully yourself." },
          { name: "Venus in Pisces", body: "You love romantically and boundlessly. You are deeply compassionate, you feel what your partner feels, and you tend to see the best version of someone before they have earned it. Your growth is staying attached to reality while keeping the tenderness, which is the whole gift of this placement." },
        ],
      },
      {
        heading: "Venus in every house, explained",
        body: [
          "If your Venus sign is how you love, the house is where it plays out. This is the piece most Venus descriptions leave out, and it is usually why a sign description alone has never quite landed for you.",
        ],
        items: [
          { name: "Venus in the 1st house", body: "Your charm is part of how you arrive. People read you as warm, attractive or stylish before they know you, and relating is woven into your identity rather than being a separate part of life." },
          { name: "Venus in the 2nd house", body: "Love, money and self-worth are tangled together for you. You value comfort and beauty, you can earn through them, and your sense of being valued is closely tied to what you feel you deserve." },
          { name: "Venus in the 3rd house", body: "You love through words and everyday contact. Flirting, texting, conversation and the small daily exchange are where affection lives, and you tend to fall for how someone communicates." },
          { name: "Venus in the 4th house", body: "You love through home and belonging. A beautiful, peaceful space matters to you, family shapes your idea of love, and what you are ultimately building is somewhere that feels safe." },
          { name: "Venus in the 5th house", body: "You love through romance, play and creativity. Dating, flirtation, art and joy are where this Venus comes alive, and you want being with you to feel genuinely delightful." },
          { name: "Venus in the 6th house", body: "You love through service and routine. Affection shows up in daily acts of care, and you often meet people through work or shared everyday life rather than grand occasions." },
          { name: "Venus in the 7th house", body: "Partnership is the main stage. One-to-one commitment matters enormously to you, you are good at it, and the growth is making sure you exist fully outside the relationship too." },
          { name: "Venus in the 8th house", body: "You love deeply and privately. You want total intimacy and merged lives, including the practical merging of money and resources, and you are not interested in anything shallow." },
          { name: "Venus in the 9th house", body: "You love expansively. You are drawn to people who widen your world, through culture, distance, study or belief, and shared meaning matters more to you than shared logistics." },
          { name: "Venus in the 10th house", body: "Your relationships are somewhat public, and your charm is a genuine professional asset. You may meet partners through work, and you care how a relationship reflects on the life you are building." },
          { name: "Venus in the 11th house", body: "You love through friendship and community. Your closest relationships often start as friendships, you value chosen family, and you want a partner who fits into the future you are heading towards." },
          { name: "Venus in the 12th house", body: "You love and inwardly. This Venus is private, compassionate and sometimes secretive, and the work is letting yourself be seen and loved in the ordinary daylight rather than only imagined." },
        ],
      },
      {
        heading: "Using Venus for compatibility properly",
        body: [
          "Compare Venus to Venus first, because that shows whether two people love in ways the other recognises. Then look at Venus to Mars, which is the classic attraction pairing, and Venus to moon, which tends to describe whether affection lands as comfort.",
          "What you are looking for is not identical placements. It is whether each person's way of showing love is legible to the other. Plenty of relationships fail because both people are genuinely trying and neither can read what the other is doing.",
        ],
      },
    ],
    cta: {
      heading: "Find your Venus sign and house",
      body: "Your Venus sign tells you how you love. The house it sits in tells you where that plays out. Calculate your free chart to get both, plus what they mean together.",
      label: "find my venus",
      href: "/chart",
    },
    faqs: [
      {
        question: "What does my Venus sign mean?",
        answer:
          "It describes how you give and receive affection, what you find attractive, and what makes you feel valued. It is the main placement for understanding your relationship patterns.",
      },
      {
        question: "Is Venus more important than my sun sign for compatibility?",
        answer:
          "For relationships, generally yes. Venus is specifically about how you relate, whereas your sun sign describes your core identity rather than how you love.",
      },
      {
        question: "How do I find my Venus sign?",
        answer:
          "Calculate your birth chart and look for Venus. It is usually within two signs of your sun, because Venus never travels far from the sun as seen from Earth.",
      },
    ],
    related: ["big-three-sun-moon-rising", "what-is-a-birth-chart", "north-node-and-life-purpose"],
  },
  {
    slug: "midheaven-and-career",
    title: "Your Midheaven and What You Are Here to Be Known For",
    metaTitle: "Midheaven in Astrology: Your Career and Public Reputation",
    description:
      "Your midheaven, or MC, describes your public role and what you want to be known for. Here is how to read it alongside the tenth house and your north node.",
    category: "career-money",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    readingMinutes: 6,
    excerpt:
      "The point at the top of your chart that describes your public role, your reputation and the work you want your name on.",
    intro: [
      "Your midheaven, often shortened to MC, is the point at the very top of your birth chart. It describes your public role, your reputation, and the kind of work you want to be known for rather than simply the job that pays you.",
      "It is calculated from your birth time, so it is one of the placements that becomes unreliable without an accurate one.",
    ],
    sections: [
      {
        heading: "Midheaven versus the tenth house",
        body: [
          "The midheaven is the cusp of the tenth house, so the two are closely related but not identical. The midheaven is a single point and describes the image, the reputation, the thing people associate with your name.",
          "[The tenth house](/blog/12-houses-in-astrology) is the whole area of life around it: your career path, your standing, your relationship with authority and ambition. Any planets sitting in your tenth house describe how you actually operate professionally.",
        ],
      },
      {
        heading: "How to read your midheaven sign",
        body: [
          "Read the sign on your midheaven as the style of your public presence. A Capricorn midheaven wants to be respected and taken seriously. A Leo midheaven wants to be visible and personally associated with the work. A Pisces midheaven wants the work to mean something, and tends to resist being defined by a job title at all.",
          "Then look at the ruling planet of that sign and find it in your chart. Where it sits tells you where your career story actually gets built, and it is frequently somewhere less obvious than the tenth house.",
        ],
      },
      {
        heading: "Money is a separate question",
        body: [
          "People often collapse career and money into one topic, but the chart separates them. The second house governs your own earned income, your resources and your sense of self-worth. The eighth house covers shared and other people's money: investments, debt, inheritance, joint finances.",
          "It is entirely possible to have a strong career signature and a complicated money signature, which is a fairly precise description of a lot of talented people who undercharge.",
        ],
      },
      {
        heading: "Where the north node fits in",
        body: [
          "Your midheaven describes what you are known for. [Your north node](/blog/north-node-and-life-purpose) describes the direction you are growing in, which is not always the same thing.",
          "When they point the same way, career tends to feel like a natural expression of purpose. When they diverge, it usually shows up as a successful person who is restless, because the thing they are recognised for is not the thing they are actually here to develop.",
        ],
      },
    ],
    cta: {
      heading: "Find your midheaven",
      body: "Your midheaven needs an accurate birth time, which is why most free horoscopes skip it. Calculate your full chart to see yours, along with your tenth and second houses.",
      label: "find my midheaven",
      href: "/chart",
    },
    faqs: [
      {
        question: "What does the midheaven mean in astrology?",
        answer:
          "It is the point at the top of your birth chart, describing your public role, reputation and what you want to be known for professionally.",
      },
      {
        question: "Do I need my birth time to find my midheaven?",
        answer:
          "Yes. The midheaven is calculated from your exact birth time and location, and it changes throughout the day, so an estimated time will usually give the wrong answer.",
      },
      {
        question: "Which house rules money?",
        answer:
          "The second house governs your own earned income and self-worth. The eighth house covers shared resources such as investments, debt and inheritance.",
      },
    ],
    related: ["north-node-and-life-purpose", "what-is-a-birth-chart", "how-to-read-your-birth-chart"],
  },
  {
    slug: "north-node-and-life-purpose",
    title: "Your North Node and the Direction You Are Growing In",
    metaTitle: "North Node Meaning: Your Growth Direction and Life Purpose",
    description:
      "The north node describes the direction you are evolving in, and the south node describes what you already mastered. Here is how to read the axis properly.",
    category: "birth-chart",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    readingMinutes: 7,
    excerpt:
      "The growth end of your chart, and the comfort zone it is asking you to build beyond. Always read as one axis, never alone.",
    intro: [
      "Your north node describes the direction you are growing in: the qualities you have not practised yet and the experiences you have not collected yet. Your south node, sitting exactly opposite, describes what already comes naturally.",
      "They are two ends of one axis and cannot be read separately. Any reading that discusses your north node without mentioning your south node is only telling you half of it.",
    ],
    sections: [
      {
        heading: "The nodes are not planets",
        body: [
          "The lunar nodes are mathematical points, the two places where the moon's orbit crosses the path the sun appears to travel. Because they are opposite ends of the same line, they always sit exactly across the chart from each other and always move together.",
          "They also travel backwards through the zodiac, and they change sign roughly every eighteen months. That is why a nodal shift is treated as a significant collective event rather than routine weather.",
        ],
      },
      {
        heading: "Why the north node feels uncomfortable",
        body: [
          "A north node direction rarely feels natural, and it is not supposed to. It describes territory you have not covered yet, so it feels unfamiliar in exactly the way a new language feels unfamiliar, unpractised rather than wrong.",
          "That discomfort is the most misread signal in the whole chart. People take it as evidence they have chosen incorrectly, when it is simply the sensation of doing something for the first time.",
        ],
      },
      {
        heading: "The south node is not the villain",
        body: [
          "The south node holds genuine wisdom and real, hard-won strengths, and none of it is being taken away from you. The only difficulty with it is that it is comfortable, so it is very easy to stay there long after it has stopped growing you.",
          "The work is never to abandon your south node. It is to carry its skills forward deliberately while choosing the north node direction when the two of them pull in opposite ways. Keep the strength, drop the reflex.",
        ],
      },
      {
        heading: "Reading your own nodal axis",
        body: [
          "Find the sign and house of your north node in [your birth chart](/chart), then read the exact opposite sign and house as your south node. The sign describes the quality you are developing, and the house describes the area of life you will be developing it in.",
          "The most useful question is not what your north node means in the abstract. It is which of the two ends you reach for automatically when something is genuinely at stake, because that is where the pattern actually lives.",
        ],
      },
    ],
    cta: {
      heading: "Go deeper than the theory",
      body: "Knowing what the nodes are is one thing. Seeing your own axis read in full, by sign and house, and updated every time the sky shifts, is what MY SZN is built for.",
      label: "apply for MY SZN",
      href: "/membership",
    },
    faqs: [
      {
        question: "What does the north node mean in astrology?",
        answer:
          "It describes your growth direction, the qualities and experiences you are evolving towards. It sits exactly opposite your south node, which describes what already comes naturally to you.",
      },
      {
        question: "Should I ignore my south node?",
        answer:
          "No. The south node holds real strengths you keep. What you are outgrowing is the reflex of reaching for it automatically, not the ability itself.",
      },
      {
        question: "How often do the nodes change signs?",
        answer:
          "Roughly every eighteen months, and they move backwards through the zodiac, so a nodal shift always enters a new sign at its final degree.",
      },
    ],
    related: ["what-is-a-birth-chart", "midheaven-and-career", "how-to-read-your-birth-chart"],
  },
  {
    slug: "new-moon-vs-full-moon",
    title: "New Moon vs Full Moon: What Each One Is Actually For",
    metaTitle: "New Moon vs Full Moon: Meaning and How to Work With Each",
    description:
      "New moons are for starting and full moons are for seeing clearly and completing. Here is what each phase means and how to use them without the pressure.",
    category: "moon-transits",
    publishedAt: "2026-07-28",
    updatedAt: "2026-07-28",
    readingMinutes: 5,
    excerpt:
      "One is for planting, the other is for harvesting and seeing what is really there. How to work with both without turning it into homework.",
    intro: [
      "A new moon is the start of the lunar cycle, and it is traditionally used for beginnings: setting intentions, starting things, planting something you intend to grow. A full moon sits at the midpoint, and it is used for seeing clearly, completing things, and releasing what is not working.",
      "The cycle runs roughly twenty nine and a half days, which gives you about two useful timing markers a month.",
    ],
    sections: [
      {
        heading: "What a new moon is for",
        body: [
          "At a new moon the sun and moon are in the same sign, and the sky is at its darkest. Nothing is visible yet, which is precisely the point: it is the part of the cycle where things begin before there is anything to show.",
          "Practically, it is a good moment to name what you are actually calling in, and to start rather than to plan. The sign the new moon falls in tells you the flavour, and [the house it falls in your chart](/blog/how-to-read-your-birth-chart) tells you the area of life it is most relevant to.",
        ],
      },
      {
        heading: "What a full moon is for",
        body: [
          "At a full moon the sun and moon sit opposite each other, and the moon is fully lit. Things become visible, including things you have been managing not to look at directly.",
          "This is why full moons have a reputation for emotional intensity. They are less about drama and more about clarity arriving whether or not you asked for it. Useful for finishing, deciding, and letting go of what the light has just made obvious.",
        ],
      },
      {
        heading: "Eclipses are a different category",
        body: [
          "An eclipse is a new or full moon that lands close to the lunar nodes, and it behaves differently. Eclipses tend to move things without much consultation: doors open or close on their own timing rather than yours.",
          "The standard advice is not to force decisions directly on an eclipse, and to give it a few weeks for the actual shape of the change to become clear.",
        ],
      },
      {
        heading: "Working with the cycle without the pressure",
        body: [
          "Lunar cycles are a rhythm, not a productivity system. Nobody needs a ritual every fortnight, and treating each phase as an obligation is a fast route to resenting the whole thing.",
          "The genuinely useful version is lighter: use new moons to start and full moons to review. Twice a month, a marker to check whether you are still pointed at what you said you wanted.",
        ],
      },
    ],
    cta: {
      heading: "Every moon, read for your chart",
      body: "A new moon in Leo lands somewhere specific in your chart, and that is what decides what it is actually asking of you. Inside MY SZN, every lunation is read against your own placements.",
      label: "apply for MY SZN",
      href: "/membership",
    },
    faqs: [
      {
        question: "What is the difference between a new moon and a full moon?",
        answer:
          "A new moon begins the lunar cycle and is used for starting things and setting intentions. A full moon sits at the midpoint, brings things to light, and is used for completing and releasing.",
      },
      {
        question: "How often do new and full moons happen?",
        answer:
          "The full cycle takes about twenty nine and a half days, so there is roughly one new moon and one full moon each month.",
      },
      {
        question: "Why do eclipses feel more intense?",
        answer:
          "Eclipses are new or full moons landing near the lunar nodes, which are tied to growth and change. They tend to move things on their own timing rather than waiting for you to decide.",
      },
    ],
    related: ["how-to-read-your-birth-chart", "north-node-and-life-purpose", "what-is-a-birth-chart"],
  },
];

// ---------------------------------------------------------------------------
// Lookups. Kept here so pages never reach into the arrays directly and every
// caller gets the same sorting, which is what stops the hub and the category
// pages disagreeing about which post is newest.
// ---------------------------------------------------------------------------

export function isLive(post: BlogPost, nowMs: number = Date.now()): boolean {
  return Date.parse(post.goLiveAt ?? post.publishedAt) <= nowMs;
}

/** Every post that is public right now. The blog pages revalidate on a timer, so a scheduled post
 *  appears by itself within minutes of its goLiveAt, with no deploy. */
export function livePosts(): BlogPost[] {
  const now = Date.now();
  return BLOG_POSTS.filter((p) => isLive(p, now));
}

export function allPosts(): BlogPost[] {
  return livePosts().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function postBySlug(slug: string): BlogPost | undefined {
  return livePosts().find((p) => p.slug === slug);
}

export function postsInCategory(category: CategorySlug): BlogPost[] {
  return allPosts().filter((p) => p.category === category);
}

export function categoryBySlug(slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === slug);
}

/** Categories that actually have posts, so the hub never renders an empty section. */
export function populatedCategories(): BlogCategory[] {
  return BLOG_CATEGORIES.filter((c) => postsInCategory(c.slug).length > 0);
}

export function relatedPosts(post: BlogPost): BlogPost[] {
  return post.related
    .map((slug) => postBySlug(slug))
    .filter((p): p is BlogPost => Boolean(p) && p!.slug !== post.slug);
}

// Body paragraphs may contain markdown-style links, e.g. "[your free birth chart](/chart)". Kept
// deliberately tiny rather than pulling in a markdown renderer: the only thing the body needs
// beyond plain text is a link, and inline links to related posts and to /chart are what turn a
// stack of articles into a section that actually passes authority around.
export type ProseNode = { text: string } | { text: string; href: string };

export function parseProse(paragraph: string): ProseNode[] {
  const nodes: ProseNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(paragraph)) !== null) {
    if (m.index > last) nodes.push({ text: paragraph.slice(last, m.index) });
    nodes.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < paragraph.length) nodes.push({ text: paragraph.slice(last) });
  return nodes;
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
