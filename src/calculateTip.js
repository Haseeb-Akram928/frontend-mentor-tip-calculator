// Takes the values as typed by the user; an empty field counts as 0.
export function calculateTip(billAmount, tipPercentage, numOfPeople) {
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

  return { tipPerPerson, billPerPerson };
}
