'use client'

import { cartStore } from '@/features/cart'
import Link from 'next/link'
import { useStore } from 'zustand'

export function CartFooter() {
  const totalCount = useStore(cartStore, state => state.totalCount)
  const totalAmount = useStore(cartStore, state => state.totalAmount)
  const toggleCart = useStore(cartStore, state => state.setIsOpen)

  if (totalCount === 0) return null

  return (
    <footer className="border-t border-secondary/30 bg-primary px-5 py-5 sm:px-6 space-y-4">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-secondary">
          <span>Items ({totalCount})</span>
          <span className="text-surface/90 font-medium">Free shipping</span>
        </div>

        <div className="flex items-baseline justify-between pt-1">
          <span className="text-sm font-medium text-surface">Total</span>
          <span className="text-lg font-bold text-surface font-mono whitespace-nowrap">
            {`$${totalAmount.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}`}
          </span>
        </div>
      </div>

      <Link
        href="/order"
        onClick={toggleCart}
        className="flex items-center justify-center w-full rounded-lg bg-accent px-4 py-3 text-sm font-medium text-surface hover:bg-accent/90 active:scale-[0.99] transition-all shadow-md"
      >
        Proceed to Checkout
      </Link>

      <p className="text-[11px] leading-relaxed text-center text-secondary/70">
        By clicking the button, you agree to our{' '}
        <Link
          href="/privacy"
          onClick={toggleCart}
          className="underline hover:text-accent transition-colors"
        >
          Privacy Policy
        </Link>{' '}
        and Terms of Service
      </p>
    </footer>
  )
}
