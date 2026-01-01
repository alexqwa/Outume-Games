import { HatGlasses } from "lucide-react";

export default function Privacy() {
  return (
    <div className="container px-6 pt-32 pb-16">
      <div className="items-left mx-auto flex max-w-3xl flex-col justify-center">
        <div
          data-aos="fade-down"
          className="border-foreground/5 bg-background text-muted-foreground mx-auto mb-10 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm"
        >
          <HatGlasses size={16} className="text-foreground" />
          Políticas de privacidade
        </div>
        <h1
          data-aos="fade-up"
          data-aos-delay="200"
          className="text-foreground mb-10 text-center text-4xl leading-14 font-bold md:text-5xl"
        >
          Políticas de Privacidade
        </h1>
        <div data-aos="fade-up" data-aos-delay="400" className="space-y-4">
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            A Outume Games valoriza sua privacidade. Esta política explica como
            tratamos suas informações pessoais em conformidade com leis
            aplicáveis, como a LGPD no Brasil (se aplicável). Não vendemos suas
            informações pessoais a terceiros.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              1. Informações que Coletamos
            </strong>
            <br />
            Coletamos informações para gerar escalas de trabalho, melhorar
            nossos serviços e cumprir obrigações legais. Tipos de dados
            coletados incluem:
            <br />
            <br />- Informações fornecidas por você: Nome, endereço de e-mail,
            dados de escalas (como horários, turnos, preferências), número de
            telefone.
            <br />- Informações coletadas automaticamente: Endereço IP, tipo de
            dispositivo, uso do app, tempo de sessão (via ferramentas
            analíticas).
            <br />- Informações de terceiros: Dados de provedores de serviços
            para geração de escalas, ou plataformas de pagamento para
            assinaturas.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              2. Como Usamos Suas Informações
            </strong>
            <br />- Gerar e fornecer escalas de trabalho personalizadas.
            <br />- Comunicar sobre escalas, atualizações e promoções (com seu
            consentimento).
            <br />- Melhorar nosso app e serviços.
            <br />- Cumprir obrigações legais, como relatórios ou disputas.
            <br />- Prevenir fraudes e garantir segurança.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              3. Compartilhamento de Informações
            </strong>
            <br />
            Não vendemos ou alugamos suas informações pessoais. Podemos
            compartilhá-las com:
            <br />
            <br />- Provedores de serviços: Para processar geração de escalas,
            como ferramentas de nuvem ou algoritmos.
            <br />- Provedores de serviços: Como gateways de pagamento, empresas
            de análise ou ferramentas de automação (sob contratos de
            confidencialidade).
            <br />- Autoridades legais: Quando exigido por lei, para cumprir
            ordens judiciais ou investigar atividades ilegais.
            <br />- Parceiros de marketing: Apenas com seu consentimento
            explícito para comunicações promocionais.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              4. Cookies e Tecnologias Similares
            </strong>
            <br />
            Usamos tecnologias similares para melhorar sua experiência:
            <br />
            <br />- Tecnologias essenciais: Para navegação e segurança do app.
            <br />- Tecnologias analíticas: Para rastrear uso do app.
            <br />- Tecnologias de marketing: Para anúncios personalizados (com
            seu consentimento).
            <br />
            *Obs: Você pode gerenciar essas tecnologias nas configurações do seu
            dispositivo. Desabilitar pode afetar a funcionalidade do app.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              5. Segurança das Informações
            </strong>
            <br />
            Implementamos medidas de segurança, como criptografia, para proteger
            suas informações contra acesso não autorizado. No entanto, nenhum
            método de transmissão online é 100% seguro. Você é responsável por
            manter suas credenciais seguras.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              6. Seus Direitos
            </strong>
            <br />
            Dependendo da legislação aplicável LGPD, você tem direitos como:
            <br />
            <br />- Acesso às suas informações pessoais.
            <br />- Correção de dados incorretos.
            <br />- Exclusão de dados (sujeito a obrigações legais).
            <br />- Oposição ao processamento para marketing.
            <br />
            Para exercer esses direitos, entre em contato conosco via e-mail
            [support@outumegames.com.br]
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              7. Retenção de Dados
            </strong>
            <br />
            Retemos suas informações pelo tempo necessário para os fins
            descritos, ou conforme exigido por lei. Dados não necessários são
            excluídos de forma segura.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              8. Transferências Internacionais
            </strong>
            <br />
            Seus dados podem ser transferidos para servidores fora do seu país.
            Garantimos proteções adequadas, como cláusulas contratuais padrão.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              9. Alterações a Esta Política
            </strong>
            <br />
            Podemos atualizar esta política a qualquer momento. Notificaremos
            mudanças via app ou e-mail. O uso contínuo do app implica aceitação
            das atualizações.
          </p>
          <p className="text-muted-foreground text-justify text-sm leading-relaxed">
            <strong className="text-base leading-relaxed md:text-lg lg:text-xl">
              10. Contato
            </strong>
            <br />
            Para dúvidas sobre privacidade, entre em contato via e-mail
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
