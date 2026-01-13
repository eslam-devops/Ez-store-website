import "./CartItem.css";

export default function CartItem({ item, removeFromCart }) {
  return (
    <div className="cart-item">
      <span className="cart-item-name">{item.name}</span>
      <span className="cart-item-price">${item.price}</span>
      <button
        className="cart-item-remove"
        onClick={() => removeFromCart(item.id)}
      >
        Remove
      </button>
    </div>
  );
}
