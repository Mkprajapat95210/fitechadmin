import React, { useMemo } from 'react';
import { AppliedLoan, LoanStatus } from '../../types';
import StatCard from '../shared/StatCard';
import DonutChart from '../shared/DonutChart';
import { BriefcaseIcon, StatPendingIcon, StatApprovedIcon, StatRejectedIcon } from '../Icons';

interface DashboardViewProps {
    loans: AppliedLoan[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ loans }) => {
    const stats = useMemo(() => {
        return loans.reduce((acc, loan) => {
          acc[loan.status] = (acc[loan.status] || 0) + 1;
          return acc;
        }, {} as Record<LoanStatus, number>);
      }, [loans]);

    const pieChartData = [
        { label: 'Approved', value: stats.Approved || 0, color: 'stroke-blue-500' },
        { label: 'Pending', value: stats.Pending || 0, color: 'stroke-purple-500' },
        { label: 'Rejected', value: stats.Rejected || 0, color: 'stroke-red-500' },
    ];
    
    return (
        <>
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Business Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Applications" value={loans.length} icon={BriefcaseIcon} iconBg="bg-gray-400" />
                <StatCard title="Pending" value={stats.Pending || 0} icon={StatPendingIcon} iconBg="bg-yellow-500" />
                <StatCard title="Approved" value={stats.Approved || 0} icon={StatApprovedIcon} iconBg="bg-blue-500" />
                <StatCard title="Rejected" value={stats.Rejected || 0} icon={StatRejectedIcon} iconBg="bg-red-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-xl shadow-sm col-span-1 lg:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Loan Statistics</h3>
                    <div className="h-64 flex items-center justify-center text-gray-400">Chart Placeholder</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Loan Status Statistics</h3>
                    <DonutChart data={pieChartData} total={loans.length} />
                     <div className="mt-4 flex flex-col justify-center space-y-2 text-sm">
                        <div className="flex items-center justify-between"><div className="flex items-center"><span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span> Approved:</div> <span className="font-semibold">{stats.Approved || 0}</span></div>
                        <div className="flex items-center justify-between"><div className="flex items-center"><span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span> Pending:</div> <span className="font-semibold">{stats.Pending || 0}</span></div>
                        <div className="flex items-center justify-between"><div className="flex items-center"><span className="w-3 h-3 rounded-full bg-red-500 mr-2"></span> Rejected:</div> <span className="font-semibold">{stats.Rejected || 0}</span></div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DashboardView;
