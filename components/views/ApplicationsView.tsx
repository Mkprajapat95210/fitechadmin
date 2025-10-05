import React, { useMemo, useState } from 'react';
import { AppliedLoan, LoanStatus } from '../../types';

type ApplicationFilter = 'pending' | 'all' | 'approved' | 'rejected';

interface ApplicationsViewProps {
    loans: AppliedLoan[];
    onViewLoan: (id: number) => void;
}

const ApplicationsView: React.FC<ApplicationsViewProps> = ({ loans, onViewLoan }) => {
    const [filter, setFilter] = useState<ApplicationFilter>('pending');

    const filteredLoans = useMemo(() => {
        switch (filter) {
            case 'all':
                return loans;
            case 'pending':
                return loans.filter(l => l.status === 'Pending');
            case 'approved':
                return loans.filter(l => l.status === 'Approved');
            case 'rejected':
                return loans.filter(l => l.status === 'Rejected');
            default:
                return [];
        }
    }, [loans, filter]);
    
    const StatusBadge: React.FC<{ status: LoanStatus }> = ({ status }) => {
        const config = {
          Approved: 'bg-blue-100 text-blue-800',
          Pending: 'bg-yellow-100 text-yellow-800',
          Rejected: 'bg-red-100 text-red-800',
        };
        return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${config[status]}`}>{status}</span>;
    };

    const TabButton: React.FC<{label: string, filterValue: ApplicationFilter}> = ({label, filterValue}) => (
        <button onClick={() => setFilter(filterValue)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${filter === filterValue ? 'bg-teal-700 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
            {label}
        </button>
    );

    return (
        <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">All Loan Applications</h2>
            
            <div className="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-sm mb-4">
                <TabButton label="Pending" filterValue="pending" />
                <TabButton label="All" filterValue="all" />
                <TabButton label="Approved" filterValue="approved" />
                <TabButton label="Rejected" filterValue="rejected" />
            </div>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-4">Applicant</th>
                                <th scope="col" className="px-6 py-4">Amount</th>
                                <th scope="col" className="px-6 py-4">Status</th>
                                <th scope="col" className="px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLoans.map(loan => (
                                <tr key={loan.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                        {loan.applicantName}
                                        <p className="text-xs text-gray-500 font-normal">{loan.bankName}</p>
                                    </td>
                                    <td className="px-6 py-4">{loan.amount}</td>
                                    <td className="px-6 py-4"><StatusBadge status={loan.status} /></td>
                                    <td className="px-6 py-4 text-center">
                                         <button onClick={() => onViewLoan(loan.id)} className="font-medium text-teal-600 hover:text-teal-800 text-xs bg-teal-100 px-3 py-1.5 rounded-full transition-colors">
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ApplicationsView;
