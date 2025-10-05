import React, { useMemo, useState } from 'react';
import { AppliedLoan, LoanCategory, LoanOption, LoanStatus, PromoCard } from '../types';
import { 
    SearchIcon,
    LoanAppAdminLogo,
    AdminDashboardIcon,
    AdminLoansIcon,
    AdminSettingsIcon,
    BellIcon,
    AdminCategoryIcon,
    AdminProductIcon,
    AdminActiveLoansIcon,
    AdminUsersIcon,
    AdminPhotoIcon,
} from './Icons';
import AdminLoanDetailsView from './views/AdminLoanDetailsView';
import AdminUserDetailsView from './views/AdminUserDetailsView';
import DashboardView from './views/DashboardView';
import ApplicationsView from './views/ApplicationsView';
import ActiveLoansView from './views/ActiveLoansView';
import UsersView from './views/UsersView';
import CategorySetupView from './views/CategorySetupView';
import ProductSetupView from './views/ProductSetupView';
import BannerSetupView from './views/BannerSetupView';

type AdminView = 'dashboard' | 'applications' | 'active-loans' | 'users' | 'category-setup' | 'product-setup' | 'banner-setup';

interface AdminLayoutProps {
  loans: AppliedLoan[];
  onUpdateStatus: (loanId: number, newStatus: LoanStatus) => void;
  loanCategories: LoanCategory[];
  loanOptions: Record<number, LoanOption[]>;
  onAddCategory: (category: Omit<LoanCategory, 'id'>) => void;
  onAddLoanOption: (categoryId: number, loanOption: Omit<LoanOption, 'id'>) => void;
  promoCards: PromoCard[];
  onAddPromoCard: (card: Omit<PromoCard, 'id'>) => void;
  onUpdatePromoCard: (card: PromoCard) => void;
  onDeletePromoCard: (cardId: number) => void;
}

const Sidebar: React.FC<{ activeView: AdminView, setView: (view: AdminView) => void }> = ({ activeView, setView }) => {
    const NavLink: React.FC<{ icon: React.FC<any>, label: string, view?: AdminView }> = ({ icon: Icon, label, view }) => {
        const isActive = activeView === view;
        return (
            <button onClick={() => view && setView(view)} disabled={!view} className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors text-left ${isActive ? 'bg-teal-700 text-white' : 'text-teal-200 hover:bg-teal-700 hover:text-white'} ${!view ? 'opacity-50 cursor-not-allowed' : ''}`}>
                <Icon className="w-5 h-5 mr-3" />
                <span>{label}</span>
            </button>
        );
    };

    const NavGroup: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
        <div>
            <h3 className="px-4 text-xs font-semibold text-teal-400 uppercase tracking-wider">{title}</h3>
            <div className="mt-2 space-y-1">
                {children}
            </div>
        </div>
    );

    return (
        <aside className="w-64 flex-shrink-0 bg-teal-800 text-white flex flex-col">
            <div className="h-16 flex items-center justify-center px-4 bg-teal-900">
                <LoanAppAdminLogo className="h-8 w-auto text-white" />
            </div>
            <div className="p-4">
                <div className="relative">
                    <input type="text" placeholder="Search Menu..." className="w-full bg-teal-700 border-teal-600 rounded-lg py-2 pl-10 pr-4 text-white placeholder-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <SearchIcon className="w-5 h-5 text-teal-300" />
                    </div>
                </div>
            </div>
            <nav className="flex-1 px-4 pb-4 space-y-6">
                <NavLink icon={AdminDashboardIcon} label="Dashboard" view="dashboard" />
                <NavGroup title="Loan Management">
                    <NavLink icon={AdminLoansIcon} label="Loan Applications" view="applications" />
                    <NavLink icon={AdminActiveLoansIcon} label="Active Loans" view="active-loans" />
                    <NavLink icon={AdminUsersIcon} label="Users" view="users" />
                </NavGroup>
                <NavGroup title="Product Management">
                    <NavLink icon={AdminCategoryIcon} label="Category Setup" view="category-setup" />
                    <NavLink icon={AdminProductIcon} label="Product Setup" view="product-setup" />
                    <NavLink icon={AdminPhotoIcon} label="Banner Setup" view="banner-setup" />
                </NavGroup>
                <NavGroup title="Settings">
                    <NavLink icon={AdminSettingsIcon} label="General Settings" />
                </NavGroup>
            </nav>
        </aside>
    );
};

const Header: React.FC = () => (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
        <div /> 
        <div className="flex items-center space-x-4">
            <div className="relative">
                <BellIcon className="w-6 h-6 text-gray-500" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">3</span>
            </div>
            <div className="flex items-center">
                <img 
                    src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" 
                    alt="Admin" 
                    className="w-9 h-9 rounded-full object-cover"
                />
                <div className="ml-3 text-sm">
                    <p className="font-semibold text-gray-800">John Doe</p>
                    <p className="text-gray-500">Master Admin</p>
                </div>
            </div>
        </div>
    </header>
);


const AdminLayout: React.FC<AdminLayoutProps> = (props) => {
    const [view, setView] = useState<AdminView>('dashboard');
    const [viewingLoanId, setViewingLoanId] = useState<number | null>(null);
    const [viewingUserId, setViewingUserId] = useState<string | null>(null); // Use email as unique ID

    const usersWithLoans = useMemo(() => {
        const usersMap = new Map<string, AppliedLoan[]>();
        props.loans.forEach(loan => {
            if (!loan.email) return;
            const userLoans = usersMap.get(loan.email) || [];
            userLoans.push(loan);
            usersMap.set(loan.email, userLoans);
        });
        
        const filteredMap = new Map<string, AppliedLoan[]>();
        for (const [email, loans] of usersMap.entries()) {
            if (loans.some(l => l.status === 'Approved')) {
                filteredMap.set(email, loans);
            }
        }
        return filteredMap;
    }, [props.loans]);
    
    const viewingLoan = useMemo(() => props.loans.find(l => l.id === viewingLoanId), [props.loans, viewingLoanId]);
    const viewingUserLoans = useMemo(() => viewingUserId ? usersWithLoans.get(viewingUserId) : null, [usersWithLoans, viewingUserId]);

    const handleViewUser = (email: string) => {
        setView('users');
        setViewingUserId(email);
    };

    const handleViewLoanFromUserPage = (loanId: number) => {
        setViewingLoanId(loanId);
    };
    
    const handleBackToUser = () => {
        setViewingLoanId(null);
    };

    const handleBackToUserList = () => {
        setViewingUserId(null);
    };
    
    const handleUpdateStatusAndGoBackToUser = (loanId: number, status: LoanStatus) => {
        props.onUpdateStatus(loanId, status);
        setViewingLoanId(null);
    };

    const handleUpdateStatusAndGoBackToList = (loanId: number, status: LoanStatus) => {
        props.onUpdateStatus(loanId, status);
        setViewingLoanId(null);
    };
    
    const renderView = () => {
        if (viewingLoanId && viewingLoan) {
             const onBackHandler = viewingUserId ? handleBackToUser : () => setViewingLoanId(null);
             const onUpdateHandler = viewingUserId ? handleUpdateStatusAndGoBackToUser : handleUpdateStatusAndGoBackToList;
             return (
                 <AdminLoanDetailsView 
                     loan={viewingLoan} 
                     loanOptions={props.loanOptions} 
                     onBack={onBackHandler}
                     onUpdateStatus={onUpdateHandler}
                 />
             );
        }

        if (viewingUserId && viewingUserLoans) {
            return (
                <AdminUserDetailsView
                    userLoans={viewingUserLoans}
                    onBack={handleBackToUserList}
                    onViewLoan={handleViewLoanFromUserPage}
                />
            );
        }

        switch(view) {
            case 'dashboard':
                return <DashboardView loans={props.loans} />;
            case 'applications':
                return <ApplicationsView loans={props.loans} onViewLoan={setViewingLoanId} />;
            case 'active-loans':
                return <ActiveLoansView loans={props.loans} onViewLoan={setViewingLoanId} />;
            case 'users':
                return <UsersView usersMap={usersWithLoans} onViewUser={handleViewUser} />;
            case 'category-setup':
                return <CategorySetupView categories={props.loanCategories} onAddCategory={props.onAddCategory} />;
            case 'product-setup':
                return <ProductSetupView categories={props.loanCategories} options={props.loanOptions} onAddLoanOption={props.onAddLoanOption} />;
            case 'banner-setup':
                return <BannerSetupView cards={props.promoCards} onAdd={props.onAddPromoCard} onUpdate={props.onUpdatePromoCard} onDelete={props.onDeletePromoCard} />;
            default:
                return <DashboardView loans={props.loans} />;
        }
    }

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Sidebar activeView={view} setView={setView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
            {renderView()}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
