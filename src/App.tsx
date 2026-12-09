import { LangProvider, useLang } from "./lib/lang";
import { tools } from "./data/tools";
import { ui } from "./data/ui";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedTool from "./components/FeaturedTool";
import ToolCard from "./components/ToolCard";
import Footer from "./components/Footer";

function Page() {
  const { lang } = useLang();
  const featured = tools.filter((t) => t.featured);
  const live = tools.filter((t) => !t.featured && t.status === "live");
  const coming = tools.filter((t) => !t.featured && t.status !== "live");

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6">
        <Hero />
        {featured.length > 0 && (
          <div className="grid gap-6">
            {featured.map((t, i) => (
              <FeaturedTool key={t.id} tool={t} flip={i % 2 === 1} />
            ))}
          </div>
        )}

        {[
          { list: live, heading: ui.alsoLive.heading },
          { list: coming, heading: ui.coming.heading },
        ].map(({ list, heading }) =>
          list.length > 0 ? (
            <section key={heading.en}>
              <h2 className="mt-12 mb-3 font-mono text-[11px] uppercase tracking-[0.13em] font-medium text-slate-500">
                {heading[lang]}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {list.map((t) => (
                  <ToolCard key={t.id} tool={t} />
                ))}
              </div>
            </section>
          ) : null,
        )}

        <Footer />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
