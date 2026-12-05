import { calculateHumanDesign } from "@/lib/human-design";
import { longitudeToTone, perspectiveOf } from "@/lib/human-design-perspective";
import type { BirthData } from "@/types/chart";

const birth = (dateOfBirth: string, birthTime: string, timezone: string, latitude: number, longitude: number): BirthData =>
  ({ name: "t", dateOfBirth, birthTime, location: { name: "x", latitude, longitude, timezone } }) as unknown as BirthData;

describe("Perspective arrow", () => {
  it("splits a line into 6 colours x 6 tones from the wheel start", () => {
    // gate 25 starts at 358.25; one tone = 0.9375 / 36
    const t = 0.9375 / 36;
    expect(longitudeToTone(358.25 + t * 0.5)).toEqual({ color: 1, tone: 1 });
    expect(longitudeToTone(358.25 + t * 3.5)).toEqual({ color: 1, tone: 4 });
    expect(longitudeToTone(358.25 + t * 6.5)).toEqual({ color: 2, tone: 1 });
    expect(longitudeToTone(358.25 + 0.9375 + t * 35.5)).toEqual({ color: 6, tone: 6 });
  });

  it("North and South Node always share the tone", () => {
    for (let i = 0; i < 50; i++) {
      const lng = 0.0137 + i * 7.19;
      expect(longitudeToTone(lng)).toEqual(longitudeToTone(lng + 180));
    }
  });

  it("gives a direction for a real chart", () => {
    const hd = calculateHumanDesign(birth("1984-10-05", "16:30", "Europe/London", 53.59, -2.3));
    const p = perspectiveOf(hd);
    expect(p).not.toBeNull();
    expect(["left", "right"]).toContain(p!.direction);
    expect(p!.direction).toBe(p!.tone <= 3 ? "left" : "right");
  });
});
