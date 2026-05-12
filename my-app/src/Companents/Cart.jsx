import React from "react";
import '../Cart.css'

const Cart = ({ cart, toggleCart, removeFromCart }) => {
const totalPrice = cart.reduce((total, product) => total +(+product.price) , 0);

    return (
        <div>
            <div>
                <button className="btn-close-m" onClick={toggleCart}>
                    Close
                </button>
                <h2>Your Cart</h2>
                {cart.length === 0 ? (
                    <p>Cart is empty.</p>
                ) :(
                    <ul>
                        {cart.map((product) => (
                            <li key={product.id}>
                                <h3>{product.name}</h3>
                                <p>${product.price}Tг</p>
                                <button onClick={() => removeFromCart(product.id)}>
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
                <h3>Total Price: ${totalPrice}Tг</h3>
            </div>
        </div>
    )
}

export default Cart;