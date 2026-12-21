'use client'

import { cartStore } from '@/features/cart'
import { OrderForm } from '@/features/create-order'
import Link from 'next/link'
import { useState } from 'react'
import { useStore } from 'zustand'

export function OrderPage() {
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null)
  const items = useStore(cartStore, state => state.items)
  const totalAmount = useStore(cartStore, state => state.totalAmount)
  const totalCount = useStore(cartStore, state => state.totalCount)

  return (
    <div className="container py-10">
      <div className="mb-8">
        <Link
          href="/"
          className="text-xs text-secondary hover:text-accent transition-colors"
        >
          ← Вернуться в каталог
        </Link>
        <h1 className="text-3xl font-bold text-primary mt-2">
          Оформление заказа
        </h1>
      </div>

      {completedOrderId ? (
        <div className="rounded-xl border border-secondary/30 bg-surface p-10 text-center space-y-4 max-w-xl mx-auto">
          <div className="text-4xl">✅</div>
          <h2 className="text-2xl font-bold text-primary">
            Заказ #{completedOrderId} успешно оформлен!
          </h2>
          <p className="text-sm text-secondary">
            Спасибо за покупку в WWWATCHER. Менеджер свяжется с вами в ближайшее
            время для подтверждения доставки.
          </p>
          <Link
            href="/"
            className="inline-block rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-surface hover:bg-accent/90 transition-colors mt-2"
          >
            Вернуться в каталог
          </Link>
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-secondary/30 bg-surface p-10 text-center space-y-4">
          <p className="text-base font-medium text-primary">
            В корзине пока нет товаров для оформления
          </p>
          <Link
            href="/"
            className="inline-block rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-surface hover:bg-accent/90 transition-colors"
          >
            Перейти к выбору часов
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <OrderForm onSuccess={id => setCompletedOrderId(id)} />
          </div>

          <aside className="lg:col-span-5 rounded-xl border border-secondary/30 bg-surface p-6 space-y-4 sticky top-24">
            <h2 className="text-lg font-semibold text-primary border-b border-secondary/20 pb-3">
              Ваш заказ ({totalCount} шт.)
            </h2>

            <ul className="divide-y divide-secondary/20 max-h-80 overflow-y-auto pr-1">
              {items.map(item => (
                <li
                  key={item.id}
                  className="py-3 flex justify-between gap-4 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-primary truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-secondary">
                      {item.quantity} шт. × {item.price.toLocaleString('ru-RU')}{' '}
                      ₽
                    </p>
                  </div>
                  <span className="font-mono font-semibold text-primary whitespace-nowrap">
                    {(item.price * item.quantity).toLocaleString('ru-RU')} ₽
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-secondary/30 pt-4 space-y-2">
              <div className="flex justify-between text-xs text-secondary">
                <span>Доставка</span>
                <span className="text-primary font-medium">Бесплатно</span>
              </div>
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-base font-semibold text-primary">
                  Итого к оплате
                </span>
                <span className="text-xl font-bold font-mono text-primary">
                  {totalAmount.toLocaleString('ru-RU', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}{' '}
                  ₽
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
