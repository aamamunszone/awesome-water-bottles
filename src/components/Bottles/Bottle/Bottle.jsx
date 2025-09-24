import React from 'react';
import './Bottle.css'

const Bottle = ({ bottle, handleAddToCart }) => {
    // console.log(bottle);
    return (
        <div className='bottle-card'>
            <img style={{border: '2px dashed magenta', borderRadius: "20px"}} src={bottle.image} alt="" />
            <h3>{bottle.id.toString().padStart(3, '0')} : {bottle.name}</h3>
            <button onClick={() => handleAddToCart(bottle)} className='bottle-btn'>Add to Cart</button>
        </div>
    );
};

export default Bottle;