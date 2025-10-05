import React, { useMemo, useState } from 'react';
import { AppliedLoan } from '../../types';
import { SearchIcon } from '../Icons';

interface UsersViewProps {
    usersMap: Map<string, AppliedLoan[]>;
    onViewUser: (email: string) => void;
}

const UsersView: React.FC<UsersViewProps> = ({ usersMap, onViewUser }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const users = Array.from(usersMap.values());

    const filteredUsers = useMemo(() => {
        if (!searchTerm) return users;
        return users.filter(userLoans => {
            const user = userLoans[0];
            return user.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                   user.email.toLowerCase().includes(searchTerm.toLowerCase());
        });
    }, [users, searchTerm]);

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Users</h2>
                <div className="relative w-full max-w-xs">
                    <input 
                        type="text" 
                        placeholder="Search by name or email..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white border-gray-300 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-4">Name</th>
                                <th scope="col" className="px-6 py-4">Email</th>
                                <th scope="col" className="px-6 py-4">Total Loans</th>
                                <th scope="col" className="px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(userLoans => {
                                const user = userLoans[0];
                                return (
                                    <tr key={user.email} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{user.applicantName}</td>
                                        <td className="px-6 py-4">{user.email}</td>
                                        <td className="px-6 py-4">{userLoans.length}</td>
                                        <td className="px-6 py-4 text-center">
                                            <button onClick={() => onViewUser(user.email)} className="font-medium text-teal-600 hover:text-teal-800 text-xs bg-teal-100 px-3 py-1.5 rounded-full transition-colors">
                                                View Profile
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UsersView;
