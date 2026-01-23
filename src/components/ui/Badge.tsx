import React from 'react';
import type { TaskStatus } from '../../types';
import classNames from "classnames";

interface BadgeProps {
  status: TaskStatus;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ status, children }) =>
    <span className={classNames('badge', `badge-${status.toLowerCase()}`)}>{children}</span>;


