import React from 'react';

export default function Item({ name, quantity, increase, decrease }) {
  return (
    <div style={{ margin: '10px' }}>
      <strong>{name}</strong> | Quantity: {quantity}
      <button onClick={increase}>+</button>
      <button onClick={decrease} disabled={quantity === 0}>
        -
      </button>
    </div>
  );
}
