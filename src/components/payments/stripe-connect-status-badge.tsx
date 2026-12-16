/**
 * StripeConnectStatusBadge
 * MYM-25: Displays the current Stripe Connect status as a badge
 */

import { Badge } from '@/components/ui/badge'
import type { StripeConnectState } from '@/types/payments'
import { cn } from '@/lib/utils'

interface StripeConnectStatusBadgeProps {
  state: StripeConnectState
  className?: string
}

const statusConfig: Record<StripeConnectState, {
  label: string
  variant: 'default' | 'secondary' | 'outline' | 'destructive'
  className: string
}> = {
  not_connected: {
    label: 'No Conectado',
    variant: 'outline',
    className: 'border-muted-foreground text-muted-foreground',
  },
  pending_verification: {
    label: 'Verificación Pendiente',
    variant: 'secondary',
    className: 'bg-warning-muted text-warning-foreground border-warning-border',
  },
  connected: {
    label: 'Conectado',
    variant: 'default',
    className: 'bg-success-muted text-success-foreground border-success-border',
  },
}

export function StripeConnectStatusBadge({ state, className }: StripeConnectStatusBadgeProps) {
  const config = statusConfig[state]

  return (
    <Badge
      data-testid="stripeConnectStatusBadge"
      variant={config.variant}
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  )
}
