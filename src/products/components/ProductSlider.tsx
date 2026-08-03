
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import type { Product } from "../../interfaces/responses/product.response";
import { ProductCard } from "./ProductCard";
import { useRef } from "react";
import './ProductSlider.css';

interface Props {
  productos?: Product[];
}
export const ProductSlide = ({ productos }: Props) => {

  const sliderRef = useRef<HTMLDivElement>(null);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft -= 300;
    }
  };
  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollLeft += 300;
    }
  };

  return (

    <>
      <div className="product-slider-container">
        <MdChevronLeft
          size={40}
          className="slider-icon left"
          onClick={slideLeft}
        />


        <div className="product-slider" ref={sliderRef}>
          {productos?.map((product) => (
            <div key={product.id}>
              <ProductCard
                id={product.id}
                nombre={product.nombre}
                descripcion={product.descripcion}
                image={product.imageUrl}
                precio={product.precio}
                stock={product.stock}
              />
            </div>
          ))}
        </div>

        <MdChevronRight
          size={40}
          className="slider-icon right"
          onClick={slideRight}
        />
      </div>
    </>
  )
}
