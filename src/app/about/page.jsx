import Title from '@/Components/Title';
import Link from 'next/link';
import React from 'react';

const About = () => {
    return (
        <div>
           <Title> <h3>Welcome to A About Page</h3></Title>
           <nav className='space-x-5'>
            <Link href={"/about/contact"}>Contact</Link>
            <Link href={"/about/teams"}>Teams</Link>
           </nav>
        </div>
    );
};

export default About;