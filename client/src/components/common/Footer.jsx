import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Heart,
  Globe,
  Shield,
  Send,
  CheckCircle,
  Award,
  Users,
  Clock,
  ChevronRight
} from 'lucide-react';
import logo from '../../../public/logo.png';
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyLinks = [
    { name: 'About Us', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Partners', href: '#' },
  ];

  const productLinks = [
    { name: 'Features', href: '#' },
    { name: 'Solutions', href: '#' },
    { name: 'Pricing', href: '#' },
    { name: 'Updates', href: '#' },
    { name: 'API', href: '#' },
  ];

  const supportLinks = [
    { name: 'Help Center', href: '#' },
    { name: 'Documentation', href: '#' },
    { name: 'Community', href: '#' },
    { name: 'Contact Us', href: '#' },
    { name: 'Status', href: '#' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'GDPR', href: '#' },
    { name: 'Compliance', href: '#' },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
  ];

  const achievements = [
    { icon: Award, value: '5M+', label: 'Active Users' },
    { icon: Shield, value: '99.9%', label: 'Uptime' },
    { icon: Users, value: '150+', label: 'Countries' },
    { icon: Clock, value: '24/7', label: 'Support' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const fadeInUp = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const NewsletterForm = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
      e.preventDefault();
      // Handle newsletter subscription
      console.log('Subscribing email:', email);
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    };

    return (
      <motion.form
        onSubmit={handleSubmit}
        variants={itemVariants}
        className="relative"
      >
        <div className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200 flex items-center gap-2"
          >
            {subscribed ? (
              <>
                <CheckCircle className="w-5 h-5" />
                Subscribed!
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Subscribe
              </>
            )}
          </motion.button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Subscribe to our newsletter for updates and exclusive content.
        </p>
      </motion.form>
    );
  };

  const LinkSection = ({ title, links }) => (
    <motion.div variants={itemVariants}>
      <h3 className="text-lg font-semibold mb-4 text-gray-900">{title}</h3>
      <ul className="space-y-3">
        {links.map((link, index) => (
          <motion.li
            key={link.name}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <motion.a
              href={link.href}
              whileHover={{ x: 5, color: '#3b82f6' }}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-2 group"
            >
              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              {link.name}
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </motion.a>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );

  return (
    <footer className="bg-gray-900 text-white">
      {/* Top Pattern */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
      />

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12"
        >
          {/* Company Info & Newsletter */}
          <div className="space-y-8">
            {/* Logo & Tagline */}
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">

                    <img src={logo} alt="MERNShop Logo" className="w-full h-full object-cover" />
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute -inset-2 border-2 border-blue-400/30 rounded-xl"
                    />
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Online-Marketplace</h2>
                  <p className="text-gray-400">Premium Digital Solutions</p>
                </div>
              </div>
              <p className="text-gray-400 max-w-md">
                Empowering businesses worldwide with cutting-edge technology and
                innovative solutions since 2015.
              </p>
            </motion.div>

            {/* Achievements */}
            <motion.div variants={itemVariants}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center p-3 bg-gray-800/50 rounded-lg">
                    <achievement.icon className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                    <div className="text-xl font-bold">{achievement.value}</div>
                    <div className="text-xs text-gray-400">{achievement.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
              <NewsletterForm />
            </motion.div>
          </div>

          {/* Links Grid */}
          <motion.div variants={containerVariants} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <LinkSection title="Company" links={companyLinks} />
            <LinkSection title="Product" links={productLinks} />
            <LinkSection title="Support" links={supportLinks} />
            <LinkSection title="Legal" links={legalLinks} />
          </motion.div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-gray-800"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 p-4 bg-gray-800/30 rounded-lg"
          >
            <Mail className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-sm text-gray-400">Email</div>
              <div>ua34124@gmail.com</div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 p-4 bg-gray-800/30 rounded-lg"
          >
            <Phone className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-sm text-gray-400">Phone</div>
              <div>+92 (306) 415-5248</div>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 p-4 bg-gray-800/30 rounded-lg"
          >
            <MapPin className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-sm text-gray-400">Location</div>
              <div>Pakistan, Punjab, Lahore</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Social & Bottom Bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="pt-8 border-t border-gray-800"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            {/* Language & Currency */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4"
            >
              <div className="flex items-center gap-2 text-gray-400">
                <Globe className="w-4 h-4" />
                <select className="bg-transparent outline-none">
                  <option>English</option>
                  <option>Español</option>
                  <option>Français</option>
                </select>
              </div>
              <div className="h-6 w-px bg-gray-700" />
              <div className="flex items-center gap-2 text-gray-400">
                <span>$</span>
                <select className="bg-transparent outline-none">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
            </motion.div>
          </div>

          {/* Copyright */}
          <motion.div
            variants={itemVariants}
            className="mt-8 pt-6 border-t border-gray-800 text-center text-gray-500"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <span>© {currentYear} LuxeCraft. All rights reserved.</span>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                >
                  <Shield className="w-4 h-4" />
                  Trust & Safety
                </motion.a>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <a href="#" className="hover:text-white transition-colors">
                  Sitemap
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Accessibility
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Cookies
                </a>
              </div>
            </div>

            {/* Made with love */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500"
            >
              <span>Made with by</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-blue-500 text-bold text-xl"
              >
                Usama-Bhatti
              </motion.span>
              <span>  Team</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow duration-300 z-50"
        aria-label="Back to top"
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          ↑
        </motion.div>
      </motion.button>
    </footer>
  );
};

export default Footer;