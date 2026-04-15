import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    Phone,
    MapPin,
    Send,
    MessageSquare,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Youtube,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

const Contact = () => {
    const [contactForm, setContactForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [feedbackForm, setFeedbackForm] = useState({
        rating: 5,
        category: 'general',
        message: ''
    });

    const [contactStatus, setContactStatus] = useState({ type: '', message: '' });
    const [feedbackStatus, setFeedbackStatus] = useState({ type: '', message: '' });
    const [isSubmittingContact, setIsSubmittingContact] = useState(false);
    const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        setIsSubmittingContact(true);
        setContactStatus({ type: '', message: '' });

        try {
            const user = JSON.parse(localStorage.getItem('user'));

            const response = await fetch('/api/contact/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...contactForm,
                    customerId: user?._id || null
                }),
            });

            if (response.ok) {
                setContactStatus({ type: 'success', message: 'Your message has been sent successfully! We\'ll get back to you soon.' });
                setContactForm({ name: '', email: '', subject: '', message: '' });
            } else {
                setContactStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
            }
        } catch (error) {
            console.error('Error submitting contact form:', error);
            setContactStatus({ type: 'error', message: 'An error occurred. Please try again later.' });
        } finally {
            setIsSubmittingContact(false);
        }
    };

    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();
        setIsSubmittingFeedback(true);
        setFeedbackStatus({ type: '', message: '' });

        try {
            const user = JSON.parse(localStorage.getItem('user'));

            if (!user) {
                setFeedbackStatus({ type: 'error', message: 'Please login to submit feedback.' });
                setIsSubmittingFeedback(false);
                return;
            }

            const response = await fetch('/api/feedback/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...feedbackForm,
                    customerId: user._id
                }),
            });

            if (response.ok) {
                setFeedbackStatus({ type: 'success', message: 'Thank you for your feedback! We appreciate your input.' });
                setFeedbackForm({ rating: 5, category: 'general', message: '' });
            } else {
                setFeedbackStatus({ type: 'error', message: 'Failed to submit feedback. Please try again.' });
            }
        } catch (error) {
            console.error('Error submitting feedback:', error);
            setFeedbackStatus({ type: 'error', message: 'An error occurred. Please try again later.' });
        } finally {
            setIsSubmittingFeedback(false);
        }
    };

    const contactInfo = [
        {
            id: 1,
            icon: Mail,
            title: 'Email',
            value: 'ua34124@gmail.com',
            link: 'mailto:ua34124@gmail.com',
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            id: 2,
            icon: Phone,
            title: 'Phone',
            value: '+92 (306) 415-5248',
            link: 'tel:+923064155248',
            color: 'text-green-600',
            bg: 'bg-green-50'
        },
        {
            id: 3,
            icon: MapPin,
            title: 'Address',
            value: 'Lahore, Punjab, Pakistan',
            link: 'https://maps.google.com/?q=Lahore,Pakistan',
            color: 'text-purple-600',
            bg: 'bg-purple-50'
        }
    ];

    const socialMedia = [
        { id: 1, name: 'Facebook', icon: Facebook, link: 'https://facebook.com', color: 'hover:text-blue-600' },
        { id: 2, name: 'Twitter', icon: Twitter, link: 'https://twitter.com', color: 'hover:text-sky-500' },
        { id: 3, name: 'Instagram', icon: Instagram, link: 'https://instagram.com', color: 'hover:text-pink-600' },
        { id: 4, name: 'LinkedIn', icon: Linkedin, link: 'https://linkedin.com', color: 'hover:text-blue-700' },
        { id: 5, name: 'YouTube', icon: Youtube, link: 'https://youtube.com', color: 'hover:text-red-600' }
    ];

    const feedbackCategories = [
        { value: 'general', label: 'General Feedback' },
        { value: 'product', label: 'Product Quality' },
        { value: 'service', label: 'Customer Service' },
        { value: 'delivery', label: 'Delivery Experience' },
        { value: 'website', label: 'Website Usability' },
        { value: 'suggestion', label: 'Suggestion' }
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
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Get In Touch</h1>
                        <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
                            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </motion.div>
                </div>
            </motion.div>

            {/* Contact Info Cards */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {contactInfo.map((info, index) => (
                        <motion.a
                            key={info.id}
                            href={info.link}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <div className={`${info.bg} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                                <info.icon className={`w-7 h-7 ${info.color}`} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                            <p className="text-gray-600">{info.value}</p>
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Contact Form & Feedback Form */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl p-8 shadow-sm"
                    >
                        <div className="flex items-center mb-6">
                            <Mail className="w-6 h-6 text-blue-600 mr-3" />
                            <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
                        </div>

                        {contactStatus.message && (
                            <div className={`mb-6 p-4 rounded-lg flex items-start ${contactStatus.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                                }`}>
                                {contactStatus.type === 'success' ? (
                                    <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                ) : (
                                    <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                )}
                                <span>{contactStatus.message}</span>
                            </div>
                        )}

                        <form onSubmit={handleContactSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={contactForm.name}
                                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={contactForm.email}
                                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                <input
                                    type="text"
                                    required
                                    value={contactForm.subject}
                                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="How can we help?"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={contactForm.message}
                                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                    placeholder="Tell us more about your inquiry..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmittingContact}
                                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send className="w-5 h-5 mr-2" />
                                {isSubmittingContact ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>

                    {/* Feedback Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl p-8 shadow-sm"
                    >
                        <div className="flex items-center mb-6">
                            <MessageSquare className="w-6 h-6 text-purple-600 mr-3" />
                            <h2 className="text-2xl font-bold text-gray-900">Share Feedback</h2>
                        </div>

                        {feedbackStatus.message && (
                            <div className={`mb-6 p-4 rounded-lg flex items-start ${feedbackStatus.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                                }`}>
                                {feedbackStatus.type === 'success' ? (
                                    <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                ) : (
                                    <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                                )}
                                <span>{feedbackStatus.message}</span>
                            </div>
                        )}

                        <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                                <div className="flex items-center space-x-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setFeedbackForm({ ...feedbackForm, rating: star })}
                                            className="focus:outline-none"
                                        >
                                            <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                                                <svg
                                                    className={`w-8 h-8 ${star <= feedbackForm.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                                                    />
                                                </svg>
                                            </motion.div>
                                        </button>
                                    ))}
                                    <span className="ml-2 text-sm text-gray-600">({feedbackForm.rating}/5)</span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                                <select
                                    value={feedbackForm.category}
                                    onChange={(e) => setFeedbackForm({ ...feedbackForm, category: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                >
                                    {feedbackCategories.map((category) => (
                                        <option key={category.value} value={category.value}>
                                            {category.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Your Feedback</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={feedbackForm.message}
                                    onChange={(e) => setFeedbackForm({ ...feedbackForm, message: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                                    placeholder="Share your experience with us..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmittingFeedback}
                                className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <MessageSquare className="w-5 h-5 mr-2" />
                                {isSubmittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Social Media Section */}
            <div className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Connect With Us</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Follow us on social media for the latest updates, offers, and news
                        </p>
                    </div>

                    <div className="flex justify-center space-x-6">
                        {socialMedia.map((social) => (
                            <motion.a
                                key={social.id}
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 ${social.color} transition-colors`}
                            >
                                <social.icon className="w-6 h-6" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Map Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-2xl overflow-hidden shadow-lg"
                >
                    <div className="p-6 bg-gradient-to-r from-blue-600 to-purple-600">
                        <h2 className="text-2xl font-bold text-white flex items-center">
                            <MapPin className="w-6 h-6 mr-3" />
                            Find Us Here
                        </h2>
                        <p className="text-blue-100 mt-2">Visit our location in Lahore, Pakistan</p>
                    </div>
                    <div className="relative h-96">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d435519.22741644!2d74.00472!3d31.5203696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lahore, Pakistan Location"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
