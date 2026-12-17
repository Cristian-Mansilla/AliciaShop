export interface Product {
    id: string
    name: string
    category: string
    price: number
    color: Array<string>
    image?: string
    active?: boolean
    discount?: number
}