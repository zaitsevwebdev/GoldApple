export type CatalogSort =
  | 'popular'
  | 'price-asc'
  | 'price-desc'

export interface CatalogFilters {
  categories: string[]
  availability: string[]
  conditions: string[]

  colors: string[]
  memories: string[]

  minPrice: number | null
  maxPrice: number | null
}