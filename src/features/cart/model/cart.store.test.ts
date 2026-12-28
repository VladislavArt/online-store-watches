import type { TProduct } from '@/shared/types/product.types'
import { beforeEach, describe, expect, it } from 'vitest'
import { cartStore } from './cart.store'

const mockWatch1: TProduct = {
  id: '101',
  title: 'Fossil Machine Black',
  price: 300,
  brandId: '1',
  waterResistance: true,
  caseShape: 'round',
  color: 'black',
  image: '/watches/fossil-machine.png'
}

const mockWatch2: TProduct = {
  id: '102',
  title: 'Rolex Submariner',
  price: 1000,
  brandId: '6',
  waterResistance: true,
  caseShape: 'round',
  color: 'green',
  image: '/watches/rolex-submariner.png'
}

describe('cartStore (Логика корзины)', () => {
  beforeEach(() => {
    cartStore.getState().clearCart()
  })

  it('должен добавлять новый товар в корзину и пересчитывать сумму', () => {
    cartStore.getState().setAddItemsToCart(mockWatch1)

    const state = cartStore.getState()
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(1)
    expect(state.totalCount).toBe(1)
    expect(state.totalAmount).toBe(300)
  })

  it('должен увеличивать quantity, если добавили те же самые часы повторно', () => {
    cartStore.getState().setAddItemsToCart(mockWatch1)
    cartStore.getState().setAddItemsToCart(mockWatch1)

    const state = cartStore.getState()
    expect(state.items).toHaveLength(1)
    expect(state.items[0].quantity).toBe(2)
    expect(state.totalCount).toBe(2)
    expect(state.totalAmount).toBe(600)
  })

  it('должен удалять товар из корзины при уменьшении количества с 1 до 0', () => {
    cartStore.getState().setAddItemsToCart(mockWatch1)
    const addedItem = cartStore.getState().items[0]

    cartStore.getState().setDecreaseItem(addedItem)

    const state = cartStore.getState()
    expect(state.items).toHaveLength(0)
    expect(state.totalCount).toBe(0)
    expect(state.totalAmount).toBe(0)
  })

  it('должен полностью очищать корзину при вызове clearCart', () => {
    cartStore.getState().setAddItemsToCart(mockWatch1)
    cartStore.getState().setAddItemsToCart(mockWatch2)

    expect(cartStore.getState().totalAmount).toBe(1300)

    cartStore.getState().clearCart()

    const state = cartStore.getState()
    expect(state.items).toEqual([])
    expect(state.totalCount).toBe(0)
    expect(state.totalAmount).toBe(0)
  })
})
