import React from "react";

type Props = {
  className?: string;
  size?: number;
  // zIndex?: string;
  // position?: string;
};

const BlockArrowsIcon: React.FC<Props> = ({ className, size = 36/*, zIndex, position*/ }) => (

  <svg width={size} height={size} /*z-index={zIndex} position={position}*/ viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="36" height="36" rx="18" fill="white"/>
<path d="M13 25L6 18L13 11V25Z" fill="#C00000"/>
<path d="M23 25L30 18L23 11V25Z" fill="#C00000"/>
</svg>

);

export default BlockArrowsIcon;
