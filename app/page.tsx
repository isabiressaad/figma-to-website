import { ElevationProfile } from "@/components/ElevationProfile";
import { RequestForm } from "@/components/RequestForm";
import { TREKS } from "@/lib/treks";

const DAY = [
  { time: "6:30", title: "Breakfast", text: "Msemen, honey and coffee while the mule team packs camp." },
  { time: "7:30", title: "Walk while it's cool", text: "The steepest part of the day comes first, at your group's pace." },
  { time: "12:30", title: "Lunch in the shade", text: "Salads and bread prepared by the cook, then a long rest." },
  { time: "15:30", title: "Reach the night stop", text: "A refuge, a village guesthouse or tents already pitched." },
  { time: "19:30", title: "Tagine and stories", text: "Dinner together, and tomorrow's route on the guide's map." },
];

const PRACTICAL = [
  { term: "Best months", detail: "April to June and September to November. Toubkal in winter needs crampons and an extra day." },
  { term: "Group size", detail: "2 to 12 walkers, one local guide for every six." },
  { term: "Included", detail: "Guide, mules and muleteer, cook, all meals on the trail, nights in refuges or guesthouses, transfer from Marrakech." },
  { term: "Not included", detail: "Flights, travel insurance, tips, drinks in Marrakech." },
  { term: "Fitness", detail: "You walk 5 to 8 hours a day. If you can climb 1,000 m in a morning at home, you're ready." },
];

const levelColor = { Moderate: "bg-ridge", Demanding: "bg-ochre-soft", Hard: "bg-ochre" } as const;

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-snow focus:px-4 focus:py-2">
        Skip to content
      </a>

      <header className="mx-auto flex max-w-page items-center justify-between gap-6 px-5 py-5 sm:px-8">
        <a href="#" className="font-display text-2xl font-extrabold condensed tracking-tight">Atlas Trails</a>
        <nav aria-label="Main" className="hidden gap-8 text-[15px] md:flex">
          <a href="#treks" className="hover:text-ochre">Treks</a>
          <a href="#day" className="hover:text-ochre">A day on the trail</a>
          <a href="#practical" className="hover:text-ochre">Practical</a>
        </nav>
        <a href="#request" className="btn-primary h-11 px-5 text-sm">Request dates</a>
      </header>

      <main id="main">
        <section className="mx-auto max-w-page px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
          <h1 className="max-w-[17ch] font-display text-[3.4rem] font-extrabold leading-[0.92] tracking-[-0.01em] condensed sm:text-[5rem] lg:text-[6.25rem]">
            Walk the High Atlas with the people who live there
          </h1>
          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-12">
            <p className="max-w-[46ch] text-lg leading-relaxed text-shale">
              Small-group treks led by Amazigh guides from Imlil and Aït Bouguemez. Mules carry the bags, families host the nights, you walk.
            </p>
            <div className="flex shrink-0 gap-3">
              <a href="#request" className="btn-primary">Request dates</a>
              <a href="#treks" className="btn-quiet">See the treks</a>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="mb-6 text-[15px] text-shale">
              <span className="font-semibold text-juniper-deep">Toubkal summit in 3 days.</span> Select a point on the route.
            </h2>
            <ElevationProfile />
          </div>
        </section>

        <section id="treks" className="bg-snow">
          <div className="mx-auto max-w-page px-5 py-20 sm:px-8">
            <h2 className="font-display text-4xl font-extrabold condensed sm:text-5xl">Four treks, from two days to six</h2>
            <ul className="mt-10 divide-y divide-ridge border-y border-ridge">
              {TREKS.map((t) => (
                <li key={t.id} className="grid gap-4 py-7 md:grid-cols-[1.6fr_repeat(3,0.6fr)_0.8fr] md:items-center md:gap-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold condensed">{t.name}</h3>
                    <p className="text-sm text-shale">{t.region}</p>
                    <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed">{t.summary}</p>
                  </div>
                  <dl className="contents text-[15px]">
                    <div className="flex gap-2 md:block">
                      <dt className="text-shale md:text-sm">Days</dt>
                      <dd className="font-semibold tabular-nums md:text-lg">{t.days}</dd>
                    </div>
                    <div className="flex gap-2 md:block">
                      <dt className="text-shale md:text-sm">Highest point</dt>
                      <dd className="font-semibold tabular-nums md:text-lg">{t.maxAltitude.toLocaleString("en-US")} m</dd>
                    </div>
                    <div className="flex items-center gap-2 md:block">
                      <dt className="text-shale md:text-sm">Level</dt>
                      <dd className="font-semibold md:text-lg">
                        <span className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${levelColor[t.level]}`} aria-hidden="true" />
                        {t.level}
                      </dd>
                    </div>
                  </dl>
                  <div className="flex items-center justify-between gap-4 md:block md:text-right">
                    <p className="text-[15px]"><span className="text-shale">from </span><span className="font-display text-2xl font-bold tabular-nums">€{t.priceEur}</span></p>
                    <a href="#request" className="text-[15px] font-semibold text-juniper underline decoration-ochre decoration-2 underline-offset-4 hover:text-ochre">
                      Request dates
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-shale">Prices per person for a group of four, everything on the trail included.</p>
          </div>
        </section>

        <section id="day" className="mx-auto max-w-page px-5 py-20 sm:px-8">
          <h2 className="font-display text-4xl font-extrabold condensed sm:text-5xl">A day on the trail</h2>
          <p className="mt-4 max-w-[52ch] text-lg text-shale">Every trek follows the same rhythm, set by the light and the mules.</p>
          <div className="relative mt-12">
          <div aria-hidden="true" className="absolute left-[0.4rem] top-2 h-[calc(100%-1rem)] w-px bg-ridge md:left-0 md:top-[0.4rem] md:h-px md:w-full" />
          <ol className="relative grid gap-8 md:grid-cols-5 md:gap-6">
            {DAY.map((d) => (
              <li key={d.time} className="relative pl-8 md:pl-0 md:pt-8">
                <span aria-hidden="true" className="absolute left-0 top-1 h-3.5 w-3.5 rounded-full border-2 border-limestone bg-ochre md:top-0" />
                <p className="font-display text-3xl font-bold tabular-nums condensed text-ochre">{d.time}</p>
                <h3 className="mt-1 font-semibold">{d.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-shale">{d.text}</p>
              </li>
            ))}
          </ol>
          </div>
        </section>

        <section id="practical" className="border-t border-ridge">
          <div className="mx-auto grid max-w-page gap-10 px-5 py-20 sm:px-8 md:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-4xl font-extrabold condensed sm:text-5xl">Before you book</h2>
            <dl className="divide-y divide-ridge">
              {PRACTICAL.map((p) => (
                <div key={p.term} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-semibold">{p.term}</dt>
                  <dd className="max-w-[60ch] leading-relaxed text-shale">{p.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="request" className="bg-juniper text-limestone">
          <div className="mx-auto grid max-w-page gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <h2 className="font-display text-4xl font-extrabold condensed text-snow sm:text-5xl">Tell us when you want to walk</h2>
              <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-limestone/80">
                Send your month and group size. Hassan, our lead guide, replies with available dates and the trek that suits you.
              </p>
            </div>
            <RequestForm />
          </div>
        </section>
      </main>

      <footer className="bg-juniper-deep text-limestone/70">
        <div className="mx-auto flex max-w-page flex-col gap-2 px-5 py-8 text-sm sm:flex-row sm:justify-between sm:px-8">
          <p><span className="font-display text-base font-bold condensed text-limestone">Atlas Trails</span>, Imlil, Morocco</p>
          <p>Demo website designed and built by Sabir Essaad. Atlas Trails is a fictional company.</p>
        </div>
      </footer>
    </>
  );
}
