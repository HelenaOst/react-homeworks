import type {IProduct} from "./IProduct.ts";

export interface ProductsResponseDummyJson{
    products: IProduct[];
    total: number;
    skip: number;
    limit: number;
}