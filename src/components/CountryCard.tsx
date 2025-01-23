import Image from "next/image";
import React from "react";

interface CountryProps {
  id: string;
  name: string;
  flag: string;
  hoverColor: string;
  isHovered: boolean;
  onMouseEnter: (id: string) => void;
  onMouseLeave: () => void;
}

const CountryCard: React.FC<CountryProps> = ({
  id,
  name,
  flag,
  isHovered,
  onMouseEnter,
  onMouseLeave,
}) => {
  return (
    <div
      className={`p-5 bg-white rounded-3xl shadow-[0px_0px_94px_0px_rgba(0,0,0,0.14)] border-4 cursor-pointer
        ${isHovered ? `border-[#ffc50c]` : `border-white`}
        flex-row justify-start items-center gap-4 inline-flex transition-all duration-300`}
      onMouseEnter={() => onMouseEnter(id)}
      onMouseLeave={onMouseLeave}
    >
      <Image src={flag} width={80} height={80} alt={name} />
      <div>
        <div className="self-stretch text-[#606060] text-base font-semibold">
          {name}
        </div>
        <div className="self-stretch text-[#606060] text-sm font-bold">
          Lorem ipsum
        </div>
        <div className="self-stretch text-[#606060] text-xs font-normal">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
          nonummy nibh euismod tincidunt ut
        </div>
      </div>
    </div>
  );
};

export default CountryCard;
