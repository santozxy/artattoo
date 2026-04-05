import {
    ArrowDownWideNarrow,
    BadgeDollarSign,
    BarChart,
    BarChart3,
    BookImage,
    CalendarCheck,
    MessageCircle,
    Star,
    Tags,
    Users,
} from "lucide-react";

const year = new Date().getFullYear();
const month = new Date().getMonth();

export const navItems = [
  {
    title: "Dashboard",
    icon: <BarChart />,
    href: "/dashboard",
  },
  {
    title: "Agendamentos",
    icon: <CalendarCheck />,
    href: "/appointments",
  },
  {
    title: "Orçamentos",
    icon: <BadgeDollarSign />,
    href: "/budgets",
  },
  {
    title: "Clientes",
    icon: <Users />,
    href: "/clients",
  },
  {
    title: "Despesas",
    icon: <ArrowDownWideNarrow />,
    href: "/expenses",
  },
  {
    title: "Promoções",
    icon: <Tags />,
    href: "/promotions",
  },
  {
    title: "Landing Page",
    icon: <BookImage />,
    href: "/catalog",
  },
  {
    title: "Avaliações",
    icon: <Star />,
    href: "/reviews",
  },
  {
    title: "WhatsApp",
    icon: <MessageCircle />,
    href: "/whatsapp",
  },
  {
    title: "Relatórios",
    icon: <BarChart3 />,
    href: `/reports?year=${year}&month=${month}`,
  },
];

export const identifierLinks: { [key: string]: string } = {
  "/dashboard": "Dashboard",
  "/appointments": "Agendamentos",
  "/budgets": "Orçamentos",
  "/clients": "Clientes",
  "/expenses": "Despesas",
  "/promotions": "Promoções",
  "/catalog": "Landing Page",
  "/reviews": "Avaliações",
  "/whatsapp": "WhatsApp",
  "/reports": "Relatórios",
  "/profile": "Perfil",
};
