import { db } from "@/lib/firebase/admin";
import { Collections } from "@/lib/firebase/collections";
import { User } from "@/domains/user/types";
import { getCatalogSettings } from "@/domains/catalog/server";

export async function getTotalAppointments(studioId: string) {
  try {
    const appointmentsRef = await db
      .collection(Collections.users)
      .doc(studioId)
      .collection(Collections.appointments)
      .count()
      .get();

    return appointmentsRef.data().count;
  } catch (error) {
    console.error(error);
    return 0;
  }
}

export async function getOnboardingStatus(user: User) {
  try {
    const isProfileComplete = !!(
      user.name &&
      user.email &&
      user.phone &&
      user.bio &&
      user.imageUrl
    );

    const hasServices = user.services && user.services.length > 0;

    // Buscar configurações do catálogo da nova collection
    const catalogSettings = await getCatalogSettings(user.id);
    const isCatalogConfigured = !!(
      catalogSettings?.workImages &&
      catalogSettings.workImages.length > 0
    );

    const appointmentsCount = await getTotalAppointments(user.id);
    const hasFirstAppointment = appointmentsCount > 0;

    return {
      isProfileComplete,
      hasServices,
      isCatalogConfigured,
      hasFirstAppointment,
      totalCompleted: [
        isProfileComplete,
        hasServices,
        isCatalogConfigured,
        hasFirstAppointment,
      ].filter(Boolean).length,
      totalSteps: 4,
    };
  } catch (error) {
    console.error("Erro ao buscar status do onboarding:", error);
    return {
      isProfileComplete: false,
      hasServices: false,
      isCatalogConfigured: false,
      hasFirstAppointment: false,
      totalCompleted: 0,
      totalSteps: 4,
    };
  }
}
