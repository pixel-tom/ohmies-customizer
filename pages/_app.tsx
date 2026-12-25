import "@fontsource/jersey-10";
import "@fontsource-variable/dm-sans";
import "../styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
