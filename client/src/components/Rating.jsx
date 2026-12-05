import React, { useId } from 'react';
import { Star } from 'lucide-react';

const Rating = ({ value = 0, text = '', size = 15 }) => {
  const gradId = useId();

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id={gradId}>
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
      <div style={{ display: 'flex', gap: '2px', color: '#F59E0B' }}>
        {[1, 2, 3, 4, 5].map((index) => {
          const filled = value >= index;
          const half = value >= index - 0.5 && value < index;
          return (
            <Star
              key={index}
              size={size}
              fill={filled ? '#F59E0B' : half ? `url(#${gradId})` : 'transparent'}
              stroke="#F59E0B"
              strokeWidth={1.6}
            />
          );
        })}
      </div>
      {text && (
        <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginLeft: '2px' }}>
          {text}
        </span>
      )}
    </div>
  );
};

export default Rating;
