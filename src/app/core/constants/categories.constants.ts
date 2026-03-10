import { Category } from '../models';

export interface CategoryInfo {
    value: Category;
    label: string;
    icon: string;
    color: string;
    cssVar: string;
}

export const CATEGORIES: CategoryInfo[] = [
    { value: 'food', label: 'Alimentación', icon: 'fast-food-outline', color: '#FF6B6B', cssVar: '--mw-category-food' },
    { value: 'transport', label: 'Transporte', icon: 'car-outline', color: '#4ECDC4', cssVar: '--mw-category-transport' },
    { value: 'housing', label: 'Vivienda', icon: 'home-outline', color: '#45B7D1', cssVar: '--mw-category-housing' },
    { value: 'health', label: 'Salud', icon: 'medkit-outline', color: '#96CEB4', cssVar: '--mw-category-health' },
    { value: 'entertainment', label: 'Ocio', icon: 'game-controller-outline', color: '#FFEAA7', cssVar: '--mw-category-entertainment' },
    { value: 'salary', label: 'Salario', icon: 'cash-outline', color: '#6C5CE7', cssVar: '--mw-category-salary' },
    { value: 'other', label: 'Otros', icon: 'ellipsis-horizontal-outline', color: '#A8A8A8', cssVar: '--mw-category-other' },
];

export const TRANSACTION_TYPES = [
    { value: 'expense', label: 'Gasto' },
    { value: 'income', label: 'Ingreso' },
];
