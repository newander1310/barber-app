import React, { createContext, ReactNode, useContext, useState } from 'react';
import { MOCK_APPOINTMENTS, MOCK_BARBERS, MOCK_CLIENTS, MOCK_SERVICES } from '../data/mocks';
import { Appointment, Barber, Client, QueueItem, Service } from '../types';

interface AppState {
    clients: Client[];
    barbers: Barber[];
    services: Service[];
    appointments: Appointment[];
    queue: QueueItem[];
    nowServing: QueueItem | null;
    ticketCounter: number;
}

interface AppContextType extends AppState {
    addClient: (client: Omit<Client, 'id' | 'appointmentsCount'>) => void;
    updateClient: (client: Client) => void;
    addAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
    addToQueue: (item: Omit<QueueItem, 'ticketNumber' | 'timestamp'>) => void;
    serveNextInQueue: () => void;
    addBarber: (barber: Omit<Barber, 'id'>) => void;
    addService: (service: Omit<Service, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
    const [barbers, setBarbers] = useState<Barber[]>(MOCK_BARBERS);
    const [services, setServices] = useState<Service[]>(MOCK_SERVICES);
    const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
    const [queue, setQueue] = useState<QueueItem[]>([]);
    const [nowServing, setNowServing] = useState<QueueItem | null>(null);
    const [ticketCounter, setTicketCounter] = useState<number>(1);

    const addClient = (clientData: Omit<Client, 'id' | 'appointmentsCount'>) => {
        const newClient: Client = {
            ...clientData,
            id: clients.length > 0 ? Math.max(...clients.map((c) => c.id)) + 1 : 1,
            appointmentsCount: 0,
        };
        setClients((prev) => [...prev, newClient]);
    };

    const updateClient = (updatedClient: Client) => {
        setClients((prev) => prev.map((c) => (c.id === updatedClient.id ? updatedClient : c)));
    };

    const addBarber = (barberData: Omit<Barber, 'id'>) => {
        const newBarber: Barber = {
            ...barberData,
            id: barbers.length > 0 ? Math.max(...barbers.map((b) => b.id)) + 1 : 1,
            avatarUrl: barberData.avatarUrl || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
        };
        setBarbers((prev) => [...prev, newBarber]);
    };

    const addService = (serviceData: Omit<Service, 'id'>) => {
        const newService: Service = {
            ...serviceData,
            id: services.length > 0 ? Math.max(...services.map((s) => s.id)) + 1 : 1,
        };
        setServices((prev) => [...prev, newService]);
    };

    const addAppointment = (appointmentData: Omit<Appointment, 'id' | 'status'>) => {
        const newAppointment: Appointment = {
            ...appointmentData,
            id: appointments.length + 1,
            status: 'pending',
        };
        setAppointments((prev) => [...prev, newAppointment]);
        setClients((prev) => prev.map((c) => (c.id === appointmentData.clientId ? { ...c, appointmentsCount: c.appointmentsCount + 1 } : c)));
    };

    const addToQueue = (item: Omit<QueueItem, 'ticketNumber' | 'timestamp'>) => {
        const ticketNumber = `T-${String(ticketCounter).padStart(3, '0')}`;
        setTicketCounter((prev) => prev + 1);
        const newQueueItem: QueueItem = {
            ...item,
            ticketNumber,
            timestamp: new Date(),
        };
        setQueue((prev) => [...prev, newQueueItem]);
    };

    const serveNextInQueue = () => {
        if (queue.length === 0) {
            setNowServing(null);
            return;
        }
        const [next, ...rest] = queue;
        setNowServing(next);
        setQueue(rest);
    };

    const value: AppContextType = {
        clients,
        barbers,
        services,
        appointments,
        queue,
        nowServing,
        ticketCounter,
        addClient,
        updateClient,
        addAppointment,
        addToQueue,
        serveNextInQueue,
        addBarber,
        addService,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppContextProvider');
    }
    return context;
};
