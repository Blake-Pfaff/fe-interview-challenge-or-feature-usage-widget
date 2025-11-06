import React from "react";
import styled from "styled-components";
import { UsageLevel } from "../types";

interface ProgressBarProps {
  percentUsed: number;
  className?: string;
}

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 8px;
  background-color: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin: 0.75rem 0;
`;

interface ProgressFillProps {
  $percentUsed: number;
  $level: UsageLevel;
}

const ProgressFill = styled.div<ProgressFillProps>`
  height: 100%;
  width: ${(props) => Math.min(props.$percentUsed, 100)}%;
  background-color: ${(props) => {
    switch (props.$level) {
      case "critical":
        return "#ef4444"; // red
      case "warning":
        return "#f59e0b"; // orange/amber
      case "normal":
      default:
        return "#3b82f6"; // blue
    }
  }};
  transition: width 0.3s ease, background-color 0.3s ease;
  border-radius: 4px;
`;

export const getUsageLevel = (percentUsed: number): UsageLevel => {
  // Handle invalid input
  const safePercent =
    typeof percentUsed === "number" && !isNaN(percentUsed) ? percentUsed : 0;

  if (safePercent >= 90) return "critical";
  if (safePercent >= 70) return "warning";
  return "normal";
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percentUsed,
  className,
}) => {
  // Ensure valid percentage
  const safePercent =
    typeof percentUsed === "number" && !isNaN(percentUsed)
      ? Math.max(0, percentUsed)
      : 0;

  const level = getUsageLevel(safePercent);

  return (
    <ProgressBarContainer className={className}>
      <ProgressFill $percentUsed={safePercent} $level={level} />
    </ProgressBarContainer>
  );
};
