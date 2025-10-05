import React, { useMemo, useState } from 'react';
import { LoanCategory, LoanOption } from '../../types';
import AdminModal from '../shared/AdminModal';
import { FormInputStyled, FormTextareaStyled, FormSelectStyled, ToggleSwitch, FormSection } from '../shared/FormControls';

interface ProductSetupViewProps {
    categories: LoanCategory[];
    options: Record<number, LoanOption[]>;
    onAddLoanOption: (categoryId: number, loanOption: Omit<LoanOption, 'id'>) => void;
}

const ProductSetupView: React.FC<ProductSetupViewProps> = ({ categories, options, onAddLoanOption }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const initialFormState = {
        categoryId: categories[0]?.id.toString() || '1', name: '', interestRate: '', maxTenure: '', processingFee: '', highlight: '', color: 'indigo' as const, isFeatured: false, image: '', description: '', eligibility: '', documents: ''
    };
    const [newLoan, setNewLoan] = useState(initialFormState);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setNewLoan(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { categoryId, eligibility, documents, ...rest } = newLoan;
        const newLoanData = {
            ...rest,
            eligibility: eligibility.split('\n').filter(s => s.trim()),
            documents: documents.split('\n').filter(s => s.trim()),
        };
        onAddLoanOption(parseInt(categoryId), newLoanData);
        setIsModalOpen(false);
        setNewLoan(initialFormState);
    };
    
    const allOptions = useMemo(() => Object.values(options).flat(), [options]);

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Product Setup</h2>
                <button onClick={() => setIsModalOpen(true)} className="bg-teal-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-800 transition-colors">
                    Add New Loan
                </button>
            </div>
             <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Interest Rate</th>
                            <th className="px-6 py-4">Max Tenure</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allOptions.map(opt => (
                            <tr key={opt.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4">{opt.id}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">{opt.name}</td>
                                <td className="px-6 py-4">{opt.interestRate}</td>
                                <td className="px-6 py-4">{opt.maxTenure}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AdminModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Loan Product"
                size="5xl"
                footer={
                     <>
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold text-gray-700 text-sm transition-colors">Cancel</button>
                        <button type="submit" form="product-form" className="px-5 py-2 rounded-lg bg-teal-700 text-white hover:bg-teal-800 font-semibold text-sm transition-colors">Save Loan Product</button>
                    </>
                }
            >
                 <form id="product-form" onSubmit={handleSubmit} className="divide-y divide-gray-200">
                    <FormSection title="Basic Information" description="Core details of the loan product.">
                        <FormSelectStyled label="Loan Category" name="categoryId" id="categoryId" value={newLoan.categoryId} onChange={handleInputChange}>
                            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                        </FormSelectStyled>
                        <FormInputStyled label="Loan Name" type="text" name="name" id="name" value={newLoan.name} onChange={handleInputChange} placeholder="e.g., Flexi Personal Loan" required />
                        <FormInputStyled label="Highlight Text" type="text" name="highlight" id="highlight" value={newLoan.highlight} onChange={handleInputChange} placeholder="e.g., Instant Approval" required />
                    </FormSection>
                    
                    <FormSection title="Financial Details" description="Interest rates, tenure, and fees associated with the loan.">
                        <FormInputStyled label="Interest Rate" type="text" name="interestRate" id="interestRate" value={newLoan.interestRate} onChange={handleInputChange} placeholder="e.g., 10.5%" required />
                        <FormInputStyled label="Max Tenure" type="text" name="maxTenure" id="maxTenure" value={newLoan.maxTenure} onChange={handleInputChange} placeholder="e.g., 5 Years" required />
                        <FormInputStyled label="Processing Fee" type="text" name="processingFee" id="processingFee" value={newLoan.processingFee} onChange={handleInputChange} placeholder="e.g., 1%" required />
                    </FormSection>

                    <FormSection title="Display & Content" description="Visual elements and descriptive text for the app.">
                         <FormSelectStyled label="Accent Color" name="color" id="color" value={newLoan.color} onChange={handleInputChange}>
                            <option value="indigo">Indigo</option>
                            <option value="sky">Sky</option>
                            <option value="emerald">Emerald</option>
                            <option value="rose">Rose</option>
                            <option value="amber">Amber</option>
                        </FormSelectStyled>
                         <FormInputStyled label="Image URL" type="text" name="image" id="image" value={newLoan.image} onChange={handleInputChange} placeholder="https://example.com/image.jpg" required />
                         <FormTextareaStyled label="Description" name="description" id="description" value={newLoan.description} onChange={handleInputChange} placeholder="Detailed loan description" required rows={4} />
                    </FormSection>

                    <FormSection title="Requirements" description="Eligibility criteria and documents needed from applicants.">
                        <FormTextareaStyled label="Eligibility" name="eligibility" id="eligibility" value={newLoan.eligibility} onChange={handleInputChange} placeholder="Enter each point on a new line" required rows={4} hint="One per line"/>
                        <FormTextareaStyled label="Documents Required" name="documents" id="documents" value={newLoan.documents} onChange={handleInputChange} placeholder="Enter each document on a new line" required rows={4} hint="One per line"/>
                    </FormSection>
                    
                    <div className="pt-6">
                        <ToggleSwitch id="isFeatured" name="isFeatured" label="Feature this loan in special offers?" checked={newLoan.isFeatured} onChange={handleInputChange} />
                    </div>
                 </form>
            </AdminModal>
        </div>
    );
};

export default ProductSetupView;
