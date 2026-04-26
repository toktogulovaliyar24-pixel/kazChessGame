import React from 'react';

// AI-generated avatar patterns for each grandmaster
const AVATAR_PATTERNS = {
  toktogulov: {
    colors: ['#9B59B6', '#F4ECF7', '#8E44AD', '#EBDEF0'],
    pattern: 'tutorial'
  },
  nurman: {
    colors: ['#E91E63', '#FCE4EC', '#C2185B', '#F8BBD0'],
    pattern: 'aggressive'
  },
  saduakassova: {
    colors: ['#00AFCA', '#E8F4F8', '#0088A0', '#B3E5E5'],
    pattern: 'elegant'
  },
  abdumalik: {
    colors: ['#F0C040', '#FEF5E7', '#D4A020', '#FDEBD0'],
    pattern: 'strategic'
  },
  badalyan: {
    colors: ['#60C080', '#E8F8F5', '#40A060', '#D5F4E6'],
    pattern: 'tactical'
  },
  korobov: {
    colors: ['#FF6060', '#FFE5E5', '#E04040', '#FFD0D0'],
    pattern: 'powerful'
  }
};

function AIAvatar({ playerId, size = 80, className = '' }) {
  const pattern = AVATAR_PATTERNS[playerId];
  if (!pattern) return <div className={className} style={{width: size, height: size}}></div>;

  const generateAvatar = () => {
    const { colors, pattern: patternType } = pattern;
    
    switch (patternType) {
      case 'tutorial':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
            <circle cx="50" cy="50" r="45" fill={colors[0]} opacity="0.3"/>
            <rect x="15" y="15" width="70" height="70" rx="10" fill={colors[1]} opacity="0.5"/>
            <circle cx="50" cy="50" r="25" fill={colors[2]} opacity="0.7"/>
            <text x="50" y="58" textAnchor="middle" fontSize="30" fill={colors[3]}>🎓</text>
          </svg>
        );
      
      case 'aggressive':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
            <polygon points="50,10 90,35 75,75 25,75 10,35" fill={colors[0]} opacity="0.4"/>
            <polygon points="50,20 75,35 65,65 35,65 25,35" fill={colors[1]} opacity="0.6"/>
            <circle cx="50" cy="50" r="20" fill={colors[2]} opacity="0.8"/>
            <path d="M40 40 L60 40 L60 60 L40 60 Z" fill={colors[3]}/>
            <circle cx="50" cy="50" r="5" fill={colors[0]}/>
          </svg>
        );
      
      case 'elegant':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
            <circle cx="50" cy="50" r="45" fill={colors[0]} opacity="0.2"/>
            <circle cx="50" cy="50" r="35" fill={colors[1]} opacity="0.3"/>
            <path d="M30 30 Q50 20 70 30 T70 70 Q50 80 30 70 Z" fill={colors[0]} opacity="0.6"/>
            <circle cx="50" cy="45" r="8" fill={colors[2]}/>
            <path d="M35 60 Q50 55 65 60" stroke={colors[3]} strokeWidth="3" fill="none"/>
            <circle cx="40" cy="40" r="2" fill={colors[2]}/>
            <circle cx="60" cy="40" r="2" fill={colors[2]}/>
          </svg>
        );
      
      case 'strategic':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
            <rect x="10" y="10" width="80" height="80" rx="15" fill={colors[0]} opacity="0.3"/>
            <rect x="20" y="20" width="60" height="60" rx="10" fill={colors[1]} opacity="0.5"/>
            <circle cx="50" cy="50" r="20" fill={colors[2]} opacity="0.7"/>
            <path d="M40 40 L60 40 L60 60 L40 60 Z" fill={colors[3]}/>
            <circle cx="50" cy="50" r="5" fill={colors[0]}/>
          </svg>
        );
      
      case 'tactical':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
            <polygon points="50,10 90,35 75,75 25,75 10,35" fill={colors[0]} opacity="0.3"/>
            <polygon points="50,20 75,35 65,65 35,65 25,35" fill={colors[1]} opacity="0.5"/>
            <circle cx="50" cy="50" r="15" fill={colors[2]} opacity="0.8"/>
            <path d="M45 45 L55 45 L55 55 L45 55 Z" fill={colors[3]}/>
            <circle cx="50" cy="50" r="3" fill={colors[0]}/>
          </svg>
        );
      
      case 'powerful':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
            <circle cx="50" cy="50" r="40" fill={colors[0]} opacity="0.4"/>
            <path d="M25 25 L75 25 L75 75 L25 75 Z" fill={colors[1]} opacity="0.6"/>
            <circle cx="50" cy="50" r="25" fill={colors[2]} opacity="0.8"/>
            <path d="M35 35 L65 35 L65 65 L35 65 Z" fill={colors[3]}/>
            <circle cx="50" cy="50" r="8" fill={colors[0]}/>
          </svg>
        );
      
      default:
        return (
          <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
            <circle cx="50" cy="50" r="45" fill={colors[0]}/>
            <text x="50" y="65" textAnchor="middle" fontSize="40" fill="white">♔</text>
          </svg>
        );
    }
  };

  return generateAvatar();
}

export default AIAvatar;
