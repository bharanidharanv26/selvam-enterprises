import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

// Shadcn-style polymorphic button; anchors retain native link semantics.
const buttonVariants = cva('button inline-flex items-center justify-center gap-3 font-medium', {
  variants: {
    variant: {
      default: 'button-primary',
      outline: 'button-outline',
      light: 'button-light',
      ghost: 'button-ghost',
    },
    size: { default: 'button-default', sm: 'button-small', icon: 'button-icon' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
})

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & { asChild?: boolean }

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
}
