import React from "react"
import product1 from "../assets/icecream-dessert-with-bitter-chocolate-sauce-white-saucer.jpg";
import product2 from "../assets/profiteroles-with-cream-chocolate-glaze-plate-isolated-white-background.jpg";
import product3 from "../assets/side-view-layered-fruit-dessert-with-whipped-cream-chocolate-syrup-plate.jpg";
import product4 from "../assets/side-view-layered-fruit-dessert-with-whipped-cream-chocolate-syrup-plate.jpg";
import product5 from "../assets/side-view-layered-fruit-dessert-with-whipped-cream-chocolate-syrup-plate.jpg";
const Products = () =>{
    const dresses =  [ 
        { id:1, title: 'chocalate cake', price: '$9.99', tag:'New', image:product1},
        {id:2, title: 'chocalate cake', price: '$9.99', tag:'New', image:product2},
        {id:3, title: 'chocalate cake', price: '$9.99', tag:'New', image:product3},
        {id:4, title: 'chocalate cake', price: '$9.99', tag:'New', image:product4},
        {id:5, title: 'chocalate cake', price: '$9.99', tag:'New', image:product5}

    ]
    return(
        <section className="py-20 bg-[#2d2d2d] overflow-hidde " id="products">
            <div className="container mx-auto px-6 md:px-10">
                {/*title*/}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10"
                data-aos='fade-down'
                data-aos-duration='1000'
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Our <span className="text-[#e3985a]">Dersert</span>
                    </h2>

                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                    {dresses.map((item, index) =>(
                        <div key={item.id}
                        data-aos='fade-up'
                        data-aos-delay={index * 100}
                        data-aos-duration= '800'
                        data-aos-easing='ease-out-cubic'
                        className="relative bg-[#fffaf5] rounded-2xl shadow-lg hover:shadow-2xl transition p-5
                        text-center hover:scale-105 transform duration-300">
                            <span className="absolute top-4 left-4 bg-[#e3985a] text-white text-xs px-3
                            py-1 rounded-full">
                                {item.tag}
                            </span>
                            {/*image */}
                        <img src={item.image} alt={item.title} className="w-[160px] h-[160px] mx-auto object-contain"
                        />
                        {/*title and prefix */}
                        <h3 className="text-lg font-semibold text-gray-800 mt-4 ">
                            {item.title}
                        </h3>
                        <p className="text-[#b6723c] font-bold text-l mt-2">
                            {item.price}
                        </p>
                        {/*button*/}
                        <button className="mt-4 bg-[#2d2d2d] text-white pxx-6 py-2 rounded-full hover:bg-[#444]
                        tansition hover:scale-105"
                        data-aos='zoom-in'
                        data-aos-delay={index * 100 + 300}
                        data-aos-duration= '500'> 
                            Order
                        </button>
                        </div>
                         

                    ))}
                </div>
            </div>
        </section>

    )
}

export default Products