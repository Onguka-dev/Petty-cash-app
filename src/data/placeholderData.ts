// Placeholder master data for the Green Wells petty cash app.
// This data is used to populate dropdowns and reference lists.
// In a real app, this would come from a backend API or database.
// This is LocalStorage version 1 - no backend integration yet.

import type { BranchFloat, PettyCashRequest } from '../types/pettyCash'

// Branches managed by Green Wells Energies
export const branches = ['Kisumu HQ', 'Wandiege', 'Migori', 'Awasi', 'Nyamasaria', 'Siaya']

// Departments within the organization
export const departments = [
  'Finance',
  'Operations',
  'Retail',
  'LPG',
  'Supply Chain',
  'Administration',
]

// Expense categories for petty cash requests
export const expenseCategories = [
  'Transport',
  'Office Supplies',
  'Repairs & Maintenance',
  'Meals',
  'Fuel',
  'Communication',
]

// Cost centres for accounting
export const costCentres = ['CC-FIN', 'CC-OPS', 'CC-RET', 'CC-LPG', 'CC-SUP']

// Branch float allocations
export const branchFloats: BranchFloat[] = [
  { branchName: 'Kisumu HQ', floatLimit: 100000, currentBalance: 75000 },
  { branchName: 'Wandiege', floatLimit: 50000, currentBalance: 42000 },
  { branchName: 'Migori', floatLimit: 40000, currentBalance: 38500 },
  { branchName: 'Awasi', floatLimit: 35000, currentBalance: 29800 },
  { branchName: 'Nyamasaria', floatLimit: 30000, currentBalance: 25200 },
  { branchName: 'Siaya', floatLimit: 45000, currentBalance: 41100 },
]

// Empty petty cash requests array - will be populated from localStorage
export const placeholderRequests: PettyCashRequest[] = []
