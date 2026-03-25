import { Logo } from "@/components/logo";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Artattoo",
  description: "Como o Artattoo coleta, usa e protege dados pessoais.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-8 md:px-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex justify-center md:justify-start">
          <Link href="/" className="inline-flex items-center gap-2">
            <Logo />
          </Link>
        </div>

        <Card>
          <CardContent className="space-y-6 p-6 md:p-8">
            <header className="space-y-2">
              <h1 className="text-3xl font-bold">Política de Privacidade</h1>
              <p className="text-sm text-muted-foreground">
                Última atualização: 24 de março de 2026
              </p>
              <p className="text-sm text-muted-foreground">
                Este documento descreve como o Artattoo coleta, utiliza,
                compartilha e protege dados pessoais em conformidade com a
                legislação aplicável, incluindo a LGPD.
              </p>
            </header>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">1. Dados Coletados</h2>
              <p>Podemos coletar os seguintes dados, conforme o uso da plataforma:</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>dados de cadastro: nome, e-mail, telefone, CPF e data de nascimento;</li>
                <li>dados do estúdio: nome, CNPJ, endereço e informações comerciais;</li>
                <li>dados operacionais: clientes, serviços, orçamentos, agendamentos e despesas;</li>
                <li>dados técnicos: logs, identificadores de sessão e informações de dispositivo.</li>
              </ul>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">2. Finalidades do Tratamento</h2>
              <p>Tratamos dados para:</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>viabilizar cadastro, autenticação e uso da conta;</li>
                <li>executar funcionalidades de gestão do estúdio;</li>
                <li>processar assinaturas e cobranças;</li>
                <li>prevenir fraude, incidentes de segurança e uso indevido;</li>
                <li>cumprir obrigações legais e regulatórias;</li>
                <li>melhorar o produto e a experiência do usuário.</li>
              </ul>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">3. Bases Legais</h2>
              <p>
                O tratamento de dados pode ocorrer com base em execução de
                contrato, cumprimento de obrigação legal, legítimo interesse e,
                quando necessário, consentimento do titular.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">4. Pagamentos</h2>
              <p>
                Os pagamentos de assinatura são processados por provedores
                especializados, como Stripe. O Artattoo não armazena número
                completo de cartão de crédito.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">5. Compartilhamento de Dados</h2>
              <p>Podemos compartilhar dados apenas quando necessário com:</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>fornecedores de infraestrutura, autenticação e pagamento;</li>
                <li>prestadores que apoiam operação e segurança da plataforma;</li>
                <li>autoridades públicas, quando exigido por lei.</li>
              </ul>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">6. Retenção e Exclusão</h2>
              <p>
                Mantemos os dados pelo tempo necessário para cumprir as
                finalidades descritas, obrigações legais e prevenção de fraudes.
                Após esse período, os dados podem ser excluídos ou anonimizados.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">7. Segurança da Informação</h2>
              <p>
                Adotamos medidas técnicas e organizacionais razoáveis para
                proteção dos dados, incluindo controle de acesso, monitoramento
                e boas práticas de segurança. Ainda assim, nenhum ambiente é
                totalmente isento de riscos.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">8. Direitos dos Titulares</h2>
              <p>Nos termos da LGPD, você pode solicitar:</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>confirmação da existência de tratamento;</li>
                <li>acesso, correção, anonimização ou exclusão de dados;</li>
                <li>portabilidade, quando aplicável;</li>
                <li>revogação de consentimento, quando essa for a base legal.</li>
              </ul>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">9. Responsabilidade do Usuário</h2>
              <p>
                Usuários que inserem dados de clientes no Artattoo devem garantir
                que possuem base legal adequada para esse tratamento e que agem
                em conformidade com a legislação vigente.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">10. Alterações desta Política</h2>
              <p>
                Esta política pode ser atualizada para refletir mudanças legais,
                técnicas ou operacionais. A versão vigente será sempre publicada
                nesta página.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">11. Contato</h2>
              <p>
                Para dúvidas, solicitações relacionadas à privacidade ou
                exercício de direitos, entre em contato: {" "}
                <a className="text-primary underline" href="mailto:nextasync@gmail.com">
                  nextasync@gmail.com
                </a>
              </p>
              <p className="text-sm text-muted-foreground">
                Consulte também nossos{" "}
                <Link href="/terms" className="text-primary underline">
                  Termos de Uso
                </Link>
                .
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
