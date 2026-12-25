import Head from "next/head";
import { useEffect, useReducer } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import OhmiePreview from "../components/OhmiePreview";
import OhmieTraitSelector from "../components/OhmieTraitSelector";
import { initialHistory, randomLook, updateHistory } from "../utils/traits";
import atlas from "../assets/traits.webp";

export default function Home() {
  const [history, dispatch] = useReducer(updateHistory, initialHistory);
  const look = history.present;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.key.toLowerCase() !== "z") return;
      event.preventDefault();
      dispatch(event.shiftKey ? "redo" : "undo");
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="studio" style={{ backgroundColor: look.Background.color }}>
      <Head>
        <title>Ohmies Customizer · The Doge Capital</title>
        <meta name="description" content="Pick your favorite Ohmie, mix and match pixel art traits, and save a full-resolution PNG." />
        <link rel="preload" href={atlas.src} as="image" />
      </Head>
      <div className="sky" aria-hidden="true">
        <i className="cloud" /><i className="cloud" /><i className="cloud" />
      </div>
      <Header />
      <main className="workbench">
        <OhmiePreview look={look} onRandomize={() => dispatch(randomLook())} />
        <OhmieTraitSelector history={history} onChange={dispatch} />
      </main>
      <Footer />
    </div>
  );
}
