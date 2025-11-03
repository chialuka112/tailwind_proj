import React from "react";
import product1 from "../assets/profiteroles-with-cream-chocolate-glaze-plate-isolated-white-background.jpg";

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center bg-[#2d2d2d] pt-20 px-4 md:px-8 overflow-hidden">
        <div
        data-aos='zoom-in'
        data-aos-duration='1500'
        className=" relative w-ful max-w-6xl bg-[#e9c39b] rounded-4xl shadow-2xl flex flex-col md:flex-row
        items-center justify-between overflow-hidden px-8 md:px-16 md:h-[#580px]">
            <div className="max-w-lg text-center md:text-left space-y-6 z-10">
                <p data-aos="fade-down"
                data-aos-delay="300"
                data-aos-easing="ease-out-cubic"
                className="uppercase md:mt-0 mt-4 tracking-widest text-[#8b5e34] font-semibold">
                    Desserts
                </p>
                <div data-aos="fade-right"
                data-aos-delay="500"
                >
                    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                        Homemade Cakes with{""}
                        <span data-aos-delay='700'
                        className="text-[#b6723c] block md:inline">
                            Delicious Flavours
                        </span>
                    </h1>
                </div>
                <p data-aos="fade-up"
                data-aos-delay="900"
                className="text-gray-600">
                    Indulge in our delectable homemade cakes, crafted with love and bursting with delightful flavors that will satisfy your sweet cravings.
                    
                </p>
                <div data-aos='flip-up'
                data-aos-delay='1100'>
                    <button className="bg-[#2d2d2d] text-white px-8 py-3 rounded-full hover:bg-[#444] transition-all duration-300 hover:scale-105
                    shadow-lg">
                        Order Now
                    </button>
                </div>
            </div>
            <div className="relative flex justify-center md:justify-end">
                <div data-aos="fade-left"
                data-aoss-delay='700'
                data-aos-duration='1500'
                data-aos-ease='ease-out-cubic'
                className="relative">
                    <img src={product1} alt="cloth" className="w-[350px] md:w-[660px] md:h-[740px] object-contain drop-shadow-2xl animate-float" />
                </div>

            </div>
            

        </div>
        </section>
    )
}

export default Hero