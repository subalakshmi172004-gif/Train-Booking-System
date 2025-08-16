// src/pages/Payment.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Payment.css"; // We'll style it separately

export default function Payment() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [bank, setBank] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePay = () => {
    // Here you would handle actual payment logic
    navigate("/Confirm"); // Go to confirmation page
  };

  return (
    <div className="payment-container">
      <h1>💳 Secure Payment</h1>
      <p>Complete your booking by choosing a payment method</p>

      <div className="payment-methods">
        <label>
          <input
            type="radio"
            value="upi"
            checked={paymentMethod === "upi"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          UPI
        </label>
        <label>
          <input
            type="radio"
            value="netbanking"
            checked={paymentMethod === "netbanking"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Net Banking
        </label>
        <label>
          <input
            type="radio"
            value="card"
            checked={paymentMethod === "card"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Debit / Credit Card
        </label>
      </div>

      <div className="payment-details">
        {paymentMethod === "upi" && (
          <div>
            <label>UPI ID:</label>
            <input
              type="text"
              placeholder="example@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          </div>
        )}

        {paymentMethod === "netbanking" && (
          <div>
            <label>Select Bank:</label>
            <select value={bank} onChange={(e) => setBank(e.target.value)}>
              <option value="">--Choose Bank--</option>
              <option value="SBI">State Bank of India</option>
              <option value="HDFC">HDFC Bank</option>
              <option value="ICICI">ICICI Bank</option>
              <option value="Axis">Axis Bank</option>
            </select>
          </div>
        )}

        {paymentMethod === "card" && (
          <div>
            <label>Card Number:</label>
            <input
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
            />
            <div className="card-details">
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
              />
              <input
                type="password"
                placeholder="CVV"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      <button className="pay-button" onClick={handlePay}>
        ✅ Pay Now
      </button>
    </div>
  );
}
