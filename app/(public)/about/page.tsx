import { BookMarked } from "lucide-react";

export default function About() {
  return (
    <>
      <section className="container px-6 pt-32 pb-16">
        <div className="mx-auto mb-12 flex max-w-5xl flex-col items-center justify-center">
          <div
            data-aos="fade-down"
            className="border-foreground/5 bg-background text-muted-foreground mx-auto mb-10 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm"
          >
            <BookMarked size={16} className="text-foreground" />
            Sobre nossa história
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-foreground after:bg-foreground after:2 relative mb-10 inline-block text-5xl font-extrabold after:absolute after:inset-0 after:top-1/2 after:h-3 after:blur-2xl md:text-6xl lg:text-7xl xl:text-8xl"
          >
            Outume Games
          </h1>
          <div data-aos="fade-up" data-aos-delay="400" className="space-y-3">
            <p className="text-muted-foreground max-w-3xl text-justify text-sm leading-relaxed">
              Bem-vindo à Outume Games, sua parceira definitiva na otimização de
              processos do dia a dia! Somos uma empresa inovadora dedicada a
              desenvolver aplicativos intuitivos e performáticos que simplificam
              tarefas cotidianas, tornando a vida mais eficiente e produtiva.
            </p>
            <p className="text-muted-foreground max-w-3xl text-justify text-sm leading-relaxed">
              Com uma gama de soluções digitais que abrangem desde geração de
              escalas de trabalho até ferramentas de gestão pessoal e
              empresarial, conectamos usuários a tecnologias avançadas que
              automatizam rotinas e reduzem esforços manuais.
            </p>
            <p className="text-muted-foreground max-w-3xl text-justify text-sm leading-relaxed">
              Nossa missão é transformar a maneira como as pessoas e empresas
              lidam com seus desafios diários, proporcionando experiências de
              usuário fluidas, confiáveis e acessíveis. Na Outume Games, você
              encontra inovação constante, suporte dedicado e recursos que
              elevam o desempenho.
            </p>
            <p className="text-muted-foreground max-w-3xl text-justify text-sm leading-relaxed">
              Junte-se a nós e otimize seu dia a dia com soluções que fazem a
              diferença - porque na era digital, a eficiência é o novo sucesso!
              Explore agora e descubra o futuro da produtividade.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
