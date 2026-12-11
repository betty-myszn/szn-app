// A short clip of Betty from a recorded workshop, shown under the section it teaches.
// preload="none" so a page with several clips only downloads the one she taps.

const pp = "var(--font-poppins), Poppins, sans-serif";

export default function WorkshopClip({ src, label, dark = false }: { src: string; label: string; dark?: boolean }) {
  const ink = dark ? "#fff" : "var(--dark)";
  return (
    <figure style={{ margin: "28px 0 0" }}>
      <video
        controls
        playsInline
        preload="none"
        poster={src.replace(/\.mp4$/, ".jpg")}
        style={{ width: "100%", display: "block", border: dark ? "2px solid #fff" : "var(--border)", borderRadius: 18, background: "#000", aspectRatio: "1680 / 900" }}
      >
        <source src={src} type="video/mp4" />
      </video>
      <figcaption style={{ fontFamily: pp, fontWeight: 800, fontSize: 14, color: ink, marginTop: 10 }}>▶ {label}</figcaption>
    </figure>
  );
}
