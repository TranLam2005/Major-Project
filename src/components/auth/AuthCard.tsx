import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AuthCardProps {
  title: string;
  description?: string;
  children: ReactNode;
}

function AuthCard({
  title,
  description,
  children,
}: AuthCardProps) {
  return (
    <Card
      className="
        gap-5
        rounded-none
        border-none
        bg-white
        py-5
        shadow-none
        md:shadow-[0_0_44px_0_#4defc5]
      "
    >
      <CardHeader className="px-5 text-center">
        <CardTitle className="text-xl font-medium text-[#323c3f]">
          {title}
        </CardTitle>

        {description && (
          <CardDescription className="text-sm text-[#42495b]">
            {description}
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className="px-5">
        {children}
      </CardContent>
    </Card>
  );
}

export default AuthCard;