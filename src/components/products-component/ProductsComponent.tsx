import {useState} from "react";
import {useEffect} from "react";
import {getAllProducts} from "../../service/api.service.ts";
import {ProductComponent} from "../product-component/ProductComponent.tsx";
import type {IProduct} from "../../models/IProduct.ts";
import styles from './ProductsComponent.module.css'

export const ProductsComponent = () => {
    const [products, setProducts] = useState<IProduct[]>([])

    useEffect(() => {
        getAllProducts()
            .then((data) => setProducts(data));
    }, []);
    return (
        <div className={styles.wrapper}>
            {products.map((product) => (<ProductComponent key={product.id} product={product} />))}
        </div>
    );
};