import React, { useState, useEffect } from 'react';
import { PromoCard } from '../../types';
import AdminModal from '../shared/AdminModal';
import { FormInputStyled, FormTextareaStyled, FormSelectStyled, ToggleSwitch } from '../shared/FormControls';

const LivePreviewBanner: React.FC<{card: Omit<PromoCard, 'id'> | PromoCard}> = ({card}) => {
    return (
        <div className="w-full h-40 md:h-48 rounded-2xl overflow-hidden shadow-lg">
            <div className={`relative inset-0 bg-gradient-to-r ${card.bgColor} p-5 text-white flex items-center justify-between h-full`}>
                <div className="flex-1 pr-4">
                    {(card.title || []).map((line, i) => (
                        <h2 key={i} className="text-xl sm:text-2xl font-bold leading-tight">{line}</h2>
                    ))}
                    {card.subtitle && <p className="text-sm mt-1 text-white/90">{card.subtitle}</p>}
                    <button className="mt-4 bg-white/90 text-gray-800 font-bold py-2 px-6 rounded-lg text-sm shadow-md">
                        {card.buttonText}
                    </button>
                </div>
                <div className="w-2/5 h-full relative">
                     {card.imageUrl ? 
                        <img src={card.imageUrl} alt="preview" className="absolute inset-0 w-full h-full object-cover rounded-lg" />
                        : <div className="absolute inset-0 w-full h-full bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 text-xs">Image</div>
                     }
                </div>
            </div>
        </div>
    );
};

interface BannerSetupViewProps {
    cards: PromoCard[];
    onAdd: (card: Omit<PromoCard, 'id'>) => void;
    onUpdate: (card: PromoCard) => void;
    onDelete: (cardId: number) => void;
}

const BannerSetupView: React.FC<BannerSetupViewProps> = ({ cards, onAdd, onUpdate, onDelete }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCard, setEditingCard] = useState<PromoCard | null>(null);
    const emptyCard: Omit<PromoCard, 'id'> = { title: [''], subtitle: '', buttonText: '', bgColor: 'from-blue-700 to-indigo-800', imageUrl: '', isActive: true };
    const [formData, setFormData] = useState<Omit<PromoCard, 'id'> | PromoCard>(emptyCard);
    
    useEffect(() => {
        if (isModalOpen) {
            setFormData(editingCard || emptyCard);
        }
    }, [isModalOpen, editingCard]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        if(name === 'title') {
             setFormData(prev => ({ ...prev, [name]: value.split('\n') }));
        } else {
             setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
        }
    };

    const handleOpenModal = (card: PromoCard | null) => {
        setEditingCard(card);
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalData = {
            ...formData,
            title: formData.title.filter(t => t.trim() !== '') // Ensure no empty titles are saved
        };

        if ('id' in finalData) {
            onUpdate(finalData);
        } else {
            onAdd(finalData);
        }
        setIsModalOpen(false);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-700">Banner Setup</h2>
                <button onClick={() => handleOpenModal(null)} className="bg-teal-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-teal-800 transition-colors">Add New Banner</button>
            </div>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="px-6 py-4">Preview</th>
                            <th className="px-6 py-4">Title</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cards.map(card => (
                            <tr key={card.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4"><img src={card.imageUrl} alt="" className="w-20 h-12 object-cover rounded-md border"/></td>
                                <td className="px-6 py-4 font-medium text-gray-900">{card.title.join(', ')}</td>
                                <td className="px-6 py-4"><span className={`px-2 py-1 text-xs font-semibold rounded-full ${card.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{card.isActive ? 'Active' : 'Inactive'}</span></td>
                                <td className="px-6 py-4 text-center space-x-2">
                                    <button onClick={() => handleOpenModal(card)} className="font-medium text-teal-600 hover:text-teal-800">Edit</button>
                                    <button onClick={() => onDelete(card.id)} className="font-medium text-red-600 hover:text-red-800">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <AdminModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingCard ? 'Edit Banner' : 'Add New Banner'}
                size="4xl"
                footer={
                    <>
                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold text-gray-700 text-sm transition-colors">Cancel</button>
                        <button type="submit" form="banner-form" className="px-5 py-2 rounded-lg bg-teal-700 text-white hover:bg-teal-800 font-semibold text-sm transition-colors">Save Banner</button>
                    </>
                }
            >
                <form id="banner-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
                    <div className="space-y-5">
                        <FormTextareaStyled label="Title" name="title" id="title" value={formData.title.join('\n')} onChange={handleInputChange} required rows={2} hint="One per line"/>
                        <FormInputStyled label="Subtitle (Optional)" type="text" name="subtitle" id="subtitle" value={formData.subtitle} onChange={handleInputChange} />
                        <FormInputStyled label="Button Text" type="text" name="buttonText" id="buttonText" value={formData.buttonText} onChange={handleInputChange} required />
                        <FormSelectStyled label="Background Gradient" name="bgColor" id="bgColor" value={formData.bgColor} onChange={handleInputChange}>
                            <option value="from-blue-700 to-indigo-800">Blue/Indigo</option>
                            <option value="from-green-500 to-emerald-600">Green/Emerald</option>
                            <option value="from-purple-500 to-violet-600">Purple/Violet</option>
                            <option value="from-rose-500 to-pink-600">Rose/Pink</option>
                            <option value="from-amber-500 to-orange-600">Amber/Orange</option>
                        </FormSelectStyled>
                        <FormInputStyled label="Image URL" type="text" name="imageUrl" id="imageUrl" value={formData.imageUrl} onChange={handleInputChange} required />
                        <ToggleSwitch id="isActive" name="isActive" label="Set banner as active?" checked={formData.isActive} onChange={handleInputChange} />
                    </div>
                    <div className="mt-6 lg:mt-0">
                         <label className="block text-sm font-medium text-gray-700 mb-2">Live Preview</label>
                         <div className="bg-gray-100 p-4 rounded-lg border">
                            <LivePreviewBanner card={formData} />
                         </div>
                    </div>
                </form>
            </AdminModal>
        </div>
    );
};

export default BannerSetupView;
