
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';

const Checkout: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { getOrderById, updateOrderStatus } = useStore();

    const orderId = (location.state as any)?.orderId;
    const order = getOrderById(orderId);
    const [isProcessing, setIsProcessing] = useState(false);

    if (!order) return <div className="pt-40 text-center">Order not found</div>;

    const handlePayment = async () => {
        setIsProcessing(true);
        // Simulate payment gateway delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        await updateOrderStatus(order.id, OrderStatus.PAYMENT_CONFIRMED);
        setIsProcessing(false);
        navigate(`/track/${order.id}`);
    };

    return (
        <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-display font-bold dark:text-white mb-8">Review & Pay</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Order Summary */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <h2 className="text-lg font-bold dark:text-white mb-4">Order Summary</h2>
                        <div className="flex justify-between items-center py-4 border-b border-slate-50 dark:border-slate-800">
                            <span className="text-slate-500">{order.title}</span>
                            <span className="font-bold dark:text-white">${order.amount}</span>
                        </div>
                        <div className="py-4 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Quantity</span>
                                <span className="dark:text-white">{order.customization.quantity} units</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Material</span>
                                <span className="dark:text-white capitalize">{order.customization.material}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Finish</span>
                                <span className="dark:text-white capitalize">{order.customization.finish}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <h2 className="text-lg font-bold dark:text-white mb-4">Payment Method</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl border border-primary bg-primary/5 flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full border-4 border-primary"></div>
                                <span className="text-sm font-bold text-primary">Paystack / Flutterwave</span>
                            </div>
                            <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-3 opacity-50 cursor-not-allowed">
                                <div className="w-4 h-4 rounded-full border border-slate-300"></div>
                                <span className="text-sm font-bold text-slate-400">Bank Transfer</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Totals & Action */}
                <div className="space-y-6">
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Subtotal</span>
                                <span className="dark:text-white">${order.amount}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Shipping</span>
                                <span className="text-green-500 font-bold">FREE</span>
                            </div>
                            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between">
                                <span className="font-bold dark:text-white">Total</span>
                                <span className="text-xl font-display font-bold text-primary">${order.amount}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={isProcessing}
                            className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-primary/30 disabled:opacity-50"
                        >
                            {isProcessing ? 'Processing...' : `Pay $${order.amount}`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
