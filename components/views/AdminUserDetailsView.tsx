import React from 'react';
import { AppliedLoan } from '../../types';
import { BackArrowIcon, UserIcon, BriefcaseIcon } from '../Icons';

interface AdminUserDetailsViewProps {
  userLoans: AppliedLoan[];
  onBack: () => void;
  onViewLoan: (loanId: number) => void;
}

const isLoanCompleted = (loan: AppliedLoan): boolean => {
    if (loan.status !== 'Approved') return false;
    if (!loan.emiSchedule || loan.emiSchedule.length === 0) return false;
    return loan.emiSchedule.every(emi => emi.status === 'Paid');
};

const DetailCard: React.FC<{ title: string; icon: React.FC<any>, children: React.ReactNode }> = ({ title, icon: Icon, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm">
        <h3 className="flex items-center text-base font-semibold text-gray-700 mb-4 border-b pb-3">
            <Icon className="w-5 h-5 mr-3 text-gray-400" />
            {title}
        </h3>
        <div className="space-y-3 text-sm">
            {children}
        </div>
    </div>
);

const DetailItem: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="flex justify-between items-start">
        <span className="text-gray-500">{label}</span>
        <span className="text-gray-800 font-semibold text-right">{value || '-'}</span>
    </div>
);


const LoanHistoryCard: React.FC<{ loan: AppliedLoan, onView: () => void }> = ({ loan, onView }) => {
    const paidEmis = loan.emiSchedule.filter(e => e.status === 'Paid').length;
    const totalEmis = loan.emiSchedule.length;
    const progress = totalEmis > 0 ? Math.round((paidEmis / totalEmis) * 100) : 0;

    return (
        <div className="bg-gray-50 p-4 rounded-lg border hover:bg-gray-100 transition-colors">
            <div className="flex justify-between items-start">
                <div>
                    <p className="font-bold text-gray-800">{loan.bankName}</p>
                    <p className="text-sm text-gray-600">{loan.amount}</p>
                </div>
                <button onClick={onView} className="text-xs font-bold text-teal-600 bg-teal-100 px-3 py-1.5 rounded-full hover:bg-teal-200 transition-colors">
                    View Details
                </button>
            </div>
            <div className="mt-3">
                <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                        <div className="bg-teal-500 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                    <span className="text-xs font-semibold text-gray-600">{progress}%</span>
                </div>
                <p className="text-xs text-gray-400 text-right mt-1">{paidEmis} of {totalEmis} EMIs paid</p>
            </div>
        </div>
    );
};


const AdminUserDetailsView: React.FC<AdminUserDetailsViewProps> = ({ userLoans, onBack, onViewLoan }) => {
    if (!userLoans || userLoans.length === 0) {
        return <div>User not found.</div>;
    }
    const user = userLoans[0]; // All loans for a user have the same personal details

    const activeLoans = userLoans.filter(l => l.status === 'Approved' && !isLoanCompleted(l));
    const completedLoans = userLoans.filter(l => l.status === 'Approved' && isLoanCompleted(l));

    return (
        <div className="animate-fade-in-scale">
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="p-2 mr-4 bg-white rounded-full shadow-sm hover:bg-gray-100 transition-colors">
                    <BackArrowIcon className="w-5 h-5 text-gray-700" />
                </button>
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">{user.applicantName}</h2>
                    <p className="text-sm text-gray-500">{user.email}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - User Details */}
                <div className="lg:col-span-1 space-y-6">
                    <DetailCard title="User Profile" icon={UserIcon}>
                        <DetailItem label="Full Name" value={user.applicantName} />
                        <DetailItem label="Date of Birth" value={user.dob} />
                        <DetailItem label="Phone Number" value={user.phone} />
                    </DetailCard>
                     <DetailCard title="Professional Details" icon={BriefcaseIcon}>
                        <DetailItem label="Employment Type" value={user.employmentType} />
                        <DetailItem label="Monthly Income" value={user.monthlyIncome} />
                    </DetailCard>
                </div>

                {/* Right Column - Loan History */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-base font-semibold text-gray-700 mb-4">Active Loans ({activeLoans.length})</h3>
                        {activeLoans.length > 0 ? (
                            <div className="space-y-3">
                                {activeLoans.map(loan => <LoanHistoryCard key={loan.id} loan={loan} onView={() => onViewLoan(loan.id)} />)}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 text-center py-4">No active loans.</p>
                        )}
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-base font-semibold text-gray-700 mb-4">Completed Loans ({completedLoans.length})</h3>
                         {completedLoans.length > 0 ? (
                            <div className="space-y-3">
                                {completedLoans.map(loan => <LoanHistoryCard key={loan.id} loan={loan} onView={() => onViewLoan(loan.id)} />)}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 text-center py-4">No completed loans.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminUserDetailsView;
