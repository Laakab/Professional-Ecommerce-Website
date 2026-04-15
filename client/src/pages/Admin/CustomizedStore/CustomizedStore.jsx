import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Layout, Eye, Save } from 'lucide-react';

const AdminCustomizedStore = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Store Customization</h2>
                    <p className="text-gray-600 font-medium">Global store layout and branding settings</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-white transition-colors bg-gray-50">
                        <Eye size={18} />
                        <span>Preview</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Save size={18} />
                        <span>Save Changes</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Theme Settings */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Palette className="text-blue-600" size={20} />
                        <h3 className="text-lg font-semibold">Branding & Colors</h3>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Primary Color</label>
                            <div className="flex gap-2">
                                <input type="color" className="w-10 h-10 rounded cursor-pointer" defaultValue="#3b82f6" />
                                <input type="text" className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" defaultValue="#3b82f6" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Store Font</label>
                            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">
                                <option>Inter</option>
                                <option>Roboto</option>
                                <option>Poppins</option>
                            </select>
                        </div>
                    </div>
                </motion.div>

                {/* Layout Settings */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Layout className="text-blue-600" size={20} />
                        <h3 className="text-lg font-semibold">Home Page Layout</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-blue-100 bg-blue-50 rounded-lg cursor-pointer">
                            <div className="w-full h-24 bg-white rounded border border-gray-200 mb-2"></div>
                            <p className="font-medium text-center">Modern Minimalist</p>
                        </div>
                        <div className="p-4 border border-gray-200 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                            <div className="w-full h-24 bg-white rounded border border-gray-200 mb-2"></div>
                            <p className="font-medium text-center text-gray-600">Grid Showcase</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdminCustomizedStore;
