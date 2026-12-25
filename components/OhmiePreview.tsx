import { useRef, useState } from "react";
import { layers, type Look } from "../utils/traits";
import { renderPng, savePng } from "../utils/export";
import { Icon } from "./Icons";
import Layer from "./Layer";

interface Props {
  look: Look;
  onRandomize: () => void;
}

export default function OhmiePreview({ look, onRandomize }: Props) {
  const portrait = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const description = layers
    .filter(key => look[key].name !== "None")
    .map(key => key + ": " + look[key].name).join(", ");

  function surprise() {
    onRandomize();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      portrait.current?.animate?.(
        [{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }],
        { duration: 190, easing: "ease-out" }
      );
    }
  }

  async function download() {
    setSaving(true);
    setFailed(false);
    try {
      await savePng(await renderPng(look));
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section aria-label="Your Ohmie" className="preview">
      <div className="sparkles" aria-hidden="true"><i /><i /><i /></div>
      <div ref={portrait} data-preview role="img" aria-label={description} className="portrait">
        {layers.map(key => key !== "Background" && <Layer part={look[key]} key={key} />)}
      </div>
      <div className="actions">
        <button className="action" onClick={surprise}>
          <Icon name="dice" /> Surprise
        </button>
        <button className="action primary" disabled={saving} onClick={download}>
          <Icon name="download" /> {saving ? "Saving…" : "Download"}
        </button>
      </div>
      {failed && <p role="alert">Couldn’t save the PNG. Check your connection and try again.</p>}
    </section>
  );
}
