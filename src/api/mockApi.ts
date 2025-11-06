export const fetchUsageData = async (): Promise<any> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Fetch data from sample-data.json
  const response = await fetch("/sample-data.json");
  const data = await response.json();

  // Return usage data from "mixedUsage" scenario to demonstrate different color states
  // Available scenarios: underLimit, approachingLimit, atLimit, mixedUsage, enterprise
  return data.scenarios.mixedUsage.usage;
};

export const fetchAccountData = async (): Promise<any> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Fetch data from sample-data.json
  const response = await fetch("/sample-data.json");
  const data = await response.json();

  // Return account data from "mixedUsage" scenario
  return data.scenarios.mixedUsage.account;
};
