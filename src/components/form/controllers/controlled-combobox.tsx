"use client";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/shadcn/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import * as React from "react";
import {
  Controller,
  type FieldValues,
  type UseControllerProps,
} from "react-hook-form";

interface ComboboxOption {
  id: string | number;
  name: string;
  customItem?: React.ReactNode;
  searchTerms?: string;
}

interface ControlledComboboxProps<
  FormType extends FieldValues,
> extends UseControllerProps<FormType> {
  label: string;
  placeholder: string;
  searchPlaceholder?: string;
  noOptionsMessage?: string;
  options?: ComboboxOption[];
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  width?: number | string;
  rightComponent?: React.ReactNode;
}

export function ControlledCombobox<FormType extends FieldValues>({
  control,
  name,
  rules,
  label,
  placeholder,
  searchPlaceholder = "Pesquisar...",
  noOptionsMessage = "Nenhuma opção encontrada.",
  options = [],
  className,
  disabled,
  loading,
  width = "100%",
  rightComponent,
}: ControlledComboboxProps<FormType>) {
  const [open, setOpen] = React.useState(false);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const selectedOption = options.find((option) => option.id === value);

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
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  disabled={disabled}
                  onClick={() => setOpen(!open)}
                  className={cn(
                    "bg-card text-muted-foreground justify-between",
                    error ? "border-destructive" : "",
                    className,
                  )}
                  style={{ width: width }}
                >
                  {loading
                    ? "Carregando..."
                    : selectedOption?.name || placeholder}
                  <ChevronsUpDown className="text-primary h-4 w-4 shrink-0" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0" style={{ width: width }}>
                <Command className="w-(--radix-popover-trigger-width)">
                  <CommandInput placeholder={searchPlaceholder} />
                  <CommandList>
                    <CommandEmpty>{noOptionsMessage}</CommandEmpty>
                    <CommandGroup className="">
                      {options.map((option) => (
                        <CommandItem
                          key={option.id}
                          value={`${option.name} ${option.id} ${option.searchTerms || ""}`}
                          onSelect={() => {
                            onChange(value === option.id ? "" : option.id);
                            setOpen(false);
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              value === option.id
                                ? "opacity-100 text-primary"
                                : "opacity-0",
                            )}
                          />
                          {option.customItem || option.name}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            {error?.message && (
              <p className="text-destructive text-sm">{error.message}</p>
            )}
          </div>
        );
      }}
    />
  );
}
