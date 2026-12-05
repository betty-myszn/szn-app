import { WHEEL_START_DEG, GATE_ARC, LINE_ARC } from "@/lib/human-design-constants";
import type { HumanDesignData } from "@/types/human-design";

// The Perspective arrow (also called View): the bottom-right of the four arrows beside the Head
// centre on a bodygraph. It is read from the Personality (conscious, birth-moment) Nodes. Each line
// splits into 6 colours and each colour into 6 tones; tones 1-3 point the arrow left (focused),
// tones 4-6 point it right (peripheral). North and South Node sit exactly 180 deg apart, which is
// 32 whole gates, so both always share the same tone.
//
// Pure maths on the stored longitude, so it works on any cached chart without a new API call.
// The node moves slowly (a tone lasts many hours), so a birth time that's a little out almost never
// flips the arrow.

export type PerspectiveDirection = "left" | "right";

const COLOR_ARC = LINE_ARC / 6;
const TONE_ARC = COLOR_ARC / 6;

const norm360 = (deg: number): number => ((deg % 360) + 360) % 360;

export function longitudeToTone(longitude: number): { color: number; tone: number } {
  const withinLine = (norm360(longitude - WHEEL_START_DEG) % GATE_ARC) % LINE_ARC;
  const color = Math.min(Math.floor(withinLine / COLOR_ARC) + 1, 6);
  const tone = Math.min(Math.floor((withinLine % COLOR_ARC) / TONE_ARC) + 1, 6);
  return { color, tone };
}

export function perspectiveOf(hd: HumanDesignData): { direction: PerspectiveDirection; tone: number } | null {
  const node = hd.personality.find((a) => a.body === "North Node");
  if (!node) return null;
  const { tone } = longitudeToTone(node.longitude);
  return { direction: tone <= 3 ? "left" : "right", tone };
}

export interface PerspectiveContent {
  /** short label for the hero stat, e.g. "Left (focused)" */
  label: string;
  /** lesson title */
  title: string;
  /** one-line lesson hook */
  hook: string;
  /** how her mind takes in the world */
  meaning: string;
  /** how she manifests anything */
  manifest: string;
  /** how she calls money in specifically */
  money: string;
  /** where it goes wrong */
  shadow: string;
  /** one practice to do today */
  practice: string;
}

export const PERSPECTIVE_INTRO =
  "Manifesting runs on what you assume is already yours, and what you assume comes straight out of how your mind sees the world. Your Perspective arrow is the bottom-right arrow beside your head centre, and it shows exactly which lens you see through, which means it shows you the way YOUR manifesting is built to work.";

export const PERSPECTIVE_SOURCE =
  "Your Perspective arrow comes from the exact position of your Personality Nodes at the moment you were born, read down to the tiniest slice of a line (the tone). It's one of four arrows in Human Design, and this is the one about how your mind sees.";

export const PERSPECTIVE_CONTENT: Record<PerspectiveDirection, PerspectiveContent> = {
  left: {
    label: "Left (focused)",
    title: "Left arrow, the zoom lens",
    hook: "You see in high definition, so you manifest in high definition. Your exact way of calling money in.",
    meaning:
      "Your mind works like a zoom lens, babe. You lock onto ONE thing and see it in crazy detail, the exact number, the exact name, the exact address, the precise way something should go, and that focus is your superpower. You notice the specifics everyone else skims past, and you feel most certain when something is clear and defined enough to hold in your hand.",
    manifest:
      "You manifest through precision. The clearer and more specific the picture, the faster your mind accepts it as already done, so your desires need edges: the exact figure, the exact date, the exact client, the exact apartment with the exact light coming through the window. Big fuzzy wishes like \"more abundance\" or \"a better life\" leave your mind with nothing to grab, so you end up circling and wondering why nothing lands, when really you just haven't given your lens anything to lock onto yet.",
    money:
      "Pick ONE money target at a time and name it down to the dollar, with a date attached, like $12,400 landing in your account by the 31st of January. Write it in past tense as if it already happened, include what it's for, and read it every single morning until it feels boringly normal. One clear number you fully believe beats ten vague goals every timeeee, so finish calling in this one before you start on the next.",
    shadow:
      "Focus can tip into tunnel vision. You can get so locked onto the HOW that you check your banking app every hour, micromanage the timeline, and miss the money that turns up in a slightly different shape than you pictured. The other trap is spreading yourself across five goals at once, because a zoom lens pointed at five things at the same time just sees blur.",
    practice:
      "Write one money scene in full detail as if it already happened: the exact amount, where you are when the notification comes through, who you tell first, and what you buy with it. Keep it to one scene and make it so specific it could be a screenshot.",
  },
  right: {
    label: "Right (peripheral)",
    title: "Right arrow, the wide lens",
    hook: "You take in the whole picture, so you manifest through the whole picture. Your exact way of calling money in.",
    meaning:
      "Your mind works like a wide-angle lens, babe. You take in the whole room at once, the mood, the patterns, the connections, the stuff happening at the edges, and your best insights arrive from the side of your vision rather than from staring straight at something. You read the bigger picture before anyone else even knows there is one.",
    manifest:
      "You manifest through the feeling of the whole life. Pin yourself to one exact figure and you can feel boxed in and start contracting, because your lens works best when it can take in the entire scene. So assume the STATE, the woman you are and the life you live when money is easy, how your days feel, who's around you, what's completely normal for you, and let the details come together around that.",
    money:
      "Your money loves a side door: the random DM, the client who found you through someone you forgot you met, the refund you didn't expect, the opportunity that showed up while you were looking at something else entirely. Build the identity first (\"I'm a woman money comes to easily\"), live in that feeling, then stay wide open and say yes to the doors that appear in your peripheral vision, even when they look nothing like the plan.",
    shadow:
      "A wide lens can get overwhelmed. You can soak up so much that you scatter across ten ideas and finish none of them, or you force yourself into rigid, number-obsessed goal-setting that was built for a zoom lens, it makes money feel like homework, and then you decide you're bad at manifesting, when all along you were using a method built for a completely different mind.",
    practice:
      "List every way money came to you this year that you didn't plan for, the side doors, the surprises, the random wins. That list is your proof that your lens works, so read it whenever you feel tempted to cling to one exact number.",
  },
};
