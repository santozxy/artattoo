import { getUser } from "@/domains/user/server";
import { CardsSubscriptions } from "./cards-subscriptions";

export async function NotSubscribed() {
  const user = await getUser();
  if (!user) {
    return null;
  }
  return (
    <>
      <div className="flex flex-col gap-6 p-6">
        <CardsSubscriptions />
      </div>
    </>
  );
}
