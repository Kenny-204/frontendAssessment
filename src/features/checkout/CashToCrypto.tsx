import { useState } from "react";

export default function CashToCrypto() {
  const [email, setEmail] = useState("");

  return (
    <>
      <div>
        <h3 className="coming-soon">Coming Soon!</h3>
        <p
          style={{
            textAlign: "center",
            fontWeight: "400",
            color: "#4F4F4F",
            fontSize: "20px",
            fontFamily: " Outfit",
            marginBottom: "10%",
          }}
        >
          Crypto to Fiat Loan is almost here <br />
          Enter your email and we'll let you know the moment it's live
        </p>
        <label
          htmlFor="email"
          style={{
            fontFamily: "Outfit",
            color: "#013941",
            fontWeight: 500,
          }}
        >
          Email
        </label>
        <input
          name="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            border: "#E0E0E0 1px solid",
            padding: "1rem 1rem",
            borderRadius: "25px",
            marginBottom: "7%",
            marginTop: "4%",
          }}
        />

        <button className="form-button">Update me</button>
      </div>
    </>
  );
}
