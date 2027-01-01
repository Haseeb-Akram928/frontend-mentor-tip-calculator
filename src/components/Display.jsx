export default function Display({
  tipPerPerson,
  billPerPerson,
  onReset,
  canReset,
}) {
  return (
    <div className="display-container">
      <div className="amount" role="status">
        <div className="tip-amount">
          <div className="tip-amount-text">
            <p className="tip-total">Tip Amount</p>
            <p className="per-person">/ person</p>
          </div>
          <p className="actual-tip-amount">
            ${Number(tipPerPerson).toFixed(2)}
          </p>
        </div>

        <div className="tip-amount">
          <div className="tip-amount-text">
            <p className="tip-total">Total</p>
            <p className="per-person">/ person</p>
          </div>
          <p className="actual-tip-amount">
            ${Number(billPerPerson).toFixed(2)}
          </p>
        </div>
      </div>
      <button
        type="button"
        className={`btn uppercase ${canReset ? "" : "disabled"}`}
        onClick={onReset}
        disabled={!canReset}
      >
        Reset
      </button>
    </div>
  );
}
