export const useGlobalSearch = () => {
  const isSearchOpen = useState<boolean>(
    'global-search-open',
    () => false
  )

  const openSearch = () => {
    isSearchOpen.value = true
  }

  const closeSearch = () => {
    isSearchOpen.value = false
  }

  const toggleSearch = () => {
    isSearchOpen.value = !isSearchOpen.value
  }

  return {
    isSearchOpen,
    openSearch,
    closeSearch,
    toggleSearch
  }
}