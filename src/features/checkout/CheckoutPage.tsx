import CryptoToCash from "./CryptoToCash";
import CashToCrypto from "./CashToCrypto";
import { useState } from "react";

export default function CheckoutPage() {
  const [tabState, setTabState] = useState(1);
  return (
    <div className="container">
      <form className="checkout-form">
        <div className="flex form-container ">
          <div className="tabs-container flex">
            <button
              className={`tab ${tabState == 1 ? "active" : ""} `}
              onClick={(e) => {
                e.preventDefault();
                setTabState(1);
              }}
            >
              Crypto to cash
            </button>
            <button
              className={`tab ${tabState == 2 ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                setTabState(2);
              }}
            >
              Cash to crypto
            </button>
            <button
              className={`tab ${tabState == 3 ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                setTabState(3);
              }}
            >
              Crypto to fiat loan
            </button>
          </div>
          {tabState == 1 ? (
            <CryptoToCash />
          ) : tabState == 2 ? (
            <CashToCrypto />
          ) : null}
        </div>
      </form>
    </div>
  );
}
