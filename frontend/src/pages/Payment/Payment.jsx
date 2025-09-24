import React, { useContext, useState } from "react";
import "./Payment.css";
import { StoreContext } from "../../context/StoreContext";

const Payment = ({ onClose }) => {
  const { getTotalCartAmount } = useContext(StoreContext);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // simulate payment delay
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  return (
    <div className="payment-overlay">
      <div className="payment-modal">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <h2>Complete Your Payment</h2>
        {!paymentSuccess ? (
          <>
            <p>
              Total Amount: <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
            </p>
            <div className="payment-methods">
              <label>
                Card Number
                <input type="text" placeholder="1234 5678 9012 3456" />
              </label>
              <label>
                Expiry Date
                <input type="text" placeholder="MM/YY" />
              </label>
              <label>
                CVV
                <input type="text" placeholder="123" />
              </label>
            </div>
            <button
              className="pay-btn"
              onClick={handlePayment}
              disabled={isProcessing}
            >
              {isProcessing ? "Processing..." : "Pay Now"}
            </button>
          </>
        ) : (
          <div className="payment-success">
            <h3>Payment Successful!</h3>
            <p>Thank you for your order.</p>
            <button onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
