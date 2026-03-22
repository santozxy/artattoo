"use client";

import type React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  Controller,
  type FieldValues,
  type UseControllerProps,
} from "react-hook-form";

interface CheckboxOption {
  id: string | number;
  name: string;
}

interface ControlledCheckboxGroupProps<
  FormType extends FieldValues,
> extends UseControllerProps<FormType> {
  label: string;
  options: CheckboxOption[];
  single?: boolean;
  className?: string;
  disabled?: boolean;
  rightComponent?: React.ReactNode;
  description?: string;
  orientation?: "horizontal" | "vertical";
}

export function ControlledCheckbox<FormType extends FieldValues>({
  control,
  name,
  rules,
  label,
  options,
  single = false,
  className,
  disabled,
  rightComponent,
  description,
  orientation = "vertical",
}: ControlledCheckboxGroupProps<FormType>) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const selectedValues: CheckboxOption["id"][] = single
          ? value != null
            ? [
                Array.isArray(value)
                  ? (value[0] as CheckboxOption["id"])
                  : (value as CheckboxOption["id"]),
              ]
            : []
          : Array.isArray(value)
            ? (value as CheckboxOption["id"][])
            : value != null
              ? [value as CheckboxOption["id"]]
              : [];

        const handleCheckedChange = (
          checked: boolean,
          option: CheckboxOption,
        ) => {
          if (single) {
            onChange(checked ? option.id : undefined);
            return;
          }

          if (checked) {
            if (!selectedValues.includes(option.id)) {
              onChange([...selectedValues, option.id]);
            }
            return;
          }

          onChange(
            selectedValues.filter((selectedId) => selectedId !== option.id),
          );
        };

        return (
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <Label htmlFor={name} className="block text-sm font-medium">
                {label.replace("*", "")}
                {rules?.required && (
                  <span className="text-destructive ml-1">*</span>
                )}
              </Label>
              {rightComponent && rightComponent}
            </div>
            {description && (
              <p className="text-muted-foreground mb-2 text-sm">
                {description}
              </p>
            )}
            <div
              className={cn(
                "flex flex-wrap",
                orientation === "horizontal"
                  ? "flex-row gap-2 items-center"
                  : "flex-col  gap-1",
              )}
            >
              {options.map((option) => (
                <div key={option.id} className="flex items-center gap-2">
                  <Checkbox
                    id={`${name}-${option.id}`}
                    checked={selectedValues.includes(option.id)}
                    onCheckedChange={(checked) =>
                      handleCheckedChange(checked === true, option)
                    }
                    disabled={disabled}
                    className={`${error ? "border-destructive" : ""} ${
                      className || ""
                    }`}
                  />
                  <Label
                    htmlFor={`${name}-${option.id}`}
                    className="text-sm font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {option.name}
                  </Label>
                </div>
              ))}
            </div>
            {error?.message && (
              <p className="text-destructive mt-1 text-sm">{error.message}</p>
            )}
          </div>
        );
      }}
    />
  );
}
