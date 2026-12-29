import { OrderPage } from '@/views/order'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Checkout | WWWATCHER',
  description: 'Complete your watch order and shipping details at WWWATCHER'
}

export default function OrderRoute() {
  return <OrderPage />
}
