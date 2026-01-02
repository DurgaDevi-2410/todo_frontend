import { Plus, X, Check, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';

const CategoryList = ({ tasks = [], categories = [], onAddCategory, onUpdateCategory, onDeleteCategory }) => {
    const [isAdding, setIsAdding] = useState(false);
    const [newCatName, setNewCatName] = useState('');

    const [editingCat, setEditingCat] = useState(null);
    const [editName, setEditName] = useState('');

    const startEdit = (cat) => {
        setEditingCat(cat.name);
        setEditName(cat.name);
    };

    const handleUpdate = () => {
        if (editName.trim() && editName !== editingCat) {
            onUpdateCategory(editingCat, editName.trim());
        }
        setEditingCat(null);
    };

    const getCount = (catName) => tasks.filter(t => t.category === catName && !t.completed).length;

    const handleAdd = () => {
        if (newCatName.trim()) {
            onAddCategory(newCatName.trim());
            setNewCatName('');
            setIsAdding(false);
        }
    };

    return (
        <div className="widget-card">
            <div className="category-header-row">
                <h3 className="cat-header">// CATEGORIES</h3>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="add-cat-btn"
                    title="Add Category"
                >
                    <Plus size={16} />
                </button>
            </div>

            <div className="category-list">
                {isAdding && (
                    <div className="category-item adding-mode">
                        <input
                            autoFocus
                            type="text"
                            placeholder="New..."
                            value={newCatName}
                            onChange={(e) => setNewCatName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                            className="cat-edit-input"
                        />
                        <div className="edit-actions">
                            <button onClick={handleAdd} className="action-btn save"><Check size={14} /></button>
                            <button onClick={() => setIsAdding(false)} className="action-btn cancel"><X size={14} /></button>
                        </div>
                    </div>
                )}

                {categories.map(cat => (
                    editingCat === cat.name ? (
                        <div key={cat.name} className="category-item editing-mode" style={{ borderColor: cat.color }}>
                            <input
                                autoFocus
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') handleUpdate();
                                    if (e.key === 'Escape') setEditingCat(null);
                                }}
                                className="cat-edit-input"
                            />
                            <div className="edit-actions">
                                <button onClick={handleUpdate} className="action-btn save"><Check size={14} /></button>
                                <button onClick={() => setEditingCat(null)} className="action-btn cancel"><X size={14} /></button>
                            </div>
                        </div>
                    ) : (
                        <div key={cat.name} className="category-item premium-item">
                            <div className="cat-left">
                                <div className="cat-dot" style={{ backgroundColor: cat.color, boxShadow: `0 0 10px ${cat.color}66` }}></div>
                                <span className="cat-name">{cat.name}</span>
                            </div>
                            <div className="cat-right-side">
                                <div className="cat-actions">
                                    <button onClick={() => startEdit(cat)} className="cat-action-btn edit" title="Rename"><Edit2 size={13} /></button>
                                    <button onClick={() => { if (window.confirm(`Delete category "${cat.name}"?`)) onDeleteCategory(cat.name); }} className="cat-action-btn del" title="Delete"><Trash2 size={13} /></button>
                                </div>
                                <span className="cat-count-badge" style={{
                                    backgroundColor: `${cat.color}15`,
                                    color: cat.color,
                                    borderColor: `${cat.color}30`
                                }}>
                                    {getCount(cat.name)}
                                </span>
                            </div>
                        </div>
                    )
                ))}
            </div>
        </div>
    );
};

export default CategoryList;
