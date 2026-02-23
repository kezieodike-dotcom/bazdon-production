
import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';

const STAGES = [
    { status: OrderStatus.PENDING_PAYMENT, label: 'Order Placed' },
    { status: OrderStatus.PAYMENT_CONFIRMED, label: 'Payment Confirmed' },
    { status: OrderStatus.IN_PRODUCTION, label: 'In Production' },
    { status: OrderStatus.QUALITY_CHECK, label: 'Quality Check' },
    { status: OrderStatus.OUT_FOR_DELIVERY, label: 'Out for Delivery' },
    { status: OrderStatus.DELIVERED, label: 'Delivered' }
];

const OrderTracking: React.FC = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const { getOrderById } = useStore();
    const order = getOrderById(orderId || '');

    if (!order) return <div className="pt-40 text-center dark:text-white">Order not found</div>;

    const currentStageIndex = STAGES.findIndex(s => s.status === order.status);

    return (
        <div className="pt-32 pb-20 px-6 max-w-3xl mx-auto">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 md:p-12 shadow-2xl">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                    <div>
                        <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full mb-3 inline-block">
                            Tracking Order
                        </span>
                        <h1 className="text-3xl font-display font-bold dark:text-white">{order.id}</h1>
                    </div>
                    <div className="text-left md:text-right">
                        <p className="text-xs text-slate-400 font-bold uppercase mb-1">Estimated Delivery</p>
                        <p className="text-lg font-bold dark:text-white">Oct {new Date().getDate() + 5}, 2024</p>
                    </div>
                </div>

                {/* Stepper Logic */}
                <div className="relative space-y-10">
                    {/* Vertical Line */}
                    <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-800" />

                    {STAGES.map((stage, idx) => {
                        const isCompleted = idx < currentStageIndex;
                        const isCurrent = idx === currentStageIndex;
                        const isPending = idx > currentStageIndex;

                        return (
                            <div key={stage.status} className="relative flex items-center gap-6 group">
                                {/* Stage Indicator Dot */}
                                <div className={`z-10 w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all duration-500 ${isCompleted
                                        ? 'bg-primary border-primary ring-4 ring-primary/10'
                                        : isCurrent
                                            ? 'bg-white dark:bg-slate-900 border-primary ring-8 ring-primary/5'
                                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                                    }`}>
                                    {isCompleted && (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="text-white text-xs"
                                        >
                                            ✓
                                        </motion.span>
                                    )}
                                    {isCurrent && (
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className="w-2 h-2 rounded-full bg-primary"
                                        />
                                    )}
                                </div>

                                <div className={`flex-1 transition-all duration-500 ${isPending ? 'opacity-40' : 'opacity-100'}`}>
                                    <h3 className={`font-bold ${isCurrent ? 'text-primary' : 'dark:text-white'}`}>
                                        {stage.label}
                                    </h3>
                                    {isCurrent && (
                                        <p className="text-xs text-slate-500 mt-1">Our team is currently working on this stage.</p>
                                    )}
                                    {isCompleted && order.tracking?.find(t => t.stage.toLowerCase() === stage.label.toLowerCase()) && (
                                        <p className="text-[10px] text-slate-400 font-medium mt-1">
                                            Completed {new Date(order.tracking.find(t => t.stage.toLowerCase() === stage.label.toLowerCase())!.updatedAt).toLocaleTimeString()}
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default OrderTracking;
