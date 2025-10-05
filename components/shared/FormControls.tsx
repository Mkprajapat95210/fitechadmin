import React from 'react';

export const FormInputStyled: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label: string }> = ({ label, ...props }) => (
    <div>
        <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
        <input {...props} className="block w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow" />
    </div>
);

export const FormTextareaStyled: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string }> = ({ label, hint, ...props }) => (
    <div>
        <div className="flex justify-between items-center">
             <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
             {hint && <span className="text-xs text-gray-400">{hint}</span>}
        </div>
        <textarea {...props} className="block w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow" />
    </div>
);

export const FormSelectStyled: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label: string, children: React.ReactNode }> = ({ label, children, ...props }) => (
    <div>
        <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
        <select {...props} className="block w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow">
            {children}
        </select>
    </div>
);

export const ToggleSwitch: React.FC<{ checked: boolean; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; label: string; id: string; name: string; }> = ({ checked, onChange, label, id, name }) => (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg border">
        <label htmlFor={id} className="block text-sm font-medium text-gray-800">{label}</label>
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange({ target: { name, type: 'checkbox', checked: !checked } } as any)}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 ${checked ? 'bg-teal-600' : 'bg-gray-300'}`}
        >
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
    </div>
);

export const FormSection: React.FC<{ title: string; description: string; children: React.ReactNode; className?: string }> = ({ title, description, children, className = '' }) => (
    <div className={`md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6 py-6 ${className}`}>
        <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
        <div className="md:col-span-2 space-y-5">
            {children}
        </div>
    </div>
);
