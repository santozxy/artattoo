"use client";

import { SheetForm } from "@/components/form/containers/sheet-form";
import { getAppointments } from "@/domains/appointments/client";
import { Appointment } from "@/domains/appointments/types";
import { User } from "@/domains/user/types";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { appointmentStatusLabel } from "@/utils/appointment";
import { serviceLabel } from "@/utils/services";
import { useQuery } from "@tanstack/react-query";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { useMemo, useState } from "react";
import { AppointmentCreate } from "../form/create";
import { AppointmentsDay } from "./appointments-day";
import { Day } from "./days";
import { Header } from "./header";
import { weekDays } from "./helpers";
import { Legend } from "./legend";
import { CalendarLoading } from "./loading";
import { Week } from "./week";

interface AppointmentCalendarProps {
  user: User;
}

export function AppointmentCalendar({ user }: AppointmentCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [search, setSearch] = useState("");

  const calendarRange = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 0 });
    return { start, end };
  }, [currentMonth]);

  const { data: appointments = [], isLoading, refetch, isRefetching } = useQuery({
    queryKey: queryKeys.appointments.list({
      studioId: user.studio.id,
      calendarStart: calendarRange.start.toISOString(),
      calendarEnd: calendarRange.end.toISOString(),
    }),
    queryFn: () =>
      getAppointments(
        user.studio.id,
        undefined,
        undefined,
        undefined,
        calendarRange.start,
        calendarRange.end,
      ),
  });

  const appointmentsInMonth = useMemo(
    () =>
      appointments.filter((appointment) =>
        isSameMonth(appointment.date, currentMonth),
      ),
    [appointments, currentMonth],
  );

  const appointmentsByDate = useMemo(() => {
    const grouped = new Map<string, Appointment[]>();
    for (const appointment of appointments) {
      const dateKey = format(appointment.date, "yyyy-MM-dd");
      const existing = grouped.get(dateKey) || [];
      existing.push(appointment);
      grouped.set(dateKey, existing);
    }

    return grouped;
  }, [appointments]);

  const calendarDays = useMemo(() => {
    return eachDayOfInterval(calendarRange);
  }, [calendarRange]);

  const selectedDateAppointments = selectedDate
    ? appointmentsByDate.get(format(selectedDate, "yyyy-MM-dd")) || []
    : [];

  const filteredAppointments = selectedDateAppointments.filter(
    (appointment) => {
      const term = search.toLowerCase().trim();

      if (!term) {
        return true;
      }

      const service = appointment.service
        ? (serviceLabel[appointment.service] || "").toLowerCase()
        : "";

      const status = appointmentStatusLabel[appointment.status].toLowerCase();

      return (
        appointment.client.name.toLowerCase().includes(term) ||
        service.includes(term) ||
        status.includes(term) ||
        (appointment.description || "").toLowerCase().includes(term) ||
        (appointment.notes || "").toLowerCase().includes(term)
      );
    },
  );

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const handleToday = () => {
    const now = new Date();
    setCurrentMonth(now);
    setSelectedDate(now);
    setSheetOpen(true);
  };

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setSheetOpen(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Header
          currentMonth={currentMonth}
          monthAppointmentsCount={appointmentsInMonth.length}
          isLoading={isLoading}
          isRefetching={isRefetching}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onToday={handleToday}
          onRefresh={refetch}
        />
        <div className="hidden sm:block">
          <SheetForm
            title="Adicionar agendamento"
            description="Cadastre um novo agendamento para o cliente."
            formComponent={AppointmentCreate}
            formProps={{ user }}
            buttonText="Cadastrar"
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <Week weekDays={weekDays} />

          {isLoading ? (
            <CalendarLoading />
          ) : (
            <div className="grid grid-cols-7">
              {calendarDays.map((day, index) => {
                const dateKey = format(day, "yyyy-MM-dd");
                const dayAppointments = appointmentsByDate.get(dateKey) || [];

                return (
                  <Day
                    key={dateKey}
                    day={day}
                    index={index}
                    isCurrentMonth={isSameMonth(day, currentMonth)}
                    isSelected={!!selectedDate && isSameDay(day, selectedDate)}
                    dayIsToday={isToday(day)}
                    dayAppointments={dayAppointments}
                    onDayClick={handleDayClick}
                  />
                );
              })}
            </div>
          )}
        </div>

        <Legend />
      </div>

      <AppointmentsDay
        sheetOpen={sheetOpen}
        selectedDate={selectedDate}
        selectedDateAppointments={selectedDateAppointments}
        filteredAppointments={filteredAppointments}
        search={search}
        user={user}
        onOpenChange={setSheetOpen}
        onSearchChange={setSearch}
      />
    </div>
  );
}
