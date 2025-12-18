import * as React from 'react';
import Svg, { Polyline } from 'react-native-svg';
const HomeIcon = ({ height, width, color, ...props }) => (
  <Svg
    id="Layer_1"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 32 32"
    enableBackground="new 0 0 32 32"
    xmlSpace="preserve"
    height={height}
    width={width}
    {...props}
  >
    <Polyline
      fill={color}
      stroke={color}
      strokeWidth={2}
      strokeMiterlimit={10}
      points="3,17 16,4 29,17 "
    />
    <Polyline
      fill={color}
      stroke={color}
      strokeWidth={2}
      strokeMiterlimit={10}
      points="6,14 6,27 13,27 13,17 19,17 19,27 26,27  26,14 "
    />
  </Svg>
);
export default HomeIcon;
