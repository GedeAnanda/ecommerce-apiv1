import {z} from 'zod'

export const addToCartSchema = z.object({
    productId: z.string().min(1,'ProductId wajib di isi'),
    quantity: z.number().int().positive('Quantity harus lebih dari 0')
})

export const updateCartSchema = z.object({
    quantity: z.number().int().positive('Quantity harus lebih dari 0 ')
})