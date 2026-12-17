import Image from "next/image";
import { Product } from "./interface";
import style from "./products.module.css";
// IMAGEN DE PRODUCTO POR DEFECTO
import defaultPicture from "../../../public/default.webp";

// DATA
export const products: Product[] = [
  {
    id: "1",
    name: "corpiño",
    category: "categoria",
    price: 100,
    color: ["blue", "red", "brown", "yellow"],
    image: defaultPicture.src,
  },
  {
    id: "2",
    name: "top",
    category: "categoria",
    price: 100,
    color: ["blue", "red"],
    image: defaultPicture.src,
  },
  {
    id: "3",
    name: "pijama",
    category: "categoria",
    price: 100,
    color: ["blue", "red"],
    image: defaultPicture.src,
  },
  {
    id: "4",
    name: "camisón",
    category: "categoria",
    price: 100,
    color: ["blue", "red"],
    image: defaultPicture.src,
  },
  {
    id: "5",
    name: "camisón",
    category: "categoria",
    price: 100,
    color: ["blue", "red"],
    image: defaultPicture.src,
  },
];

// FUNCION PARA RENDERIZAR PRODUCTOS
export const productRenderer = (product: Product) => {
  return (
    <div className={style.productCard}>
      <span>{product.id}</span>
      <Image
        className={style.productImage}
        src={product?.image || defaultPicture.src}
        alt="" 
        width= {120}
        height= {140}
      />
      <div>
        <h3 className={style.productInfo}>{product.name}</h3>
        <p className={style.description}>{product.category}</p>
        <label htmlFor="">Color</label>
        <select>
          {product.color?.map((color, i) => {
            return (
              <option key={`${i}`} className={style.colors}>
                {color}
              </option>
            );
          })}
        </select>
      </div>
      <p className={style.price}>{product.price}</p>
    </div>
  );
};
