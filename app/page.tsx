import Link from "next/link";
import { ExternalLink } from "lucide-react";

import logoImg from "@/src/assets/logo.png";
import { AppCard } from "@/src/components/AppCard";
import { Footer } from "@/src/components/Footer";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <main className="min-h-screen px-4 flex flex-col items-center justify-center mx-auto pt-28 pb-16">
        <div className="items-center flex justify-center flex-col space-y-8">
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="font-bold text-muted-foreground text-4xl lg:text-8xl"
          >
            outume
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-center text-muted-foreground text-base lg:text-2xl lg:max-w-3xl"
          >
            <strong className="text-foreground!">
              Junte-se à elite dos apps e jogos.
            </strong>{" "}
            Apps e Jogos profissionais, reconhecidos pela comunidade. Seleção
            exclusiva, feita à mão.
          </p>
          <div
            data-aos="fade-up"
            data-aos-delay="500"
            className="bg-card flex w-full border rounded-3xl lg:w-fit gap-2 border-border p-2"
          >
            <Link
              href="/games"
              className="p-4 lg:px-8 bg-green-500 hover:brightness-110 transition-all flex-1 rounded-2xl flex items-center justify-center"
            >
              <span className="text-sm text-foreground">Ver Jogos</span>
            </Link>
            <Link
              href="/about"
              className="px-4 inline-flex items-center gap-3 transition-all hover:bg-muted py-4 rounded-2xl"
            >
              <span className="text-sm text-foreground">Saiba Mais</span>
              <ExternalLink size={18} color="#fff" />
            </Link>
          </div>
        </div>
        <div className="max-w-4xl w-full gap-4 grid grid-cols-1 lg:grid-cols-3 mt-16">
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="p-6 bg-card rounded-2xl border border-border space-y-2 flex items-center justify-center flex-col"
          >
            <h1 className="text-4xl font-bold text-green-500">2+</h1>
            <span className="text-base text-muted-foreground">
              Apps disponíveis
            </span>
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="p-6 bg-card rounded-2xl border border-border space-y-2 flex items-center justify-center flex-col"
          >
            <h1 className="text-4xl font-bold text-green-500">5.0</h1>
            <span className="text-base text-muted-foreground">Avaliações</span>
          </div>
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="p-6 bg-card rounded-2xl border border-border space-y-2 flex items-center justify-center flex-col"
          >
            <h1 className="text-4xl font-bold text-green-500">24/7</h1>
            <span className="text-base text-muted-foreground">
              Suporte Técnico
            </span>
          </div>
        </div>
      </main>
      <section className="bg-card px-6 py-12 border-t border-border flex items-center justify-center flex-col">
        <div className="space-y-3 text-center mb-10">
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-4xl text-foreground font-bold"
          >
            catálogo
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="text-base text-muted-foreground max-w-2xl"
          >
            Explore nosso catálogo completo de aplicativos e jogos para
            maximizar suas experiências digitais.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 w-full max-w-4xl">
          {Array(4)
            .fill(null)
            .map((_, index) => (
              <div data-aos="fade-up" data-aos-delay={150 * index}>
                <AppCard
                  key={index}
                  title="Escala Fácil"
                  urlApp="https://play.google.com/store/apps/details?id=com.outumegames.escalafacil"
                  urlCover={logoImg.src}
                />
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
