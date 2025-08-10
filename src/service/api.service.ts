import type {IProduct} from "../models/IProduct.ts";
import type {ProductsResponseDummyJson} from "../models/ProductsResponseDummyJson.ts";


const endpointProduct = import.meta.env.VITE_BASE_URL + '/products';

export const getAllProducts = async ():Promise<IProduct[]> => {
    const response: ProductsResponseDummyJson = await fetch(endpointProduct)
    .then(value => value.json())

    return response.products
}