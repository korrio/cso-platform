/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

const Header = () => {
  const [isOpened, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsOpen((prevState) => !prevState);
  };

  return (
    <>
      <div className="px-5 py-6">
        <div className="container max-w-7xl flex items-center justify-between gap-2">
          <div className="w-52 h-[58px] relative">
            <img src="/csologo.svg" alt="Company Logo" />
          </div>
          <div className="justify-start items-center gap-2 flex">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22 18.0048C22 18.5544 21.5544 19 21.0048 19H12.9952C12.4456 19 12 18.5544 12 18.0048C12 17.4552 12.4456 17.0096 12.9952 17.0096H21.0048C21.5544 17.0096 22 17.4552 22 18.0048Z"
                fill="black"
              />
              <path
                d="M22 12.0002C22 12.5499 21.5544 12.9954 21.0048 12.9954H2.99519C2.44556 12.9954 2 12.5499 2 12.0002C2 11.4506 2.44556 11.0051 2.99519 11.0051H21.0048C21.5544 11.0051 22 11.4506 22 12.0002Z"
                fill="black"
              />
              <path
                d="M21.0048 6.99039C21.5544 6.99039 22 6.54482 22 5.99519C22 5.44556 21.5544 5 21.0048 5H8.99519C8.44556 5 8 5.44556 8 5.99519C8 6.54482 8.44556 6.99039 8.99519 6.99039H21.0048Z"
                fill="black"
              />
            </svg>
            <button
              onClick={toggleMenu}
              className="text-black text-base font-bold font-['Roboto'] leading-tight"
            >
              Menu
            </button>
          </div>
        </div>
      </div>
      {isOpened && (
        <div className="fixed inset-x-0 end-0 w-screen bg-white z-10 top-28 bottom-0 pt-10 px-6">
          <div className="container">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-[#818285] text-2xl font-extralight font-['Roboto'] leading-[28.80px] pb-8">
                  Menu
                </div>
                <div className="text-black text-5xl font-bold font-['Roboto'] leading-[57.60px] mb-4">
                  1. Who We Are
                </div>
                <div className="text-black text-5xl font-bold font-['Roboto'] leading-[57.60px] mb-4">
                  2. How We Work
                </div>
                <div className="text-black text-5xl font-bold font-['Roboto'] leading-[57.60px] mb-4">
                  3. Resources
                </div>
                <div className="text-black text-5xl font-bold font-['Roboto'] leading-[57.60px] mb-4">
                  4. News & Updates
                </div>
                <div className="text-black text-5xl font-bold font-['Roboto'] leading-[57.60px] mb-4">
                  5. Contact Us
                </div>
              </div>
              <div>
                <div className="text-[#818285] text-2xl font-extralight font-['Roboto'] leading-[28.80px] pb-8">
                  Resources
                </div>
                <div className="text-black text-4xl font-light font-['Roboto'] leading-[43.20px]">
                  File
                </div>
                <div className="text-black text-4xl font-light font-['Roboto'] leading-[43.20px]">
                  Tools
                </div>
                <div className="text-black text-4xl font-light font-['Roboto'] leading-[43.20px]">
                  Reports
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
