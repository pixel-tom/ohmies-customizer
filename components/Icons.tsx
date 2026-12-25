import type { Category } from "../utils/traits";

// Small pixel icons use the same hard edges as the original artwork.
const categories = {
  Type: <>
    <path d="M4 2h2v2h2v2h4V4h2V2h2v6h2v7h-2v2H4v-2H2V8h2z"/>
    <path fill="#eb9742" d="M5 5h1v1h1v1h6V6h1V5h1v4h2v5H3V9h2z"/>
    <path fill="#ffe2aa" d="M5 12h2v-2h8v1h2v4h-2v1H5z"/>
    <path d="M7 9h2v2H7zm7 0h2v2h-2zm-4 3h4v1h-1v1h2v1H9v-1h2v-1h-1z"/>
  </>,
  Hats: <>
    <path d="M2 8h2V6h2V4h3V3h3v1h2v2h2v5h2v1h1v3H1V8z"/>
    <path fill="#e85451" d="M3 8h2V6h2V5h6v2h1v4H3z"/>
    <path fill="#8f3446" d="M3 9h3V7h1v4H3zm6 3h8v1H9z"/>
    <path fill="#fff1cf" d="M10 7h2v2h-2z"/>
  </>,
  Clothes: <>
    <path d="M5 3h3v2h4V3h3v2h2v2h2v5h-4v6H5v-6H1V7h2V5h2z"/>
    <path fill="#68b991" d="M6 5h1v1h1v1h4V6h1V5h1v1h2v2h1v2h-3v6H6v-6H3V8h1V6h2z"/>
    <path fill="#368072" d="M6 9h1v6h7v1H6zm6 0h2v2h-2z"/>
  </>,
  Eyes: <>
    <path d="M1 7h7v1h4V7h7v4h-1v2h-1v1h-5v-1h-1v-3H9v3H8v1H3v-1H2v-2H1z"/>
    <path fill="#555b83" d="M3 9h4v3H4v-1H3zm10 0h4v2h-1v1h-3z"/>
    <path fill="#c6ecff" d="M4 9h1v1H4zm10 0h1v1h-1z"/>
  </>,
  Mouth: <>
    <path d="M1 9h2V7h2V6h3v1h4V6h3v1h2v2h2v2h-2v2h-2v2H5v-2H3v-2H1z"/>
    <path fill="#f2667e" d="M4 9h2V8h2v1h4V8h2v1h2v1H4zm1 2h10v1h-2v1H7v-1H5z"/>
    <path fill="white" d="M7 10h6v1H7z"/>
  </>,
  Special: <>
    <path d="M7 2h3v4h2v2h3v3h-3v2h-2v4H7v-4H5v-2H2V8h3V6h2zm8 0h2v2h2v1h-2v2h-2V5h-2V4h2zm-1 11h2v2h2v1h-2v2h-2v-2h-2v-1h2z"/>
    <path fill="#ffc344" d="M8 5h1v2h2v2h2v1h-2v2H9v2H8v-2H6v-2H4V9h2V7h2z"/>
  </>,
  Vr: <>
    <path d="M3 5h14v2h2v7h-2v1h-5v-2H8v2H3v-1H1V7h2z"/>
    <path fill="#7361cb" d="M3 8h14v5h-4v-2H7v2H3z"/>
    <path fill="#c6a8fa" d="M4 7h12v3H4z"/>
    <path fill="white" d="M5 8h2v1H5zm3 0h1v1H8z"/>
  </>,
  Background: <>
    <path d="M2 3h16v14H2z"/>
    <path fill="#84cef5" d="M3 5h14v10H3z"/>
    <path fill="#ffe074" d="M12 6h3v3h-3z"/>
    <path fill="#398567" d="M3 12h2v-2h2V8h2v2h2v2h2v3H3z"/>
    <path fill="#90c75f" d="M9 14h2v-2h2v-2h2v2h2v3H9z"/>
  </>,
};

export function CategoryIcon({ category }: { category: Category }) {
  return <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" shapeRendering="crispEdges">
    {categories[category]}
  </svg>;
}

const paths = {
  undo: "M9 5 4 10l5 5M4 10h10a6 6 0 0 1 6 6v2",
  redo: "m15 5 5 5-5 5m5-5H10a6 6 0 0 0-6 6v2",
  reset: "M3 5v6h6M3.5 11a8.5 8.5 0 1 1 2 7",
  left: "m15 6-6 6 6 6",
  right: "m9 6 6 6-6 6",
  check: "m5 12 5 5L20 7",
  none: "M4.9 4.9a10 10 0 1 0 14.2 14.2A10 10 0 1 0 4.9 4.9L19.1 19.1",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  dice: "M5 3h14l2 2v14l-2 2H5l-2-2V5zM8 8h.1M16 8h.1M12 12h.1M8 16h.1M16 16h.1",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true"
    stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>;
}
