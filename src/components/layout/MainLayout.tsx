import React from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import './MainLayout.css';

interface MainLayoutProps {
  children: React.ReactNode;
  onSelectCategory?: (categoryId: string | undefined) => void;
  selectedCategoryId?: string;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  onSelectCategory,
  selectedCategoryId
}) => {
  return (
    <div className="main-layout">
      <Header />
      <div className="layout-body">
        <Sidebar
          onSelectCategory={onSelectCategory}
          selectedCategoryId={selectedCategoryId}
        />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
};

