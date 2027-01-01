import dollarIcon from "../images/icon-dollar.svg";
import personIcon from "../images/icon-person.svg";

function ErrorText({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} className="error-text" role="alert">
      {message}
    </p>
  );
}

export default function Input({
  billAmount,
  setBillAmount,
  numOfPeople,
  setNumOfPeople,
  customSelected,
  setCustomSelected,
  tipPercentage,
  setTipPercentage,
  errors,
}) {
  return (
    <div className="form">
      <div className="input-container">
        <div className="bill-text">
          <label htmlFor="bill" className="color-grey-500">
            Bill
          </label>
          <ErrorText id="bill-error" message={errors.bill} />
        </div>
        <div className={`bill-wrapper ${errors.bill ? "error" : ""}`}>
          <img src={dollarIcon} alt="" className="icon" />
          <input
            type="number"
            id="bill"
            min="0"
            step="any"
            aria-invalid={Boolean(errors.bill)}
            aria-describedby={errors.bill ? "bill-error" : undefined}
            className="input-field"
            placeholder="0"
            value={billAmount}
            onChange={(e) => setBillAmount(e.target.value)}
          />
        </div>
      </div>

      <div className="select-tips color-grey-500">
        <div className="bill-text">
          <p id="tip-label">Select Tip %</p>
          <ErrorText id="tip-error" message={errors.tip} />
        </div>
        <div className="tips" role="group" aria-labelledby="tip-label">
          {[5, 10, 15, 25, 50].map((percent) => (
            <button
              type="button"
              aria-pressed={percent === tipPercentage}
              className={`tip-percentage ${
                percent === tipPercentage ? "selected" : ""
              }`}
              key={percent}
              onClick={() => {
                setTipPercentage(percent);
                setCustomSelected(false);
              }}
            >
              {percent}%
            </button>
          ))}
          <div>
            {customSelected ? (
              <input
                type="number"
                min="0"
                step="any"
                aria-label="Custom tip %"
                aria-invalid={Boolean(errors.tip)}
                aria-describedby={errors.tip ? "tip-error" : undefined}
                autoFocus
                className={`tip-percentage-input ${errors.tip ? "error" : ""}`}
                value={tipPercentage}
                onChange={(e) => setTipPercentage(e.target.value)}
              />
            ) : (
              <button
                type="button"
                className="tip-percentage special"
                onClick={() => {
                  setCustomSelected(true);
                  setTipPercentage("");
                }}
              >
                Custom
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="input-container">
        <div className="bill-text">
          <label htmlFor="numberofpeople" className="color-grey-500">
            Number of People
          </label>
          <ErrorText id="people-error" message={errors.people} />
        </div>
        <div className={`bill-wrapper ${errors.people ? "error" : ""}`}>
          <img src={personIcon} alt="" className="icon" />
          <input
            type="number"
            id="numberofpeople"
            min="1"
            aria-invalid={Boolean(errors.people)}
            aria-describedby={errors.people ? "people-error" : undefined}
            className="input-field"
            placeholder="0"
            value={numOfPeople}
            onChange={(e) => setNumOfPeople(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
