import React from "react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between px-10 py-5">
      <logo className='text-xl' >BloomFi</logo>

      <div className="flex items-center gap-8 text-base">
        <ul className="cursor-pointer" >USDbloom</ul>
        <ul className="cursor-pointer" >Business</ul>
        <ul className="cursor-pointer" >Treasury</ul>
        <ul className="cursor-pointer" >Developers</ul>
        <ul className="cursor-pointer" >Join us</ul>
      </div>

      <button className="cursor-pointer bg-blue-950 text-white text-base px-8 py-2.5 rounded-3xl active:scale-97 transition-all duration-200 ease-in-out" >LaunchBETA</button>
    </div>
  );
};


export default Navbar;
