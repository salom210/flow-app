"use client";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FloAvatarProps {
  message: string;
  className?: string;
}

export function FloAvatar({ message, className }: FloAvatarProps) {
  return (
    <Card className={cn("p-5 border-primary-lighter", className)}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center border-2 border-primary-light">
            <span className="text-white text-xl font-bold">F</span>
          </div>
        </div>
        <div className="flex-1 pt-1">
          <p className="text-sm text-secondary leading-relaxed font-medium">{message}</p>
        </div>
      </div>
    </Card>
  );
}

