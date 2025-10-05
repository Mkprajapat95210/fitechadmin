import React, { useState } from 'react';
import { LoanCategory } from '../../types';
import { CATEGORY_ICONS } from '../Icons';
import AdminModal from '../shared/AdminModal';
import { FormInputStyled, FormTextareaStyled } from '../shared/FormControls';

interface CategorySetupViewProps {
    categories: LoanCategory[];
    onAddCategory: (category: Omit<LoanCategory, 'id'>) => void;
}

const CategorySetupView: React.FC<CategorySetupViewProps> = ({ categories, onAddCategory }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCategory, setNewCategory] = useState({ name: '', tagline: '', icon: Object.keys(CATEGORY_ICONS)[0] });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setNewCategory(prev => ({ ...prev, [name]: value }));
    };
    
    const handleIconSelect = (iconName: string) => {
        setNewCategory(prev => ({ ...prev, icon: iconName }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAddCategory(newCategory);
        setIsModalOpen(false);
        setNewCategory({ name: '', tagline: '', icon: Object.keys(CATEGORY_ICONS)[0] });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Category Setup</h2>
                <button onClick={() => setIsModalOpen(true)} className="bg-teal-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-800 transition-colors">
                    Add New Category
                </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Icon</th>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Tagline</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(cat => {
                            const Icon = CATEGORY_ICONS[cat.icon];
                            return (
                                <tr key={cat.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4">{cat.id}</td>
                                    <td className="px-6 py-4">{Icon && <Icon className="w-8 h-8"/>}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{cat.name}</td>
                                    <td className="px-6 py-4">{cat.tagline}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            
            <AdminModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Loan Category"
                size="2xl"
                footer={
                    <>
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold text-gray-700 text-sm transition-colors">Cancel</button>
                        <button type="submit" form="category-form" className="px-5 py-2 rounded-lg bg-teal-700 text-white hover:bg-teal-800 font-semibold text-sm transition-colors">Save Category</button>
                    </>
                }
            >
                <form id="category-form" onSubmit={handleSubmit} className="space-y-6">
                    <FormInputStyled label="Category Name" type="text" name="name" id="name" value={newCategory.name} onChange={handleInputChange} placeholder="e.g., Personal Loan" required />
                    <FormTextareaStyled label="Tagline" name="tagline" id="tagline" value={newCategory.tagline} onChange={handleInputChange} placeholder="A catchy tagline for the category" required rows={2} />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                        <div className="grid grid-cols-6 md:grid-cols-8 gap-2 border p-3 rounded-lg bg-gray-50/50">
                            {Object.entries(CATEGORY_ICONS).map(([iconName, IconComponent]) => (
                                <button type="button" key={iconName} onClick={() => handleIconSelect(iconName)} className={`flex flex-col items-center p-2 rounded-lg transition-all ${newCategory.icon === iconName ? 'bg-teal-100 ring-2 ring-teal-500' : 'hover:bg-gray-200'}`}>
                                    <IconComponent className="w-8 h-8 text-gray-600" />
                                    <span className="text-xs mt-1 text-gray-500 truncate">{iconName.replace('Icon', '')}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </form>
            </AdminModal>
        </div>
    );
};

export default CategorySetupView;
