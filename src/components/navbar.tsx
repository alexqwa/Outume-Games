"use client";
import Link from "next/link";

const data = [
  { url: "/", title: "Início" },
  { url: "/games", title: "Jogos" },
  { url: "/about", title: "Sobre" },
  { url: "/help", title: "Ajuda" },
];

export function Navbar() {
  return (
    <nav className="fixed top-6 w-[85%] left-1/2 z-50 -translate-x-1/2 max-w-7xl">
      <div className="bg-background/20 border border-border rounded-full backdrop-blur-lg px-8 h-16 items-center justify-between flex">
        <Link href="/" className="text-foreground text-base font-bold">
          Outume Games
        </Link>
        <div className="space-x-6">
          {data.map((item, index) => (
            <Link
              key={index}
              href={item.url}
              className="text-sm text-muted-foreground hover:text-foreground transition-all"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
