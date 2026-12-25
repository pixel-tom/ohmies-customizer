export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <svg className="cloud west" viewBox="0 0 48 16" shapeRendering="crispEdges" focusable="false">
        <path fill="#fff" d="M1 12v-2h4V8h3V6h5v1h2V4h2V2h3V1h7v1h3v2h2v3h2V6h5v2h2v2h4v2h-3v1H5v-1z" />
        <path fill="#eee" d="M1 12v-2h4V9h3v1h4V9h2V8h2V6h2V5h4v1h-3v2h-2v2h4v1h6v-1h3V8h2V7h2V6h5v2h2v2h4v2h-3v1H5v-1z" />
        <path fill="#d4d4d4" d="M5 12h6v-1h5v1h14v-1h3V9h3V8h3v1h-2v2h-2v1h7v1H5z" />
        <path fill="#fff" d="M0 14h8v1H0zm11 0h4v1h-4zm28-4h2v1h-2zm3 4h6v1h-6z" />
      </svg>
      <svg className="cloud east" viewBox="0 0 48 16" shapeRendering="crispEdges" focusable="false">
        <path fill="#fff" d="M3 12v-2h4V7h3V5h6V3h3V1h8v2h3v3h4V5h5v2h3v3h3v3H6v-1z" />
        <path fill="#eee" d="M3 10h4V8h4v2h5V8h2V6h4V5h4v2h-3v2h-2v2h8V9h3V7h6v2h4v1h3v3H6v-1H3z" />
        <path fill="#d4d4d4" d="M6 12h6v-1h4v1h15v-2h4V9h3v2h-3v1h10v1H6z" />
        <path fill="#fff" d="M1 14h6v1H1zm24 0h11v1H25z" />
      </svg>
    </div>
  );
}
