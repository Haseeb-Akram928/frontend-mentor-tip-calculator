// Author: Haseeb Akram
import { useState } from "react";
import Input from "./components/Input";
import Display from "./components/Display";
import { calculateTip, getInputErrors } from "./calculateTip";
import "./App.css";

function App() {
  const [billAmount, setBillAmount] = useState("");
  const [numOfPeople, setNumOfPeople] = useState("");
  const [tipPercentage, setTipPercentage] = useState("");
  const [customSelected, setCustomSelected] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  const errors = getInputErrors(billAmount, tipPercentage, numOfPeople);
  const { tipPerPerson, billPerPerson } = calculateTip(
    billAmount,
    tipPercentage,
    numOfPeople
  );

  // Something to reset as soon as any field was used
  const canReset =
    billAmount !== "" ||
    numOfPeople !== "" ||
    tipPercentage !== "" ||
    customSelected;

  function handleReset() {
    setBillAmount("");
    setNumOfPeople("");
    setTipPercentage("");
    setCustomSelected(false);
    // Number fields report invalid text such as "1-2" as an empty value, so
    // React would leave that text in place. A new key gives empty fields.
    setResetCount((count) => count + 1);
  }

  return (
    <>
      <h1>Tip Calculator</h1>
      <div className="wrapper">
        <div className="container">
          <Input
            key={resetCount}
            billAmount={billAmount}
            setBillAmount={setBillAmount}
            numOfPeople={numOfPeople}
            setNumOfPeople={setNumOfPeople}
            customSelected={customSelected}
            setCustomSelected={setCustomSelected}
            tipPercentage={tipPercentage}
            setTipPercentage={setTipPercentage}
            errors={errors}
          />
          <Display
            tipPerPerson={tipPerPerson}
            billPerPerson={billPerPerson}
            onReset={handleReset}
            canReset={canReset}
          />
        </div>
      </div>
    </>
  );
}

export default App;
