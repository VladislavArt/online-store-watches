'use client'

import { cartStore } from '@/features/cart'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useStore } from 'zustand'
import { useCreateOrder } from '../api/createOrder'
import { type OrderFormValues, orderSchema } from '../model/order.schema'

type OrderFormProps = {
  onSuccess: (orderId: string) => void
}

export function OrderForm({ onSuccess }: OrderFormProps) {
  const items = useStore(cartStore, state => state.items)
  const totalAmount = useStore(cartStore, state => state.totalAmount)
  const clearCart = useStore(cartStore, state => state.clearCart)

  const { mutate, isPending, error } = useCreateOrder()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      city: '',
      address: '',
      paymentMethod: 'card',
      comment: ''
    }
  })

  const onSubmit = (data: OrderFormValues) => {
    mutate(
      {
        ...data,
        items: items.map(item => ({
          id: item.id,
          title: item.title,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount,
        createdAt: new Date().toLocaleString('ru-RU', {
          timeZone: 'Europe/Moscow',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      },
      {
        onSuccess: createdOrder => {
          clearCart()
          onSuccess(createdOrder.id)
        }
      }
    )
  }

  const inputClass =
    'w-full rounded-lg border border-secondary/40 bg-background px-4 py-2.5 text-sm text-primary placeholder:text-secondary/50 focus:border-accent focus:outline-hidden transition-colors'

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-xl border border-secondary/30 bg-surface p-6 sm:p-8"
      noValidate
    >
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-primary border-b border-secondary/20 pb-3">
          Контактные данные
        </h2>

        <div>
          <label className="block text-xs font-medium text-primary mb-1.5">
            Имя и фамилия *
          </label>
          <input
            type="text"
            placeholder="Иван Иванов"
            className={inputClass}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-primary mb-1.5">
              Телефон *
            </label>
            <input
              type="tel"
              placeholder="+7 999 123-45-67"
              className={inputClass}
              {...register('phone')}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-primary mb-1.5">
              Email *
            </label>
            <input
              type="email"
              placeholder="ivan@example.com"
              className={inputClass}
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-primary border-b border-secondary/20 pb-3">
          Доставка и оплата
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-primary mb-1.5">
              Город *
            </label>
            <input
              type="text"
              placeholder="Москва"
              className={inputClass}
              {...register('city')}
            />
            {errors.city && (
              <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-primary mb-1.5">
              Способ оплаты *
            </label>
            <select
              className={inputClass}
              {...register('paymentMethod')}
            >
              <option value="card">Картой онлайн или курьеру</option>
              <option value="cash">Наличными при получении</option>
            </select>
            {errors.paymentMethod && (
              <p className="mt-1 text-xs text-red-500">
                {errors.paymentMethod.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-primary mb-1.5">
            Адрес доставки *
          </label>
          <input
            type="text"
            placeholder="ул. Тверская, д. 1, кв. 10"
            className={inputClass}
            {...register('address')}
          />
          {errors.address && (
            <p className="mt-1 text-xs text-red-500">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-primary mb-1.5">
            Комментарий к заказу
          </label>
          <textarea
            rows={3}
            placeholder="Пожелания по времени доставки..."
            className={inputClass}
            {...register('comment')}
          />
          {errors.comment && (
            <p className="mt-1 text-xs text-red-500">
              {errors.comment.message}
            </p>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-500">
          {error.message}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending || items.length === 0}
        className="w-full rounded-lg bg-accent px-6 py-3.5 text-sm font-medium text-surface hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
      >
        {isPending ? 'Оформляем заказ...' : 'Подтвердить заказ'}
      </button>
    </form>
  )
}
