"use client";
import Link from "next/link";

const data = {
  platform: [
    {
      title: "Página Principal",
      url: "/",
    },
    {
      title: "Catálogo",
      url: "/games",
    },
  ],
  about: [
    {
      title: "A Outume Games",
      url: "/about",
    },
    {
      title: "Termos de Uso",
      url: "/terms",
    },
    {
      title: "Políticas de Privacidade",
      url: "/privacy",
    },
  ],
  helpcenter: [
    {
      title: "Comunidade",
      url: "/",
    },
    {
      title: "Central de Ajuda",
      url: "/support",
    },
  ],
};
1;
export function Footer() {
  return (
    <footer className="bg-background border-border/50 border-t py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-8 md:flex md:items-start md:justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-foreground text-xl font-bold">
                Outume Games
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm md:max-w-99">
              Outume Games - Apps e Jogos de qualiadade em um só lugar.
            </p>
            <div>
              <p className="text-muted-foreground text-sm">
                &copy; Outume Games 2025
              </p>
              <p className="text-muted-foreground text-sm">
                Todos os direitos reservados
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div className="space-y-6">
              <h3 className="text-foreground text-xl font-bold">Plataforma</h3>
              <div className="flex flex-col space-y-3">
                {data.platform.map((item) => (
                  <Link
                    key={item.url}
                    href={item.url}
                    className="hover:text-foreground after:bg-foreground text-muted-foreground relative w-fit text-sm transition-all after:absolute after:right-0 after:-bottom-1.5 after:h-0.5 after:w-0 after:transition-all hover:after:left-0 hover:after:w-full"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-foreground text-xl font-bold">Sobre</h3>
              <div className="flex flex-col space-y-3">
                {data.about.map((item) => (
                  <Link
                    key={item.url}
                    href={item.url}
                    className="hover:text-foreground after:bg-foreground text-muted-foreground relative w-fit text-sm transition-all after:absolute after:right-0 after:-bottom-1.5 after:h-0.5 after:w-0 after:transition-all hover:after:left-0 hover:after:w-full"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-foreground mb-6 text-xl font-bold">
                Dúvidas
              </h3>
              <div className="flex flex-col space-y-3">
                {data.helpcenter.map((item) => (
                  <Link
                    key={item.url}
                    href={item.url}
                    className="hover:text-foreground after:bg-foreground text-muted-foreground relative w-fit text-sm transition-all after:absolute after:right-0 after:-bottom-1.5 after:h-0.5 after:w-0 after:transition-all hover:after:left-0 hover:after:w-full"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
