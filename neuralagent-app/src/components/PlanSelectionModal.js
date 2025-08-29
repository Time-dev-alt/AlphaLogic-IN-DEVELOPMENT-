import React from 'react';
import styled from 'styled-components';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
`;

const ModalCard = styled.div`
  background: ${props => props.isDarkMode ? '#30302e' : 'white'};
  border-radius: 15px;
  padding: 30px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;

const ModalTitle = styled.h2`
  color: ${props => props.isDarkMode ? 'white' : 'black'};
  margin: 0 0 20px 0;
  text-align: center;
`;

const PlanOption = styled.div`
  border: 2px solid ${props => props.selected 
    ? '#667eea' 
    : (props.isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)')};
  border-radius: 12px;
  padding: 20px;
  margin: 15px 0;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  
  &:hover {
    border-color: #667eea;
    transform: translateY(-2px);
  }

  ${props => props.selected && `
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
  `}
`;

const PlanHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const PlanName = styled.h3`
  margin: 0;
  color: ${props => props.isDarkMode ? 'white' : 'black'};
  font-size: 18px;
`;

const SaveBadge = styled.span`
  background: #4CAF50;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
`;

const PlanPrice = styled.div`
  color: ${props => props.isDarkMode ? '#667eea' : '#5a67d8'};
  font-size: 24px;
  font-weight: 700;
  margin: 5px 0;
`;

const PlanBilling = styled.div`
  color: ${props => props.isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)'};
  font-size: 14px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 25px;
`;

const Button = styled.button`
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  border: none;
`;

const PrimaryButton = styled(Button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const SecondaryButton = styled(Button)`
  background: transparent;
  color: ${props => props.isDarkMode ? 'white' : 'black'};
  border: 1px solid ${props => props.isDarkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'};

  &:hover {
    background: ${props => props.isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};
  }
`;

export default function PlanSelectionModal({ onSelectPlan, onCancel, isDarkMode }) {
  const [selectedPlan, setSelectedPlan] = React.useState('annual');

  const handleConfirm = () => {
    onSelectPlan(selectedPlan);
  };

  return (
    <ModalOverlay>
      <ModalCard isDarkMode={isDarkMode}>
        <ModalTitle isDarkMode={isDarkMode}>Choose Your Pro Plan</ModalTitle>
        
        <PlanOption
          selected={selectedPlan === 'annual'}
          isDarkMode={isDarkMode}
          onClick={() => setSelectedPlan('annual')}
        >
          <PlanHeader>
            <PlanName isDarkMode={isDarkMode}>Annual</PlanName>
            <SaveBadge>Save 10%</SaveBadge>
          </PlanHeader>
          <PlanPrice isDarkMode={isDarkMode}>$18.00/month</PlanPrice>
          <PlanBilling isDarkMode={isDarkMode}>Billed annually ($216.00/year)</PlanBilling>
        </PlanOption>

        <PlanOption
          selected={selectedPlan === 'monthly'}
          isDarkMode={isDarkMode}
          onClick={() => setSelectedPlan('monthly')}
        >
          <PlanHeader>
            <PlanName isDarkMode={isDarkMode}>Monthly</PlanName>
          </PlanHeader>
          <PlanPrice isDarkMode={isDarkMode}>$20.00/month</PlanPrice>
          <PlanBilling isDarkMode={isDarkMode}>Billed monthly</PlanBilling>
        </PlanOption>

        <ButtonGroup>
          <SecondaryButton isDarkMode={isDarkMode} onClick={onCancel}>
            Cancel
          </SecondaryButton>
          <PrimaryButton onClick={handleConfirm}>
            Continue to Payment
          </PrimaryButton>
        </ButtonGroup>
      </ModalCard>
    </ModalOverlay>
  );
}