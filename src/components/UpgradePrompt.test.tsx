import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { UpgradePrompt } from './UpgradePrompt';
import { AccountData } from '../types';

describe('UpgradePrompt', () => {
  const mockAccountData: AccountData = {
    planName: 'Plus',
    planTier: 'plus',
    upgradeable: true,
    nextTier: {
      name: 'Professional',
      contactLimit: 2500,
      emailSendLimit: 25000,
    },
  };

  const enterpriseAccountData: AccountData = {
    planName: 'Enterprise',
    planTier: 'enterprise',
    upgradeable: false,
    nextTier: null,
  };

  it('does not render when usage is below 80%', () => {
    const { container } = render(
      <UpgradePrompt percentUsed={79} accountData={mockAccountData} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders when usage is at or above 80%', () => {
    render(<UpgradePrompt percentUsed={80} accountData={mockAccountData} />);
    expect(screen.getByText(/approaching your limit/i)).toBeInTheDocument();
  });

  it('renders critical message when usage is at or above 90%', () => {
    render(<UpgradePrompt percentUsed={90} accountData={mockAccountData} />);
    expect(screen.getByText(/almost at your limit/i)).toBeInTheDocument();
  });

  it('renders reached limit message when usage is 100%', () => {
    render(<UpgradePrompt percentUsed={100} accountData={mockAccountData} />);
    expect(screen.getByText(/reached your limit/i)).toBeInTheDocument();
  });

  it('does not render for Enterprise tier (not upgradeable)', () => {
    const { container } = render(
      <UpgradePrompt percentUsed={90} accountData={enterpriseAccountData} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('does not render when account data is null', () => {
    const { container } = render(
      <UpgradePrompt percentUsed={90} accountData={null} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('shows correct next tier name in button', () => {
    render(<UpgradePrompt percentUsed={85} accountData={mockAccountData} />);
    expect(screen.getByText(/Upgrade to Professional/i)).toBeInTheDocument();
  });

  it('triggers alert with next tier name when upgrade button is clicked', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
    
    render(<UpgradePrompt percentUsed={85} accountData={mockAccountData} />);
    
    const upgradeButton = screen.getByRole('button');
    fireEvent.click(upgradeButton);
    
    expect(alertSpy).toHaveBeenCalledWith('Upgrade to Professional');
    
    alertSpy.mockRestore();
  });
});

