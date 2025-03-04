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
      className={`px-4 py-2 bg-white rounded-xl shadow-[0px_0px_94px_0px_rgba(0,0,0,0.14)] border-2 cursor-pointer
        ${isHovered ? `border-[#ffc50c]` : `border-white`}
        flex-row justify-start items-center gap-4 inline-flex transition-all duration-300`}
      onMouseEnter={() => onMouseEnter(id)}
      onMouseLeave={onMouseLeave}
    >
      <Image src={flag} width={56} height={56} alt={name} />
      <div>
        <div className="self-stretch text-[#606060] text-base font-semibold">
          {name}
        </div>
      </div>
    </div>
  );
};

export default CountryCard;
