
export type Page = 'dashboard' | 'inventory' | 'users' | 'reports' | 'settings' | 'import' | 'transfer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'User';
  status: 'Active' | 'Inactive';
  avatar?: string;
  initials?: string;
  permissions?: Record<string, Permission>;
}

export interface Permission {
  accessible: boolean;
  actions: string[];
}

export interface InventoryItem {
  id: string;
  model: string;
  serial: string;
  status: 'In Use' | 'Stock' | 'Maintenance' | 'Spare' | 'Broken';
  location: string;
  assignedTo?: string;
  osVer?: string;
  type: 'Device' | 'Supplies' | 'Software' | 'Furniture';
  image?: string;
}
