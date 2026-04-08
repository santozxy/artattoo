export interface WhatsappConfig {
  newAppointment: boolean;
  newBudgetCreated: boolean;
  budgetPriceDefined: boolean;
  cancelBudget: boolean;
  updateAppointment: boolean;
  cancelAppointment: boolean;
  appointmentReview: boolean;
}

export interface WhatsappConfigDocument extends WhatsappConfig {
  updatedAt?: Date | null;
}

export const DEFAULT_WHATSAPP_CONFIG: WhatsappConfig = {
  newAppointment: false,
  newBudgetCreated: false,
  budgetPriceDefined: false,
  cancelBudget: false,
  updateAppointment: false,
  cancelAppointment: false,
  appointmentReview: true,
};
