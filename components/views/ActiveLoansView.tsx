import React, { useMemo, useState } from 'react';
import { AppliedLoan } from '../../types';

const isLoanCompleted = (loan: AppliedLoan): boolean => {
    if (loan.status !== 'Approved') return false;
    if (!loan.emiSchedule || loan.emiSchedule.length === 0) return false;
    return loan.emiSchedule.every(emi => emi.status === 'Paid');
};

const getNextEmiDetails = (loan: AppliedLoan): { date: string; status: 'Upcoming' | 'Due' } | null => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEmis = loan.emiSchedule
        .filter(e => e.status !== 'Paid')
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (upcomingEmis.length === 0) {
        return null;
    }

    const nextEmi = upcomingEmis[0];
    const emiDate = new Date(nextEmi.date);
    emiDate.setHours(0, 0, 0, 0);

    if (emiDate < today) {
        return { date: nextEmi.date, status: 'Due' };
    } else {
        return { date: nextEmi.date, status: 'Upcoming' };
    }
};

type ActiveLoanFilter = 'all' | 'due' | 'ontrack';

interface ActiveLoansViewProps {
    loans: AppliedLoan[];
    onViewLoan: (id: number) => void;
}

const ActiveLoansView: React.FC<ActiveLoansViewProps> = ({ loans, onViewLoan }) => {
    const [paymentFilter, setPaymentFilter] = useState<ActiveLoanFilter>('all');
    
    const filteredActiveLoans = useMemo(() => {
        const baseActiveLoans = loans.filter(l => l.status === 'Approved' && !isLoanCompleted(l));
        
        if (paymentFilter === 'all') {
            return baseActiveLoans;
        }

        return baseActiveLoans.filter(loan => {
            const emiDetails = getNextEmiDetails(loan);
            if (!emiDetails) return false;
            
            if (paymentFilter === 'due') {
                return emiDetails.status === 'Due';
            }
            if (paymentFilter === 'ontrack') {
                return emiDetails.status !== 'Due';
            }
            return false;
        });
    }, [loans, paymentFilter]);

    const EmiStatusBadge: React.FC<{ status: 'Upcoming' | 'Due' }> = ({ status }) => {
        const config = {
          Upcoming: 'bg-blue-100 text-blue-800',
          Due: 'bg-red-100 text-red-800',
        };
        return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${config[status]}`}>{status}</span>;
    };
    
    const FilterButton: React.FC<{label: string, filterValue: ActiveLoanFilter}> = ({label, filterValue}) => (
        <button onClick={() => setPaymentFilter(filterValue)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${paymentFilter === filterValue ? 'bg-teal-700 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
            {label}
        </button>
    );

    const AutopayStatusBadge: React.FC<{ enabled: boolean }> = ({ enabled }) => (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${enabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
            {enabled ? 'Enabled' : 'Disabled'}
        </span>
    );

    return (
        <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Active Loans</h2>
            <p className="text-sm text-gray-500 mb-4">Monitoring all approved loans that are currently under repayment.</p>

            <div className="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-sm mb-4">
                <FilterButton label="All Active" filterValue="all" />
                <FilterButton label="Payment Due" filterValue="due" />
                <FilterButton label="On Track" filterValue="ontrack" />
            </div>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-4">Applicant</th>
                                <th scope="col" className="px-6 py-4">Amount</th>
                                <th scope="col" className="px-6 py-4">Repayment Progress</th>
                                <th scope="col" className="px-6 py-4 text-center">Overdue EMIs</th>
                                <th scope="col" className="px-6 py-4">Next EMI Date</th>
                                <th scope="col" className="px-6 py-4">Next EMI Status</th>
                                <th scope="col" className="px-6 py-4">Autopay</th>
                                <th scope="col" className="px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredActiveLoans.map(loan => {
                                const paidEmis = loan.emiSchedule.filter(e => e.status === 'Paid').length;
                                const totalEmis = loan.emiSchedule.length;
                                const progress = totalEmis > 0 ? Math.round((paidEmis / totalEmis) * 100) : 0;
                                const nextEmiDetails = getNextEmiDetails(loan);
                                const overdueEmisCount = loan.emiSchedule.filter(e => e.status === 'Due').length;

                                return (
                                <tr key={loan.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                        {loan.applicantName}
                                        <p className="text-xs text-gray-500 font-normal">{loan.bankName}</p>
                                    </td>
                                    <td className="px-6 py-4">{loan.amount}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                                                <div className="bg-teal-500 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                                            </div>
                                            <span className="text-xs font-semibold text-gray-600">{progress}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center font-semibold">
                                        <span className={overdueEmisCount > 0 ? 'text-red-600' : 'text-gray-700'}>
                                            {overdueEmisCount}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{nextEmiDetails?.date || 'N/A'}</td>
                                    <td className="px-6 py-4">
                                        {nextEmiDetails ? <EmiStatusBadge status={nextEmiDetails.status} /> : <span className="text-xs text-gray-500">Completed</span>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <AutopayStatusBadge enabled={loan.isAutopayEnabled} />
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                         <button onClick={() => onViewLoan(loan.id)} className="font-medium text-teal-600 hover:text-teal-800 text-xs bg-teal-100 px-3 py-1.5 rounded-full transition-colors">
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            )})}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ActiveLoansView;
