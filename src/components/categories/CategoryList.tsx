import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Folder } from 'lucide-react';
import { categoriesApi } from '../../services/api';
import { useSignalR } from '../../hooks/useSignalR';
import type { CategoryWithColor } from '../../types';
import { addColorsToCategories } from '../../services/categoryColors';
import { CategoryForm } from './CategoryForm';
import { toast } from 'react-toastify';
import './CategoryList.css';
import classNames from "classnames";

interface CategoryListProps {
  onSelectCategory: (categoryId: string | undefined) => void;
  selectedCategoryId?: string;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  onSelectCategory,
  selectedCategoryId,
}) => {
  const [categories, setCategories] = useState<CategoryWithColor[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadCategories = async () => {
    try {
      const data = await categoriesApi.getAll();
      const categoriesWithColors = addColorsToCategories(data);
      setCategories(categoriesWithColors);
    } catch (error) {
      console.error('Failed to load categories:', error);
      toast.error('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  useSignalR({
    onCategoryCreated: (category) => {
      const categoriesWithColors = addColorsToCategories([category]);
      setCategories((prev) => [...prev, categoriesWithColors[0]]);
      toast.success('Category created');
    },
    onCategoryDeleted: (categoryId) => {
      setCategories((prev) => prev.filter((c) => c.id !== categoryId));
      if (selectedCategoryId === categoryId) {
        onSelectCategory?.(undefined);
      }
      toast.info('Category deleted');
    },
  });

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      await categoriesApi.delete(id);
    } catch (error) {
      console.error('Failed to delete category:', error);
      toast.error('Failed to delete category');
    }
  };

  if (loading) {
    return (
      <div className="category-list-loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="category-list">
      <div className="category-list-header">
        <button
          className="btn btn-primary btn-sm"
          onClick={() => setIsFormOpen(true)}
          style={{ width: '100%' }}
        >
          <Plus size={16} />
          Add Category
        </button>
      </div>

      <div className="category-items">
        <div
          className={classNames('category-item', { active: !selectedCategoryId })}
          onClick={() => onSelectCategory(undefined)}
        >
          <Folder size={18} color="var(--primary-blue)" />
          <span>All Tasks</span>
        </div>

        {categories.map((category) => (
          <div
            key={category.id}
            className={classNames('category-item', { active: selectedCategoryId === category.id })}
            onClick={() => onSelectCategory(category.id)}
          >
            <div className="category-info">
              <div
                className="category-color"
                style={{ backgroundColor: category.color }}
              />
              <span>{category.name}</span>
            </div>
            <button
              className="category-delete"
              onClick={() => handleDelete(category.id)}
              title="Delete category"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {isFormOpen && (
        <CategoryForm
          onClose={() => setIsFormOpen(false)}
          onSuccess={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
};

