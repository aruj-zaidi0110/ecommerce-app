import { useState } from "react";

function Header() {
    const [cartCount,setCartCount] = useState(0);
  return (
    <header>
      <h1>Frixa Collections</h1>
      <p>Cart Items: {cartCount}</p>
      <button onClick={()=> setCartCount(cartCount + 1)}>Add To Cart</button>
    </header>
  );
}

export default Header;