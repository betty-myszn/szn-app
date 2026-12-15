// The twelve zodiac-season landing pages. This lives outside the route file so the page can be a
// server component (which is what lets each sign export its own title, description and canonical)
// while the only interactive bit, the waitlist form, stays a small client island.

export interface SeasonPage {
  name: string;
  dates: string;
  element: string;
  theme: string;
  emoji: string;
  color: string;
  bg: string;
  vibe: string;
  intro: string;
  workshop: string;
  bullets: string[];
  affirmation: string;
}

export const SEASON_PAGES: Record<string, SeasonPage> = {
  aries: {
    name: "Aries",
    dates: "March 21 - April 19",
    element: "Fire",
    theme: "Courage",
    emoji: "♈",
    color: "var(--pink)",
    bg: "var(--pink-light)",
    vibe: "Bold. Fearless. First.",
    intro: "Aries szn is where you stop overthinking and start doing. This is the season of new beginnings, bold moves, and backing yourself so hard that everyone else has no choice but to follow. The zodiac year starts here for a reason. This is your fresh start energy on steroids.",
    workshop: "In the Aries szn workshop we focus on courage, initiative, and cutting through the fear that keeps you stuck. We work on taking the leap before you feel ready, trusting your impulses, and stepping into the version of yourself who doesn't wait for permission.",
    bullets: [
      "Stop waiting for the perfect moment and create it",
      "Build unshakeable confidence in your own decisions",
      "Learn to back yourself louder than your doubts",
      "Channel fire energy without burning out",
      "Set boundaries that protect your ambition",
    ],
    affirmation: "I don't wait for my moment. I create it.",
  },
  taurus: {
    name: "Taurus",
    dates: "April 20 - May 20",
    element: "Earth",
    theme: "Receiving",
    emoji: "♉",
    color: "#2d8a6e",
    bg: "var(--mint)",
    vibe: "Luxe. Grounded. Abundant.",
    intro: "Taurus szn is where you finally learn to receive. Not hustle harder, not grind more, not prove your worth through exhaustion. This is the season of abundance, self-worth, pleasure, and building a life so beautiful you don't need a holiday to escape it.",
    workshop: "In the Taurus szn workshop we dive deep into your relationship with money, receiving, and self-worth. We rewire scarcity mindset, explore abundance blocks, and help you build a financial reality that matches the life you actually want.",
    bullets: [
      "Heal your relationship with money once and for all",
      "Stop undercharging and start receiving what you deserve",
      "Rewire scarcity mindset into abundance consciousness",
      "Build a life of luxury that starts with how you treat yourself",
      "Learn to receive without guilt, apology, or over-giving in return",
    ],
    affirmation: "I am worthy of everything I desire. And then some.",
  },
  gemini: {
    name: "Gemini",
    dates: "May 21 - June 20",
    element: "Air",
    theme: "Expression",
    emoji: "♊",
    color: "var(--pink)",
    bg: "var(--pink-light)",
    vibe: "Magnetic. Vocal. Electric.",
    intro: "Gemini szn is where you find your voice and use it. This is the season of communication, connection, social power, and becoming so magnetic that people can't look away. You stop filtering yourself. You say the thing. You become the woman everyone wants at the table.",
    workshop: "In the Gemini szn workshop we focus on communication, personal branding, storytelling, and magnetic presence. We work on expressing yourself authentically, building confidence in your voice, and showing up online and offline in a way that turns heads.",
    bullets: [
      "Find your voice and stop shrinking it for other people",
      "Build a personal brand that is unapologetically you",
      "Master the art of storytelling and connection",
      "Become the most magnetic person in every room",
      "Say what you mean and mean what you say",
    ],
    affirmation: "My voice is powerful. When I speak, people listen.",
  },
  cancer: {
    name: "Cancer",
    dates: "June 21 - July 22",
    element: "Water",
    theme: "Nurturing",
    emoji: "♋",
    color: "#7B68AE",
    bg: "var(--lav-light)",
    vibe: "Soft. Protected. Home.",
    intro: "Cancer szn is where you come home to yourself. This is the season of healing, inner child work, emotional intelligence, and building the kind of safety within yourself that no person or circumstance can ever take away. You learn to mother yourself the way you always needed.",
    workshop: "In the Cancer szn workshop we go deep on inner child healing, emotional boundaries, and self-nurturing. We explore what safety really means, how to create it internally, and how to stop abandoning yourself in relationships, friendships, and work.",
    bullets: [
      "Heal the inner child wounds you've been carrying since forever",
      "Build emotional safety that starts from within",
      "Stop abandoning yourself to make other people comfortable",
      "Create a home, a life, and a body that feel like sanctuary",
      "Learn to nurture yourself first without calling it selfish",
    ],
    affirmation: "I am safe in my own body. I am home.",
  },
  leo: {
    name: "Leo",
    dates: "July 23 - August 22",
    element: "Fire",
    theme: "Visibility",
    emoji: "♌",
    color: "var(--pink)",
    bg: "var(--gold)",
    vibe: "Main character. Centre stage. Iconic.",
    intro: "Leo szn is where you stop hiding and start shining. This is the season of visibility, self-expression, confidence, and stepping into the spotlight like you were born for it. Because you were. It's time to stop dimming your light for people who can't handle the glow.",
    workshop: "In the Leo szn workshop we work on visibility, confidence, showing up unapologetically, and owning every room you walk into. We tackle imposter syndrome, people-pleasing, and the fear of being seen that keeps brilliant women invisible.",
    bullets: [
      "Step into full visibility and stop apologising for taking up space",
      "Own the room, the spotlight, the entire stage",
      "Kill imposter syndrome dead and stop letting it run the show",
      "Show up so powerfully that playing small becomes impossible",
      "Become the version of yourself that younger you dreamed about",
    ],
    affirmation: "I was born to be seen. The spotlight is mine.",
  },
  virgo: {
    name: "Virgo",
    dates: "August 23 - September 22",
    element: "Earth",
    theme: "Standards",
    emoji: "♍",
    color: "#2d8a6e",
    bg: "var(--mint)",
    vibe: "Elevated. Intentional. Unshakeable.",
    intro: "Virgo szn is where you raise the bar on your entire life. This is the season of getting your systems, routines, health, and habits so dialled in that your future self sends you a thank you note. No more settling. No more chaos. You deserve a life that runs as beautifully as you do.",
    workshop: "In the Virgo szn workshop we focus on systems, standards, daily rituals, and creating a life that actually supports the woman you're becoming. We work on health, habits, organisation, and cutting out everything that's been draining your energy.",
    bullets: [
      "Raise your standards in every single area of your life",
      "Build daily rituals and systems that support your next level",
      "Cut out the habits, people, and patterns that drain you",
      "Get your health, body, and energy firing on all cylinders",
      "Create a life so well-designed that success becomes inevitable",
    ],
    affirmation: "I don't settle. I elevate.",
  },
  libra: {
    name: "Libra",
    dates: "September 23 - October 22",
    element: "Air",
    theme: "Balance",
    emoji: "♎",
    color: "var(--pink)",
    bg: "var(--pink-light)",
    vibe: "Beautiful. Boundaried. Chosen.",
    intro: "Libra szn is where you learn to choose yourself in every relationship, partnership, and situation. This is the season of boundaries, beauty, harmony, and understanding that balance doesn't mean giving equal energy to everyone. It means giving the most energy to yourself first.",
    workshop: "In the Libra szn workshop we focus on relationships, boundaries, people-pleasing recovery, and building partnerships that actually match your worth. We work on codependency, communication, and learning to love yourself louder than you love anyone else.",
    bullets: [
      "Set boundaries that protect your peace without guilt",
      "Stop people-pleasing and start self-choosing",
      "Build relationships that match the standard you deserve",
      "Learn to walk away from anything that costs you your peace",
      "Become the woman who chooses herself every single time",
    ],
    affirmation: "I choose myself first. That's not selfish. That's survival.",
  },
  scorpio: {
    name: "Scorpio",
    dates: "October 23 - November 21",
    element: "Water",
    theme: "Transformation",
    emoji: "♏",
    color: "#7B68AE",
    bg: "var(--lav-light)",
    vibe: "Deep. Powerful. Reborn.",
    intro: "Scorpio szn is where you face the shadows and come out stronger. This is the season of transformation, depth, power, and burning down everything that no longer serves you so you can rise from the ashes as the most powerful version of yourself. No more avoiding. Go deep or go home.",
    workshop: "In the Scorpio szn workshop we go deep on shadow work, financial intimacy, sexual energy, power dynamics, and the parts of yourself you've been avoiding. We work on transforming pain into power and releasing what's been holding you hostage.",
    bullets: [
      "Face the shadow work you've been dodging for years",
      "Transform every ounce of pain into unstoppable power",
      "Get radically honest about money, sex, and control",
      "Release the stories, beliefs, and baggage keeping you stuck",
      "Rise from the ashes as someone completely unrecognisable",
    ],
    affirmation: "I am not afraid of the dark. That's where my power lives.",
  },
  sagittarius: {
    name: "Sagittarius",
    dates: "November 22 - December 21",
    element: "Fire",
    theme: "Expansion",
    emoji: "♐",
    color: "var(--pink)",
    bg: "var(--gold)",
    vibe: "Wild. Free. Limitless.",
    intro: "What everyone else calls impossible, a Sag looks at and says \"just watch me do it.\" Sag szn is the season of possibility: bigger dreams, bigger money, more freedom and the unedited you who books the flight because she can.",
    workshop: "In the Sag szn workshop we work on expansion, vision, adventure, and breaking out of the box you've put yourself in. We tackle limiting beliefs, comfort zones, and the fear of going after what you actually want instead of what feels safe.",
    bullets: [
      "Find where Sagittarius lives in YOUR chart and what it's asking of you",
      "Pick your one arrow: the dream your higher self wants you to fire in 2027",
      "Say your big dream out loud and clear the fear sitting in your body",
      "Meet your Sag shadow, the sentence that talks you out of it",
      "A live hypnosis to make it all stick",
    ],
    affirmation: "There is no limit. There is no ceiling. There is only more.",
  },
  capricorn: {
    name: "Capricorn",
    dates: "December 22 - January 19",
    element: "Earth",
    theme: "Ambition",
    emoji: "♑",
    color: "#2d8a6e",
    bg: "var(--cream)",
    vibe: "Boss. Strategic. Unstoppable.",
    intro: "Capricorn szn is where you become the CEO of your own life. This is the season of ambition, strategy, discipline, and building something so solid that your future self is set for life. No more winging it. No more hoping. You set the goal, you make the plan, you execute like a boss.",
    workshop: "In the Capricorn szn workshop we focus on goal setting, business strategy, discipline, and building the structures that turn dreams into reality. We work on career, money goals, long-term planning, and becoming the woman who plays the long game.",
    bullets: [
      "Build a business plan that matches your wildest ambition",
      "Set goals that scare you and then crush every single one",
      "Get ruthlessly strategic about your next level",
      "Become the CEO of your life, no permission needed",
      "Create wealth, legacy, and impact that outlasts you",
    ],
    affirmation: "I build empires. That's just what I do.",
  },
  aquarius: {
    name: "Aquarius",
    dates: "January 20 - February 18",
    element: "Air",
    theme: "Revolution",
    emoji: "♒",
    color: "var(--pink)",
    bg: "var(--pink-light)",
    vibe: "Different. Disruptive. Iconic.",
    intro: "Aquarius szn is where you break every rule that was never yours to follow. This is the season of innovation, individuality, rebellion, and becoming so unapologetically yourself that the world has no choice but to make room. You were never meant to fit in. You were meant to stand out.",
    workshop: "In the Aquarius szn workshop we work on authenticity, innovation, breaking patterns, and building a life that looks nothing like everyone else's. We tackle conformity, comparison, and the courage it takes to be genuinely, wildly, unapologetically you.",
    bullets: [
      "Break every rule that was never yours to follow",
      "Stop trying to fit in and start building your own lane",
      "Embrace the parts of yourself that make people uncomfortable",
      "Innovate, disrupt, and do it completely your way",
      "Become the most authentic version of yourself that exists",
    ],
    affirmation: "I was never meant to fit in. I was meant to stand out.",
  },
  pisces: {
    name: "Pisces",
    dates: "February 19 - March 20",
    element: "Water",
    theme: "Surrender",
    emoji: "♓",
    color: "#7B68AE",
    bg: "var(--lav-light)",
    vibe: "Intuitive. Flowing. Divine.",
    intro: "Pisces szn is where you stop forcing and start flowing. This is the season of intuition, spirituality, surrender, and trusting that the universe has a plan that's bigger and better than anything your anxiety could come up with. Let go. Trust. Allow.",
    workshop: "In the Pisces szn workshop we focus on intuition, spirituality, manifestation, and learning to surrender control. We work on trusting the process, connecting to your higher self, and releasing the need to have every single thing figured out before you start living.",
    bullets: [
      "Trust your intuition louder than your overthinking",
      "Surrender the need to control every outcome",
      "Connect to your spiritual practice on a deeper level",
      "Manifest from alignment instead of desperation",
      "Let go of everything that was never meant for you",
    ],
    affirmation: "I trust the process. I surrender the plan. I allow.",
  },
};

export const SEASON_SLUGS = Object.keys(SEASON_PAGES);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The year a season's current or next run STARTS in, so titles can say "Capricorn SZN 2026" while
 *  it's on or coming up. Capricorn runs over New Year, so in early January it still says the year before. */
export function seasonYear(dates: string, now: Date = new Date()): number {
  const [start, end] = dates.split(" - ").map((d) => {
    const [m, day] = d.trim().split(" ");
    return { m: MONTHS.indexOf(m), d: Number(day) };
  });
  const y = now.getUTCFullYear();
  const at = (yr: number, x: { m: number; d: number }) => Date.UTC(yr, x.m, x.d, 23, 59);
  const wraps = end.m < start.m;
  const t = now.getTime();
  // Still inside last year's run (only possible for a season that wraps over New Year).
  if (wraps && t <= at(y, end)) return y - 1;
  const endThisRun = at(wraps ? y + 1 : y, end);
  return t > endThisRun ? y + 1 : y;
}
