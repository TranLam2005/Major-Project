import { FaFacebookF, FaGoogle } from "react-icons/fa";
import type { IconType } from "react-icons";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SocialProvider {
  id: string;
  name: string;
  icon: IconType;
  className: string;
}

const socialProviders: SocialProvider[] = [
  {
    id: "facebook",
    name: "Facebook",
    icon: FaFacebookF,
    className: "bg-[#3b5998] hover:bg-[#324b81]",
  },
  {
    id: "google",
    name: "Google",
    icon: FaGoogle,
    className: "bg-[#dd4b39] hover:bg-[#c23321]",
  },
];

interface SocialButtonProps {
  provider: SocialProvider;
}

function SocialButton({ provider }: SocialButtonProps) {
  const { name, icon: Icon, className } = provider;

  return (
    <Button
      type="button"
      disabled
      aria-label={`Đăng nhập bằng ${name}`}
      className={cn(
        "flex h-[37px] w-[129px] items-center",
        "gap-0 overflow-hidden rounded-[3px]",
        "p-0 text-white shadow-none",
        "transition-colors duration-200",
        "disabled:opacity-100",
        className
      )}
    >
      <span
        className="
          flex
          h-full
          w-[37px]
          shrink-0
          items-center
          justify-center
          border-r
          border-white/30
          bg-black/10
        "
      >
        <Icon className="size-[18px]" />
      </span>

      <span className="flex-1 text-center text-sm font-medium">
        {name}
      </span>
    </Button>
  );
}

function SocialLogin() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {socialProviders.map((provider) => (
        <SocialButton
          key={provider.id}
          provider={provider}
        />
      ))}
    </div>
  );
}

export default SocialLogin;