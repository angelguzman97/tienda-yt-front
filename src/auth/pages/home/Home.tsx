import { Carousel } from "react-bootstrap"
import img1 from "../../../images/img1.jpg";
import img2 from "../../../images/img2.jpg";
import img3 from "../../../images/img3.jpg";
import './home.css';
import { ProductSlide } from "../../../products/components/ProductSlider";
import { useProducts } from "../../../hooks/useProducts";
const images = [img1, img2, img3];

export const Home = () => {
  const { productos } = useProducts();

  return (
    <>
      <div id="main-corousel" className="carousel">
        <Carousel>
          {images.map((img, index) => (
            <Carousel.Item key={index}>
              <img src={img} alt={`Slide ${index + 1}`} className="d-block w-100 carousel-image" />
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
      <div className="w-auto">
        <ProductSlide productos={productos || []} />
      </div>
    </>
  )
}
