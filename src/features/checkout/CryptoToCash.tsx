import { useState } from "react";
import Select, { components } from "react-select";
import { type OptionProps } from "react-select";
import { type SingleValueProps } from "react-select";

const options = [
  { value: "metamask", label: "Metamask", image: "/metamask.png" },
  { value: "rainbow", label: "Rainbow", image: "/rainbow.png" },
  {
    value: "wallet-connect",
    label: "Wallet Connect",
    image: "/wallet-connect.png",
  },
];

const cryptoOptions = [
  {
    value: "usdt-celo",
    label: "USDT - CELO",
    image: "/celo.png",
  },
  {
    value: "usdt-ton",
    label: "USDT - TON",
    image: "/bnb.png",
  },
  {
    value: "usdt-bnb",
    label: "USDT - BNB",
    image: "/ton.png",
  },
];

type OptionType = {
  value: string;
  label: string;
  image?: string;
};
export default function CryptoToCash() {
  const [payAmount, setPayAmount] = useState(1.0);
  const [payCurrency, setPayCurrency] = useState("USDT - CELO");
  const [receiveCurrency, setReceiveCurrency] = useState("USDT - CELO");
  const [selectedWalletFrom, setSelectedWalletFrom] =
    useState<OptionType | null>(null);
  const [selectedWalletTo, setSelectedWalletTo] = useState<OptionType | null>(
    null
  );

  const [receiveAmount, setReceiveAmount] = useState(1.0);

  console.log(
    payAmount,
    payCurrency,
    receiveAmount,
    receiveCurrency,
    selectedWalletFrom,
    selectedWalletTo
  );
  return (
    <>
      <div className="input-container flex">
        <InputAmount
          label="You Pay"
          value={payAmount}
          currencyValue={payCurrency}
          setCurrencyValue={setPayCurrency}
          setValue={setPayAmount}
        />
        <InputAmount
          label="You receive"
          value={receiveAmount}
          currencyValue={receiveCurrency}
          setCurrencyValue={setReceiveCurrency}
          setValue={setReceiveAmount}
        />

        <div className=" input-select">
          <InputDestination
            label="Pay from"
            selectedWallet={selectedWalletFrom}
            setSelectedWallet={setSelectedWalletFrom}
          />
          <InputDestination
            label="Pay to"
            selectedWallet={selectedWalletTo}
            setSelectedWallet={setSelectedWalletTo}
          />
        </div>
      </div>
      <button className="form-button">Convert now</button>
    </>
  );
}

function InputAmount({
  label,
  value,
  setValue,
  currencyValue,
  setCurrencyValue,
}: {
  label: string;
  value: number;
  setValue: Function;
  currencyValue: string;
  setCurrencyValue: Function;
}) {
  return (
    <div className="input-items input-items-text flex">
      <p>{label}</p>

      <div className="inputs flex">
        <input
          type="number"
          placeholder="1.00"
          defaultValue="1.00"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Select
          value={cryptoOptions.find((option) => option.label === currencyValue)}
          onChange={(newValue) =>
            setCurrencyValue(newValue ? newValue.label : "")
          }
          components={{
            Option: CustomOption,
            SingleValue: CustomSingleValue,
            IndicatorSeparator: () => null,
          }}
          styles={{
            control: (provided) => ({
              ...provided,
              backgroundColor: "#F7F7F7",
              borderRadius: "15px",
              color: "#013941",
              fontSize: " 0.75rem",
            }),
            indicatorSeparator: () => ({ display: "none" }),
            menu: (provided) => ({
              ...provided,
              width: "180%",
            }),
          }}
          options={cryptoOptions}
        />
        {/* <select name="" id="">
          <option value="">E ETH</option>
        </select> */}
      </div>
    </div>
  );
}

function InputDestination({
  label,
  selectedWallet,
  setSelectedWallet,
}: {
  label: string;
  selectedWallet: OptionType | null;
  setSelectedWallet: Function;
}) {
  return (
    <>
      {" "}
      <p>{label}</p>
      <Select
        value={options.find((option) => option.label === selectedWallet?.label)}
        onChange={(newValue) =>
          setSelectedWallet(newValue ? newValue.label : "")
        }
        options={options}
        components={{
          Option: CustomOption,
          SingleValue: CustomSingleValue,
          IndicatorSeparator: () => null,
        }}
        isSearchable={false}
        placeholder="Select an option"
        styles={{
          placeholder: (provided) => ({
            ...provided,
            color: "#013941",
          }),
          indicatorSeparator: () => ({ display: "none" }),
          control: () => ({
            border: "1px #e0e0e0 solid",
            display: "flex",
            borderRadius: "20px",
            padding: "0.2rem 0.7rem",
          }),
          menu: (provided) => ({
            ...provided,
            borderRadius: "15px",
            marginTop: "-0.7rem",
            padding: "0.5rem 0.7rem",
            width: "90%",
            justifySelf: "center",
            alignSelf: "center",
          }),
          option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isFocused
              ? "#F5F5F5"
              : state.isSelected
              ? "#F5F5F5"
              : "white",
            color: "#013941",
            borderRadius: "10px",
          }),
        }}
      />
    </>
  );
}

interface CustomOptionProps extends OptionProps<OptionType, false> {}

const CustomOption: React.FC<CustomOptionProps> = (props) => {
  return (
    <components.Option {...props}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <img
          src={props.data.image}
          alt={props.data.label}
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
          }}
        />
        <span>{props.data.label}</span>
      </div>
    </components.Option>
  );
};

interface CustomSingleValueProps extends SingleValueProps<OptionType, false> {}

const CustomSingleValue: React.FC<CustomSingleValueProps> = (props) => {
  return (
    <components.SingleValue {...props}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <img
          src={props.data.image}
          alt={props.data.label}
          style={{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
          }}
        />
        <span>{props.data.label}</span>
      </div>
    </components.SingleValue>
  );
};
