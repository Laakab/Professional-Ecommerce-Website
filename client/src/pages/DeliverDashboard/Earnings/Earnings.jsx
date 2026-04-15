import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, CreditCard, PieChart } from 'lucide-react';

const Earnings = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Earnings & Commission</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-2xl text-white shadow-lg">
                    <DollarSign className="mb-4 opacity-80" size={32} />
                    <h3 className="opacity-80 font-medium">Available Balance</h3>
                    <p className="text-3xl font-bold mt-2">$450.80</p>
                    <button className="mt-4 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                        Withdraw Funds
                    </button>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <TrendingUp className="text-blue-600 mb-4" size={32} />
                    <h3 className="text-gray-500 font-medium">This Week</h3>
                    <p className="text-2xl font-bold text-gray-900 mt-2">$320.50</p>
                    <p className="text-sm text-green-500 font-medium mt-1">+12% from last week</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <CreditCard className="text-purple-600 mb-4" size={32} />
                    <h3 className="text-gray-500 font-medium">Completed Payouts</h3>
                    <p className="text-2xl font-bold text-gray-900 mt-2">$2,450.00</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="p-6 border-b">
                    <h3 className="font-bold text-gray-900">Recent Transactions</h3>
                </div>
                <div className="p-6 text-center text-gray-400">
                    Transaction history list would go here
                </div>
            </div>
        </div>
    );
};

export default Earnings;
