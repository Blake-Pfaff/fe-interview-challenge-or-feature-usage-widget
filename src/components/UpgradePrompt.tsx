import React from "react";
import styled from "styled-components";
import { AccountData } from "../types";
import { getUsageLevel } from "./ProgressBar";

interface UpgradePromptProps {
  percentUsed: number;
  accountData: AccountData | null;
}

const PromptContainer = styled.div<{ $level: "warning" | "critical" }>`
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background-color: ${(props) =>
    props.$level === "critical" ? "#fef2f2" : "#fffbeb"};
  border: 1px solid
    ${(props) => (props.$level === "critical" ? "#fecaca" : "#fde68a")};
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;

const PromptText = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #1a202c;
  flex: 1;
`;

const UpgradeButton = styled.button`
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #2563eb;
  }

  &:active {
    background-color: #1d4ed8;
  }
`;

const getUpgradeMessage = (
  percentUsed: number,
  level: "warning" | "critical"
): string => {
  if (level === "critical") {
    if (percentUsed >= 100) {
      return "You've reached your limit. Upgrade now to continue.";
    }
    return "You're almost at your limit. Upgrade to avoid interruptions.";
  }
  return "You're approaching your limit. Consider upgrading your plan.";
};

export const UpgradePrompt: React.FC<UpgradePromptProps> = ({
  percentUsed,
  accountData,
}) => {
  // Handle invalid percent
  const safePercent =
    typeof percentUsed === "number" && !isNaN(percentUsed) ? percentUsed : 0;

  // Don't show if usage is below 80%
  if (safePercent < 80) {
    return null;
  }

  // Don't show for Enterprise tier (no upgrade available)
  if (!accountData?.upgradeable || !accountData?.nextTier) {
    return null;
  }

  const level = getUsageLevel(safePercent);
  // Only show for warning and critical levels
  if (level === "normal") {
    return null;
  }

  const handleUpgrade = () => {
    if (accountData.nextTier) {
      alert(`Upgrade to ${accountData.nextTier.name}`);
    }
  };

  return (
    <PromptContainer $level={level}>
      <PromptText>{getUpgradeMessage(safePercent, level)}</PromptText>
      <UpgradeButton onClick={handleUpgrade}>
        Upgrade to {accountData.nextTier.name}
      </UpgradeButton>
    </PromptContainer>
  );
};
