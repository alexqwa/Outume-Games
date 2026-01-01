import { Handshake } from "lucide-react";

export default function Terms() {
  return (
    <div className="container px-6 pt-32 pb-16">
      <div className="items-left mx-auto flex max-w-3xl flex-col justify-center">
        <div
          data-aos="fade-down"
          className="border-foreground/5 bg-background text-muted-foreground mx-auto mb-10 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm"
        >
          <Handshake size={16} className="text-foreground" />
          Termos de uso
        </div>
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-foreground mb-10 text-center text-4xl leading-14 font-bold md:text-5xl"
        >
          Termos de Uso
        </h1>
        <div data-aos="fade-up" data-aos-delay="400" className="space-y-4">
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            Bem-vindo ao app de geração de escalas de trabalho da Outume Games.
            Estes Termos de Uso (&quot;Termos&quot;) regem o acesso e uso do
            nosso app, produtos e serviços. Ao acessar ou usar nosso app, você
            concorda em cumprir estes Termos. Se você não concordar, não use
            nosso app.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              1. Definições
            </strong>
            <br />- &quot;Nós/App&quot;: Refere-se à Outume Games e ao app de
            geração de escalas de trabalho.
            <br />- &quot;Você/Usuário&quot;: Qualquer pessoa que acesse ou use
            nosso app.
            <br />- &quot;Escalas&quot;: Planos de trabalho gerados pelo app,
            incluindo horários e turnos.
            <br />- &quot;Geração de Escalas&quot;: Processo automatizado de
            criação de escalas baseado em dados fornecidos.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              2. Uso do App
            </strong>
            <br />- Você deve ter pelo menos 18 anos ou idade legal para
            contratos em sua jurisdição.
            <br />- É proibido usar o app para fins ilegais, fraudulentos ou
            prejudiciais.
            <br />- Não copie, modifique ou distribua conteúdo do app sem
            permissão.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              3. Cadastro e Conta
            </strong>
            <br />- Você deve ter pelo menos 18 anos ou idade legal para
            contratos em sua jurisdição.
            <br />- É proibido usar o app para fins ilegais, fraudulentos ou
            prejudiciais.
            <br />- Não copie, modifique ou distribua conteúdo do app sem
            permissão.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              4. Geração de Escalas
            </strong>
            <br />- Escalas são geradas com base em dados fornecidos; tempos de
            processamento são aproximados e podem variar devido a fatores
            externos.
            <br />- Não somos responsáveis por erros ou imprecisões nas escalas
            geradas.
            <br />- Custos associados são calculados conforme o plano escolhido.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              5. Propriedade Intelectual
            </strong>
            <br />- Todo conteúdo do app (logos, textos, algoritmos) é nossa
            propriedade ou licenciada.
            <br />- Você não pode usar nosso conteúdo sem permissão escrita.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              6. Limitação de Responsabilidade
            </strong>
            <br />- Não garantimos que o app esteja sempre disponível ou livre
            de erros.
            <br />- Nossa responsabilidade por danos é limitada ao valor pago
            pelo serviço.
            <br />- Não somos responsáveis por ações de terceiros integrados.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              7. Privacidade
            </strong>
            <br />- Coletamos dados conforme nossa Política de Privacidade,
            disponível no app.
            <br />- Usamos dados para gerar escalas e melhorar serviços.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              8. Modificações aos Termos
            </strong>
            <br />- Podemos atualizar estes Termos a qualquer momento;
            notificaremos via app ou e-mail.
            <br />- O uso contínuo implica aceitação das mudanças.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              9. Lei Aplicável e Jurisdição
            </strong>
            <br />- Estes Termos são regidos pelas leis do Brasil.
            <br />- Disputas serão resolvidas nos tribunais de Brasília ou
            Gurupi-TO.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              10. Contato
            </strong>
            <br />- Para dúvidas, entre em contato via e-mail
            [support@outumegames.com.br]
          </p>
        </div>
        <div
          data-aos="fade-right"
          data-aos-delay="0"
          className="mt-14 border-l-[3px] border-green-500 pl-6 md:pl-10"
        >
          <h2 className="text-foreground text-2xl leading-10 font-bold md:text-3xl">
            Bem-vindo á Outume Games
          </h2>
          <span className="text-muted-foreground text-sm md:text-base">
            Ultima atualização: 01/01/2025
          </span>
        </div>
      </div>
    </div>
  );
}
