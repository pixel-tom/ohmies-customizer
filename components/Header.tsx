import Image from "next/image";

export default function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <Image src="/ohmies-logo.png" width={54} height={46} alt="" unoptimized priority />
        Build a Doge
      </div>
      <nav aria-label="The Doge Capital">
        <a href="https://x.com/thedogecapital" target="_blank" rel="noopener noreferrer" aria-label="The Doge Capital on X">
          <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.9 2H22l-7.5 8.6L23.3 22h-6.9l-5.5-7.2L4.6 22H1.4l8-9.1L1 2h7.1l5 6.6zm-1.1 18h1.9L7 3.9H5z"/>
          </svg>
        </a>
        <a href="https://discord.gg/nuNYvKwy" target="_blank" rel="noopener noreferrer" aria-label="Join Discord">
          <Image src="/discord.png" width={29} height={29} alt="" unoptimized />
        </a>
      </nav>
    </header>
  );
}
