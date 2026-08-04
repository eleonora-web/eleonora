import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import ProductCard from './ProductCard';

export default function ProductSlider({ products, title }) {
  if (!products?.length) return null;

  return (
    <section className="product-slider">
      {title && <h2 className="product-slider__title">{title}</h2>}
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={24}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
      <style>{`
        .product-slider__title { font-size: var(--fs-h2); margin-bottom: var(--sp-4); }
      `}</style>
    </section>
  );
}
