import React from 'react';
import { CloseIcon } from '../Icons';

const AdminModal: React.FC<{ title: string; isOpen: boolean; onClose: () => void; children: React.ReactNode; footer: React.ReactNode; size?: 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' }> = ({ title, isOpen, onClose, children, footer, size = '2xl' }) => {
    if (!isOpen) return null;
    const sizeClasses = {
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-2xl',
        '3xl': 'max-w-3xl',
        '4xl': 'max-w-4xl',
        '5xl': 'max-w-5xl',
    };
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in-scale" style={{ animationDuration: '0.2s' }}>
            <div className={`bg-white rounded-2xl shadow-xl w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col`}>
                <div className="flex justify-between items-center p-5 border-b bg-gray-50/70 rounded-t-2xl">
                    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-200 transition-colors">
                        <CloseIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex-grow overflow-y-auto p-6 bg-white">
                    {children}
                </div>
                <div className="p-4 bg-gray-100 flex justify-end space-x-3 rounded-b-2xl border-t">
                    {footer}
                </div>
            </div>
        </div>
    );
}

export default AdminModal;
