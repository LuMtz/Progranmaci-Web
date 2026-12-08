import { api } from '../../../conf/Api'
import type { Offer } from '../types'

export async function getOffers(page: number, limit: number): Promise<Offer[]> {
    const { data } = await api.get<Offer[]>('/offers', {
        params: { page, limit }
    })
    return data
}


