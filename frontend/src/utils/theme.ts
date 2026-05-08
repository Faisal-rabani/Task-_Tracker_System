/**
 * Centralised design tokens — colours, spacing, typography, and border radii.
 * Import from here instead of hardcoding values in components.
 */

export const COLORS = {
    primary: '#6C63FF',
    primaryDark: '#5A52D5',
    primaryLight: '#EEF0FF',
    secondary: '#FF6584',
    success: '#4CAF50',
    successLight: '#E8F5E9',
    danger: '#F44336',
    dangerLight: '#FFEBEE',
    warning: '#FF9800',

    background: '#F8F9FE',
    surface: '#FFFFFF',
    border: '#E8EAF0',

    textPrimary: '#1A1A2E',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    textOnPrimary: '#FFFFFF',

    completed: '#9CA3AF',
    completedBg: '#F3F4F6',
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const FONT_SIZE = {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 26,
    xxxl: 32,
};

export const FONT_WEIGHT = {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
};

export const BORDER_RADIUS = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
};

export const SHADOW = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
};
