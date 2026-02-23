import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Order, Service, OrderStatus } from '../types';

interface StoreContextType {
    currentUser: User | null;
    services: Service[];
    orders: Order[];
    login: (email: string, password?: string, isLoginRoute?: boolean) => Promise<boolean>;
    logout: () => void;
    createOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status' | 'tracking'>) => Promise<string | null>;
    updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
    getOrderById: (orderId: string) => Order | undefined;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(() => {
        const saved = localStorage.getItem('bazdon_user');
        return saved ? JSON.parse(saved) : null;
    });

    const [services, setServices] = useState<Service[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [token, setToken] = useState<string | null>(localStorage.getItem('bazdon_token'));

    useEffect(() => {
        if (currentUser) localStorage.setItem('bazdon_user', JSON.stringify(currentUser));
        else localStorage.removeItem('bazdon_user');

        if (token) localStorage.setItem('bazdon_token', token);
        else localStorage.removeItem('bazdon_token');
    }, [currentUser, token]);

    // Initial Data Fetch
    useEffect(() => {
        fetch('/api/services')
            .then(res => res.json())
            .then(data => setServices(data))
            .catch(err => console.error("Failed to load services", err));

        if (currentUser) {
            fetch('/api/orders', {
                headers: { 'Authorization': `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(data => setOrders(data))
                .catch(err => console.error("Failed to load orders", err));
        }
    }, [currentUser, token]);

    const login = async (email: string, password = 'default-password', isLoginRoute = true) => {
        try {
            const endpoint = isLoginRoute ? '/api/auth/login' : '/api/auth/register';
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, name: email.split('@')[0] })
            });
            const data = await res.json();

            if (res.ok) {
                setToken(data.token);
                setCurrentUser(data.user);
                return true;
            }
            return false;
        } catch (error) {
            console.error("Auth error:", error);
            return false;
        }
    };

    const logout = () => {
        setCurrentUser(null);
        setToken(null);
        setOrders([]);
    };

    const createOrder = async (orderData: Omit<Order, 'id' | 'createdAt' | 'status' | 'tracking'>) => {
        try {
            const res = await fetch('/api/orders/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(orderData)
            });
            const data = await res.json();

            if (res.ok) {
                setOrders(prev => [data, ...prev]);
                return data.id as string;
            }
            return null;
        } catch (error) {
            console.error("Order creation failed", error);
            return null;
        }
    };

    const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
        try {
            const res = await fetch(`/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });
            const data = await res.json();

            if (res.ok) {
                setOrders(prev => prev.map(order =>
                    order.id === orderId ? { ...order, status: data.status, tracking: data.tracking } : order
                ));
            }
        } catch (error) {
            console.error("Status update failed", error);
        }
    };

    const getOrderById = (orderId: string) => {
        return orders.find(o => o.id === orderId);
    };

    return (
        <StoreContext.Provider value={{
            currentUser,
            services,
            orders,
            login,
            logout,
            createOrder,
            updateOrderStatus,
            getOrderById
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) throw new Error('useStore must be used within a StoreProvider');
    return context;
};
