import {React, useState} from 'react';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import two from "../assets/two.jpeg";


function Home(){

    const instaImages = [
    "/images/i2.jpg",
    "/images/i3.jpg",
    "/images/i4.jpg",
    "/images/i5.jpg",
  ];


    return (
        <>
        <Hero/>

          {/* main section */}

          <section className='section-one my-[40px] mx-0 min-h-[100vh]'>
            <div className='container'>
                <div className='sec-one-left '>
                    {/* image here */}
                    <div>
                        <h3>Preserving Culture, One Bead at a Time</h3>
                        <p>
                            Maasai beadwork is more than decoration—it carries stories of heritage,
    strength, and identity. Every necklace, bracelet, and ornament is hand-woven
    with patterns that speak of family ties, celebrations, and the beauty of
    everyday life. Each piece is a bridge between tradition and the modern
    world, crafted with love and patience.
                        </p>
                        <a href='#' className='btn'>Explore the Gallery</a>
                    </div>
                </div>

                <div className='sec-one-right'>
                    <div className='work-content'>
                        <h3>Artistry Rooted in Community</h3>
                        <p>
                            Beadwork is a collective art. Behind every vibrant pattern is the guidance
    of elders, the laughter of women crafting together, and the wisdom passed
    down through generations. Namnyak draws inspiration from her Maasai
    community, blending ancient symbolism with contemporary style. The harmony
    of colors and shapes reflects not only personal creativity but also the
    spirit of unity that keeps this tradition alive.
                        </p>

                        <a href="#" className="btn">View Collections</a>
                    </div>

                    <div className='work-imgs'>
                        <div className='work-img-1'>
                            {/* image here */}
                        </div>
                        <div className='work-img-2'>
                            {/* image here */}
                        </div>
                    </div>

                    <h3>“Each bead carries a story, each pattern keeps the culture alive.”</h3>
                </div>
            </div>
          </section>

          <section className='section-two'>
            <div className='container'>
                <h2>Follow the Journey on Instagram</h2>
                <span>@namnyak_bead_art</span>
                <div className='insta-imgs'>
                    {/* images + overlay icons stay the same */}

                    {instaImages.map((src, idx)=>(
                        <div key={idx} className='relative group'>
                            <img 
                              src={src}
                              alt={`Instagram ${idx+1}`}
                              className='object-cover'

                            />

                            <div className='icon-overlay'>
                              <FontAwesomeIcon icon={faInstagram} />
                            </div>
                        </div>
                    ))}

                </div>
            </div>
          </section>

        <Footer/>
        </>
    )
}export default Home