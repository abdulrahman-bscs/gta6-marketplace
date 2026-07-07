import { useCart } from "../context/CartContext";

import React from "react";
import { Navbar, MobileNav, Typography, Button, IconButton } from "@material-tailwind/react";
import { NavLink, useNavigate } from "react-router-dom";

export default function GTANavbar() {
    const { cartCount } = useCart();
  const [openNav, setOpenNav] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const onResize = () => window.innerWidth >= 960 && setOpenNav(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const LinkItem = ({ to, label }) => (
    <Typography as="li" className="p-1">
      <NavLink
        to={to}
        className={({ isActive }) =>
          [
            "flex items-center px-3 py-2 rounded-xl uppercase tracking-wider font-extrabold text-[32px] transition",
            isActive ? "text-[#00FFD1] bg-white/10" : "text-white hover:bg-white/10",
          ].join(" ")
        }
        onClick={() => setOpenNav(false)}
      >
        {label}
      </NavLink>
    </Typography>
  );

  const navList = (
    <ul className="mt-2 mb-4 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-2">
      <LinkItem to="/" label="Home" />
      <LinkItem to="/about" label="About" />
      <LinkItem to="/prayertimes" label="Namaz" />
      <LinkItem to="/items" label="Items" />
      <LinkItem to="/cart"
    label={
    <span className="flex items-center gap-2">
      CART
      {cartCount > 0 && (
        <span className="inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-black bg-pink-400 text-black">
          {cartCount}
        </span>
      )}
   </span>
  }
/>

    </ul>
  );

  return (
    <Navbar
      className="fixed top-0 z-[9999] h-max max-w-full rounded-none border-0 px-4 py-3 lg:px-8 gta-nav"
    >
      <div className="flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3 select-none">
          <span className="h-3 w-3 rounded-full gta-dot" />
          <Typography className="text-white font-black tracking-[2px] text-[18px] md:text-[30px] uppercase">
            Rockstar
          </Typography>
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-4">
          {navList}
          <Button
            size="sm"
            className="gta-login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        </div>

        {/* Mobile toggle */}
        <IconButton
          variant="text"
          className="h-10 w-10 text-white hover:bg-white/10 focus:bg-white/10 active:bg-white/10 lg:hidden"
          ripple={false}
          onClick={() => setOpenNav((v) => !v)}
        >
          {openNav ? (
            <span className="text-2xl leading-none">✕</span>
          ) : (
            <span className="text-2xl leading-none">☰</span>
          )}
        </IconButton>
      </div>

      {/* Mobile Menu */}
      <MobileNav open={openNav}>
        <div className="mt-3 rounded-2xl border border-white/10 bg-black/60 p-3 backdrop-blur">
          {navList}
          <Button
            fullWidth
            className="gta-login-btn mt-2"
            onClick={() => {
              setOpenNav(false);
              navigate("/login");
            }}
          >
            Login
          </Button>
        </div>
      </MobileNav>
    </Navbar>
  );
}
