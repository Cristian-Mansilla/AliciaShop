"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import img2 from "./assets/carrusel2.webp";
import img3 from "./assets/carrusel3.webp";
import img4 from "./assets/carrusel4.webp";
import loveLetter from "./assets/loveLetter.png";
import style from "./carrusel.module.css";

export const Carrusel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 3);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + 3) % 3);
  };

  return (
    <>
      {/* Contenedor del carrusel */}
      <div className="relative w-full overflow-hidden">
        
        {/* Contenedor de diapositivas */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {/* Diapositiva 1 */}
          <div
            className={`${style.bgCarrusel} grid grid-cols-1 md:grid-cols-2 items-center px-20 min-w-full`}
          >
            {/* Diapositiva de bienvenida */}
            <div className="relative flex flex-col h-100 items-center md:items-center">
              {/* Foto 1 */}
              <div className="absolute w-[150] h-[200] shadow-black shadow-lg -rotate-6 rounded-lg overflow-hidden translate-y-3">
                <Image
                  src={img2}
                  alt="..."
                  layout="fill"
                  className="object-cover"
                />
              </div>
              {/* Foto 2 */}
              <div className="absolute w-[150] h-[200] shadow-black shadow-lg rotate-8 -mt-6 rounded-lg overflow-hidden z-10 translate-30">
                <Image
                  src={img3}
                  alt="..."
                  layout="fill"
                  className="object-cover"
                />
              </div>
              {/* Foto 3 */}
              <div className="absolute w-[150] h-[200] shadow-black shadow-lg rotate-5 -mt-4 rounded-lg overflow-hidden translate-x-6 translate-y-50">
                <Image
                  src={img4}
                  alt="..."
                  layout="fill"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="bg-white/30 rounded p-4">
              <div className="relative w-[40] h-[40] md-auto">
                <Image src={loveLetter} alt="" />
              </div>
              <p className="text-center font-medium text-black">
                Bienvenidos a nuestra tienda 💕 Somos una mercería y lencería
                con una historia que comenzó en 1960, cuando nuestra abuela
                abrió las puertas de este negocio con mucha dedicación, esfuerzo
                y amor. Hoy, seguimos manteniendo viva esa tradición familiar,
                ofreciendo productos de mercería y lencería para acompañarte en
                cada proyecto y necesidad, con la misma atención y confianza de
                siempre. <br />
                📍 Nos encontrás en Chacabuco 253, Córdoba Capital, en pleno
                centro. Ahora también podés disfrutar de nuestra propuesta desde
                la comodidad de tu casa, a través de nuestra tienda online. Más
                de 60 años de historia, una tradición que continúa y el
                compromiso de siempre. ¡Gracias por elegirnos y ser parte de
                nuestra historia! ❤️
              </p>
              <div className="relative w-[40] h-[40] ml-auto rotate-50">
                <Image src={loveLetter} alt="" />
              </div>
            </div>
          </div>

          {/* Diapositiva 2 */}
          <div
            className={`${style.bgCarrusel} grid grid-cols-1 md:grid-cols-2 items-center px-20 min-w-full`}
          >
            {/* Diapositiva de bienvenida */}
            <div className="relative flex flex-col h-100 items-center md:items-center">
              {/* Foto 1 */}
              <div className="absolute w-[150] h-[200] shadow-black shadow-lg -rotate-6 rounded-lg overflow-hidden translate-y-3">
                <Image
                  src={img2}
                  alt="..."
                  layout="fill"
                  className="object-cover"
                />
              </div>
              {/* Foto 2 */}
              <div className="absolute w-[150] h-[200] shadow-black shadow-lg rotate-8 -mt-6 rounded-lg overflow-hidden z-10 translate-30">
                <Image
                  src={img3}
                  alt="..."
                  layout="fill"
                  className="object-cover"
                />
              </div>
              {/* Foto 3 */}
              <div className="absolute w-[150] h-[200] shadow-black shadow-lg rotate-5 -mt-4 rounded-lg overflow-hidden translate-x-6 translate-y-50">
                <Image
                  src={img4}
                  alt="..."
                  layout="fill"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="bg-white/30 rounded p-4">
              <div className="relative w-[40] h-[40] md-auto">
                <Image src={loveLetter} alt="" />
              </div>
              <p className="text-center font-medium text-black">
                Bienvenidos a nuestra tienda 💕 Somos una mercería y lencería
                con una historia que comenzó en 1960, cuando nuestra abuela
                abrió las puertas de este negocio con mucha dedicación, esfuerzo
                y amor. Hoy, seguimos manteniendo viva esa tradición familiar,
                ofreciendo productos de mercería y lencería para acompañarte en
                cada proyecto y necesidad, con la misma atención y confianza de
                siempre. <br />
                📍 Nos encontrás en Chacabuco 253, Córdoba Capital, en pleno
                centro. Ahora también podés disfrutar de nuestra propuesta desde
                la comodidad de tu casa, a través de nuestra tienda online. Más
                de 60 años de historia, una tradición que continúa y el
                compromiso de siempre. ¡Gracias por elegirnos y ser parte de
                nuestra historia! ❤️
              </p>
              <div className="relative w-[40] h-[40] ml-auto rotate-50">
                <Image src={loveLetter} alt="" />
              </div>
            </div>
          </div>
        </div>

        {/* Indicadores */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentSlide === index ? "bg-pink-500" : "bg-gray-300"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
        </div>

        {/* Botones de desplazamiento */}
        <button
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full z-20"
          id="prev-slide"
          onClick={prevSlide}
        >
          &#8249;
        </button>
        <button
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full z-20"
          id="next-slide"
          onClick={nextSlide}
        >
          &#8250;
        </button>
      </div>
    </>
  );
};
