import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Silva",
    role: "Proprietaria de 12 imoveis",
    content:
      "O Rentz transformou a forma como eu administro meus alugueis. Antes perdia horas com planilhas, agora tenho tudo na palma da mao.",
    rating: 5,
  },
  {
    name: "Carlos Eduardo",
    role: "Gestor imobiliario",
    content:
      "A gestao de contratos digitais e incrivel. Reduzi o tempo de assinatura de 5 dias para menos de 24 horas. Recomendo demais.",
    rating: 5,
  },
  {
    name: "Ana Beatriz",
    role: "Proprietaria de coworking",
    content:
      "O sistema de reservas automaticas me ajudou a aumentar a ocupacao do espaco em 40%. Interface limpa e muito facil de usar.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Depoimentos
          </p>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground text-balance">
            Quem usa, recomenda
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Veja o que nossos clientes dizem sobre como o Rentz simplificou a
            gestao dos seus alugueis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border">
              <CardHeader>
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={`star-${testimonial.name}-${i}`}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-foreground leading-relaxed">
                  {`"${testimonial.content}"`}
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    <span className="text-sm font-semibold text-primary">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
