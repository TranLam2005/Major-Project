import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";

import { cn } from "@/lib/utils";

interface FormFieldWrapperProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}

function FormFieldWrapper({
  label,
  htmlFor,
  required = false,
  error,
  children,
  className,
}: FormFieldWrapperProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label
        htmlFor={htmlFor}
        className="gap-1 text-sm font-medium text-[#333]"
      >
        {label}

        {required && (
          <span className="text-red-500">*</span>
        )}
      </Label>

      {children}

      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-xs text-red-500"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default FormFieldWrapper;