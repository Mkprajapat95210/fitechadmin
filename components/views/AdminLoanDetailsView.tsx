import React, { useState, useMemo } from 'react';
import { AppliedLoan, LoanOption, LoanStatus, EMI } from '../../types';
import { BackArrowIcon, DocumentTextIcon, UserIcon, BriefcaseIcon, CalendarIcon, CheckCircleIcon } from '../Icons';

interface AdminLoanDetailsViewProps {
  loan: AppliedLoan;
  loanOptions: Record<number, LoanOption[]>;
  onBack: () => void;
  onUpdateStatus: (loanId: number, newStatus: LoanStatus) => void;
}

const DetailCard: React.FC<{ title: string; icon: React.FC<any>, children: React.ReactNode, className?: string }> = ({ title, icon: Icon, children, className }) => (
    <div className={`bg-white p-6 rounded-xl shadow-sm ${className}`}>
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

const StatusBadge: React.FC<{ status: LoanStatus }> = ({ status }) => {
    const config = {
        Approved: 'bg-blue-100 text-blue-800',
        Pending: 'bg-yellow-100 text-yellow-800',
        Rejected: 'bg-red-100 text-red-800',
    };
    return <span className={`px-3 py-1 text-xs font-bold rounded-full ${config[status]}`}>{status}</span>;
};

type EmiTab = 'Due' | 'Upcoming' | 'Paid' | 'Future';

const EmiListItem: React.FC<{ emi: EMI; }> = ({ emi }) => {
  const statusConfig = {
    Paid: { text: 'Paid', color: 'text-green-600', bg: 'bg-green-100', icon: <CheckCircleIcon className="w-4 h-4 text-green-600" /> },
    Upcoming: { text: 'Upcoming', color: 'text-yellow-600', bg: 'bg-yellow-100', icon: <CalendarIcon className="w-4 h-4 text-yellow-600" /> },
    Due: { text: 'Due', color: 'text-red-600', bg: 'bg-red-100', icon: <CalendarIcon className="w-4 h-4 text-red-600" /> },
  };
  const config = statusConfig[emi.status];

  return (
    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border">
      <div className="flex items-center">
        <div className={`mr-3 p-2.5 rounded-full ${config.bg}`}>
          {config.icon}
        </div>
        <div>
          <p className="font-semibold text-gray-800 text-sm">{emi.amount}</p>
          <p className="text-xs text-gray-500">{emi.date}</p>
        </div>
      </div>
      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>{config.text}</span>
    </div>
  );
};

const AdminLoanDetailsView: React.FC<AdminLoanDetailsViewProps> = ({ loan, loanOptions, onBack, onUpdateStatus }) => {
    const hasDueEmis = useMemo(() => loan.emiSchedule.some(e => e.status === 'Due'), [loan.emiSchedule]);
    const [activeTab, setActiveTab] = useState<EmiTab>(hasDueEmis ? 'Due' : 'Upcoming');

    const allLoanOptions = (Object.values(loanOptions).flat() as LoanOption[]);
    const appliedForLoan = allLoanOptions.find(opt => opt.id === loan.loanOptionId);

    const paidEmis = useMemo(() => loan.emiSchedule.filter(e => e.status === 'Paid').length, [loan.emiSchedule]);
    const totalEmis = loan.emiSchedule.length;
    const progress = totalEmis > 0 ? Math.round((paidEmis / totalEmis) * 100) : 0;
    
    const { due, upcoming, paid, future } = useMemo(() => {
        const dueList = loan.emiSchedule.filter(e => e.status === 'Due').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        const upcomingList = loan.emiSchedule.filter(e => e.status === 'Upcoming').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        const paidList = loan.emiSchedule.filter(e => e.status === 'Paid').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        const futureList = loan.emiSchedule.filter(e => e.status !== 'Paid').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        return { due: dueList, upcoming: upcomingList, paid: paidList, future: futureList };
      }, [loan.emiSchedule]);
    
      const renderEmiContent = () => {
        let content: EMI[] = [];
        let emptyMessage = "";
    
        switch (activeTab) {
          case 'Due':
            content = due;
            emptyMessage = "No payments are currently due.";
            break;
          case 'Upcoming':
            content = upcoming;
            emptyMessage = "No upcoming payments scheduled.";
            break;
          case 'Paid':
            content = paid;
            emptyMessage = "No payment history found.";
            break;
          case 'Future':
            content = future;
            emptyMessage = "This loan has been fully paid.";
            break;
        }
    
        if (content.length === 0) {
          return <div className="text-center text-gray-500 py-10">{emptyMessage}</div>;
        }
    
        return (
          <div className="space-y-2 max-h-96 overflow-y-auto p-1">
            {content.map((emi, index) => <EmiListItem key={index} emi={emi} />)}
          </div>
        );
      };

    const TabButton: React.FC<{ label: EmiTab }> = ({ label }) => (
        <button
          onClick={() => setActiveTab(label)}
          className={`flex-1 py-2 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === label ? 'bg-teal-700 text-white shadow' : 'text-gray-500 hover:bg-gray-200'}`}
        >
          {label}
        </button>
    );

    return (
        <div className="animate-fade-in-scale">
            <div className="flex items-center mb-6">
                <button onClick={onBack} className="p-2 mr-4 bg-white rounded-full shadow-sm hover:bg-gray-100 transition-colors">
                    <BackArrowIcon className="w-5 h-5 text-gray-700" />
                </button>
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">Application Details</h2>
                    <p className="text-sm text-gray-500">ID: #{loan.id.toString().padStart(4, '0')}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                    {loan.status === 'Approved' && (
                        <DetailCard title="EMI Schedule" icon={CalendarIcon}>
                             <div className="bg-gray-100 p-1 rounded-lg flex items-center mb-4">
                                <TabButton label="Due" />
                                <TabButton label="Upcoming" />
                                <TabButton label="Paid" />
                                <TabButton label="Future" />
                            </div>
                            {renderEmiContent()}
                        </DetailCard>
                    )}
                    <DetailCard title="Applicant Profile" icon={UserIcon}>
                        <DetailItem label="Full Name" value={loan.applicantName} />
                        <DetailItem label="Date of Birth" value={loan.dob} />
                        <DetailItem label="Email Address" value={loan.email} />
                        <DetailItem label="Phone Number" value={loan.phone} />
                    </DetailCard>

                    <DetailCard title="Professional Details" icon={BriefcaseIcon}>
                        <DetailItem label="Employment Type" value={loan.employmentType} />
                        <DetailItem label="Monthly Income" value={loan.monthlyIncome} />
                    </DetailCard>

                     <DetailCard title="Submitted Documents" icon={DocumentTextIcon}>
                        <ul className="space-y-2">
                           {loan.submittedDocuments.map(doc => (
                               <li key={doc.name} className="flex items-center justify-between bg-gray-50 p-3 rounded-md border">
                                   <span className="text-gray-700 font-medium text-sm">{doc.name}</span>
                                   <a href={doc.url} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-teal-600 bg-teal-100 px-3 py-1.5 rounded-full hover:bg-teal-200 transition-colors">
                                       View Document
                                   </a>
                               </li>
                           ))}
                        </ul>
                    </DetailCard>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <DetailCard title="Loan Request Summary" icon={CalendarIcon}>
                        <DetailItem label="Loan Product" value={appliedForLoan?.name || 'N/A'} />
                        <DetailItem label="Amount" value={<span className="text-lg font-bold text-gray-900">{loan.amount}</span>} />
                        <DetailItem label="Tenure" value={loan.tenure} />
                        <DetailItem label="Interest Rate" value={loan.interest} />
                        <DetailItem label="Est. EMI" value={<span className="text-lg font-bold text-teal-600">{loan.emi}</span>} />
                        {loan.status === 'Approved' && (
                             <div className="pt-3 border-t">
                                <p className="text-gray-500 text-sm mb-1">Repayment</p>
                                <div className="flex items-center">
                                    <div className="w-full bg-gray-200 rounded-full h-2.5 mr-3">
                                        <div className="bg-teal-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-600">{progress}%</span>
                                </div>
                                <p className="text-xs text-gray-400 text-right mt-1">{paidEmis} of {totalEmis} paid</p>
                            </div>
                        )}
                    </DetailCard>

                     <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-base font-semibold text-gray-700 mb-4">Application Status & Actions</h3>
                        <div className="flex items-center justify-between mb-4 bg-gray-50 p-3 rounded-lg">
                            <span className="font-medium text-gray-600">Current Status:</span>
                            <StatusBadge status={loan.status} />
                        </div>
                        {loan.status === 'Pending' && (
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => onUpdateStatus(loan.id, 'Rejected')}
                                    className="w-full px-4 py-2.5 rounded-lg font-semibold text-sm bg-red-100 text-red-700 hover:bg-red-200 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                                >
                                    Reject Application
                                </button>
                                <button
                                    onClick={() => onUpdateStatus(loan.id, 'Approved')}
                                    className="w-full px-4 py-2.5 rounded-lg font-semibold text-sm bg-green-600 text-white hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                >
                                   Approve Application
                                </button>
                            </div>
                        )}
                         {loan.status !== 'Pending' && (
                            <p className="text-center text-sm text-gray-500 py-4">
                                This application has already been processed. No further actions can be taken.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLoanDetailsView;
