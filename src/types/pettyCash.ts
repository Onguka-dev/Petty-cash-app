// This file defines the data shapes for petty cash entries.
// Use these types throughout the app for safer React and LocalStorage code.

// Petty cash request workflow status
export type PettyCashStatus =
  | 'Draft'
  | 'Submitted'
  | 'Checked'
  | 'Approved'
  | 'Disbursed'
  | 'Cleared'
  | 'Rejected'

// Payment method for disbursement
export type PaymentMethod = 'Cash' | 'Bank Transfer' | 'Mobile Money'

// Audit trail entry for tracking changes
export interface AuditEntry {
  id: string
  action: string
  createdAt: string
  notes?: string
}

// Main petty cash request interface
export interface PettyCashRequest {
  id: string
  employeeName: string
  department: string
  branch: string
  purpose: string
  amount: number
  costCentre: string
  expenseCategory: string
  attachmentName?: string
  status: PettyCashStatus
  requestedBy: string
  createdAt: string
  updatedAt: string
  paymentMethod?: PaymentMethod
  paymentReference?: string
  paymentDate?: string
  disbursedAmount?: number
  completedAt?: string
  clearanceNotes?: string
  auditTrail: AuditEntry[]
}

// Branch float allocation
export interface BranchFloat {
  branchName: string
  floatLimit: number
  currentBalance: number
}

// Legacy entry type (kept for backwards compatibility)
export interface PettyCashEntry {
  id: string
  description: string
  amount: number
  date: string
  category?: string
}
