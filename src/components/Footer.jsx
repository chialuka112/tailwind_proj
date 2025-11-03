import { Mail, MapPin, Phone, Instagram, Facebook, Cake } from "lucide-react";
import React from "react";

const Footer = () => {
    return (
        <footer className="bg-white text-gray-800 border-t border-gray-200 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                            <Cake className="w-8 h-8 text-[#b6723c]"/>
                            <span className="text-2xl font-bold text-gray-800">
                                desiged by <span className="text-[#b6723c]">Sparkle Ny</span> 
                            </span>

                        </div>
                        <p className="text-gray-600 text-sm">
                            lorem ipsum dolor sit amet, consectetur adipiscing elit.
                            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

                        </p>
                    </div>
                    {/* contact info */}
                    <div className="text-center">
                       <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                                <Phone className="w-5 h-5 text-[#b6723c]"/>
                                <span className="text-gray-700">
                                    +234 801 234 5678 
                                    </span>
                                
                                </div>
                                <div className="flex items-center justify-center gap-2">
                                <Mail className="w-5 h-5 text-[#b6723c]"/>
                                <span className="text-gray-600">
                                    sparkleny@gmail.com
                                    </span>
                                
                                </div>
                                 <div className="flex items-center justify-center gap-2">
                                <MapPin className="w-5 h-5 text-[#b6723c]"/>
                                <span className="text-gray-600">
                                    Lagos, Nigeria 
                                    </span>
                                
                                </div> 



                        </div> 
                    </div>
                    {/* social&hours */}
                    <div className="text-center md:text-right ">
                        <div className="flex justify-center md:justify-end gap-4 mb-4">
                            <a href="#" className="text-gray-600 hover:text-[#b6723c] transition-colors">
                                <Instagram className="w-6 h-6"/>
                            </a>
                            <a href="#" className="text-gray-600 hover:text-[#b6723c] transition-colors">
                                <Facebook className="w-6 h-6"/>
                            </a>

                        </div>
                        <p className="text-gray-600 text-sm">
                            Open Daily
                        </p>
                        </div>
                </div>
            </div>
            {/* bottom footer */}
            <div className="border-t border-gray-300">
                <div className="max-w-6xl mx-auto px-4 md:px-8 py-4">
                    <div className=" flex flex-col md:flex-row justify-between items-center
                    gap-2 text-sm text-gray-500">
                        <p className="flex items-center gap-1">
                            &copy; {new Date().getFullYear()} Sparkle Ny. All rights reserved. <br/>
                            
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-[#b6723c] transition-colors">Privacy</a>
                            <a href="#" className="hover:text-[#b6723c] transition-colors">Terms of Service</a>
                            <a href="#" className="hover:text-[#b6723c] transition-colors">Contact</a>
                        </div>

                    </div>

            </div>
        </div>
        </footer>
    )
};
export default Footer;