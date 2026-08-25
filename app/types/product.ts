export type ProductCategory = 
  | 'iphone' 
  | 'mac' 
  | 'ipad' 
  | 'watch' 
  | 'airpods' 
  | 'accessories'

export type ProductAvailability = 'in_stock' | 'out_of_stock' | 'preorder'
export type ProductCondition = 'new' | 'used'

export interface ProductColor {
  id: string
  name: string
  hex: string
}

export interface ProductMemory {
  id: string
  label: string
  price: number
  oldPrice?: number
}

export interface ProductCharacteristic {
  label: string
  value: string
}

export interface Product {
  id: number
  slug: string
  title: string
  characteristicsTitle?: string
  category: ProductCategory

  image: string
  images?: string[]

  memory?: string
  color?: string

  price: number
  oldPrice?: number

  availability: ProductAvailability
  condition: ProductCondition

  badge?: string
  description?: string

  colors?: ProductColor[]
  memories?: ProductMemory[]
  characteristics?: ProductCharacteristic[]

  batteryHealth?: number
  conditionLabel?: string
  recommended?: boolean
}