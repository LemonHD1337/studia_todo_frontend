import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { categoriesApi } from '../../services/api';
import { setCategoryColor, getAvailableColors } from '../../services/categoryColors';
import { toast } from 'react-toastify';

interface CategoryFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const CategoryForm: React.FC<CategoryFormProps> = ({
  onClose,
  onSuccess,
}) => {
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState(getAvailableColors()[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const PRESET_COLORS = getAvailableColors();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Category name is required');
      return;
    }

    setLoading(true);
    try {
      const newCategory = await categoriesApi.create({ name: name.trim() });

      setCategoryColor(newCategory.id, selectedColor);

      toast.success('Category created successfully');
      onSuccess();
    } catch (err) {
      console.error('Failed to create category:', err);
      toast.error('Failed to create category');
      setError('Failed to create category');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Create Category" size="sm">
      <form onSubmit={handleSubmit}>
        <Input
          label="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Work, Personal, Shopping"
          error={error}
          autoFocus
        />

        <div style={{ marginBottom: '1.5rem' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: 500,
              color: 'var(--text-primary)',
            }}
          >
            Color
          </label>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '0.5rem',
            }}
          >
            {PRESET_COLORS.map((presetColor) => (
              <button
                key={presetColor}
                type="button"
                onClick={() => setSelectedColor(presetColor)}
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  backgroundColor: presetColor,
                  border: selectedColor === presetColor ? '3px solid var(--primary-blue)' : 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'transform var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

