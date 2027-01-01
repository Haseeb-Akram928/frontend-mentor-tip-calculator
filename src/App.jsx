// Author: Haseeb Akram
import { useState } from "react";
import Input from "./components/Input";
import Display from "./components/Display";
import "./App.css";

function App() {
  const [billAmount, setBillAmount] = useState("");
  const [numOfPeople, setNumOfPeople] = useState("");
  const [tipPercentage, setTipPercentage] = useState("");
  const [customSelected, setCustomSelected] = useState(false);

  // converting strings to numbers safely
  const bill = parseFloat(billAmount) || 0;
  const people = parseInt(numOfPeople) || 0;
  const tipPercent = parseFloat(tipPercentage) || 0;

  let tipPerPerson = 0;
  let billPerPerson = 0;

  if (bill > 0 && people > 0) {
    const totalTip = (bill * tipPercent) / 100;
    tipPerPerson = totalTip / people;
    const totalWithTip = bill + totalTip;
    billPerPerson = totalWithTip / people;
  }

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
  }

  return (
    <>
      <h1>Tip Calculator</h1>
      <div className="wrapper">
        <div className="container">
          <Input
            billAmount={billAmount}
            setBillAmount={setBillAmount}
            numOfPeople={numOfPeople}
            setNumOfPeople={setNumOfPeople}
            customSelected={customSelected}
            setCustomSelected={setCustomSelected}
            tipPercentage={tipPercentage}
            setTipPercentage={setTipPercentage}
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
