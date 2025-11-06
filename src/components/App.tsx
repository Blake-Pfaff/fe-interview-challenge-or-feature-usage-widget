import React, { useEffect } from "react";
import styled from "styled-components";
import { UsageWidget } from "./UsageWidget";
import { fetchAllData } from "../store/actions";
import { useAppDispatch, useAppSelector } from "../store/hooks";

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #f5f7fa;
`;

const Header = styled.header`
  background-color: #ffffff;
  padding: 1.5rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.75rem;
  color: #1a202c;
  font-weight: 600;
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem 2rem;
`;

const WidgetsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 2rem;
  font-size: 1rem;
  color: #64748b;
`;

const ErrorMessage = styled.div`
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  padding: 1rem;
  color: #dc2626;
  text-align: center;
`;

function App() {
  const dispatch = useAppDispatch();
  const usageState = useAppSelector((state) => state.usage);
  const accountState = useAppSelector((state) => state.account);

  useEffect(() => {
    dispatch(fetchAllData());
  }, [dispatch]);

  const isLoading = usageState.loading || accountState.loading;
  const hasError = usageState.error || accountState.error;

  return (
    <AppContainer>
      <Header>
        <Title>ActiveCampaign Dashboard</Title>
      </Header>
      <MainContent>
        <WidgetsContainer id="usage-widgets-container">
          {isLoading && !usageState.data && (
            <LoadingMessage>Loading usage data...</LoadingMessage>
          )}

          {hasError && (
            <ErrorMessage>
              {usageState.error || accountState.error}
            </ErrorMessage>
          )}

          {usageState.data && accountState.data && (
            <>
              <UsageWidget
                title="Contacts"
                current={usageState.data.contacts.current}
                limit={usageState.data.contacts.limit}
                percentUsed={usageState.data.contacts.percentUsed}
                accountData={accountState.data}
                type="contacts"
              />
              <UsageWidget
                title="Email Sends"
                current={usageState.data.emailSends.remaining}
                limit={usageState.data.emailSends.limit}
                percentUsed={usageState.data.emailSends.percentUsed}
                accountData={accountState.data}
                resetDate={usageState.data.emailSends.resetDate}
                type="emailSends"
              />
            </>
          )}
        </WidgetsContainer>
      </MainContent>
    </AppContainer>
  );
}

export default App;
