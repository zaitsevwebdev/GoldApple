import type { CartItem } from '~/types/cart'

import { products } from '~/data/products'

const STORAGE_KEY = 'goldapple-cart'

const isCartItem = (value: unknown): value is CartItem => {
  if (!value || typeof value !== 'object') {
    return false
  }

  const item = value as Partial<CartItem>

  return (
    typeof item.productId === 'number'
    && typeof item.quantity === 'number'
    && (item.memoryId === undefined || typeof item.memoryId === 'string')
    && (item.colorId === undefined || typeof item.colorId === 'string')
  )
}

const parseCartItems = (value: string): CartItem[] => {
  try {
    const parsedValue: unknown = JSON.parse(value)

    return Array.isArray(parsedValue)
      ? parsedValue.filter(isCartItem)
      : []
  } catch {
    return []
  }
}

export const useCart = () => {
  const items = useState<CartItem[]>('cart-items', () => [])
  const isLoaded = useState('cart-loaded', () => false)

  const loadCart = () => {
    if (!import.meta.client || isLoaded.value) {
      return
    }

    const savedItems = localStorage.getItem(STORAGE_KEY)

    if (savedItems) {
      items.value = parseCartItems(savedItems)
    }

    isLoaded.value = true
  }

  const saveCart = () => {
    if (!import.meta.client) {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  const addToCart = (
    productId: number,
    memoryId?: string,
    colorId?: string
  ) => {
    loadCart()

    const existingItem = items.value.find((item) => {
      return (
        item.productId === productId
        && item.memoryId === memoryId
        && item.colorId === colorId
      )
    })

    if (existingItem) {
      existingItem.quantity += 1
    } else {
      items.value.push({
        productId,
        memoryId,
        colorId,
        quantity: 1
      })
    }

    saveCart()
  }

  const removeFromCart = (index: number) => {
    if (!items.value[index]) {
      return
    }

    items.value.splice(index, 1)
    saveCart()
  }

  const updateQuantity = (index: number, quantity: number) => {
    const item = items.value[index]

    if (!item) {
      return
    }

    if (quantity < 1) {
      removeFromCart(index)
      return
    }

    item.quantity = quantity
    saveCart()
  }

  const updateMemory = (index: number, memoryId: string) => {
    const item = items.value[index]

    if (!item) {
      return
    }

    item.memoryId = memoryId
    saveCart()
  }

  const updateColor = (index: number, colorId: string) => {
    const item = items.value[index]

    if (!item) {
      return
    }

    item.colorId = colorId
    saveCart()
  }

  const clearCart = () => {
    items.value = []
    saveCart()
  }

  const resolvedItems = computed(() => {
    return items.value
      .map((cartItem, index) => {
        const product = products.find((productItem) => {
          return productItem.id === cartItem.productId
        })

        if (!product) {
          return null
        }

        const memory = product.memories?.find((memoryItem) => {
          return memoryItem.id === cartItem.memoryId
        })

        const color = product.colors?.find((colorItem) => {
          return colorItem.id === cartItem.colorId
        })

        const price = memory?.price ?? product.price
        const oldPrice = memory?.oldPrice ?? product.oldPrice

        return {
          index,
          cartItem,
          product,
          memory,
          color,
          price,
          oldPrice,
          totalPrice: price * cartItem.quantity
        }
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
  })

  const countCart = computed(() => {
    return items.value.reduce((totalQuantity, item) => {
      return totalQuantity + item.quantity
    }, 0)
  })

  const subtotal = computed(() => {
    return resolvedItems.value.reduce((totalPrice, item) => {
      return totalPrice + item.totalPrice
    }, 0)
  })

  const total = computed(() => {
    return subtotal.value
  })

  return {
    items,
    resolvedItems,
    countCart,
    subtotal,
    total,
    loadCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateMemory,
    updateColor,
    clearCart
  }
}