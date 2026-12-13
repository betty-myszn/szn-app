import type { SignPlacements } from "../placement-types";

// 2027 facts used here (Swiss Ephemeris, US Eastern, worked out 13 Dec 2026): Saturn in Aries all
// year, about 8° in January, 17° in April, 24° in June, stationing retrograde at 27°52' on the 9th of
// August and direct at 21°01' on the 23rd of December. Neptune between 1° and 6°39' Aries (retrograde
// on the 9th of July). Aries season from the 20th of March, New Moon in Aries 16°57' on the 6th of
// April, Venus in Aries from the 19th of April to the 14th of May, Full Moon in Aries 21°58' on the
// 15th of October. Jupiter in Leo until the 26th of July, then Virgo. Total solar eclipse in Leo on
// the 2nd of August.
//
// Voice (Betty, 13 Dec 2026): unhinged, feminist, Florence Given energy, baddie-coded, elongated
// words, zero repetition across the 48 pages. Every card title and opening is its own.

export const ARIES_PLACEMENTS: SignPlacements = {
  sun: {
    line: "she never once waited for permission and she's not starting now. 🔥",
    search: "Aries Sun meaning for women: your light, your shadow, how you are in business, love and money, how you manifest and your Aries Sun 2027.",
    intro: "You were born under Mars, the planet of war, sex and doing it RIGHT NOW, which explains why you've never waited for a green light in your life and why every man who ever called you \"a lot\" is currently watching your stories from a burner account. Good girls were taught to wait their turn. You were built to go FIRSTTT, start the thing, burn the rulebook and let everyone else catch up in their own time. 🔥",
    know: [
      { title: "Starting things is your actual job", body: "The new business, the new city, the new fringe you cut at 1am with kitchen scissors: beginnings light you up like nothing else on earth, because Aries opens the whole zodiac. The world needs women who go first, and that's you, so stop apologising for being early to everything." },
      { title: "Your rage is a compass", body: "Somebody taught you that angry women are ugly. Mars says absolutely f*ck that. Your temper is a smoke alarm for unfairness, and the moment you start saying \"that doesn't work for me\" OUT LOUD, in the moment, you stop exploding three weeks later over a dishwasher." },
      { title: "Bored Aries = feral Aries", body: "With nothing to chase you start picking fights with your own life, your hair and occasionally your partner. Give yourself something slightly terrifying to win, a number, a deadline, a race, and watch all that restless energy turn into an absolute WEAPON." },
      { title: "Your body thinks faster than your brain", body: "Sitting with a problem makes it grow legs. Box it, sprint it, lift it, scream it into a pillow, then decide. You were never meant to process like a Pisces in a bubble bath." },
    ],
    light: [
      { title: "Brave before breakfast", body: "You'll do the scary thing while everyone else is still making a Pinterest board about it, and every woman watching you gets braver too. You're a permission slip in human form, babyyy." },
      { title: "The anti-mixed-signal", body: "You say exactly what you mean and people always know where they stand. In a world of \"haha no worries!!\" emails written through gritted teeth, your honesty is a luxury product." },
      { title: "Leader of literally everything", body: "Put you in a room with no plan and within ten minutes there's a plan, a group chat and a deadline, and you're running all three. You fight for your girls like a bodyguard who also does their eyeliner." },
      { title: "Rejection-proof", body: "A no stings for about a day before it turns into pure fuel. That's the secret to how you win sooo often: you simply try more times than the people still sulking." },
    ],
    shadow: [
      { title: "The graveyard of half-finished dreams", body: "Three abandoned Etsy shops, a podcast with two episodes and a course you built 80% of. The thrill of the start fades and you're off chasing the next shiny thing.", fix: "ONE project crosses the finish line before you're allowed a new one, and there's a prize waiting at the end. You'll do anything for a trophy, so make finishing the trophy." },
      { title: "Steamroller mode", body: "Booking the restaurant before anyone else has opened the chat. Answering for the group. Interrupting someone mid-sentence because you already know where it's going (you usually do).", fix: "One breath before you act, one question before you decide. You still get there first, you just bring your people with you." },
      { title: "Anger as a disguise for sad", body: "Hurt comes out of you as a fight, a savage text or a dramatic exit stage left, because sad feels sooo much more exposed than mad.", fix: "When you're furious, find the sad underneath it and say THAT. It's the most frightening thing you'll ever do and the most Aries." },
    ],
    business: {
      body: [
        "You're the founder, the pioneer, the woman who launches before the market knows it wants the thing and then watches everyone copy her six months later. You looove a launch, you hate being managed and a competitor popping up in your niche is just free motivation, it makes you twice as sharp overnight.",
        "Where it falls apart is the middle: the follow-up emails, the invoicing, the systems, the boring admin that keeps a business breathing after launch day. Delegate it, automate it or pay someone gorgeous and organised to do it, then get yourself back to the work only your fire can do.",
      ],
      fits: ["the founder", "first to market", "the closer", "the coach who gets women MOVING", "anything with a scoreboard", "nobody's employee, ever"],
    },
    money: "You get paid for initiative, babe. You earn the most when you back yourself before anyone else does: pitching first, asking for the raise before review season, raising your prices with zero warning and zero apology. The leak is impulse, the 2am basket or the dramatic quit right before something starts paying, sooo big purchases get a 48-hour rule and anything already making you money gets one more season before you walk. 💸",
    life: [
      { title: "Dating an Aries Sun", body: "You fall fast, chase hard and go a little feral for a challenge. Your person has their own fire, can handle a play-fight and is secure enough to let you lead without sulking about it. Lukewarm men can see themselves out." },
      { title: "The friend who books the flights", body: "You're the one who plans the trip, starts the night and turns up swinging when someone hurts your girls. Keep the friends who can handle your honesty and hand it straight back." },
      { title: "Your body is a sports car", body: "Daily movement is non-negotiable, and your home should be simple enough to leave in a hurry. Headaches and burnout are your warning lights, so rest BEFORE the crash, not three days into it." },
    ],
    manifest: {
      body: "You manifest by moving, babe. Patient waiting and twelve-page vision boards send you straight to sleep. Make the decision, set the deadline and take the first step the SAME DAY, because the universe responds fastest to the woman who acts like it's already hers and she's just popping by to collect it.",
      steps: [
        "Write the goal as a race with a finish date: \"By the 15th of October I have...\" Aries never met a finish line she didn't want to cross first.",
        "Do one physical thing toward it within 24 hours: send the email, book the call, buy the domain, hand in the notice. 😈",
        "Celebrate every win LOUDLY, even the tiny ones, because Mars runs on victory and every win fuels the next one.",
      ],
    },
    year: [
      "2027 is one of the biggest years of your LIFE. Saturn, the planet of structure, consequences and very real results, sits in Aries all year, moving from about 8° in January to almost 28° by August, then backing up to 21° by December. If your Sun is anywhere in those degrees, Saturn crosses it this year, which is a once-in-thirty-years rebuild of who you are and what you'll no longer tolerate.",
      "Neptune's in Aries too, between 1° and 7°, softening the early-degree Aries and asking you to dream waaaay bigger than is strictly sensible. Birthday season starts on the 20th of March, your New Moon lands at 16°57' Aries on the 6th of April and the Full Moon in Aries on the 15th of October shows you exactly how far you've come.",
      "Jupiter in Leo until the 26th of July makes the first half of the year delicious for romance, fun and creative projects, and the total solar eclipse in Leo on the 2nd of August throws a spotlight on whatever you love making. The assignment for the whole year: FINISH what you start, and collect the reputation you built with your own two hands.",
    ],
    affirmation: "I go first, I finish what I start, and I let myself WIN.",
  },

  moon: {
    line: "feels it at 100mph, over it by dinner.",
    search: "Aries Moon meaning for women: your emotional light and shadow, what you need in love, business and money, how you manifest and Aries Moon 2027.",
    intro: "An Aries Moon feels everything instantly, out loud and at full volume, which has led to approximately four hundred people telling you to \"calm down\" over the course of your life. Babe, your feelings are FAST, that's all. They arrive hot, burn bright and are gone by dinner while everyone else is still drafting their reply in the Notes app. You need freedom, movement and the right to be angry without being punished for it, and anyone who can't handle the heat is welcome to leave the kitchen. 🌶️",
    know: [
      { title: "Fast feelings are healthy feelings", body: "You get upset, you say it, you're DONE. Slow processors will try to tell you that's \"too much\". It isn't. You simply finished the emotion while they were still loading it." },
      { title: "Smothering = instant exit", body: "Clingy love makes you want to sprint for the nearest airport. You feel safest with someone who gives you space and trusts you to come back on your own, which you always do." },
      { title: "You became the strong one young", body: "Lots of Aries Moons had to toughen up early, fight for their spot or parent the room. It made you resilient as hell, and it also means you forget that someone else is allowed to hold the umbrella sometimes." },
      { title: "Calm comes through your muscles", body: "Anxiety turns into cleaning the whole kitchen at 11pm, a sprint, a boxing class. Give yourself the physical outlet BEFORE the big conversation and you'll say what you actually mean." },
    ],
    light: [
      { title: "Weirdly calm in an emergency", body: "Everything falls apart and you go icy, focused and useful. You're the one calling the cab and finding the plasters while everyone else is screaming." },
      { title: "Mama bear with a law degree", body: "Hurt someone you love and they will find out, in detail, exactly how protective an Aries Moon can be. You defend first and ask questions laterrr." },
      { title: "Zero grudges, zero receipts", body: "You blow up and then let it go, completely. Nobody gets 2019 thrown back in their face, which makes you sooo easy to make up with." },
      { title: "No decoding required", body: "Nobody ever has to guess your mood, and that kind of honesty makes everyone around you feel safe enough to be real too." },
    ],
    shadow: [
      { title: "Fighting when you're actually hurt", body: "Snapping, sarcasm, slamming the laptop: hurt leaks out as anger because anger feels like armour.", fix: "Name the hurt before the anger grabs the mic. \"I'm angry, and underneath it I feel left out\" will change every argument you ever have." },
      { title: "The speed gap", body: "You want everyone else to recover as fast as you did, and you can get snappy with people who need longer.", fix: "Give them a day. Different speed, same love, and you get a much better version of them back." },
      { title: "Rather die than ask for help", body: "Being the strong one is so baked into you that needing someone feels like losing.", fix: "Start embarrassingly small: a lift, a hug, help carrying the shopping. Letting people show up is how you find out who's really yours. 💜" },
    ],
    business: {
      body: [
        "Your work has to EXCITE you or it dies. Give you a mission and you'll outwork the entire building, give you something pointless and you'll be drafting your resignation by lunchtime. Your gut makes decisions faster than any spreadsheet and it's usually right, so trust it first and check the numbers second.",
        "You thrive with real stakes and fast feedback, where you can feel the win in your body. Long meetings and people who say yes and then do nothing drain you way more than hard work ever could, so build a working life that moves at YOUR speed.",
      ],
      fits: ["the crisis fixer", "the launch lead", "the personal trainer energy", "the advocate", "fast feedback loops", "your own calendar"],
    },
    money: "Your money moves with your mood, and a bad day can become a very full basket in about four minutes flat. You also earn best when you feel fired up, so your income grows when the work feels like a mission. Give impulse a guilt-free fun budget so it has somewhere safe to play, and automate your savings so the boring part happens while you're out being fabulous.",
    life: [
      { title: "What she needs in a partner", body: "Passion, honesty and someone who never, ever sulks. Calm but not boring. You love being pursued, and you need freedom inside the relationship, so jealousy and control are instant dealbreakers." },
      { title: "The midnight-snack friend", body: "You'll tell her the truth about the ex and then drive over at midnight with crisps and a plan. Keep the friends who don't take your fire personally and will tell you when you've gone too far." },
      { title: "Sweat is your therapist", body: "A bright, uncluttered home and a hard workout reset your nervous system better than anything. Stress shows up as headaches, a clenched jaw and 3am ceiling-staring, so take it seriously when it does." },
    ],
    manifest: {
      body: "You manifest through raw, hungry desire. When you WANT something, properly want it, the universe can feel it from space. The catch is your wants change fast, so the Aries Moon trick is to manifest the desire that keeps coming back, the one still burning a month later after all the shiny ones have fizzled out.",
      steps: [
        "Write the list while you're fired up, reread it a week later and keep only what still gives you butterflies.",
        "Visualise it while you move: a walk, a run, a kitchen dance to the song that makes you feel like HER.",
        "Act within a day of the feeling, because your emotions are rocket fuel and they burn hottest right now. 🚀",
      ],
    },
    year: [
      "Saturn sits in Aries all of 2027, and when it crosses your Moon it asks you to grow up emotionally in the most delicious way: a home life that actually holds you, boundaries you stop negotiating on, and people who are steady instead of thrilling. Saturn moves from about 8° Aries in January to almost 28° by August, then back to 21° by December, so check your Moon's degree on your free chart to see when it lands on you.",
      "Early-degree Aries Moons get Neptune instead, which opens your intuition and asks you to rest more than you'd like (sorry, babe). The New Moon in Aries on the 6th of April is your emotional fresh start, and the Full Moon in Aries on the 15th of October is the night something you've been carrying finally comes OUT.",
      "This is the year soft and strong move into the same body. The Aries Moon who builds real emotional foundations in 2027 ends it calmer, steadier and verrry hard to knock over.",
    ],
    affirmation: "My feelings are fast and they're allowed. I let myself be held too.",
  },

  rising: {
    line: "walks in like she's late for her next win.",
    search: "Aries rising meaning for women: first impressions, your light and shadow, business, love, money, how you manifest and your Aries rising 2027 horoscope.",
    intro: "Your rising sign is the costume your soul picked for this life and the first thing anyone clocks about you, and you, my love, came dressed as a FIRE ALARM. People meet energy first with you: quick, direct, a little intimidating, slightly sweaty from the stairs because you refused to wait for the lift. Mars runs your whole chart, so wherever Mars sits in your birth chart is where your life actually happens. 🚨",
    know: [
      { title: "Everyone assumes you're the boss", body: "Before you've said a word, people decide you're capable, confident and fine. That's why they hand you every hard job and never once ask whether you need help with any of them." },
      { title: "Built like an athlete, moves like a deadline", body: "Aries rising often shows up in the body: a strong brow, a fast walk, a little scar on the face or head from rushing as a kid. You need exercise to feel like yourself and you're horribly good at running yourself into the ground." },
      { title: "Mars is your manifesto", body: "Find your Mars in your chart. Its sign and house show what your whole life is driving toward, basically your personal mission statement, written in fire." },
      { title: "Your lesson lives with other people", body: "Libra sits on your 7th house, so the lone wolf keeps attracting people who want teamwork, balance and a shared Google calendar. Learning to share the lead is how your life LEVELS UP." },
    ],
    light: [
      { title: "An ENTRANCE", body: "The room changes temperature when you walk in. You never have to fight to be seen, you just get to decide what everyone sees." },
      { title: "Confidence as a key", body: "You look like you know exactly what you're doing even while you're making it up live, and that look opens rooms that stay locked to most women." },
      { title: "Seventy and still up for it", body: "Aries rising keeps her fire for life. You'll be the grandma doing the zip line while everyone else holds the handbags." },
      { title: "Allergic to small talk", body: "You get to the point, decide fast and never play games. People find it sooo freeing to be around someone who just SAYS it." },
    ],
    shadow: [
      { title: "Armour that works too well", body: "You look so tough that nobody thinks you need looking after, so you carry the whole thing alone and resent it a little.", fix: "Tell the people closest to you when you're struggling, in plain words. Your armour is convincing, so they genuinely can't see through it." },
      { title: "Act now, regret by Thursday", body: "Bruises, burnt bridges and impulse decisions you'll be explaining to your therapist.", fix: "Anything big gets a 24-hour pause. Your instincts are great. Rested instincts are incredible." },
      { title: "Accidentally terrifying", body: "Your enthusiasm can land like pressure on softer, slower people, especially at work.", fix: "Keep the message, soften the delivery. One warm question before your opinion goes a verrrry long way." },
    ],
    business: {
      body: [
        "People buy confidence and you have it built into your FACE, so your personal brand is your fortune. You're made to be the face of something: on camera, on stage, in the pitch meeting closing the deal while everyone else is still on slide three.",
        "Capricorn rules your career house in whole sign houses, so behind all that fire sits serious, long-game ambition you don't always say out loud. Libra rules your partnership house, which means the right business partner or agent balances your speed and makes you obscenely more money.",
      ],
      fits: ["the face of the brand", "founder on camera", "the speaker", "the pitch + the close", "sport, fitness, the body", "trailblazer in your field"],
    },
    money: "Taurus rules your 2nd house of money in whole sign houses, which is a deliciously useful combo: you chase everything at speed, buttt your money itself loves to grow slowly, steadily and expensively. Your wealth lives in consistent income, beautiful things that hold their value and assets you keep for years. Pair your speed with Taurus patience and the money STAYS. 💸",
    life: [
      { title: "Her type, astrologically", body: "With Libra on your 7th house you fall for charming, balanced, calmer people who adore your fire and never try to put it out. Love teaches you compromise, which you'll complain about loudly and then get really good at." },
      { title: "The one who gets everyone out", body: "You drag the group out of the house and into the night. Friends love your energy, and the keepers don't flinch when you're blunt." },
      { title: "A secret soft girl at home", body: "Cancer rules your home in whole sign houses, so your private life is waaay softer than anyone would guess from the outside. Daily movement and real sleep keep your whole system running." },
    ],
    manifest: {
      body: "You manifest by becoming her FIRST. The walk, the outfit, the energy, the decisions, all of it, before the evidence arrives. Aries rising is the sign of embodiment, so life scrambles to catch up with whoever you're already acting like. Pick wisely, babe.",
      steps: [
        "Decide who you're becoming this year and write the three things she does every single day.",
        "Change one visible thing that matches her this week: the hair, the style, the posture, the profile picture. 💅",
        "Make her decisions from now on. What would she order, say, charge, wear. Then do that.",
      ],
    },
    year: [
      "2027 is MASSIVE for Aries rising. Saturn and Neptune both sit in your 1st house of self all year, which is a full identity rebuild: your body, your look, your reputation and the way you walk through the world. Saturn makes you take yourself seriously, and Neptune makes your image more magical and more you.",
      "Jupiter in Leo until the 26th of July lights up your 5th house of romance, fun, creativity and pleasure, sooo spend the first half of the year falling madly in love with your own life. The total solar eclipse in Leo on the 2nd of August lands in that same house and opens a fresh chapter for a creative obsession or a romance.",
      "From the 26th of July Jupiter moves into Virgo, your 6th house of work, routines and health, so the second half of the year builds the daily habits that make the glow up permanent. The New Moon in Aries on the 6th of April is your personal new year.",
    ],
    affirmation: "I walk in like her, I move like her, and life catches up with me.",
  },

  venus: {
    line: "loves like a fighter, flirts like a dare.",
    search: "Aries Venus meaning for women: how you love, your light and shadow in romance, your style, business and money, how you manifest and Aries Venus 2027.",
    intro: "Venus in Aries is love at first sight, a racing pulse and absolutely zero tolerance for men who are \"not looking for anything serious right now\" but would like to see you on Thursday. Classic astrology calls this a tricky placement, because the planet of romance landed in the sign of the warrior, which really just means you love like a fighter: boldly, bravely and with your whole entire chest. 💘",
    know: [
      { title: "The chase does something to you", body: "The spark, the tension, the not-knowing make you feel ALIVE. Learning the difference between excitement and anxiety is the biggest love lesson of your life, and once you crack it, your love life changes overnight." },
      { title: "Desired or nothing", body: "You need to feel wanted, pursued and a little bit fought for. Beige love bores you to actual tears and you'd rather be single and having fun than settle." },
      { title: "Four seconds is all you need", body: "You know almost instantly whether you're into someone, and you're usually right. Stop overriding that instinct to be polite to a man named Kyle." },
      { title: "Red is a personality", body: "Bold shapes, a sharp shoulder, a red lip and something you can run in. You dress to WIN, and it shows." },
    ],
    light: [
      { title: "You make the first move", body: "You say \"I like you\" first and you don't play games. That courage gets you more of what you want than any amount of overthinking in the group chat." },
      { title: "Still flirting in year ten", body: "With the right person you keep the fire going for YEARS: playful, physical and always up for an adventure." },
      { title: "Shameless about desire", body: "You know what you want in bed, in love and in life, and you ask for it without blushing. Unbelievably hot." },
      { title: "Public, proud devotion", body: "When you pick someone, the whole world knows about it, and you'll defend them like a warrior in a matching set." },
    ],
    shadow: [
      { title: "Calling peace \"boring\"", body: "When someone's kind and available, the spark can feel like it's missing, and you might mistake safety for boredom.", fix: "Get your thrills from shared adventures instead of uncertainty. Travel, compete, try something new together and keep the chase going with someone who's already yours." },
      { title: "The emotionally unavailable to-do list", body: "Hard to get looks like a challenge, and a challenge looks like love to an Aries Venus. It is, sadly, just a challenge.", fix: "Ask whether you want THEM or just the win. The right person feels exciting AND safe at the same time." },
      { title: "All in Monday, all out Friday", body: "You go in hard and can lose interest just as fast, leaving a trail of extremely confused people in your wake.", fix: "Slow the start by about 20%. Let it build and you'll find out whether the fire is real or just new." },
    ],
    business: {
      body: [
        "Venus shows what you value and what you're naturally gifted at selling, and an Aries Venus sells with heat, excitement and URGENCY. Launches, limited drops and anything with a countdown clock are your money spells, because people can feel how fired up you are and they want in.",
        "Your dream clients want results fast, sooo your best offers promise a clear transformation in a short time. Collabs work when you're leading the creative, and your brand should look bold, bright and completely unbothered by the competition.",
      ],
      fits: ["launches + limited drops", "bold branding", "fitness, beauty, fashion", "sales + closing", "first in a new niche", "anything with a countdown"],
    },
    money: "You attract money by going after it: pitching, negotiating, raising your rates and putting yourself forward while everyone else waits to be picked. You also spend exactly how you love, fast and on impulse, so give the impulse its own account. A separate pot for spontaneous spending keeps the fun alive and your savings safe from you. 💸",
    life: [
      { title: "Her dream partner", body: "Confident, independent and unbothered by your fire. Someone who loves a play-fight, keeps life adventurous and still makes you feel CHOSEN every single day." },
      { title: "Chief hype officer", body: "You plan the birthday, hype everyone up and push your girls toward the thing they're scared of. Your best friends are ambitious, honest and up for anything." },
      { title: "Pleasure is physical", body: "Dancing, sport, sex, hot yoga, anything that gets your blood up. Your home looks best bold and simple, with one statement piece per room." },
    ],
    manifest: {
      body: "An Aries Venus manifests through unapologetic WANTING. When you let yourself desire something openly, without shrinking it to keep anyone comfortable, you become a magnet for it. You call things in fastest when you feel hot, fired up and a tiny bit competitive with your old self.",
      steps: [
        "Write what you want in love and money like you're ordering at a restaurant: specific, detailed, zero apology.",
        "Wear the thing that makes you feel unstoppable while you work on it, because your Venus manifests through your body. 💋",
        "Make the first move this week: the message, the pitch, the price rise, the ask.",
      ],
    },
    year: [
      "Your Venus return lands from the 19th of April to the 14th of May, when Venus moves back through Aries, your personal new year for love, money and beauty. Your magnetism goes UP, your confidence peaks and it's the perfect window for a glow up, a price rise or a first date you'll be telling the group chat about for a month.",
      "Saturn is in Aries all year, moving from about 8° in January to almost 28° by August and back to 21° by December. When it crosses your Venus it gets serious about love and worth: committed relationships, real boundaries and pricing that finally matches your value. Love grows up this year, and it gets sooo much hotter for it.",
      "Early-degree Aries Venuses feel Neptune instead, which makes love dreamier and more magical, so keep your eyes as open as your heart. The New Moon in Aries on the 6th of April is the night to set your love and money intention for the year.",
    ],
    affirmation: "I want what I want, I go after it first, and I let it be easy when it's real.",
  },
};
