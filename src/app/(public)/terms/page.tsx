import { Logo } from "@/components/logo";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de Uso | Artattoo",
  description: "Termos e condições de uso da plataforma Artattoo",
};

export default function TermsPage() {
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
              <h1 className="text-3xl font-bold">Termos de Uso</h1>
              <p className="text-sm text-muted-foreground">
                Última atualização: 24 de março de 2026
              </p>
              <p className="text-sm text-muted-foreground">
                Estes Termos regulam o uso da plataforma Artattoo por tatuadores
                e estúdios.
              </p>
            </header>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">1. Aceite dos Termos</h2>
              <p>
                Ao criar conta, acessar ou utilizar o Artattoo, você declara que
                leu, compreendeu e concorda com estes Termos. Caso não concorde,
                não utilize a plataforma.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">2. Sobre a Plataforma</h2>
              <p>
                O Artattoo é um sistema de gestão para estúdios, incluindo
                recursos de cadastro de clientes, serviços, orçamentos,
                agendamentos, despesas, relatórios e catálogo público com link
                de compartilhamento.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">3. Cadastro e Acesso</h2>
              <p>
                Você deve fornecer dados verdadeiros, completos e atualizados no
                cadastro. O acesso à conta é pessoal e você é responsável por
                manter a confidencialidade de suas credenciais.
              </p>
              <p>
                Você também é responsável por todas as ações realizadas em sua
                conta.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">4. Uso Permitido</h2>
              <p>
                É permitido utilizar o Artattoo para a gestão do seu estúdio,
                incluindo:
              </p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>cadastro e gestão de clientes e serviços;</li>
                <li>criação e atualização de orçamentos e agendamentos;</li>
                <li>uso de funcionalidades de análise e relatórios;</li>
                <li>compartilhamento de catálogo e formulário público.</li>
              </ul>
              <p>
                É proibido utilizar a plataforma para atividades ilícitas,
                abusivas ou que violem direitos de terceiros.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">5. Dados de Clientes</h2>
              <p>
                Ao inserir dados de clientes no Artattoo, você declara possuir
                base legal para tratamento dessas informações e assume
                responsabilidade por seu uso, armazenamento e eventual
                compartilhamento fora da plataforma.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">
                6. Assinaturas e Cobrança
              </h2>
              <p>
                O Artattoo utiliza a Stripe para processamento de pagamentos.
                Planos pagos seguem cobrança recorrente, conforme valores e
                condições exibidos no momento da contratação.
              </p>
              <p>
                Pode haver período de teste gratuito (quando aplicável). Ao fim
                desse período, a cobrança poderá ser iniciada automaticamente,
                conforme plano ativo.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">
                7. Cancelamento e Encerramento
              </h2>
              <p>
                Você pode solicitar cancelamento da assinatura conforme regras
                do plano contratado. Reservamo-nos o direito de suspender ou
                encerrar contas em caso de violação destes Termos, uso indevido
                ou risco de segurança.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">8. Recursos com IA</h2>
              <p>
                O Artattoo pode disponibilizar recursos assistidos por IA para
                apoiar análises e sugestões. Esses resultados são auxiliares e
                não substituem avaliação profissional, comercial, jurídica,
                contábil ou financeira.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">
                9. Disponibilidade e Limitação de Responsabilidade
              </h2>
              <p>
                Empenhamos esforços para manter a plataforma disponível e
                segura, mas não garantimos funcionamento ininterrupto ou livre
                de erros. Na extensão permitida por lei, não nos
                responsabilizamos por prejuízos indiretos, lucros cessantes ou
                perdas decorrentes de indisponibilidade, integrações de
                terceiros ou uso inadequado do sistema.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">
                10. Propriedade Intelectual
              </h2>
              <p>
                O software, marca, layout, documentação e demais elementos do
                Artattoo são protegidos por direitos de propriedade intelectual.
                Não é permitido copiar, distribuir, modificar ou explorar esses
                conteúdos sem autorização prévia.
              </p>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">11. Privacidade</h2>
              <p>
                O tratamento de dados pessoais é descrito em nossa política de
                privacidade. Acesse a Política de Privacidade para entender como coletamos, usamos e protegemos suas informações.
              </p>
              <Link
                href="/policy-and-privacy"
                className="text-primary underline"
              >
                Política de Privacidade
              </Link>
            </section>

            <Separator />

            <section className="space-y-2">
              <h2 className="text-xl font-semibold">
                12. Alterações destes Termos
              </h2>
              <p>
                Podemos atualizar estes Termos periodicamente para refletir
                mudanças legais, técnicas ou de produto. O uso continuado da
                plataforma após a publicação das alterações representa seu
                aceite da versão vigente.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
