const STORAGE_KEY = 'goldapple-favorites'

const parseFavoriteIds = (value: string): number[] => {
  try {
    const parsedValue: unknown = JSON.parse(value)

    if (!Array.isArray(parsedValue)) {
      return []
    }

    const validIds = parsedValue.filter((id): id is number => {
      return typeof id === 'number' && Number.isInteger(id)
    })

    return [...new Set(validIds)]
  } catch {
    return []
  }
}

export const useFavorites = () => {
  const favoriteIds = useState<number[]>('favorite-ids', () => [])
  const isLoaded = useState('favorite-loaded', () => false)

  const countFavorites = computed(() => {
    return favoriteIds.value.length
  })

  const loadFavorites = () => {
    if (!import.meta.client || isLoaded.value) {
      return
    }

    const storedFavorites = localStorage.getItem(STORAGE_KEY)

    if (storedFavorites) {
      favoriteIds.value = parseFavoriteIds(storedFavorites)
    }

    isLoaded.value = true
  }

  const saveFavorites = () => {
    if (!import.meta.client) {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
  }

  const isFavorite = (productId: number) => {
    return favoriteIds.value.includes(productId)
  }

  const addFavorite = (productId: number) => {
    loadFavorites()

    if (favoriteIds.value.includes(productId)) {
      return
    }

    favoriteIds.value.push(productId)
    saveFavorites()
  }

  const removeFavorite = (productId: number) => {
    loadFavorites()

    favoriteIds.value = favoriteIds.value.filter((id) => id !== productId)
    saveFavorites()
  }

  const toggleFavorite = (productId: number) => {
    loadFavorites()

    if (isFavorite(productId)) {
      removeFavorite(productId)
      return
    }

    addFavorite(productId)
  }

  const clearFavorites = () => {
    favoriteIds.value = []
    saveFavorites()
  }

  onMounted(() => {
    loadFavorites()
  })

  return {
    favoriteIds,
    countFavorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    loadFavorites
  }
}