import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AuthButtonProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

function AuthButton({
  children,
  className,
  disabled = false,
  onClick,
}: AuthButtonProps) {
  return (
    <Button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "h-11 rounded-[3px] bg-brand px-6",
        "text-sm font-medium text-white",
        "transition-colors hover:bg-[#09674f]",
        className
      )}
    >
      {children}
    </Button>
  );
}

export default AuthButton;