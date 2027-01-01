import dollarIcon from "../images/icon-dollar.svg";
import personIcon from "../images/icon-person.svg";
export default function Input({
  billAmount,
  setBillAmount,
  numOfPeople,
  setNumOfPeople,
  customSelected,
  setCustomSelected,
  tipPercentage,
  setTipPercentage,
}) {
  return (
    <div className="form">
      <div className="input-container">
        <label htmlFor="bill" className="color-grey-500">
          Bill
        </label>
        <div className="bill-wrapper">
          <img src={dollarIcon} alt="" className="icon" />
          <input
            type="number"
            id="bill"
            className="input-field"
            placeholder="0"
            value={billAmount}
            onChange={(e) => setBillAmount(e.target.value)}
          />
        </div>
      </div>

      <div className="select-tips color-grey-500">
        <p id="tip-label">Select Tip %</p>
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
                aria-label="Custom tip %"
                autoFocus
                className="tip-percentage-input"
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
          {parseFloat(numOfPeople) === 0 && (
            <p className="error-text">Can't by zero</p>
          )}
        </div>
        <div
          className={`bill-wrapper ${
            parseFloat(numOfPeople) === 0 ? "error" : ""
          }`}
        >
          <img src={personIcon} alt="" className="icon" />
          <input
            type="number"
            id="numberofpeople"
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
