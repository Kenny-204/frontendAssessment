# Crypto-Fiat Converter UI

A React frontend for converting crypto to cash and cash to crypto. It has tabs for different conversion types and uses dropdowns to select wallets or tokens.

## Features

- Tabs for:
  - Crypto to Cash
  - Cash to Crypto
  - Crypto to Fiat Loan (coming soon)
- Input fields for “You Pay” and “You Receive” amounts
- Dropdowns to select wallets or tokens
- Responsive design for desktop and mobile

---

## Setup Instructions

1. **Clone the repository**

```bash
git clone https://github.com/Kenny-204/frontendAssessment

```

2. **install**
   `npm install`

## Usage

- Select a tab at the top to switch between conversion types
- Enter amounts in the “You Pay” and “You Receive” inputs
- Use the dropdowns to select wallets or tokens
- The Crypto to Fiat Loan tab is coming soon. Users can enter their email to be notified

---

## Assumptions and Trade-offs

- No backend is connected. This is just the frontend UI
- Input fields do not have validation or formatting
- Because of the time, I could not get the input field on the token select menu to work, so I used the built-in `isSearchable` feature of react-select instead
- Folder structure is `src/features/checkout/` with files `CheckoutPage.tsx`, `CryptoToCash.tsx`, `CashToCrypto.tsx`
- The custom menu list was in `CryptoToCash.tsx`
- Because of the time I saw the email, I used AI to help write this README
