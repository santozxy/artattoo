import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termos de Uso | Nextasync",
  description: "Termos e condições para uso da plataforma Nextasync",
};

export default function TermsPage() {
  return (
    <>
      <div className="m-5 flex justify-center gap-2 md:justify-start">
        <Link href="/" className="flex items-center gap-2 font-medium">
          <div className="flex items-center space-x-2">
            <div className="bg-background border border-divider w-10 h-10 rounded flex items-center justify-center font-bold text-secondary-foreground">
              TZ
            </div>
            <span className="font-bold text-lg">Tempuz</span>
          </div>
        </Link>
      </div>
      <ScrollArea className="h-screen p-6">
        <Card className="max-w-3xl mx-auto">
          <CardContent className="p-6 space-y-6">
            <h1 className="text-3xl font-bold">Termos de Uso</h1>

            <section>
              <h2 className="text-xl font-semibold">1. Introdução</h2>
              <p>
                Bem-vindo ao Tempuz. Ao utilizar nossa plataforma, você concorda
                com os presentes Termos de Uso. Caso não concorde com alguma
                cláusula, recomendamos que não utilize o serviço.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">
                2. Cadastro e Conta do Usuário
              </h2>
              <p>
                Para utilizar a plataforma, é necessário criar uma conta com
                informações reais. Suas senhas são criptografadas e mantidas em
                segurança. Você é responsável por manter suas credenciais
                seguras e não compartilhá-las com terceiros.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">
                3. Uso Permitido da Plataforma
              </h2>
              <p>
                Usuários podem cadastrar serviços, funcionários e realizar
                agendamentos, incluindo cancelamentos e remarcações. A
                plataforma também disponibiliza um formulário público para que
                clientes agendem diretamente com o prestador.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">4. Agendamentos</h2>
              <p>
                Não existem regras específicas definidas pela Nextasync sobre
                agendamentos. Recomendamos que os usuários configurem suas
                próprias políticas com seus clientes.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">
                5. Pagamentos e Assinaturas
              </h2>
              <p>
                Utilizamos a Stripe como sistema de pagamento. O modelo de
                cobrança é mensal e o usuário pode testar a aplicação
                gratuitamente por 10 dias. Após esse período, não realizamos
                reembolsos, exceto em casos extremos. Caso o usuário altere para
                um plano mais caro, será cobrado proporcionalmente pelos dias
                utilizados e, no próximo ciclo, pagará o valor integral do novo
                plano somado à diferença proporcional do plano anterior.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">
                6. Privacidade e Proteção de Dados
              </h2>
              <p>
                A Nextasync trata os dados dos usuários com responsabilidade e
                segurança. Senhas são criptografadas e os dados não são
                compartilhados com terceiros sem consentimento, exceto quando
                exigido por lei.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">
                7. Limitações de Responsabilidade
              </h2>
              <p>
                A Nextasync não se responsabiliza por falhas do sistema,
                interrupções, cancelamentos de terceiros, ou perdas causadas
                pelo uso indevido da plataforma. Não nos responsabilizamos por
                conflitos entre prestadores de serviço e clientes.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">
                8. Encerramento da Conta
              </h2>
              <p>
                O usuário pode cancelar sua assinatura a qualquer momento. Para
                excluir a conta, é necessário não possuir nenhuma assinatura
                ativa. Reservamo-nos o direito de encerrar contas por uso
                indevido da plataforma.
              </p>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold">
                9. Alterações nos Termos
              </h2>
              <p>
                Podemos alterar estes termos a qualquer momento. Os usuários
                serão notificados por e-mail sobre quaisquer mudanças. A
                continuidade do uso da plataforma após as alterações implica
                concordância com os novos termos.
              </p>
            </section>
          </CardContent>
        </Card>
      </ScrollArea>
    </>
  );
}
