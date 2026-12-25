import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { characterParts } from "../data";
import type { CharacterPart } from "../types";
import { initialLook, type Category, type History, type Look } from "../utils/traits";
import { CategoryIcon, Icon } from "./Icons";
import Layer from "./Layer";

const tabs: Category[] = ["Type", "Hats", "Clothes", "Eyes", "Mouth", "Special", "Vr", "Background"];
const label = (key: Category) => key === "Vr" ? "VR" : key;

interface Props {
  history: History;
  onChange: (action: Look | "undo" | "redo") => void;
}

function Thumbnail({ category, part }: { category: Category; part: CharacterPart }) {
  if (part.name === "None") return <Icon name="none" />;
  return (
    <span className={`thumbnail ${category}`} style={{ backgroundColor: part.color }}>
      {category !== "Background" && category !== "Type" && (
        <span className="model"><Layer part={initialLook.Type} /></span>
      )}
      {category !== "Background" && <Layer part={part} />}
    </span>
  );
}

export default function OhmieTraitSelector({ history, onChange }: Props) {
  const [category, setCategory] = useState<Category>("Type");
  const grid = useRef<HTMLDivElement>(null);
  const look = history.present;
  const parts = characterParts[category];
  const current = parts.indexOf(look[category]);

  // Reveal shuffled or restored selections without scrolling the whole page.
  useEffect(() => {
    const list = grid.current!;
    const tile = list.children[current] as HTMLElement;
    if (tile.offsetTop < list.scrollTop) list.scrollTop = tile.offsetTop;
    else if (tile.offsetTop + tile.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = tile.offsetTop + tile.offsetHeight - list.clientHeight;
    }
  }, [category, current]);

  function step(delta: number, focus = false) {
    const index = (current + (delta % parts.length) + parts.length) % parts.length;
    onChange({ ...look, [category]: parts[index] });
    if (focus) (grid.current!.children[index] as HTMLElement).focus({ preventScroll: true });
  }

  function navigate(event: KeyboardEvent) {
    const verticalStep = parts.length <= 5 ? 1 : 5;
    const moves: Record<string, number> = {
      ArrowLeft: -1, ArrowRight: 1, ArrowUp: -verticalStep, ArrowDown: verticalStep,
      Home: -current, End: parts.length - current - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      step(moves[event.key], true);
    }
  }

  return (
    <section className="picker" aria-label="Customize your Ohmie">
      <div className="toolbar">
        <h1>Customize</h1>
        <button aria-label="Undo" title="Undo" disabled={!history.past.length} onClick={() => onChange("undo")}>
          <Icon name="undo" />
        </button>
        <button aria-label="Redo" title="Redo" disabled={!history.future.length} onClick={() => onChange("redo")}>
          <Icon name="redo" />
        </button>
        <button className="reset" onClick={() => onChange(initialLook)}><Icon name="reset" /> Reset</button>
      </div>
      <div className="categories" role="group" aria-label="Trait categories">
        {tabs.map(key => (
          <button key={key} aria-pressed={category === key} onClick={() => setCategory(key)}
            title={label(key)} aria-label={label(key)}>
            <CategoryIcon category={key} />
            <span>{key === "Background" ? "BG" : label(key)}</span>
          </button>
        ))}
      </div>
      <div className="selection">
        <h2 id="category">{label(category)}{parts.length > 10 &&
          <small>{current + 1} / {parts.length}</small>}
        </h2>
        <div className="stepper">
          <button aria-label={`Previous ${label(category)}`} onClick={() => step(-1)}>
            <Icon name="left" />
          </button>
          <span aria-live="polite">{look[category].name}</span>
          <button aria-label={`Next ${label(category)}`} onClick={() => step(1)}>
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div key={category} ref={grid} className={parts.length > 10 ? "options scrollable" : "options"} role="radiogroup"
        aria-labelledby="category" onKeyDown={navigate}>
        {parts.map((part, index) => (
          <button key={part.id} className="option" role="radio" aria-checked={current === index}
            tabIndex={current === index ? 0 : -1} aria-label={part.name} title={part.name}
            onClick={() => onChange({ ...look, [category]: part })}>
            <Thumbnail part={part} category={category} />
            {current === index && <span className="check"><Icon name="check" /></span>}
          </button>
        ))}
      </div>
    </section>
  );
}
