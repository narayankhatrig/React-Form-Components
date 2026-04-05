import React from 'react'
import {Link} from 'react-router'

const Nav = () => {
  return (
    <div style={{
        display:'flex',
        gap:'12px', 
        justifyContent: "center", 
        padding: "10px 0px"
        }}
        >
        
        <Link to={"/"}>
            <p>Home</p>
        </Link>
        <Link to={"/services"}>
            <p>Services</p>
        </Link>
        <Link to={"/contact"}>
            <p>Contact Us</p>
        </Link>
        <Link to={"/about"}>
            <p>About Us</p>
        </Link>
        <Link to={"/todos"}>
            <p>Todos</p>
        </Link>
    </div>
  );
};

export default Nav;
