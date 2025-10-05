import React, { useState, useMemo } from 'react';
import AdminLayout from './components/AdminLayout';
import { AppliedLoan, LoanOption, EMI, LoanStatus, LoanCategory, PromoCard } from './types';
import { APPLIED_LOANS as APPLIED_LOANS_DATA, LOAN_CATEGORIES_DATA, LOAN_OPTIONS_DATA, PROMO_CARDS_DATA } from './constants';

const AdminApp: React.FC = () => {
  // State for dynamic app data
  const [appliedLoans, setAppliedLoans] = useState<AppliedLoan[]>(APPLIED_LOANS_DATA);
  const [loanCategories, setLoanCategories] = useState<LoanCategory[]>(LOAN_CATEGORIES_DATA);
  const [loanOptions, setLoanOptions] = useState<Record<number, LoanOption[]>>(LOAN_OPTIONS_DATA);
  const [promoCards, setPromoCards] = useState<PromoCard[]>(PROMO_CARDS_DATA);

  const handleUpdateLoanStatus = (loanId: number, status: LoanStatus) => {
    setAppliedLoans(prevLoans => prevLoans.map(loan =>
      loan.id === loanId ? { ...loan, status } : loan
    ));
  };
  
  const handleAddCategory = (newCategoryData: Omit<LoanCategory, 'id'>) => {
    setLoanCategories(prev => {
        const newId = Math.max(0, ...prev.map(c => c.id)) + 1;
        const newCategory: LoanCategory = { ...newCategoryData, id: newId };
        return [...prev, newCategory];
    });
  };

  const handleAddLoanOption = (categoryId: number, newLoanOptionData: Omit<LoanOption, 'id'>) => {
      setLoanOptions(prev => {
          const allIds = (Object.values(prev).flat() as LoanOption[]).map(o => o.id);
          const newId = Math.max(0, ...allIds) + 1;
          const newLoanOption: LoanOption = { ...newLoanOptionData, id: newId };
          
          const categoryOptions = prev[categoryId] ? [...prev[categoryId], newLoanOption] : [newLoanOption];
          
          return {
              ...prev,
              [categoryId]: categoryOptions
          };
      });
  };

  const handleAddPromoCard = (newCardData: Omit<PromoCard, 'id'>) => {
    setPromoCards(prev => {
        const newId = Math.max(0, ...prev.map(c => c.id)) + 1;
        const newCard: PromoCard = { ...newCardData, id: newId };
        return [...prev, newCard];
    });
  };

  const handleUpdatePromoCard = (updatedCard: PromoCard) => {
      setPromoCards(prev => prev.map(c => c.id === updatedCard.id ? updatedCard : c));
  };

  const handleDeletePromoCard = (cardId: number) => {
      setPromoCards(prev => prev.filter(c => c.id !== cardId));
  };

  return (
    <AdminLayout 
      loans={appliedLoans} 
      onUpdateStatus={handleUpdateLoanStatus}
      loanCategories={loanCategories}
      loanOptions={loanOptions}
      onAddCategory={handleAddCategory}
      onAddLoanOption={handleAddLoanOption}
      promoCards={promoCards}
      onAddPromoCard={handleAddPromoCard}
      onUpdatePromoCard={handleUpdatePromoCard}
      onDeletePromoCard={handleDeletePromoCard}
    />
  );
};

export default AdminApp;
