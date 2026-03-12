/* eslint-disable */
// AUTO-GENERATED FILE – DO NOT EDIT
// Generated from Directus schema snapshot

export interface Customers {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  company?: string;
  created_at?: string;
}

export interface Deals {
  title: string;
  customer_id: string;
  id: string;
  value?: number;
  created_at?: string;
  status: string;
}

export interface Notes {
  deal_id: string;
  id: string;
  created_at?: string;
  content: string;
}

export interface Schema {
  customers: Customers[];
  deals: Deals[];
  notes: Notes[];
}
