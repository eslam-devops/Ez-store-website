import { useMemo, useState } from "react";
import CartItem from "../components/CartItem";
import "./Cart.css";

const TAX_RATE = 0.2;
const SHIPPING_COST = 30;

export default function Cart({ cart, removeFromCart }) {
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const subTotal = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cart]);

  const tax = subTotal * TAX_RATE;
  const shipping = subTotal > 500 ? 0 : SHIPPING_COST;
  const total = subTotal + tax + shipping;

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    alert("Order successfully placed!");
  };

  return (
    <section className="cart-container">
      <h2 className="cart-title">Checkout</h2>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty</p>
        </div>
      ) : (
        <>
          {/* CART ITEMS */}
          <div className="cart-list">
            {cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>

          {/* SUMMARY */}
          <div className="cart-summary">
            <SummaryRow label="Subtotal" value={`${subTotal.toFixed(2)} USD`} />
            <SummaryRow label="Tax (20%)" value={`${tax.toFixed(2)} USD`} />
            <SummaryRow
              label="Shipping"
              value={shipping === 0 ? "Free" : `${shipping} USD`}
            />
            <SummaryRow
              label="Total"
              value={`${total.toFixed(2)} USD`}
              isTotal
            />

            <button
              className="checkout-btn"
              onClick={() => setShowPayment(true)}
            >
              Proceed to Payment
            </button>
          </div>

          {/* PAYMENT SECTION */}
          {showPayment && (
            <form className="payment-section" onSubmit={handleOrderSubmit}>
              <h3>Payment Details</h3>

              {/* PAYMENT METHOD */}
              <div className="payment-methods">
                <label>
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Credit / Debit Card
                </label>

                <label>
                  <input
                    type="radio"
                    value="paypal"
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  PayPal
                </label>

                <label>
                  <input
                    type="radio"
                    value="cash"
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  Cash on Delivery
                </label>
              </div>

              {/* CUSTOMER INFO */}
              <div className="customer-info">
                <input required placeholder="Full Name" />
                <input required placeholder="Email Address" type="email" />
                <input required placeholder="Phone Number" />
                <input required placeholder="Shipping Address" />
              </div>

              {/* CARD INFO */}
              {paymentMethod === "card" && (
                <div className="card-info">
                  <input required placeholder="Card Number" />
                  <input required placeholder="Card Holder Name" />
                  <div className="card-row">
                    <input required placeholder="MM/YY" />
                    <input required placeholder="CVV" />
                  </div>
                </div>
              )}

              <button type="submit" className="pay-btn">
                Confirm Order & Pay {total.toFixed(2)} USD
              </button>
            </form>
          )}
        </>
      )}
    </section>
  );
}

function SummaryRow({ label, value, isTotal }) {
  return (
    <div className={`summary-row ${isTotal ? "total" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
