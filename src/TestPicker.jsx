import { useState } from "react";
import { setPretendFail } from "./ai";

export default function TestPicker() {
  const [shouldFail, setShouldFail] = useState(false);

  function handleChange(event) {
    const failNow = event.target.value === "fail";
    setShouldFail(failNow);
    setPretendFail(failNow);
  }

  return (
    <div className="test-picker">
      <label>
        Practice mode:
        <select value={shouldFail ? "fail" : "work"} onChange={handleChange}>
          <option value="work">Pretend AI works</option>
          <option value="fail">Pretend AI fails</option>
        </select>
      </label>
    </div>
  );
}