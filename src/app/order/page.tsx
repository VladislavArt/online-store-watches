import { OrderPage } from '@/views/order'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Оформление заказа | WWWATCHER',
  description:
    'Оформление доставки наручных часов в интернет-магазине WATCH-SHOP'
}

export default function OrderRoute() {
  return <OrderPage />
}
