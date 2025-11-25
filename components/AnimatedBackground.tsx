import React from 'react';

// A single floating shape component to reduce repetition
const Shape: React.FC<{
    className: string;
    style?: React.CSSProperties;
}> = ({ className, style }) => (
    <div className={`absolute ${className}`} style={style}></div>
);

const AnimatedBackground: React.FC = () => {
    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden -z-10">
            {/* Shapes with specified colors and animations */}
            {/* Sphere 1 */}
            <Shape 
                className="w-48 h-48 bg-gradient-to-br from-[#9be3eb] to-[#33c1cc] rounded-full opacity-60 shadow-2xl animate-floatUpDown"
                style={{ top: '10%', left: '5%', animationDuration: '10s' }} 
            />
            {/* Sphere 2 */}
            <Shape 
                className="w-24 h-24 bg-[#b6f1f5] rounded-full opacity-70 shadow-xl animate-floatSideways"
                style={{ top: '60%', left: '20%', animationDuration: '12s' }} 
            />
            {/* Pill 1 */}
            <Shape 
                className="w-20 h-48 bg-gradient-to-b from-white to-[#b6f1f5] rounded-full opacity-50 shadow-lg animate-floatDiagonal"
                style={{ top: '25%', right: '10%', animationDuration: '9s' }} 
            />
            {/* Curve 1 (using border radius on a div) */}
            <Shape 
                className="w-64 h-64 border-t-[20px] border-r-[20px] border-[#33c1cc] rounded-tr-full opacity-40 animate-floatSideways"
                style={{ bottom: '-10%', left: '30%', animationDirection: 'reverse', animationDuration: '14s' }}
            />
             {/* Small Sphere */}
            <Shape 
                className="w-12 h-12 bg-white rounded-full opacity-80 shadow-md animate-floatUpDown"
                style={{ bottom: '15%', right: '25%', animationDuration: '7s' }}
            />
            {/* Pill 2 (horizontal) */}
             <Shape 
                className="w-56 h-24 bg-gradient-to-r from-[#9be3eb] to-[#b6f1f5] rounded-full opacity-40 shadow-lg animate-floatDiagonal"
                style={{ bottom: '5%', left: '-5%', animationDuration: '11s', animationDirection: 'reverse' }}
            />
             {/* New Ring Shape */}
             <Shape 
                className="w-32 h-32 border-[15px] border-white/50 rounded-full opacity-30 animate-floatSideways"
                style={{ top: '5%', right: '30%', animationDuration: '18s', animationDirection: 'reverse' }}
            />
             {/* New Small Molecule-like Sphere */}
             <Shape 
                className="w-16 h-16 bg-gradient-to-br from-white to-[#33c1cc] rounded-full opacity-40 shadow-lg animate-floatUpDown"
                style={{ top: '75%', right: '15%', animationDuration: '15s' }} 
            />
        </div>
    );
};

export default AnimatedBackground;