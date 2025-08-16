import * as React from 'react';
import Svg, { ClipPath, Defs, G, LinearGradient, Path, Stop } from 'react-native-svg';

function ShwaryCtLogo() {
  return (
    <Svg width={26} height={26} viewBox="0 0 32 32" fill="none">
      <G clipPath="url(#clip0_80_5)">
        <Path
          d="M24.875 0H7.125A7.125 7.125 0 000 7.125v17.75A7.125 7.125 0 007.125 32h17.75A7.125 7.125 0 0032 24.875V7.125A7.125 7.125 0 0024.875 0z"
          fill="url(#paint0_linear_80_5)"
        />
        <Path
          d="M6.699 16.96l3.166-7.229a.063.063 0 01.055-.043l15.374-.126.018 2.827-18.537 4.745c-.063.015-.11-.095-.076-.174zM25.297 15.002L22.13 22.23a.063.063 0 01-.055.044l-15.378.132.005-2.839 18.518-4.739c.063-.015.11.094.077.174z"
          fill="#0CA47A"
        />
      </G>
      <Defs>
        <LinearGradient id="paint0_linear_80_5" x1={16} y1={0} x2={16} y2={32} gradientUnits="userSpaceOnUse">
          <Stop stopColor="#0CA47A" stopOpacity={0.2} />
          <Stop offset={1} stopColor="#017F5D" stopOpacity={0.2} />
        </LinearGradient>
        <ClipPath id="clip0_80_5">
          <Path fill="#fff" d="M0 0H32V32H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
}

export default ShwaryCtLogo;
