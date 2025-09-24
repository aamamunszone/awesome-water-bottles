import React, { use, useEffect, useState } from 'react';
import Bottle from './Bottle/Bottle';
import {
  addCartToLS,
  getCartFromLS,
  removeCartFromLS,
} from '../../utils/localstorage';
import Cart from '../Cart/Cart';

const Bottles = ({ fetchBottles }) => {
  // console.log(fetchBottles);

  const bottlesData = use(fetchBottles);
  //   console.log(bottlesData);
  const bottles = bottlesData.data;
  // console.log(bottles);

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCartIds = getCartFromLS();
    // console.log(storedCartIds, bottles);

    const storedCart = [];

    storedCartIds.forEach((id) => {
      //   console.log(id);
      const cartBottle = bottles.find((bottle) => bottle.id === id);
      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    });
    setCart(storedCart);
  }, [bottles]);

  const handleAddToCart = (bottle) => {
    //   console.log('Bottle will be added to the cart', bottle);
    const newCart = [...cart, bottle];
    setCart(newCart);

    addCartToLS(bottle.id);
  };

  const handleRemoveFromCart = (id) => {
    console.log('Remove Item From Cart.', id);
    const remainingCart = cart.filter((bottle) => bottle.id !== id);
    setCart(remainingCart, removeCartFromLS(id));
    removeCartFromLS(id);
  };

  //   const allBottles = bottles.data;
  //     //   console.log(allBottles);

  return (
    <>
      <h1>Bottles : {bottles.length}</h1>
      <h3>Your Cart : {cart.length}</h3>
      <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart} />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
        }}
      >
        {
          // allBottles.map((bottle) => (<Bottle key={bottle.id} bottle={bottle}></Bottle>))
          bottles.map((bottle) => (
            <Bottle
              key={bottle.id}
              bottle={bottle}
              handleAddToCart={handleAddToCart}
            ></Bottle>
          ))
        }
      </div>
    </>
  );
};

export default Bottles;
