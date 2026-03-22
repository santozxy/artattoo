import { getUserBySlugCompany } from "@/domains/user/server";
import { formatAddress } from "@/utils/location";
import { notFound } from "next/navigation";

export default async function Catalog({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getUserBySlugCompany(slug);
  const address = formatAddress(user?.company.address);

  if (!user) {
    return notFound();
  }

  return (
    <div>
      <h1>Catálogo da empresa {user.company.name}</h1>
      <p>Endereço: {address}</p>
      {/* Aqui você pode adicionar mais informações ou componentes relacionados ao catálogo */}
    </div>
  );
}
