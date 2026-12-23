import { tesloApi } from "../../config/api/tesloApi"
import type { Product } from "../../domain/entities/product";
import type { TesloProduct } from "../../infraestructure/interfaces/teslo-products.response";
import { ProductMapper } from "../../infraestructure/mappers/product.mapper";

export const getProductByPage = async (page: number, limit: number = 20): Promise<Product[]> => {

    try {
        const { data } = await tesloApi.get<TesloProduct[]>(`/products?limit=${limit}&offset=${page * 10}`);

        const products = data.map(tesloProduct => ProductMapper.tesloProductToEntity(tesloProduct));
        return products;

    } catch (error) {
        console.log(error);
        throw new Error('Error getting products');
    }

}