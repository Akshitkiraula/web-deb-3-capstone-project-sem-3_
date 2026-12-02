import React from 'react';
import { Star } from 'lucide-react';

const Rating = ({ value = 0, text = '', size = 16 }) => {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
      <div style={{ display: 'flex', gap: '2px', color: '#f59e0b' }}>
        {[1, 2, 3, 4, 5].map((index) => {
          const filled = value >= index;
          const half = value >= index - 0.5 && value < index;
          return (
            <Star
              key={index}
              size={size}
              fill={filled ? '#f59e0b' : half ? 'url(#halfGrad)' : 'transparent'}
              stroke="#f59e0b"
              strokeWidth={1.5}
            />
          );
        })}
      </div>
      {text && (
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginLeft: '4px' }}>
          {text}
        </span>
      )}
    </div>
  );
};

export default Rating;
