import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { CategoryList } from '../categories/CategoryList';
import './Sidebar.css';

interface SidebarProps {
  onSelectCategory?: (categoryId: string | undefined) => void;
  selectedCategoryId?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  onSelectCategory,
  selectedCategoryId
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <h2>Categories</h2>
          <button
            className="sidebar-toggle"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? 'Expand' : 'Collapse'}
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        {!isCollapsed && (
          <>
            <div className="sidebar-content">
              <CategoryList
                onSelectCategory={onSelectCategory}
                selectedCategoryId={selectedCategoryId}
              />
            </div>
          </>
        )}
      </aside>
    </>
  );
};

