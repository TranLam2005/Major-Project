import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthFieldProps {
  id: string;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "password";
  required?: boolean;
}

function AuthField({
  id,
  label,
  placeholder,
  type = "text",
  required = true,
}: AuthFieldProps) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor={id}
        className="gap-1 text-sm font-medium text-[#333]"
      >
        {label}

        {required && (
          <span className="text-red-500">*</span>
        )}
      </Label>

      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value=""
        readOnly
        autoComplete="off"
        className="
          h-11
          rounded-[3px]
          border-[#e5e5e5]
          bg-white
          px-3
          shadow-none
          placeholder:text-gray-400
          focus-visible:border-brand
          focus-visible:ring-brand/20
        "
      />
    </div>
  );
}

export default AuthField;