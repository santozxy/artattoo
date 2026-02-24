import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart3,
  Building2,
  FileText,
  LayoutDashboard,
  Sparkles,
  Users,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    description:
      "Visao centralizada de todos os seus imoveis, contratos ativos, cobranças pendentes e indicadores financeiros em tempo real.",
  },
  {
    icon: Users,
    title: "Clientes",
    description:
      "Cadastro completo de inquilinos com historico de pagamentos, documentos, contatos e comunicacao centralizada.",
  },
  {
    icon: Building2,
    title: "Imoveis",
    description:
      "Gerencie todos os seus imoveis com detalhes, fotos, valores, status de ocupacao e controle de disponibilidade.",
  },
  {
    icon: FileText,
    title: "Contratos",
    description:
      "Crie contratos digitais com geracao de cobranca automatica. Acompanhe vencimentos, atrasos e renovacoes sem esforco.",
  },
  {
    icon: BarChart3,
    title: "Relatorios",
    description:
      "Relatorios financeiros detalhados e inteligentes, com insights gerados por IA para ajudar nas suas decisoes.",
  },
  {
    icon: Sparkles,
    title: "Inteligencia Artificial",
    description:
      "A IA do Rentz analisa seus dados, identifica padroes de inadimplencia e sugere acoes para maximizar sua receita.",
  },
];

export function Features() {
  return (
    <section id="funcionalidades" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Funcionalidades
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
            Tudo que voce precisa para gerenciar alugueis
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Cinco modulos integrados, potencializados por inteligencia artificial,
            para voce ter o controle completo do seu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group hover:shadow-md transition-shadow duration-300 border-border"
            >
              <CardHeader>
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 mb-3 group-hover:bg-primary/15 transition-colors">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
