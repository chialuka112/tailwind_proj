import React from "react";
import { Clock, MapPin, Phone } from "lucide-react";

const   Contact = () => {
    return (
        <div className="bg-[#2d2d2d] py-20 px-4 scroll-m-32 overflow-hidden" id="contact">
            <section className="flex items-center justify-center ">
                <div
                data-aos='zoom-in'
                data-aos-duration='1000'
                data-aos-easing='ease-out-cubic'
                className="w-full max-w-4xl bg-[#e9c39b] rounded-4xl shadow-2xl p-8 md:p-12">
                    <h2
                    data-aos='fade-down'
                    data-aos-delay='200'
                    data-aos-duration='800'
                    className="text-3xl font-bold text-gray-900 text-center mb-8">
                       Visit <span className=" text-[#b6723c]">
                        Our Store
                       </span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div data-aos='fade-right'
                        data-aos-delay='300'
                        data-aos-duration='800'
                        className=" text-center p-6 bg-white/50 rounded-2xl hover:scale-105 
                        transition transform duration-300 hover:shadow-xl">
                            <div data-aos='zoom-in'
                            data-aos-delay='500'
                            data-aos-duration='700'
                            className="w-12 h-12 bg-[#8b5e34] rounded-full flex items-center justify-center
                            mx-auto mb-3">
                                <MapPin className="w-6 h-6 text-white"/>

                            </div>
                            <h3 
                            data-aos='fade-down'
                            data-aos-delay='400'
                            data-aos-duration='600'
                            className=" font-bold text-gray-900 mb-2">
                                Address
                            </h3>
                            <p data-aos='fade-up'
                            data-aos-delay='500'
                            data-aos-duration='500'
                            className="text-gray-700 text-sm">
                                No 1, Sarah Faboyede <br/> Ikeja,  Lagos State, Nigeria
                            </p>

                        </div>
                        {/* Contact card 1 */}
                             <div data-aos='fade-right'
                        data-aos-delay='300'
                        data-aos-duration='800'
                        className=" text-center p-6 bg-white/50 rounded-2xl hover:scale-105 
                        transition transform duration-300 hover:shadow-xl">
                            <div data-aos='zoom-in'
                            data-aos-delay='500'
                            data-aos-duration='700'
                            className="w-12 h-12 bg-[#8b5e34] rounded-full flex items-center justify-center
                            mx-auto mb-3">
                                <Phone className="w-6 h-6 text-white"/>

                            </div>
                            <h3 
                            data-aos='fade-down'
                            data-aos-delay='400'
                            data-aos-duration='600'
                            className=" font-bold text-gray-900 mb-2">
                                Contact
                            </h3>
                            <p data-aos='fade-up'
                            data-aos-delay='500'
                            data-aos-duration='500'
                            className="text-gray-700 text-sm">
                                +234 (9061345678) <br/> 
                                cjluka2002@gmail.com
                            </p>

                        </div>
                        {/* Hours card 2 */}
                             <div data-aos='fade-right'
                        data-aos-delay='300'
                        data-aos-duration='800'
                        className=" text-center p-6 bg-white/50 rounded-2xl hover:scale-105 
                        transition transform duration-300 hover:shadow-xl">
                            <div data-aos='zoom-in'
                            data-aos-delay='500'
                            data-aos-duration='700'
                            className="w-12 h-12 bg-[#8b5e34] rounded-full flex items-center justify-center
                            mx-auto mb-3">
                                <Clock className="w-6 h-6 text-white"/>

                            </div>
                            <h3 
                            data-aos='fade-down'
                            data-aos-delay='400'
                            data-aos-duration='600'
                            className=" font-bold text-gray-900 mb-2">
                                Hours
                            </h3>
                            <p data-aos='fade-up'
                            data-aos-delay='500'
                            data-aos-duration='500'
                            className="text-gray-700 text-sm">
                                Mon - Fri: 9:00 AM - 8:00 PM <br/>
                                Sat - Sun: 10:00 AM - 6:00 PM
                            </p>

                        </div>
                    </div>
                    <div data-aos='fade-up'
                    data-aos-delay='400'
                    data-aos-duration='800'
                    className="mt-8 text-center ">
                        <button className="bg-[#2d2d2d] text-white px-8 py-3 rounded-full hover:bg-[#444]
                        transition hover:scale-105 transform duration-300">
                            Get Directions
                        </button>
                    </div>
                </div>
                </section>
            </div>
    )
}

export default Contact;