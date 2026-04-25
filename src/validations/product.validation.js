import {z} from 'zod'

export const productSchema =z.object ({
    name: z.string().min(1, 'Name wajib diisi'),
    description: z.string().min(1, 'Description wajib diisi'),
    price: z.number().positive('Price harus lebih dari 0 '),
    stock: z.number().int().min(0, 'Stock tidak boleh negatif'),
    image: z.string().min(1, 'image wajib diisi'),
    categoryId: z.string().min(1, 'CategoryId wajib diisi')
})

