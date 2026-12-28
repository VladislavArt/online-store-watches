import { cartStore } from '@/features/cart'
import type { TProduct } from '@/shared/types/product.types'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { OrderForm } from './OrderForm'

const mutateMock = vi.fn()

vi.mock('../api/createOrder', () => ({
  useCreateOrder: () => ({
    mutate: mutateMock,
    isPending: false,
    error: null
  })
}))

const mockWatch: TProduct = {
  id: '101',
  title: 'Fossil Machine Black',
  price: 500,
  brandId: '1',
  waterResistance: true,
  caseShape: 'round',
  color: 'black',
  image: '/watches/fossil-machine.png'
}

describe('OrderForm (Форма оформления заказа)', () => {
  beforeEach(() => {
    cartStore.getState().clearCart()
    mutateMock.mockReset()
  })

  it('блокирует кнопку отправки, если корзина пустая', () => {
    const handleSuccess = vi.fn()
    render(<OrderForm onSuccess={handleSuccess} />)

    const submitButton = screen.getByRole('button', {
      name: /подтвердить заказ/i
    })

    expect(submitButton).toBeDisabled()
  })

  it('показывает ошибки валидации при попытке отправить пустую форму', async () => {
    const user = userEvent.setup()

    cartStore.getState().setAddItemsToCart(mockWatch)

    render(<OrderForm onSuccess={vi.fn()} />)

    const submitButton = screen.getByRole('button', {
      name: /подтвердить заказ/i
    })
    expect(submitButton).toBeEnabled()

    await user.click(submitButton)

    expect(mutateMock).not.toHaveBeenCalled()
    expect(
      await screen.findByText(/введите корректный адрес электронной почты/i)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/введите имя и фамилию \(минимум 2 символа\)/i)
    ).toBeInTheDocument()
    expect(screen.getByText(/введите корректный номер/i)).toBeInTheDocument()
    expect(screen.getByText(/укажите город доставки/i)).toBeInTheDocument()
    expect(
      screen.getByText(/укажите улицу, дом и квартиру/i)
    ).toBeInTheDocument()
  })

  it('отправляет заказ, очищает корзину и вызывает onSuccess с ID заказа при валидных данных', async () => {
    const user = userEvent.setup()
    const handleSuccess = vi.fn()
    cartStore.getState().setAddItemsToCart(mockWatch)

    mutateMock.mockImplementation((_payload, options) => {
      options?.onSuccess?.({
        id: '42',
        fullName: 'Алексей Смирнов',
        totalAmount: 500
      })
    })

    render(<OrderForm onSuccess={handleSuccess} />)

    await user.type(
      screen.getByPlaceholderText('Иван Иванов'),
      'Алексей Смирнов'
    )
    await user.type(
      screen.getByPlaceholderText('+7 999 123-45-67'),
      '+7 999 555-44-33'
    )
    await user.type(
      screen.getByPlaceholderText('ivan@example.com'),
      'alex@example.com'
    )
    await user.type(screen.getByPlaceholderText('Москва'), 'Санкт-Петербург')
    await user.type(
      screen.getByPlaceholderText('ул. Тверская, д. 1, кв. 10'),
      'Невский проспект, д. 10'
    )

    await user.click(screen.getByRole('button', { name: /подтвердить заказ/i }))

    await waitFor(() => {
      expect(mutateMock).toHaveBeenCalledTimes(1)
    })

    expect(handleSuccess).toHaveBeenCalledWith('42')

    expect(cartStore.getState().items).toHaveLength(0)
    expect(cartStore.getState().totalAmount).toBe(0)
  })
})
