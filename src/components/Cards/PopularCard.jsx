import React from 'react';

export default function PopularCard({ data = {} }) {
  const img = data?.img || data?.image || '';
  const title = data?.title || data?.name || 'Popular place';
  return (
    <div className="popular-card">
      {img ? <img src={img} alt={title} style={{width: '100%', display: 'block'}} /> : <div style={{width:'100%',height:120,background:'#ddd'}}/>}
      <h4>{title}</h4>
    </div>
  );
}
