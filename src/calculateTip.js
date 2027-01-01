function getAmountError(amount) {
  return Number(amount) < 0 ? "Can't be negative" : "";
}

function getPeopleError(numOfPeople) {
  // An empty field is not filled in yet, which is not a mistake
  if (numOfPeople === "") return "";

  const people = Number(numOfPeople);
  if (people < 0) return "Can't be negative";
  if (people === 0) return "Can't be zero";
  if (!Number.isInteger(people)) return "Whole numbers only";
  return "";
}

// Both functions take the values as typed by the user.
export function getInputErrors(billAmount, tipPercentage, numOfPeople) {
  return {
    bill: getAmountError(billAmount),
    tip: getAmountError(tipPercentage),
    people: getPeopleError(numOfPeople),
  };
}

export function calculateTip(billAmount, tipPercentage, numOfPeople) {
  const errors = getInputErrors(billAmount, tipPercentage, numOfPeople);
  const hasErrors = Object.values(errors).some((error) => error !== "");

  // converting strings to numbers, an empty field counts as 0
  const bill = Number(billAmount);
  const people = Number(numOfPeople);
  const tipPercent = Number(tipPercentage);

  let tipPerPerson = 0;
  let billPerPerson = 0;

  if (!hasErrors && people > 0) {
    const totalTip = (bill * tipPercent) / 100;
    tipPerPerson = totalTip / people;
    const totalWithTip = bill + totalTip;
    billPerPerson = totalWithTip / people;
  }

  return { tipPerPerson, billPerPerson };
}
