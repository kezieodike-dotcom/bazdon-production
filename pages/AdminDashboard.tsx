
import React from 'react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';
import { motion } from 'framer-motion';

const AdminDashboard: React.FC = () => {
    const { orders, updateOrderStatus, currentUser } = useStore();

    if (currentUser?.role !== 'admin' && currentUser?.role !== 'staff') {
        return <div className="pt-40 text-center dark:text-white">Access Denied. Admin privileges required.</div>;
    }

    const activeOrders = orders.filter(o => o.status !== OrderStatus.DELIVERED && o.status !== OrderStatus.CANCELLED);

    const getNextStatus = (current: OrderStatus): OrderStatus | null => {
        switch (current) {
            case OrderStatus.PENDING_PAYMENT: return OrderStatus.PAYMENT_CONFIRMED;
            case OrderStatus.PAYMENT_CONFIRMED: return OrderStatus.IN_PRODUCTION;
            case OrderStatus.IN_PRODUCTION: return OrderStatus.QUALITY_CHECK;
            case OrderStatus.QUALITY_CHECK: return OrderStatus.OUT_FOR_DELIVERY;
            case OrderStatus.OUT_FOR_DELIVERY: return OrderStatus.DELIVERED;
            default: return null;
        }
    };

    const getStatusColor = (status: OrderStatus) => {
        switch (status) {
            case OrderStatus.PENDING_PAYMENT: return 'bg-amber-100 text-amber-700';
            case OrderStatus.PAYMENT_CONFIRMED: return 'bg-emerald-100 text-emerald-700';
            case OrderStatus.IN_PRODUCTION: return 'bg-blue-100 text-blue-700';
            case OrderStatus.QUALITY_CHECK: return 'bg-purple-100 text-purple-700';
            case OrderStatus.OUT_FOR_DELIVERY: return 'bg-indigo-100 text-indigo-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-display font-bold dark:text-white">Production Queue</h1>
                    <p className="text-slate-500 mt-1">Manage and advance active orders through the production pipeline.</p>
                </div>
                <div className="flex gap-4">
                    <div className="text-center px-6 py-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Active Orders</p>
                        <p className="text-xl font-bold dark:text-white">{activeOrders.length}</p>
                    </div>
                </div>
            </div>

            <div className="grid gap-6">
                {activeOrders.map(order => {
                    const nextStatus = getNextStatus(order.status);

                    return (
                        <motion.div
                            key={order.id}
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="font-display font-bold text-lg dark:text-white">{order.id}</span>
                                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                                        {order.status.replace(/_/g, ' ')}
                                    </span>
                                </div>
                                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{order.title}</h3>
                                <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
                                    <span className="flex items-center gap-1">📦 {order.customization.quantity} units</span>
                                    <span className="flex items-center gap-1">🛠️ {order.customization.material}</span>
                                    <span className="flex items-center gap-1">✨ {order.customization.finish}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {nextStatus && (
                                    <button
                                        onClick={async () => {
                                            await updateOrderStatus(order.id, nextStatus);
                                        }}
                                        className="px-6 py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
                                    >
                                        Advance to {nextStatus.replace(/_/g, ' ').toLowerCase()}
                                    </button>
                                )}
                                <button className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-slate-100 transition-all">
                                    📄
                                </button>
                            </div>
                        </motion.div>
                    );
                })}

                {activeOrders.length === 0 && (
                    <div className="py-20 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl">
                        <p className="text-slate-400 font-medium">No active orders in the queue.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
