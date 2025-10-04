import {React, useState} from 'react'
import Hero from '../components/Hero'
import Footer from '../components/Footer'


function Gallery(){

    const galleryImages= [
        'images/ten.jpeg',
        'img1',
        'img1',
        'img1',
        'img1',
        'img1',
    ]

    return (
        <>
         <Hero/>

           <section className='secion-three'>
            <div className='container'>
                <div className='gallery'>

                    {galleryImages.map((src ,idx)=>(
                        <a href='img1'>
                            <div className='single-img'>
                                <img src ={src} alt={`gallery image ${idx+1}`} />
                                <div className='single-img-content'>
                                    <h3>Beautiful work</h3>
                                </div>
                            </div>
                        </a>
                    ))}
                </div> 
            </div>
         </section>

         <Footer/>

        </>
    )
}export default Gallery