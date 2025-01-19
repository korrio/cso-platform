import React from "react";

interface CountryProps {
  id: string;
  pathData: string[];
  defaultColor: string;
  hoverColor: string;
  isHovered: boolean;
  onMouseEnter: (id: string) => void;
  onMouseLeave: () => void;
}

const Country: React.FC<CountryProps> = ({
  id,
  pathData,
  defaultColor,
  hoverColor,
  isHovered,
  onMouseEnter,
  onMouseLeave,
}) => {
  const fillColor = isHovered ? hoverColor : defaultColor;

  return pathData.length === 1 ? (
    /** Single path (no <g>) */
    <path
      id={id}
      d={pathData[0]}
      fill={fillColor}
      className="transition-colors duration-300 cursor-pointer"
      onMouseEnter={() => onMouseEnter(id)}
      onMouseLeave={onMouseLeave}
    />
  ) : (
    /** Multiple paths wrapped in <g> */
    <g
      id={id}
      className="transition-colors duration-300 cursor-pointer"
      onMouseEnter={() => onMouseEnter(id)}
      onMouseLeave={onMouseLeave}
    >
      {pathData.map((d, index) => (
        <path key={index} d={d} fill={fillColor} />
      ))}
    </g>
  );
};

export default Country;
