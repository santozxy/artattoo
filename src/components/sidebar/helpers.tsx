import { BarChart, BarChart3, Building2, File, Users } from "lucide-react";

const year = new Date().getFullYear();
const month = new Date().getMonth();

export const navItems = [
  {
    title: "Dashboard",
    icon: <BarChart />,
    href: "/dashboard",
  },
  {
    title: "Contratos",
    icon: <File />,
    href: "/contracts",
  },
  {
    title: "Propriedades",
    icon: <Building2 />,
    href: "/properties",
  },
  {
    title: "Clientes",
    icon: <Users />,
    href: "/clients",
  },
  {
    title: "Relatórios",
    icon: <BarChart3 />,
    href: `/reports?year=${year}&month=${month}`,
  },
];


export const identifierLinks: { [key: string]: string } = {
  "/dashboard": "Dashboard",
  "/contracts": "Contratos",
  "/properties": "Propriedades",
  "/clients": "Clientes",
  "/reports": "Relatórios",
};
