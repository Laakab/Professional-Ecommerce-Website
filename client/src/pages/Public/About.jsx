import React from 'react';
import { motion } from 'framer-motion';
import {
    ShoppingBag,
    Users,
    Award,
    TrendingUp,
    Shield,
    Truck,
    Heart,
    Globe,
    CheckCircle,
    Star,
    Package,
    Headphones,
    Zap,
    Target,
    Eye,
    Lightbulb,
    Trophy
} from 'lucide-react';
import usama from './../../../public/usama.jpeg';
const About = () => {
    const stats = [
        { id: 1, label: 'Active Users', value: '50K+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { id: 2, label: 'Products Listed', value: '100K+', icon: Package, color: 'text-green-600', bg: 'bg-green-50' },
        { id: 3, label: 'Happy Customers', value: '45K+', icon: Heart, color: 'text-red-600', bg: 'bg-red-50' },
        { id: 4, label: 'Countries Served', value: '25+', icon: Globe, color: 'text-purple-600', bg: 'bg-purple-50' }
    ];

    const features = [
        {
            id: 1,
            title: 'Multi-Vendor Marketplace',
            description: 'Connect with thousands of verified sellers offering quality products across multiple categories.',
            icon: ShoppingBag,
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            id: 2,
            title: 'Secure Payments',
            description: 'Industry-standard encryption and secure payment gateways ensure your transactions are always safe.',
            icon: Shield,
            color: 'text-green-600',
            bg: 'bg-green-50'
        },
        {
            id: 3,
            title: 'Fast Delivery',
            description: 'Reliable logistics partners and real-time tracking for seamless delivery to your doorstep.',
            icon: Truck,
            color: 'text-orange-600',
            bg: 'bg-orange-50'
        },
        {
            id: 4,
            title: 'Quality Assurance',
            description: 'Every product is verified and rated by our community to ensure you get the best quality.',
            icon: Award,
            color: 'text-purple-600',
            bg: 'bg-purple-50'
        },
        {
            id: 5,
            title: '24/7 Support',
            description: 'Our dedicated customer support team is always available to help you with any queries.',
            icon: Headphones,
            color: 'text-cyan-600',
            bg: 'bg-cyan-50'
        },
        {
            id: 6,
            title: 'Easy Returns',
            description: '30-day hassle-free return policy on all products with full refund guarantee.',
            icon: CheckCircle,
            color: 'text-pink-600',
            bg: 'bg-pink-50'
        }
    ];

    const ceoProfile = {
        name: 'USAMA BHATTI',
        title: 'Chief Executive Officer & Founder',
        image: usama,
        bio: 'With over 15 years of experience in e-commerce and technology, Sarah founded our platform with a vision to revolutionize online shopping. Her leadership has driven innovation and customer-centric solutions that have made us a trusted marketplace for millions.',
        achievements: [
            'Forbes 30 Under 30 in Technology',
            'E-commerce Innovator of the Year 2023',
            'Women in Tech Leadership Award'
        ],
        quote: 'Our mission is to create a seamless shopping experience that connects buyers with quality sellers while fostering trust and innovation in the digital marketplace.'
    };

    const values = [
        {
            id: 1,
            title: 'Customer First',
            description: 'Every decision we make is centered around delivering the best experience to our customers.',
            icon: Heart
        },
        {
            id: 2,
            title: 'Innovation',
            description: 'We constantly evolve our platform with cutting-edge technology to stay ahead.',
            icon: Lightbulb
        },
        {
            id: 3,
            title: 'Transparency',
            description: 'We believe in honest communication and clear policies with all our stakeholders.',
            icon: Eye
        },
        {
            id: 4,
            title: 'Excellence',
            description: 'We strive for excellence in every aspect of our service and product offerings.',
            icon: Target
        }
    ];

    const timeline = [
        { year: '2019', event: 'Company Founded', description: 'Started with a vision to transform online shopping' },
        { year: '2020', event: 'Reached 10K Users', description: 'Achieved our first major milestone' },
        { year: '2021', event: 'Multi-Vendor Launch', description: 'Opened platform to third-party sellers' },
        { year: '2022', event: 'International Expansion', description: 'Expanded to 15+ countries' },
        { year: '2023', event: '50K+ Active Users', description: 'Became one of the fastest-growing platforms' },
        { year: '2024', event: 'AI Integration', description: 'Launched AI-powered recommendations' }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">About Our Platform</h1>
                        <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                            Connecting buyers and sellers in a trusted, innovative marketplace
                        </p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Stats Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-lg text-center"
                        >
                            <div className={`${stat.bg} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</h3>
                            <p className="text-gray-600">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Mission Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            To create the world's most trusted and innovative e-commerce platform that empowers sellers
                            and delights customers with seamless shopping experiences.
                        </p>
                    </div>
                </div>
            </div>

            {/* CEO Profile Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden"
                >
                    {/* Animated Background Elements */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            rotate: [90, 0, 90],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
                    />

                    <div className="relative z-10">
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center"
                        >
                            Meet Our Leadership
                        </motion.h2>

                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            {/* Image Section with Animations */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                                className="relative group"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    className="relative"
                                >
                                    {/* Gradient Border Effect */}
                                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl opacity-75 group-hover:opacity-100 blur transition duration-500 group-hover:duration-200" />

                                    {/* Image Container */}
                                    <div className="relative">
                                        <img
                                            src={ceoProfile.image}
                                            alt={ceoProfile.name}
                                            className="relative w-full h-125 object-cover rounded-3xl shadow-2xl"
                                        />

                                        {/* Overlay Gradient on Hover */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileHover={{ opacity: 1 }}
                                            className="absolute inset-0 bg-gradient-to-t from-blue-900/50 via-transparent to-transparent rounded-3xl"
                                        />
                                    </div>
                                </motion.div>

                                {/* Floating Badge */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6, type: "spring" }}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-2xl shadow-xl"
                                >
                                    <div className="flex items-center gap-2">
                                        <Award className="w-5 h-5" />
                                        <span className="font-bold">CEO & Founder</span>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Content Section with Animations */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                            >
                                {/* Name and Title */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                        {ceoProfile.name}
                                    </h3>
                                    <p className="text-lg text-gray-600 font-semibold mb-6 flex items-center gap-2">
                                        <Zap className="w-5 h-5 text-blue-600" />
                                        {ceoProfile.title}
                                    </p>
                                </motion.div>

                                {/* Bio */}
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 }}
                                    className="text-gray-700 mb-6 leading-relaxed"
                                >
                                    {ceoProfile.bio}
                                </motion.p>

                                {/* Quote Box */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.7 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-lg border border-purple-100"
                                >
                                    <motion.div
                                        animate={{ rotate: [0, 5, 0] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="absolute -top-3 -left-3 text-6xl text-blue-600/20"
                                    >
                                        "
                                    </motion.div>
                                    <p className="text-gray-700 italic relative z-10">{ceoProfile.quote}</p>
                                    <motion.div
                                        animate={{ rotate: [0, -5, 0] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="absolute -bottom-3 -right-3 text-6xl text-purple-600/20"
                                    >
                                        "
                                    </motion.div>
                                </motion.div>

                                {/* Achievements */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.8 }}
                                >
                                    <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <Trophy className="w-5 h-5 text-yellow-500" />
                                        Key Achievements
                                    </h4>
                                    <ul className="space-y-3">
                                        {ceoProfile.achievements.map((achievement, index) => (
                                            <motion.li
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.9 + index * 0.1 }}
                                                whileHover={{ x: 10, scale: 1.02 }}
                                                className="flex items-start group cursor-pointer"
                                            >
                                                <motion.div
                                                    whileHover={{ rotate: 360, scale: 1.2 }}
                                                    transition={{ duration: 0.5 }}
                                                    className="flex-shrink-0"
                                                >
                                                    <Star className="w-5 h-5 text-yellow-500 mr-3 mt-0.5 group-hover:fill-yellow-500 transition-all" />
                                                </motion.div>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                                                    {achievement}
                                                </span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Platform Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className={`${feature.bg} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                                <feature.icon className={`w-7 h-7 ${feature.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Core Values Section */}
            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="bg-gradient-to-br from-blue-50 to-purple-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <value.icon className="w-10 h-10 text-blue-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Timeline Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Our Journey</h2>
                <div className="relative">
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-600 to-purple-600 hidden md:block"></div>
                    <div className="space-y-12">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                            >
                                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                                    <div className="bg-white rounded-xl p-6 shadow-sm">
                                        <span className="text-2xl font-bold text-blue-600">{item.year}</span>
                                        <h3 className="text-xl font-bold text-gray-900 mt-2">{item.event}</h3>
                                        <p className="text-gray-600 mt-2">{item.description}</p>
                                    </div>
                                </div>
                                <div className="hidden md:block w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                                <div className="flex-1"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Start Shopping?</h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Join thousands of satisfied customers and discover amazing products today
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full shadow-lg hover:shadow-xl transition-shadow"
                    >
                        Explore Products
                    </motion.button>
                </div>
            </div>
        </div>
    );
};

export default About;
