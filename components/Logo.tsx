import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        viewBox="0 0 200 50"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Logo do Instituto São Joaquim ABA"
    >
        <style>
            {`
                .aba-logo-text {
                    font-family: 'Poppins', sans-serif;
                    font-weight: 700;
                    font-size: 28px;
                    fill: #855d51; /* A brownish color from the logo */
                    letter-spacing: -1.5px;
                }
                .institute-name {
                    font-family: 'Poppins', sans-serif;
                    font-weight: 600;
                    font-size: 6px;
                    fill: #855d51;
                    letter-spacing: 0.5px;
                }
                .slogan {
                    font-family: 'Poppins', sans-serif;
                    font-weight: 400;
                    font-size: 5px;
                    fill: #a18e87;
                    letter-spacing: 0.2px;
                }
            `}
        </style>
        
        {/* The ABA letters are stylized. We'll simulate this with overlapping text. */}
        <text x="100" y="20" textAnchor="middle" className="aba-logo-text">
            <tspan>A</tspan>
            <tspan dx="-4">B</tspan>
            <tspan dx="-4">A</tspan>
        </text>
        
        {/* Institute Name */}
        <text x="100" y="35" textAnchor="middle" className="institute-name">
            INSTITUTO SÃO JOAQUIM
        </text>
        
        {/* Slogan */}
        <text x="100" y="42" textAnchor="middle" className="slogan">
            ANÁLISE DO COMPORTAMENTO APLICADA
        </text>
    </svg>
);

export default Logo;
