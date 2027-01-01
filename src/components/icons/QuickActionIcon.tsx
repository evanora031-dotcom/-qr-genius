import React from 'react';

export function QuickActionIcon({ type }: { type: 'scan' | 'bulk' }) {
  const id = React.useId();
  const paint = (name: string) => `url(#${id}-${name})`;
  return (
    <svg aria-hidden="true" className="size-8 shrink-0 sm:size-9" viewBox="0 0 48 48" fill="none">
      <defs>
        <linearGradient id={id+'-violet'} x2=".7" y2="1">
          <stop stopColor="#c4b5fd"/><stop offset=".45" stopColor="#8061ff"/><stop offset="1" stopColor="#4338ca"/>
        </linearGradient>
        <linearGradient id={id+'-blue'} x2="1" y2=".8">
          <stop stopColor="#99f6ff"/><stop offset=".5" stopColor="#38bdf8"/><stop offset="1" stopColor="#2563eb"/>
        </linearGradient>
        <radialGradient id={id+'-shadow'}>
          <stop stopColor="#312e81" stopOpacity=".32"/><stop offset="1" stopColor="#312e81" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="24" cy="43" rx="20" ry="4" fill={paint('shadow')}/>
      {type === 'scan' ? (
        <g transform="rotate(-7 24 24)">
          <rect x="6" y="7" width="36" height="35" rx="10" fill="#312e81"/>
          <rect x="6" y="4" width="36" height="35" rx="10" fill={paint('violet')}/>
          <path d="M13 12h22v19H13z" fill="#312e81" opacity=".36"/>
          <path d="M13 18v-6h6m10 0h6v6m0 7v6h-6m-10 0h-6v-6" stroke="white" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 23h36" stroke="#155e75" strokeWidth="5" strokeLinecap="round"/>
          <path d="M6 21.5h36" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round"/>
          <path d="M7 20.5h34" stroke="#ecfeff" strokeWidth="1.3"/>
        </g>
      ) : (
        <>
          {[19,10,1].map((y,i) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M4 12v4q0 2 3 3l14 6q3 1 6 0l14-6q3-1 3-3v-4" fill={i===1?'#0369a1':'#3730a3'}/>
              <path d="M6 10 21 3q3-1 6 0l15 7q4 2 0 4l-15 7q-3 1-6 0L6 14q-4-2 0-4Z" fill={paint(i===1?'blue':'violet')} stroke="#e0e7ff" strokeWidth=".9"/>
            </g>
          ))}
          <path d="m15 13 9-4 9 4-9 4Z" stroke="white" strokeWidth="2.4" strokeLinejoin="round"/>
        </>
      )}
    </svg>
  );
}
