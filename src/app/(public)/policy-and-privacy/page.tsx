
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const PoliticaPrivacidade = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 w-full">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl md:text-2xl">Política de Privacidade</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-sm leading-relaxed">
          <div>
            <h2 className="font-semibold text-base mb-2">1. Informações Coletadas</h2>
            <p>
              Coletamos informações pessoais quando você se registra em nossa plataforma ou utiliza nossos serviços de agendamento. As informações que coletamos podem incluir:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>Nome completo</li>
              <li>Telefone</li>
              <li>E-mail</li>
              <li>Data de nascimento</li>
              <li>Endereço</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-base mb-2">2. Finalidade do Uso das Informações</h2>
            <p>
              As informações coletadas têm como objetivo:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li>Criar e manter sua conta no nosso sistema de agendamento.</li>
              <li>Enviar promoções e atualizações de nossos serviços para o seu e-mail ou telefone.</li>
              <li>Melhorar nossa experiência do usuário e personalizar nossos serviços.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-base mb-2">3. Compartilhamento de Informações</h2>
            <p>
              Não compartilhamos suas informações pessoais com terceiros, exceto nas seguintes situações:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li><strong>Fornecedores de Serviços:</strong> parceiros que operam funcionalidades técnicas do nosso sistema.</li>
              <li><strong>Exigências Legais:</strong> em caso de cumprimento de obrigações legais.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-base mb-2">4. Segurança das Informações</h2>
            <p>
              Aplicamos medidas de segurança razoáveis para proteger seus dados, como criptografia e firewalls. Porém, nenhum sistema é 100% seguro e recomendamos cuidado ao enviar informações pela internet.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-base mb-2">5. Não Armazenamento de Cartão de Crédito</h2>
            <p>
              Não armazenamos informações de cartão de crédito. Os pagamentos são processados de forma segura por parceiros especializados, como Stripe ou Mercado Pago.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-base mb-2">6. Alterações nesta Política</h2>
            <p>
              Esta Política pode ser atualizada periodicamente. Recomendamos que você a revise regularmente para se manter informado.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-base mb-2">7. Seus Direitos</h2>
            <p>
              Você tem o direito de acessar, corrigir ou excluir suas informações pessoais. Entre em contato conosco para exercer esses direitos.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-base mb-2">8. Contato</h2>
            <p>
              Em caso de dúvidas sobre esta Política de Privacidade ou sobre o tratamento dos seus dados, entre em contato conosco:
            </p>
            <ul className="list-disc list-inside mt-2">
              <li><strong>E-mail:</strong> nextasync@gmail.com</li>
              
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PoliticaPrivacidade;
