import React from "react";
import Title from "./Title";
import assets from '../assets/assets'

const Contact = () => {
    return (
        <div className="flex flex-col items-center py-20 px-4">
            <div className='text-center mb-2 '>
                <Title 
                title="Reach out to us"

                desc="From strategy to execution, 
                    we craft digital solutions that move your business forward"
                />
            </div>

            
                <form className="flex flex-col space-y-6 mt-10 w-full max-w-2xl mx-auto py-2">
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        <div className='flex flex-col'>
                            <label className="text-[#334155] font-semibold mb-3 text-lg"
                            htmlFor="name">
                                Your name
                            </label>
                            <div className="relative flex items-center group">
                                <div className='absolute left-4 pointer-events-none'>
                                    <img src={assets.person_icon} alt="" 
                                    className='w-5 h-5 opacity-60' />
                                </div>
                                <input type="text" id="name" name="name" 
                                className="w-full border border-slate-200 rounded-xl 
                                py-4 pl-12 pr-4 outline-none 
                                focus:border-blue-500 transition-all" 
                                placeholder="Enter Your name" required />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <label className="text-[#334155] font-semibold mb-3 text-lg"
                            htmlFor="email">
                                Email id
                            </label>
                            <div className="relative flex items-center group">
                                <div className='absolute left-4 pointer-events-none'>
                                    <img src={assets.email_icon} alt="" 
                                    className='w-6 h-6 opacity-60 
                                    group-focus-within:opacity-100 transition-opacity' />
                                </div>
                                <input type="email" id="email" name="email" 
                                className="w-full border border-slate-200 rounded-2xl 
                                py-4 pl-12 pr-4 text-slate-700 placeholder:text-slate-400 
                                outline-none focus:border-blue-500 focus:ring-4 
                                focus:ring-blue-500/10 transition-all" 
                                placeholder="Enter Your email" required />
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col'>
                        <label className="text-[#334155] font-semibold mb-3 text-lg"
                        htmlFor="message">
                            Message
                        </label>
                        
                        <textarea id="message" name="message" 
                        className="w-full border border-slate-200 rounded-2xl 
                        py-4 pl-12 pr-4 text-slate-700 placeholder:text-slate-400 
                        outline-none focus:border-blue-500 focus:ring-4 
                        focus:ring-blue-500/10 transition-all" 
                        placeholder="Enter Your message" required />
                    </div>

                    <button type="submit" className='w-fit flex items-center 
                    gap-3 bg-[#5243EF] text-white px-10 py-4 rounded-full 
                    font-medium hover:bg-[#4335d6] transition-all shadow-lg 
                    shadow-indigo-200'>

                        Submit <img src={assets.arrow_icon} width={15} className="invert" alt="" />
                    </button>

                </form> 
        </div>
    );
};

export default Contact;