import {React, useState} from 'react';
import {Search, X,Menu} from 'lucide-react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faTwitter, faInstagram, faPinterest } from "@fortawesome/free-brands-svg-icons";
import { Link } from 'react-router-dom';
import one from "../assets/one.jpeg";
import two from "../assets/two.jpeg";

function Hero(){
    const [isNavOpen, setIsNavOpen] =useState(false);
    return (
        <>
        {/* start of header */}
        <header className='header min-h-screen relative bg-cover bg-center text-white'   style={{backgroundImage:`linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${one})`}}>
            <div className='nav-section'>
                <div className='brand-and-navBtn relative bg-black flex justify-between items-center text-2xl font-medium py-[25px] px-[15px] z-[999] h-[90px]'>
                    <span className='band-name  capitalize cursor-pointer tracking-[5px] '>
                        Namnyak KotiKot
                    </span>
                    <span className='navBtn flexs w-[40px] h-[40px] cursor-pointer boader border-[var(--white)]  hover:bg-[var(--white)] hover:text-black hover[var(--transition)] '
                      onClick={()=> setIsNavOpen(!isNavOpen)}
                    >
                        {isNavOpen ?<X/>: <Menu className='fas fa-bars'/>}



                        
                    </span>
                </div>

                {/* navigation menu */}
                <nav className={`top-nav bg-black transition-all duration-500 ease-in-out ${
                    isNavOpen? 'translate-y-0': '-translate-y-[600px]'
                 }`}>
                    <ul >
                        <li> <Link className='active' to='/'>  Home </Link> </li>
                        <li><Link to='/gallery'>Gallery</Link></li>
                        <li><Link to='blogs'>Blog</Link></li>
                        <li><Link to='/contacts'>Contacts</Link></li>

                    </ul>
                </nav>

                <span className='search-icon hidden '>
                    <Search />
                </span>
            </div>

            <div className='container about'>
                <div className='about-content  '>
                    <div className='about-img flexs bg-[#fff] w-[150px] h-[150px] my-[0] mx-auto rounded-full'>
                        <img className='w-[140px] h-[140px] rounded-full overflow-hidden' src='' alt='artgb'/>
                    </div>
                    <h2 className='text-[48px] text-center mb-[35px] text-[var(--lightGreen)]' >I'm Namnyak kotikot</h2>
                    <h3 className='text-[#fff] weight-100 text-[30px] bg-[rgba(255,255,255,0.1)]  w-[400px] my-[35px] mx-auto text-center ' > Beed Art | Cultural </h3>
                    <blockquote className='text-[20px] w-[60vw] text-center weight-300 opacity-90 mt-[45px] mb-[15px] mx-auto '>
                        Welcome to my professional portfolio, which presents a curated selection of my work in
                        bead and leather artistry. Rooted in traditional craftsmanship and cultural heritage, my
                        creations combine meticulous beadwork with high-quality leather to produce pieces that
                        embody both historical significance and contemporary design.
                        This portfolio highlights my dedication to preserving cultural artistry through innovative
                        expression. Each item reflects the skill, patience, and knowledge cultivated through
                        years of self-teaching and familial guidance.

                    </blockquote>

                    <div className='social-icons w-[350px] mt-[40px] mb-[10px] mx-auto pb-30px '>
                        <ul className=' flex justify-around'>
                            <a><li>
                                <a href='coming soon'><FontAwesomeIcon icon={faFacebook} /></a>
                            </li></a>

                            <a href='sam'><li>
                                <a href='coming soon'> < FontAwesomeIcon icon={faTwitter}/>  </a>
                            </li></a>

                            <a><li>
                                <a href='coming soon'><FontAwesomeIcon icon={faInstagram}/></a>
                            </li></a>
                            <a><li>
                                <a href='coming soon'><FontAwesomeIcon icon={faPinterest}/></a>
                            </li></a>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
        {/* end of header */}
        </>
    )

}export default Hero