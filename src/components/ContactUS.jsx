import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast';
import { motion } from "motion/react" // eslint-disable-line no-unused-vars

const ContactUS = () => {

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        formData.append("access_key", "7fcdb8d9-bb4e-428e-8e51-dea46db557dd");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();
            if (data.success) {
                toast.success("Message sent successfully!");
                event.target.reset();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{once: true}}
            transition={{ staggerChildren: 0.2}}
            id='contact-us' 
            className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
            <Title title="Reach out to us"
                desc="From strategy to execution, we craft digital solutions that move your business forward" />

            <motion.form
                initial={{opacity: 0, y: 30}}
                whileInView={{opacity: 1, y: 0}}
                transition={{ duration: 0.5, delay: 0.4}}
                viewport={{ once: true}}
                onSubmit={onSubmit} className="flex flex-col space-y-6 mt-10 w-full max-w-4xl mx-auto text-left">
                
                {/* Grille pour Nom et Email */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    
                    {/* Nom */}
                    <div className='flex flex-col'>
                        <p className='mb-3 text-lg font-semibold text-[#334155] dark:text-white/90'>Your name</p>
                        <div className='relative flex items-center group'>
                            <div className='absolute left-4 pointer-events-none'>
                                <img src={assets.person_icon} alt="" className='w-5 h-5 opacity-60' />
                            </div>
                            <input type="text" name="name" placeholder='Enter your name' 
                                className='w-full border border-slate-200 dark:border-gray-700 dark:bg-gray-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all text-sm' required />
                        </div>
                    </div>

                    {/* Email */}
                    <div className='flex flex-col'>
                        <p className='mb-3 text-lg font-semibold text-[#334155] dark:text-white/90'>Email id</p>
                        <div className='relative flex items-center group'>
                            <div className='absolute left-4 pointer-events-none'>
                                <img src={assets.email_icon} alt="" className='w-5 h-5 opacity-60' />
                            </div>
                            <input type="email" name="email" placeholder='Enter your email' 
                                className='w-full border border-slate-200 dark:border-gray-700 dark:bg-gray-800 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-blue-500 transition-all text-sm' required />
                        </div>
                    </div>

                </div>

                {/* Message */}
                <div className='flex flex-col'>
                    <p className='mb-3 text-lg font-semibold text-[#334155] dark:text-white/90'>Message</p>
                    <textarea name="message" rows={8} placeholder='Write your message...'
                        className='w-full border border-slate-200 dark:border-gray-700 dark:bg-gray-800 rounded-2xl py-4 px-6 outline-none focus:border-blue-500 transition-all text-sm resize-none' required />
                </div>

                {/* Bouton Submit */}
                <button type="submit" className='w-fit flex items-center gap-3 bg-[#5243EF] text-white px-10 py-4 rounded-full font-medium hover:bg-[#4335d6] transition-all shadow-lg shadow-indigo-100'>
                    Submit <img src={assets.arrow_icon} alt="" className='w-4 invert' />
                </button>
            </motion.form>

        </motion.div>
    )
}

export default ContactUS