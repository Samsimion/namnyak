import {React, useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons/faEnvelope';


function Footer(){


    return(
        <>
          <footer className='footer bg-[var(--dark)] text-[#fff] text-center py-[40px] px-0'>
            <div className='footer-container container ' >
                <div>
                    <h2 className='text-[var(--lightGreen)] font-medium text-[36px] tracking-[7px]  '>Namnyak Kotokoti</h2>
                    <p className='opacity-[70]'>
                        Celebrating Maasai beadwork and cultural artistry through timeless
        handmade designs. Explore unique jewelry, stories from the community,
        and modern takes on traditional craft.
                    </p>

                    
                </div>
                <div>

                    <h3>Stay Updated!</h3>
                    <p> Subscribe to updates on new beadwork collections, cultural insights, and community projects. </p>



                    <div className='subs bg-[#000] w-[350px] flex justify-between item-center my-[30px] mx-auto  '>
                        <FontAwesomeIcon className='text-[26px] basis-[10%] block' icon={faEnvelope} />
                        <input type='email' id='email' placeholder='Enter your email' className='border-none bg-transparent basis-[60%] text-[18px] outline-0 text-[#fff] py-0 px-[5px] '/>
                        <button className='font-bold text-[16px] py-[15px] px-0 bg-[var(--lightGreen)] transition[var(--transition)] cursor-pointer basis-[30%] hover:text-white transition-all duration-500 ease-in-out ' type='submit'>SUBSCRIBE</button>
                        
                    </div>
                </div>
            </div>
            <p className='text-center text-[14px]'>
                © {new Date().getFullYear()} Namnyak KotiKoti | Developed by{" "}
                <a
                  href='https://webdevelopersamporfolio.netlify.app/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='sam'
                >
                    Samuel Simion
                </a> 
            </p>
          </footer>
        </>
    )

}export default Footer