import React from 'react';
import { CheckSquare } from 'lucide-react';
import './Header.css';

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <CheckSquare size={32} color="var(--primary-blue)" />
          <h1>Todo App</h1>
        </div>
        <div className="header-info">
          <span className="connection-status">
            <span className="status-dot"></span>
            Connected
          </span>
        </div>
      </div>
    </header>
  );
};

