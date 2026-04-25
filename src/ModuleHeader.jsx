import React from 'react';
import './ModuleHeader.css';

/**
 * ModuleHeader — Shared header bar for all Primal modules.
 * Renders a 52px dark bar with the section title on the left.
 * Optional children appear on the right side (buttons, stats, etc.).
 *
 * @param {string} title — The section name (e.g. "STUDIO", "SETTINGS")
 * @param {React.ReactNode} children — Optional right-side content
 */
export function ModuleHeader({ title, children }) {
  return (
    <div className="module-header">
      <span className="module-header__title">{title}</span>
      {children && <div className="module-header__right">{children}</div>}
    </div>
  );
}

export default ModuleHeader;
