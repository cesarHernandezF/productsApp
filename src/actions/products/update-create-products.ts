import { AxiosError, isAxiosError } from "axios";
import { tesloApi } from "../../config/api/tesloApi";
import { Product } from "../../domain/entities/product";

export const updateCreateProduct = (product: Partial<Product>) => {
    product.stock = isNaN(Number(product.stock)) ? 0 : Number(product.stock);
    product.price = isNaN(Number(product.price)) ? 0 : Number(product.price);;

    if (product.id && product.id !== 'new') {
        return updateProduct(product);
    }

    return createProduct(product);
}

const prepareImages = (images: string[]) => {
    //TODO revisar los files
    return images.map(
        image => image.split('/').pop()
    )
}

const updateProduct = async (product: Partial<Product>) => {
    const { id, images = [], ...res } = product;

    try {
        const checkeImages = prepareImages(images);

        const { data } = await tesloApi.patch(`/products/${id}`, {
            images: checkeImages,
            ...res
        });

        return data;
    } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.response?.data);
        }
        throw new Error(`Error al actualizar el producto`);
    }
}

const createProduct = async (product: Partial<Product>) => {

    const { id, images = [], ...res } = product;

    try {
        const checkeImages = prepareImages(images);

        const { data } = await tesloApi.post(`/products/`, {
            images: checkeImages,
            ...res
        });

        return data;
    } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.response?.data);
        }
        throw new Error(`Error al crear el producto`);
    }

}

