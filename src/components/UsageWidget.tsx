import React from "react";
import styled from "styled-components";
import { ProgressBar } from "./ProgressBar";
import { UpgradePrompt } from "./UpgradePrompt";
import { AccountData } from "../types";

interface UsageWidgetProps {
  title: string;
  current: number;
  limit: number;
  percentUsed: number;
  accountData: AccountData | null;
  resetDate?: string;
  type: "contacts" | "emailSends";
}

const WidgetCard = styled.div`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const WidgetHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const WidgetTitle = styled.h2`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: #1a202c;
`;

const ResetDate = styled.span`
  font-size: 0.75rem;
  color: #64748b;
`;

const UsageStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-top: 0.5rem;
`;

const UsageNumbers = styled.div`
  font-size: 0.875rem;
  color: #475569;
`;

const CurrentValue = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a202c;
  margin-right: 0.25rem;
`;

const PercentBadge = styled.span<{ $percentUsed: number }>`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${(props) => {
    if (props.$percentUsed >= 90) return "#dc2626";
    if (props.$percentUsed >= 70) return "#d97706";
    return "#3b82f6";
  }};
`;

const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return dateString;
    }
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (error) {
    return dateString;
  }
};

export const UsageWidget: React.FC<UsageWidgetProps> = ({
  title,
  current,
  limit,
  percentUsed,
  accountData,
  resetDate,
  type,
}) => {
  // Ensure values are valid numbers
  const safePercent = Math.max(0, Math.min(100, percentUsed || 0));
  const safeCurrent = Math.max(0, current || 0);
  const safeLimit = Math.max(1, limit || 1); // Avoid division by zero

  const displayValue = type === "contacts" ? safeCurrent : safeCurrent;
  const valueLabel =
    type === "contacts"
      ? `of ${safeLimit.toLocaleString()}`
      : `of ${safeLimit.toLocaleString()} remaining`;

  return (
    <WidgetCard>
      <WidgetHeader>
        <WidgetTitle>{title}</WidgetTitle>
        {resetDate && <ResetDate>Resets on {formatDate(resetDate)}</ResetDate>}
      </WidgetHeader>

      <ProgressBar percentUsed={safePercent} />

      <UsageStats>
        <UsageNumbers>
          <CurrentValue>{displayValue.toLocaleString()}</CurrentValue>
          {valueLabel}
        </UsageNumbers>
        <PercentBadge $percentUsed={safePercent}>
          {Math.round(safePercent)}%
        </PercentBadge>
      </UsageStats>

      <UpgradePrompt percentUsed={percentUsed} accountData={accountData} />
    </WidgetCard>
  );
};
