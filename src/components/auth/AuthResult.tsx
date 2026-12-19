import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import AuthCard from "./AuthCard";

interface AuthResultProps {
  icon: LucideIcon;
  title: string;
  description: string;
  buttonText: string;
  redirectTo: string;
}

function AuthResult({
  icon: Icon,
  title,
  description,
  buttonText,
  redirectTo,
}: AuthResultProps) {
  return (
    <AuthCard title={title}>
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-emerald-50">
          <Icon
            size={40}
            strokeWidth={1.5}
            className="text-brand"
          />
        </div>

        <p className="max-w-sm text-sm leading-6 text-gray-600">
          {description}
        </p>

        <Link
          to={redirectTo}
          className="
            inline-flex
            h-11
            items-center
            justify-center
            rounded-[3px]
            bg-brand
            px-6
            text-sm
            font-medium
            text-white
            hover:bg-[#09674f]
            hover:!text-white
          "
        >
          {buttonText}
        </Link>
      </div>
    </AuthCard>
  );
}

export default AuthResult;