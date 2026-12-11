import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <h2 className={`display text-4xl sm:text-5xl lg:text-6xl ${light ? "text-ivory" : "text-espresso"}`}>{title}</h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed sm:text-lg ${light ? "text-ivory/75" : "text-espresso/70"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
