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

