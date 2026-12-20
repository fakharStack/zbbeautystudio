import aboutPhoto from "@/assets/about-hands.jpg.asset.json";
import makeupPhoto from "@/assets/gallery-makeup.jpg.asset.json";
import { Reveal } from "@/components/Reveal";
import { SectionHeading, ViewAllLink } from "@/components/home/SectionHeading";

const reasons = [
  {
    title: "Clean tools, every time",
    text: "Brushes, combs and tools are cleaned between clients, and towels are fresh for each visit.",
  },
  {
    title: "An experienced team",
    text: "The people working on your hair, skin and makeup do this every day and take their time over it.",
  },
  {
    title: "A comfortable space",
    text: "A calm, private studio where you can sit back, ask questions and not feel rushed.",
  },
  {
    title: "Fair, clear pricing",
    text: "We tell you the price before we start, so there are no surprises at the end.",
  },
];

export function AboutPreview() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid items-center gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="relative mx-auto w-full max-w-sm pb-10 pr-8 md:max-w-none">
          <img
            src={aboutPhoto.url}
            alt="Hands applying a skin care product beside a small table"
            loading="lazy"
            decoding="async"
            width={1400}
            height={2100}
            className="aspect-[4/5] w-full rounded-md object-cover"
          />
          <img
            src={makeupPhoto.url}
            alt="Makeup brushes and powders on a cream surface"
            loading="lazy"
            decoding="async"
            width={1400}
            height={933}
            className="absolute bottom-0 right-0 aspect-[4/3] w-1/2 rounded-md border-[6px] border-background object-cover"
          />
        </div>

        <div>
          <SectionHeading eyebrow="About" title="A small studio that takes its time" />
          <div className="mt-6 space-y-4 text-foreground/85">
            <p>
              ZB Beauty Studio is a neighbourhood salon in New Aziz Market on Chan Peer Road. People
              come to us for a haircut before Eid, makeup for a family wedding, or simply an hour
              to look after their skin.
            </p>
            <p>
              We listen first. You tell us what you like and what you do not, and we work from
              there. If something will not suit you, we will say so honestly and suggest what will.
            </p>
            <p className="text-sm text-muted-foreground">
              The full story of the studio and the team will be added here soon.
            </p>
          </div>
          <div className="mt-7">
            <ViewAllLink to="/about">Read more</ViewAllLink>
          </div>
        </div>
      </div>

      <div className="mt-20 border-t border-border pt-14 md:mt-28">
        <h2 className="max-w-md text-[2.1rem] sm:text-5xl">Why people come back</h2>
        <ol className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <li key={reason.title}>
              <Reveal className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                <span aria-hidden="true" className="font-serif text-4xl leading-none text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl">{reason.title}</h3>
                  <p className="mt-2 text-foreground/80">{reason.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
