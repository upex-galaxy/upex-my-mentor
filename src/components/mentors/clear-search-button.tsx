"use client";

import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export function ClearSearchButton() {
  const router = useRouter();
  const pathname = usePathname();

  const handleClear = () => {
    router.push(pathname);
  };

  return (
    <Button
      type="button"
      data-testid="clear_filters_button"
      variant="outline"
      onClick={handleClear}
    >
      Limpiar filtros
    </Button>
  );
}
