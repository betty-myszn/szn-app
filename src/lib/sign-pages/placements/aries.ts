import type { SignPlacements } from "../placement-types";

// 2027 facts used here (Swiss Ephemeris, US Eastern, worked out 13 Dec 2026): Saturn in Aries all
// year, about 8° in January, 17° in April, 24° in June, stationing retrograde at 27°52' on the 9th of
// August and direct at 21°01' on the 23rd of December. Neptune between 1° and 6°39' Aries (retrograde
// on the 9th of July). Aries season from the 20th of March, New Moon in Aries 16°57' on the 6th of
// April, Venus in Aries from the 19th of April to the 14th of May, Full Moon in Aries 21°58' on the
// 15th of October. Jupiter in Leo until the 26th of July, then Virgo. Total solar eclipse in Leo on
// the 2nd of August.

export const ARIES_PLACEMENTS: SignPlacements = {
  sun: {
    line: "first in, loudest, winning.",
    search: "Aries Sun meaning for women: your light, your shadow, how you are in business, love and money, how you manifest and your Aries Sun 2027.",
    intro: "Your Sun is the main character of your chart, babe, and yours is ruled by Mars, the planet of drive, desire and doing it before anybody else has finished thinking about it. You were born with the engine already running. The Aries Sun woman is here to go FIRST, to start the thing, lead the thing and show everyone else that it can be done, sooo the life that suits you is the one where you're allowed to move.",
    know: [
      { title: "You're built for beginnings", body: "Aries opens the whole zodiac, so the first spark of anything (a business, a crush, a new city, a new hair colour) lights you up more than it lights up anyone else. Your gift is getting things off the ground, so stop apologising for loving the start." },
      { title: "Your anger is information", body: "Mars gives you a fast temper and an even faster sense of what's unfair. When you feel that heat rise, something important is being crossed, and your power comes from naming it clearly instead of swallowing it or exploding." },
      { title: "You need a challenge to feel alive", body: "Boredom is genuinely bad for you. Give yourself goals with a bit of danger in them, a deadline, a competition, a number that scares you a little, and watch how much better you feel in your own skin." },
      { title: "You recharge by moving", body: "Sitting still with a problem makes it worse for you. Walk it, lift it, dance it, sprint it. Your body clears your head faster than any journal ever will, sooo treat movement as part of your mental health." },
    ],
    light: [
      { title: "Courage on tap", body: "You do the scary thing while everyone else is still writing a pros and cons list. That bravery inspires people more than you realise, and it's why so many of them follow you." },
      { title: "Honest to the bone", body: "You say what you mean, you mean what you say, and people always know where they stand with you. In a world full of mixed signals that is a RARE and very attractive thing." },
      { title: "Leader energy", body: "Put you in a room with no plan and within ten minutes there's a plan and you're running it. You lead by example, you're never afraid to be first, and you defend your people like a bodyguard." },
      { title: "Bounce-back power", body: "You don't stay down. A rejection stings for a day and then turns into fuel, which means you get to try again (and win) more times than the people still sulking about it." },
    ],
    shadow: [
      { title: "Starting ten, finishing two", body: "The thrill of the start wears off and you're already off chasing the next shiny thing, leaving a trail of half-built dreams behind you.", fix: "Pick ONE project to finish before you're allowed to start another, and give yourself a prize at the finish line, because Aries finishes for the win." },
      { title: "Me first, always", body: "Moving fast can mean steamrolling, interrupting or making a decision for the group without asking the group.", fix: "Pause for one breath before you act and ask one question before you decide. You'll still be first, buttt you'll bring people with you." },
      { title: "Fighting instead of feeling", body: "Anger is easier for you than sadness, so a hurt can come out as a fight or a dramatic exit.", fix: "When you're furious, ask yourself what you're sad about underneath it. Saying the soft thing out loud is the bravest move an Aries can make." },
    ],
    business: {
      body: [
        "In business you are the founder, the pioneer, the one who launches before the market even knows it wants the thing. You move fast, you love a launch, and you do your best work with a clear goal and nobody micromanaging you. Competition makes you sharper, so a rival is the best thing that can happen to your numbers.",
        "Where you trip up is the middle bit: the systems, the follow-up emails, the boring admin that keeps a business alive after launch day. Hire, automate or delegate that part as early as you can, and keep yourself on the work that needs your fire.",
      ],
      fits: ["the founder", "the first to market", "the one who pitches", "the coach who gets people moving", "anything with a scoreboard", "your own boss"],
    },
    money: "Money comes to you through initiative. You earn most when you back yourself: pitching first, asking for the raise, starting the business, raising your prices before anyone tells you that you're allowed to. Your leak is impulse, the fast buy or the fast quit right before something pays off, sooo build in a 48-hour rule for big purchases and a one-more-season rule before you abandon anything that's making you money.",
    life: [
      { title: "In love", body: "You fall fast, chase hard and LOVE a bit of a challenge. You need a partner with their own fire who can match your energy and enjoys a little play-fighting, plus someone secure enough to let you lead sometimes without feeling small." },
      { title: "In friendship", body: "You're the friend who books the trip, plans the night out and turns up swinging when someone hurts your girls. You need friends who can handle your honesty and tell you the truth right back." },
      { title: "At home + in your body", body: "Your body needs movement every single day, and your home works best when it's simple, practical and easy to leave in a hurry. Headaches and burnout are your warning lights, so rest BEFORE you crash." },
    ],
    manifest: {
      body: "An Aries Sun manifests by moving. Long vision boards and patient waiting send you to sleep. You call things in with a decision, a deadline and a first step taken the same day, because the universe responds fastest to you when you act like it's already yours. Your manifesting superpower is momentum.",
      steps: [
        "Write the goal as a challenge with a date on it: \"By the 15th of October I have...\" Aries LOVES a race.",
        "Take one physical action toward it within 24 hours: send the email, book the call, buy the domain.",
        "Celebrate every win out loud, even the small ones, because Mars runs on victory and every win builds the next one.",
      ],
    },
    year: [
      "2027 is one of the biggest years of your life, babe. Saturn, the planet of structure and real results, sits in Aries all year, moving from about 8° in January to almost 28° by August, then backing up to 21° by December. If your birthday puts your Sun between those degrees, Saturn crosses it this year, and that's a once-in-thirty-years rebuild of who you are and what you stand for.",
      "Neptune is in Aries too, between 1° and 7°, softening the early-degree Aries and asking you to dream bigger. Your birthday season starts on the 20th of March, your New Moon falls at 16°57' Aries on the 6th of April, and the Full Moon in Aries on the 15th of October shows you exactly how far you've come.",
      "Jupiter in Leo until the 26th of July makes the first half of the year sooo good for fun, romance and creative projects, and the total solar eclipse in Leo on the 2nd of August puts a spotlight on whatever you love making. The lesson of the whole year is to finish what you start, and the reward is a reputation you built yourself.",
    ],
    affirmation: "I go first, I finish what I start, and I let myself win.",
  },

  moon: {
    line: "you feel it fast and say it faster.",
    search: "Aries Moon meaning for women: your emotional light and shadow, what you need in love, business and money, how you manifest and Aries Moon 2027.",
    intro: "Your Moon is your emotional body, babe, the part of you that needs to feel safe, fed and understood, and an Aries Moon feels EVERYTHING at full volume and in real time. Feelings arrive hot, burn bright and are usually gone by dinner. You need freedom, movement and the right to be angry without being punished for it, sooo the people who last in your life are the ones who can handle the heat.",
    know: [
      { title: "Your feelings move fast", body: "An Aries Moon processes in bursts. You get upset, you say it, you're over it, while other people are still drafting their reply. That's healthy for you, so stop letting slow processors tell you you're \"too much\"." },
      { title: "You need independence to feel safe", body: "Being smothered makes you panic. You feel safest with love that gives you space, trusts you to come back and never makes you ask permission to live your life." },
      { title: "You were the brave one early", body: "Lots of Aries Moons had to toughen up young, be the strong one or fight for their place at home. That made you resilient, and it also means you sometimes forget you're allowed to be looked after too." },
      { title: "Action calms you down", body: "When you're anxious, doing something (cleaning, running, fixing the problem) works better than talking it through. Give yourself a physical outlet before any big conversation." },
    ],
    light: [
      { title: "Brave in a crisis", body: "When everything falls apart you get CALM and you get moving. You're the one who handles the emergency while everyone else is still panicking." },
      { title: "Fiercely protective", body: "Hurt someone you love and you'll find out exactly how loyal an Aries Moon is. You defend your people first and ask questions later." },
      { title: "No grudges", body: "You blow up and then you let it go, completely. You don't keep score or bring up things from 2019, which makes you sooo easy to make up with." },
      { title: "Emotionally honest", body: "Nobody ever has to guess how you feel. Your honesty makes the people around you feel safe enough to be honest too." },
    ],
    shadow: [
      { title: "Picking a fight instead of crying", body: "Anger feels safer than vulnerability, so hurt comes out as snapping, sarcasm or a sudden exit.", fix: "Name the hurt before the anger takes over: \"I'm angry, and underneath it I feel left out.\" That one sentence changes every fight you'll ever have." },
      { title: "Impatience with feelings (yours and theirs)", body: "You want everyone to get over it as fast as you do, and you can get frustrated with people who need more time.", fix: "Other people process slower, and that's okay. Give them a day and you'll get a much better version of them back." },
      { title: "Never asking for help", body: "Being the strong one is part of your identity, so you'd rather struggle alone than admit you need someone.", fix: "Practise small asks: a lift, a hug, help with one task. Letting people show up for you is how you find out who's really yours." },
    ],
    business: {
      body: [
        "Emotionally you need work that EXCITES you. When you care about something, you'll outwork anybody, but the second it feels pointless your energy drops through the floor. You make decisions on instinct and your gut is usually right, sooo trust it, then check the numbers.",
        "You do best in fast environments with real stakes, where you can feel the win. Long meetings, office politics and people who say yes and do nothing drain you more than hard work ever will, so build a business that moves at your speed.",
      ],
      fits: ["the crisis fixer", "the launch lead", "the coach or trainer", "the advocate", "anything with fast feedback", "your own schedule"],
    },
    money: "Your spending is emotional and FAST: a bad day can turn into a big basket in about four minutes. You also earn best when you feel fired up, so your money grows when your work feels like a mission. Give yourself a guilt-free fun budget so impulse has somewhere safe to go, and automate your savings so the boring part happens without you.",
    life: [
      { title: "In love", body: "You need passion, honesty and a partner who doesn't sulk. Someone who's calm but never boring is your perfect match. You love being pursued, and you also need to feel free inside the relationship, so jealousy and control kill it for you instantly." },
      { title: "In friendship", body: "You're the friend who'll tell her the truth about the ex and then drive over at midnight. You need friends who don't take your fire personally and who'll tell you straight when you've gone too far." },
      { title: "At home + in your body", body: "Your home needs to feel like a launchpad: energising, uncluttered and full of light. Your nervous system resets through sweat, so a hard workout counts as self-care for you. Watch out for stress showing up as headaches, jaw tension and not sleeping." },
    ],
    manifest: {
      body: "You manifest through emotion and desire. When you WANT something, really want it, the universe can feel it. The problem is that your wants change fast, so the Aries Moon secret is to manifest from the desire that keeps coming back, the one that's still burning a month later.",
      steps: [
        "Write down what you want when you're fired up, then read the list again a week later and keep only what still gives you butterflies.",
        "Move your body while you visualise it: a walk, a run, a dance to the song that makes you feel like her.",
        "Act within a day of the feeling, because your emotions are rocket fuel and they're strongest in the moment.",
      ],
    },
    year: [
      "Saturn sits in Aries all of 2027, and when it crosses your Moon it asks you to grow up emotionally in the best way: to build a home life that actually supports you, to set the boundaries you've been avoiding and to choose people who are steady. Saturn moves from about 8° Aries in January to almost 28° by August, then back to 21° by December, so check your Moon's degree on your free chart to see when it lands on you.",
      "Aries Moons in the first few degrees get Neptune instead, which softens you, opens your intuition and asks you to rest more than you'd like. The New Moon in Aries on the 6th of April is your emotional fresh start, and the Full Moon in Aries on the 15th of October is a big feelings moment where something you've been carrying finally comes out.",
      "This is the year you learn that being soft and being strong can happen in the same body. The Aries Moon who builds real emotional foundations in 2027 ends the year calmer, steadier and sooo much harder to knock over.",
    ],
    affirmation: "My feelings are fast and they're allowed. I let myself be looked after too.",
  },

  rising: {
    line: "you walk in like you're already late for your next win.",
    search: "Aries rising meaning for women: first impressions, your light and shadow, business, love, money, how you manifest and your Aries rising 2027 horoscope.",
    intro: "Your rising sign is the sign that was coming up over the horizon when you were born, and it shapes how you walk into a room, how people see you before you've said a word and the lens on your whole life. With Aries rising, people meet ENERGY: quick, direct and a little intimidating in the best way. Mars is your chart ruler, which means wherever Mars sits in your chart is where your life really happens.",
    know: [
      { title: "People see a leader first", body: "Before you even open your mouth, people assume you're in charge, confident and ready. That's a gift and a responsibility, because they'll hand you the hard jobs and expect you not to need help." },
      { title: "Your body runs hot", body: "Aries rising often shows up physically: a strong brow, a fast walk, a sporty frame, scars on the face or head from being in a rush. You need exercise to feel like yourself, and you're prone to running yourself into the ground." },
      { title: "Mars is your chart ruler", body: "Find your Mars in your chart, because its sign and house show what your whole life is driving toward. Your Mars is basically your mission statement, babe." },
      { title: "Partnership is your lesson", body: "Aries rising means Libra sits on your 7th house of partnership, so you're a lone wolf who attracts people who want balance and teamwork. Learning to share the lead is how your life levels up." },
    ],
    light: [
      { title: "An entrance", body: "You walk in and the energy changes. People notice you instantly, which means you never have to fight to be seen." },
      { title: "Instant confidence", body: "You look like you know exactly what you're doing even when you're figuring it out live, and that confidence opens rooms that stay closed to most people." },
      { title: "Youthful forever", body: "Aries rising keeps a fresh, fiery, youthful look and spirit for life. You're always the one up for the adventure." },
      { title: "Direct + refreshing", body: "You get to the point, you make decisions fast and you don't play games. People find that incredibly freeing to be around." },
    ],
    shadow: [
      { title: "Looking tougher than you feel", body: "Your armour is so convincing that nobody thinks you need looking after, so you end up carrying everything alone.", fix: "Tell the people closest to you when you're struggling, in plain words. They genuinely can't see it unless you say it." },
      { title: "Rushing everything", body: "You act first and think second, which means accidents, burnt bridges and decisions you regret by Thursday.", fix: "Build a 24-hour pause into big decisions. Your instincts are good, they just get even better with a night's sleep." },
      { title: "Coming across as aggressive", body: "What feels like enthusiasm to you can feel like pressure to other people, especially quieter ones.", fix: "Soften the delivery and keep the message. A smile and one question before your opinion goes a VERY long way." },
    ],
    business: {
      body: [
        "Your personal brand is your superpower, because people buy confidence and you have it built into your face. You're brilliant at being the face of something: the founder on camera, the speaker, the one who pitches and closes. Lead with YOU, because people follow energy before they follow an offer.",
        "Aries rising has Capricorn ruling the career house in whole sign houses, so behind that fast energy sits a serious ambition and a long-term career plan. The partnership house is Libra, so the right business partner, agent or collaborator balances your speed and makes you sooo much more money.",
      ],
      fits: ["the face of the brand", "the founder on camera", "the speaker", "the pitch and the close", "sports, fitness or anything physical", "the trailblazer in your field"],
    },
    money: "With Aries rising, Taurus rules your 2nd house of money in whole sign houses, which is a beautiful mix: you go after things fast, but money itself likes to build slowly and steadily for you. Your wealth comes from consistent income, things of real quality and assets you keep. Pair your speed with Taurus patience and you build the kind of money that sticks around.",
    life: [
      { title: "In love", body: "With Libra on your 7th house, you're drawn to partners who are charming, balanced and a little bit calmer than you. You want someone who adores your fire without trying to put it out, and relationships teach you the art of compromise, which yes, you'll complain about." },
      { title: "In friendship", body: "You're the one who gets everyone out of the house. Friends love you for your energy and your loyalty, and you need friends who keep up and don't take it personally when you're blunt." },
      { title: "At home + in your body", body: "Your body is how you meet the world, so physical health is basically your whole vibe. Daily movement, a good sleep routine and protecting your head and face matter for you. Cancer rules your home in whole sign houses, so your home life is softer than people would guess." },
    ],
    manifest: {
      body: "You manifest through your identity. When you become her first (the walk, the outfit, the energy, the decisions), life catches up with you fast. Aries rising is the sign of embodiment, so the most powerful thing you can do is look, move and act like the woman who already has it.",
      steps: [
        "Decide who you're becoming this year and write three things she does every single day.",
        "Change one visible thing that matches her: your hair, your style, your posture, your profile picture.",
        "Make her decisions from now on. Ask \"what would she do\" and then do it, today.",
      ],
    },
    year: [
      "2027 is HUGE for Aries rising, babe. Saturn and Neptune both sit in your 1st house of self all year, so this is a full identity rebuild: your body, your look, your reputation and the way you show up in the world. Saturn asks you to take yourself seriously and build a self you're proud of, and Neptune asks you to let your image become more magical and more you.",
      "Jupiter in Leo until the 26th of July lights up your 5th house of romance, fun, creativity and pleasure, so the first half of the year is for falling in love with your life again. The total solar eclipse in Leo on the 2nd of August lands in that same house, opening a fresh chapter for a creative project, a romance or even a baby for some.",
      "From the 26th of July Jupiter moves into Virgo, your 6th house of work, routines and health, so the second half of the year is for building the daily habits that make your glow up last. Your birthday season starts on the 20th of March and your New Moon in Aries on the 6th of April is your personal new year.",
    ],
    affirmation: "I walk in like her, I move like her, and life catches up with me.",
  },

  venus: {
    line: "you want the chase, the spark and the win.",
    search: "Aries Venus meaning for women: how you love, your light and shadow in romance, your style, business and money, how you manifest and Aries Venus 2027.",
    intro: "Your Venus shows how you love, what you find beautiful, what you value and how money comes to you, babe. Venus in Aries is love at first sight, a racing pulse and absolutely zero patience for mixed signals. Classic astrology calls Venus in Aries a tricky spot because the planet of harmony is sitting in the sign of the warrior, which really just means you love like a fighter: boldly, honestly and with your whole chest.",
    know: [
      { title: "You love the chase", body: "The spark, the tension and the not-knowing make you feel alive. Learning the difference between excitement and anxiety is the biggest love lesson of your life." },
      { title: "You want to be desired", body: "You need to feel wanted, pursued and a little bit fought for. Lukewarm love bores you to tears and you'd rather be single than settle for it." },
      { title: "You know what you want instantly", body: "You can tell in about four seconds whether you're attracted to someone, and you're usually right. Trust that instinct and stop overriding it to be polite." },
      { title: "Your style is bold", body: "Venus in Aries loves red, sharp shapes, statement pieces and anything you can move fast in. You dress to WIN." },
    ],
    light: [
      { title: "Brave in love", body: "You make the first move, you say \"I like you\" first and you don't play games. That courage gets you more of what you want than any amount of strategy." },
      { title: "Passion that lasts", body: "With the right person you bring the excitement for YEARS, keeping things playful, physical and full of energy." },
      { title: "Honest about desire", body: "You know what you want in bed, in love and in life, and you ask for it. That honesty is magnetic." },
      { title: "Fierce loyalty", body: "When you choose someone, you defend them like a warrior. Your love is loud, proud and very public." },
    ],
    shadow: [
      { title: "Bored when it's easy", body: "When someone's available and kind, the spark can feel like it's missing, and you might mistake peace for boredom.", fix: "Find the excitement in shared adventures instead of uncertainty. Travel, compete, try new things together, and keep the chase alive with someone who's already yours." },
      { title: "Falling for the unavailable", body: "Someone who's hard to get feels like a challenge, and a challenge feels like love to an Aries Venus.", fix: "Ask whether it's them you want or the win. The right person feels exciting AND safe at the same time." },
      { title: "Hot then cold", body: "You go all in fast and can lose interest just as fast, leaving people confused about what happened.", fix: "Slow the start down by about 20%. Let it build, and you'll find out if the fire is real or just new." },
    ],
    business: {
      body: [
        "Venus shows what you value and what you're naturally good at selling, and an Aries Venus sells with energy, excitement and urgency. You're brilliant at launches, limited drops and anything with a countdown. People buy from you because you're genuinely fired up about what you make.",
        "You attract clients who want results FAST, sooo your best offers promise a clear transformation in a short time. Collaborations work best for you when you get to lead the creative direction, and your brand should look bold, bright and confident.",
      ],
      fits: ["launches + limited drops", "bold branding", "fitness, beauty or fashion", "sales + closing", "the first in a new niche", "anything with a countdown"],
    },
    money: "You attract money through confidence and initiative. You earn when you go after it: pitching, negotiating, raising your rates and putting yourself forward first. You also spend the way you love, fast and on impulse, so the fix is giving the impulse a home. A separate account for spontaneous spending keeps the fun alive and your savings safe.",
    life: [
      { title: "In love", body: "You need a partner who's confident, independent and secure enough to handle your fire. Someone who loves a bit of play-fighting, keeps life adventurous and still makes you feel chosen every day is your dream." },
      { title: "In friendship", body: "You're the friend who hypes everyone up, plans the birthday and pushes her girls to go for the thing. You love friends who are ambitious, honest and up for anything." },
      { title: "At home + in your body", body: "Pleasure for you is physical: dancing, sport, sex, hot yoga, anything that gets your blood pumping. Your home looks best bold and simple, with one statement piece in every room." },
    ],
    manifest: {
      body: "An Aries Venus manifests through desire. When you let yourself WANT something openly and unapologetically, without shrinking it, you magnetise it. Your best manifesting happens when you feel attractive, fired up and a little bit competitive with your old self.",
      steps: [
        "Write what you want in love and money as if you're ordering it, specific and with zero apology.",
        "Wear something that makes you feel unstoppable while you work on the goal, because your Venus manifests through how you feel in your body.",
        "Make the first move this week: the message, the pitch, the price rise, the ask.",
      ],
    },
    year: [
      "2027 brings your Venus return, babe: Venus moves through Aries from the 19th of April to the 14th of May, which is your personal love and money new year. Your magnetism goes UP, your confidence in love and money is at its highest, and it's a perfect window for a glow up, a price rise or a first date.",
      "Saturn is also in Aries all year, moving from about 8° in January to almost 28° by August and back to 21° by December. When it crosses your Venus it asks you to get serious about love and worth: committed relationships, real boundaries, and pricing that reflects what you're actually worth. This is the year love grows up and gets better for it.",
      "Aries Venuses in the first few degrees feel Neptune instead, which makes love more romantic and more magical, so keep your eyes open as well as your heart. The New Moon in Aries on the 6th of April is a beautiful moment to set your love and money intention for the year.",
    ],
    affirmation: "I want what I want, I go after it first, and I let it be easy when it's real.",
  },
};
