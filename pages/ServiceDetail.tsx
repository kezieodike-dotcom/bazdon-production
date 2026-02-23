
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const ServiceDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { services, createOrder, currentUser } = useStore();
    const service = services.find(s => s.id === id);

    const [selection, setSelection] = useState({
        size: service?.options?.sizes[0]?.id || '',
        material: service?.options?.materials[0]?.id || '',
        finish: service?.options?.finishes[0]?.id || '',
        quantity: 100,
        deliveryType: 'standard' as 'standard' | 'express',
        designHelp: false
    });

    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        if (!service) return;

        let price = service.basePrice;

        const sizePrice = service.options?.sizes.find(s => s.id === selection.size)?.price || 0;
        const materialPrice = service.options?.materials.find(m => m.id === selection.material)?.price || 0;
        const finishPrice = service.options?.finishes.find(f => f.id === selection.finish)?.price || 0;

        price += sizePrice + materialPrice + finishPrice;

        // Scale price by quantity with simple discount logic
        const baseQuantityPrice = price * (selection.quantity / 10);
        const quantityDiscount = selection.quantity > 500 ? 0.9 : 1.0;

        let finalPrice = baseQuantityPrice * quantityDiscount;

        if (selection.deliveryType === 'express') finalPrice += 50;
        if (selection.designHelp) finalPrice += 100;

        setTotalPrice(Math.round(finalPrice));
    }, [selection, service]);

    if (!service) return <div className="pt-40 text-center">Service not found</div>;

    const handlePlaceOrder = async () => {
        if (!currentUser) {
            navigate('/auth', { state: { returnUrl: `/services/${id}` } });
            return;
        }

        const orderId = await createOrder({
            userId: currentUser.id,
            serviceId: service.id,
            title: `${service.title} Order`,
            amount: totalPrice,
            customization: selection
        });

        if (orderId) {
            navigate('/checkout', { state: { orderId } });
        }
    };

    return (
        <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left: Product Visual & Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                >
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-display font-bold dark:text-white">{service.title}</h1>
                        <p className="mt-4 text-slate-500 dark:text-slate-400 leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                </motion.div>

                {/* Right: Customization Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl"
                >
                    <h2 className="text-2xl font-bold dark:text-white mb-8">Customize Your Order</h2>

                    <div className="space-y-6">
                        {/* Size */}
                        {service.options?.sizes && (
                            <div>
                                <label className="block text-sm font-semibold mb-3 dark:text-white">Select Size</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {service.options.sizes.map(size => (
                                        <button
                                            key={size.id}
                                            onClick={() => setSelection({ ...selection, size: size.id })}
                                            className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${selection.size === size.id
                                                ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20'
                                                : 'border-slate-200 dark:border-slate-800 dark:text-slate-400 hover:border-slate-300'
                                                }`}
                                        >
                                            {size.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Material */}
                        {service.options?.materials && (
                            <div>
                                <label className="block text-sm font-semibold mb-3 dark:text-white">Material</label>
                                <select
                                    value={selection.material}
                                    onChange={(e) => setSelection({ ...selection, material: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
                                >
                                    {service.options.materials.map(m => (
                                        <option key={m.id} value={m.id}>{m.name}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Quantity */}
                        <div>
                            <label className="block text-sm font-semibold mb-3 dark:text-white">Quantity: {selection.quantity}</label>
                            <input
                                type="range"
                                min="100"
                                max="5000"
                                step="100"
                                value={selection.quantity}
                                onChange={(e) => setSelection({ ...selection, quantity: parseInt(e.target.value) })}
                                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                            <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-bold uppercase">
                                <span>100 units</span>
                                <span>5,000 units</span>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-slate-500 dark:text-slate-400">Total Price</span>
                                <span className="text-3xl font-display font-bold text-primary">${totalPrice}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 font-medium mb-6">Inclusive of VAT and standard production fees.</p>

                            <button
                                onClick={handlePlaceOrder}
                                className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-primary/30"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ServiceDetail;
