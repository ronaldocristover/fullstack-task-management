/**
 * Standardized button styles for consistent sizing and appearance across the application
 */

export const buttonStyles = {
  // Primary button (main actions)
  primary: (darkMode) => `
    px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 
    flex items-center gap-2 justify-center
    ${darkMode
      ? 'bg-blue-600 text-white hover:bg-blue-700'
      : 'bg-blue-600 text-white hover:bg-blue-700'
    }
  `,

  // Secondary button (secondary actions)
  secondary: (darkMode) => `
    px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 
    flex items-center gap-2 justify-center
    ${darkMode
      ? 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-slate-50'
      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
    }
  `,

  // Icon-only button (small, square)
  icon: (darkMode) => `
    p-2 rounded-lg transition-all duration-200
    ${darkMode
      ? 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
      : 'text-slate-700 hover:bg-slate-100'
    }
  `,

  // Icon-only button (smaller, for compact spaces)
  iconSmall: (darkMode) => `
    p-1.5 rounded transition-all duration-200
    ${darkMode
      ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }
  `,

  // Danger button (delete, remove actions)
  danger: (darkMode) => `
    px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
    flex items-center gap-2 justify-center
    ${darkMode
      ? 'bg-red-600 text-white hover:bg-red-700'
      : 'bg-red-600 text-white hover:bg-red-700'
    }
  `,

  // Cancel button
  cancel: (darkMode) => `
    px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 
    flex items-center gap-2 justify-center
    ${darkMode
      ? 'border-slate-600 text-slate-300 hover:bg-slate-700'
      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
    }
  `,

  // Ghost button (minimal styling)
  ghost: (darkMode) => `
    px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
    flex items-center gap-2 justify-center
    ${darkMode
      ? 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
      : 'text-slate-700 hover:bg-slate-100'
    }
  `,

  // Large button (for prominent actions)
  large: (darkMode) => `
    px-6 py-3 rounded-lg text-base font-semibold transition-all duration-200 
    flex items-center gap-2 justify-center
    ${darkMode
      ? 'bg-blue-600 text-white hover:bg-blue-700'
      : 'bg-blue-600 text-white hover:bg-blue-700'
    }
  `,

  // Full width button
  fullWidth: (darkMode) => `
    w-full px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 
    flex items-center gap-2 justify-center
    ${darkMode
      ? 'bg-blue-600 text-white hover:bg-blue-700'
      : 'bg-blue-600 text-white hover:bg-blue-700'
    }
  `,

  // Disabled state
  disabled: `
    opacity-50 cursor-not-allowed
  `,
};

/**
 * Helper function to combine button styles
 */
export const getButtonClass = (variant, darkMode, disabled = false, additionalClasses = '') => {
  const baseStyle = buttonStyles[variant] ? buttonStyles[variant](darkMode) : buttonStyles.primary(darkMode);
  const disabledStyle = disabled ? buttonStyles.disabled : '';
  return `${baseStyle} ${disabledStyle} ${additionalClasses}`.trim().replace(/\s+/g, ' ');
};

