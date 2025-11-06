import React from "react";
import { render } from "@testing-library/react";
import { ProgressBar, getUsageLevel } from "./ProgressBar";

describe("ProgressBar", () => {
  it("renders without crashing", () => {
    render(<ProgressBar percentUsed={50} />);
  });

  it("handles extreme percentage values", () => {
    // Should render without errors for values over 100
    render(<ProgressBar percentUsed={150} />);

    // Should render without errors for negative values
    render(<ProgressBar percentUsed={-10} />);
  });
});

describe("getUsageLevel", () => {
  it('returns "normal" for usage below 70%', () => {
    expect(getUsageLevel(0)).toBe("normal");
    expect(getUsageLevel(50)).toBe("normal");
    expect(getUsageLevel(69)).toBe("normal");
  });

  it('returns "warning" for usage between 70% and 89%', () => {
    expect(getUsageLevel(70)).toBe("warning");
    expect(getUsageLevel(80)).toBe("warning");
    expect(getUsageLevel(89)).toBe("warning");
  });

  it('returns "critical" for usage at or above 90%', () => {
    expect(getUsageLevel(90)).toBe("critical");
    expect(getUsageLevel(95)).toBe("critical");
    expect(getUsageLevel(100)).toBe("critical");
    expect(getUsageLevel(105)).toBe("critical");
  });

  it("handles edge cases correctly", () => {
    expect(getUsageLevel(69.9)).toBe("normal");
    expect(getUsageLevel(70.0)).toBe("warning");
    expect(getUsageLevel(89.9)).toBe("warning");
    expect(getUsageLevel(90.0)).toBe("critical");
  });
});
