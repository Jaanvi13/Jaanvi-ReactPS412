import React from "react";
import { Link, NavLink } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";

const Menu=()=>{
    return(
        <>
            <Link to='/about'> ABOUT </Link> &nbsp;  &nbsp;
            <Link to='/Contact'> Contact </Link>  &nbsp;  &nbsp;

            {/* <a href="/about">About</a> */}

            {/* <NavLink to='/about' activeClassName='active_class'>About</NavLink> */}

            <NavLink to='/about' className={({isActive})=>
                (isActive ? 'active_class':'inactive_class')
            }>About</NavLink>
        </>
    )
}

export default Menu;