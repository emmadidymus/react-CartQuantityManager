import React, { useState } from 'react';
import Item from './Item';

export default function App() {
  const [cart, setCart] = useState({
    apples: 0,
    bananas: 0,
    oranges: 0,
  });

  function increase(item) {
    setCart({ ...cart, [item]: cart[item] + 1 });
  }

  function decrease(item) {
    setCart({ ...cart, [item]: Math.max(cart[item] - 1, 0) });
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>
      <h1>🛒 Shopping Cart (Lifting State Up)</h1>

      <Item
        name="Apples"
        quantity={cart.apples}
        increase={() => increase('apples')}
        decrease={() => decrease('apples')}
      />
      <Item
        name="Bananas"
        quantity={cart.bananas}
        increase={() => increase('bananas')}
        decrease={() => decrease('bananas')}
      />
      <Item
        name="Oranges"
        quantity={cart.oranges}
        increase={() => increase('oranges')}
        decrease={() => decrease('oranges')}
      />

      <h2>Total Items: {cart.apples + cart.bananas + cart.oranges}</h2>
    </div>
  );
}
