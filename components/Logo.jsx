import React from 'react'

export default function Logo({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Custom SVG Logo Icon */}
      <svg 
        width="40" 
        height="40" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 md:w-10 md:h-10"
      >
        {/* Bar Chart */}
        <rect x="25" y="20" width="8" height="15" rx="2" fill="#22C55E" />
        <rect x="40" y="10" width="8" height="25" rx="2" fill="#22C55E" />
        <rect x="55" y="15" width="8" height="20" rx="2" fill="#22C55E" />
        <rect x="70" y="5" width="8" height="30" rx="2" fill="#22C55E" />
        
        {/* Paper Plane */}
        <path 
          d="M20 60L85 45L55 85L45 65L20 60Z" 
          fill="#22C55E" 
          stroke="#22C55E" 
          strokeWidth="2" 
          strokeLinejoin="round" 
        />
        <path 
          d="M45 65L85 45L55 55L45 65Z" 
          fill="#166534" 
        />

        {/* Curved Arrow below */}
        <path 
          d="M25 80C35 90 65 90 75 75M75 75L68 78M75 75L78 68" 
          stroke="#22C55E" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
      </svg>

      {/* Text Logo */}
      <div className="relative flex items-center text-2xl md:text-3xl font-bold tracking-tight text-white">
        <span>Funngr</span>
        <span className="relative">
          o
          {/* Curve under 'o' */}
          <svg 
            className="absolute -bottom-1 left-0 w-full" 
            viewBox="0 0 24 8" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M2 2C6 6 18 6 22 2" 
              stroke="#22C55E" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
            />
          </svg>
        </span>
      </div>
    </div>
  )
}
