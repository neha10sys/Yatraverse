import React from 'react';
import PopularCard from './PopularCard';

export default function Cards({ items = [] }) {
  return (
    <div className="cards-grid">
      {items && items.length ? items.map((it, idx) => <PopularCard key={idx} data={it} />) : <div>No cards</div>}
    </div>
  );
}
