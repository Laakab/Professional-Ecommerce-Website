import React from 'react';
import { motion } from 'framer-motion';
import { Navigation, MapPin, Zap, Layers } from 'lucide-react';

const RoutePlanning = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Route Planning</h2>
                <button className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors">
                    <Zap size={18} />
                    Optimize Route
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden h-96 relative">
                    <div className="absolute inset-0 bg-blue-50 flex items-center justify-center text-gray-400">
                        <div className="text-center">
                            <Navigation size={48} className="mx-auto mb-4 opacity-20" />
                            <p>Map Integration Placeholder</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                    <h3 className="font-bold text-gray-900 border-b pb-4">Stops Sequence</h3>
                    {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex gap-4 items-start">
                            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                                {i + 1}
                            </div>
                            <div>
                                <p className="font-medium text-gray-900">Stop #{i + 1}</p>
                                <p className="text-sm text-gray-500">Address detail here...</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RoutePlanning;
