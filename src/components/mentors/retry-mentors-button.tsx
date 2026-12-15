"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

export function RetryMentorsButton() {
  const router = useRouter();

  return (
    <Button
      data-testid="mentors_retry_button"
      variant="outline"
      onClick={() => router.refresh()}
    >
      <RefreshCw className="h-4 w-4" />
      Reintentar
    </Button>
  );
}
