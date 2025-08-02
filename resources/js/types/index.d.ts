import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

//INTERFACES PARA TIPO DE DATOS DE LA BASE DE DATOS

export interface Client {
  id: number;
  name: string;
  phone: string;
  email: string;
  appointmentsCount: number;
}

export interface Schedule {
    day: string;
    start: string;
    end: string;
    [key: string]: string;
}

export type WorkSchedule = Schedule[];

export interface Employee {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    position: string;
    avatar_url: string;
    work_schedule: WorkSchedule;
    active: boolean;
    services: Service[];
}


export interface Product {
    id: number;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    image_url: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration_minutes: number;
  image_url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: number;
  clientId: number;
  barberId: number;
  serviceIds: number[];
  dateTime: Date;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface QueueItem {
  ticketNumber: string;
  clientId: number;
  clientName: string;
  barberId: number;
  barberName: string;
  serviceNames: string[];
  isAppointment: boolean;
  timestamp: Date;
}
