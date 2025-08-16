import React from 'react';
import { G, Path, Svg } from 'react-native-svg';

type CelebrationIconProps = {
  size?: number;
  color?: string;
};

const CelebrationIcon = ({ size = 64, color = '#38A169' }: CelebrationIconProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      {/* Party hat */}
      <Path
        d="M32 12L20 48H44L32 12Z"
        fill="#FF8A65"
        stroke="#232B3A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M32 12L28 30L36 30L32 12Z"
        fill="#FFCC80"
        stroke="#232B3A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Confetti */}
      <G>
        <Path d="M14 14L16 16" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        <Path d="M48 16L50 18" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <Path d="M18 24L20 26" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        <Path d="M44 24L46 26" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
        <Path d="M14 34L16 36" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <Path d="M48 34L50 36" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        <Path d="M10 24L12 26" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
        <Path d="M52 24L54 26" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />

        {/* Wavy confetti */}
        <Path d="M14 20C16 22 18 20 20 22" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        <Path d="M44 20C46 22 48 20 50 22" stroke="#EC4899" strokeWidth="1.5" strokeLinecap="round" />
        <Path d="M24 14C26 16 28 14 30 16" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
        <Path d="M34 14C36 16 38 14 40 16" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
      </G>
    </Svg>
  );
};

export default CelebrationIcon;
