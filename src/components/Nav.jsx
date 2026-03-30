import { headerLogo } from "../assets/images";
import { hamburger } from "../assets/icons";
import { navLinks } from "../constants";
import { useState } from "react";
const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="padding-x py-8 absolute z-10 w-full">
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <img src={headerLogo} alt="Logo" width={130} height={29} />
        </a>

        <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden px-10 text-xl text-gray-400 ">
          {navLinks.map((item) => (
            <li key={item.label} className="">
              <a
                href={item.href}
                className="font-montserrat
                                errat leading-normal
                                txet-lg text-slate-gray"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="lg:hidden cursor-pointer ">
          <img
            src={hamburger}
            alt="HamburgerLogo"
            width={25}
            height={25}
            onClick={() => setIsOpen(() => !isOpen)}
          />

          {isOpen && (
            <ul className="border border-gray-700 rounded-sm absolute top-16 right-8 p-3">
              {navLinks.map((item) => (
                <li key={item.label} >
                  <a
                    href={item.href}
                    className="font-montserrat
                                errat leading-normal
                                txet-lg text-slate-gray"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Nav;
