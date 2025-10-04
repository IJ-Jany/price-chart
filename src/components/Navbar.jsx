import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

 const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "Tickets",
    path: "/tickets"
  },
  {
    id: 3,
    name: "Task Status",
    path: "/status"
  },
  {
    id: 4,
    name: "Resolved",
    path: "/resolved"
  },
  {
    id: 5,
    name: "Profile",
    path: "/profile"
  }
];


const Navbar = () => {

    const[open,setOpen] = useState(false)
    const links = navLinks.map(route => <Link key={route.id} route={route}></Link>)
    return (
       <nav className='flex justify-between mx-10'>
      <span className='flex' onClick={()=> setOpen(!open)}>
        {
        open ?
         <X className='md:hidden'></X> : 
          <Menu className='md:hidden'></Menu>
          
          }
          <ul className={`md:hidden absolute bg-amber-300 duration-1000 ${open ? 'top-8' : '-top-40'}`}>
            {links}
          </ul>
         
        <h3 className='ml-4'>My Navbar</h3>
      </span>
       
           <ul className='md:flex hidden '>
             {
               links
            }
           </ul>

           <button>Login</button>
       
       </nav>
    );
};

export default Navbar;