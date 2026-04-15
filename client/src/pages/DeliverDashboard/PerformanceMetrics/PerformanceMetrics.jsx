import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, Target, Activity } from 'lucide-react';

const PerformanceMetrics = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Performance Metrics</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <Activity className="text-blue-600 mb-4" size={32} />
                    <h3 className="text-gray-500 font-medium">Efficiency Score</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">94%</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <Target className="text-green-600 mb-4" size={32} />
                    <h3 className="text-gray-500 font-medium">Goal Completion</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">12/15</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                    <Award className="text-purple-600 mb-4" size={32} />
                    <h3 className="text-gray-500 font-medium">Top Performer</h3>
                    <p className="text-lg font-bold text-gray-900 mt-2">Elite Status</p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm h-64 flex items-center justify-center text-gray-400">
                Performance chart visualization would go here
            </div>
        </div>
    );
};

export default PerformanceMetrics;
