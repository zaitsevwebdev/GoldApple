const STORAGE_KEY = 'goldapple-recently-viewed'
const MAX_ITEMS_COUNT = 10

export const useRecentlyViewed = () => {
  const recentlyViewedIds = useState<number[]>('recently-viewed-ids', () => [])
  const isRecentlyViewedLoaded = useState<boolean>('recently-viewed-loaded', () => false)

  const saveRecentlyViewed = () => {
    if (!import.meta.client) {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentlyViewedIds.value))
  }

  const loadRecentlyViewed = () => {
    if (!import.meta.client || isRecentlyViewedLoaded.value) {
      return
    }

    const savedIds = localStorage.getItem(STORAGE_KEY)

    if (savedIds) {
      try {
        const parsedIds: unknown = JSON.parse(savedIds)

        recentlyViewedIds.value = Array.isArray(parsedIds)
          ? parsedIds.filter((id): id is number => typeof id === 'number')
          : []
      } catch {
        recentlyViewedIds.value = []
      }
    }

    isRecentlyViewedLoaded.value = true
  }

  const addRecentlyViewed = (productId: number) => {
    loadRecentlyViewed()

    recentlyViewedIds.value = [
      productId,
      ...recentlyViewedIds.value.filter(id => id !== productId)
    ].slice(0, MAX_ITEMS_COUNT)

    saveRecentlyViewed()
  }

  const clearRecentlyViewed = () => {
    recentlyViewedIds.value = []
    saveRecentlyViewed()
  }

  return {
    recentlyViewedIds,
    loadRecentlyViewed,
    addRecentlyViewed,
    clearRecentlyViewed
  }
}