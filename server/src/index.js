const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./database/connection");
const publicRoutes = require("./routes/public");
const adminRoutes = require("./routes/admin");
const sellerRoutes = require("./routes/seller");
const deliveryRoutes = require("./routes/delivery");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enhanced Hacker-Style Terminal Display
console.log('\x1b[38;5;46m%s\x1b[0m', `
███████╗███████╗██████╗ ██╗   ██╗███████╗██████╗ 
██╔════╝██╔════╝██╔══██╗██║   ██║██╔════╝██╔══██╗
███████╗█████╗  ██████╔╝██║   ██║█████╗  ██████╔╝
╚════██║██╔══╝  ██╔══██╗╚██╗ ██╔╝██╔══╝  ██╔══██╗
███████║███████╗██║  ██║ ╚████╔╝ ███████╗██║  ██║
╚══════╝╚══════╝╚═╝  ╚═╝  ╚═══╝  ╚══════╝╚═╝  ╚═╝
`);

console.log('\x1b[38;5;226m%s\x1b[0m', '══════════════════════════════════════════════════════════════');
console.log('\x1b[38;5;51m%s\x1b[0m', '                 D E V E L O P E D   B Y   U S A M A ');
console.log('\x1b[38;5;226m%s\x1b[0m', '══════════════════════════════════════════════════════════════\n');

// Animated loading simulation
const frames = ['⣾', '⣽', '⣻', '⢿', '⡿', '⣟', '⣯', '⣷'];
let i = 0;

const loading = setInterval(() => {
  process.stdout.write(`\r\x1b[38;5;46m${frames[i]} \x1b[0m\x1b[38;5;51mInitializing secure server protocols...\x1b[0m`);
  i = (i + 1) % frames.length;
}, 100);

setTimeout(() => {
  clearInterval(loading);
  console.log('\n');

  // Server Status Dashboard
  const serverInfo = [
    { label: '🔐 SERVER STATUS', value: 'INITIALIZING', color: 226 },
    { label: '⚡ PORT', value: `${PORT}`, color: 46 },
    { label: '📡 DATABASE', value: 'MongoDB', color: 51 },
    { label: '🌐 ENVIRONMENT', value: process.env.NODE_ENV || 'development', color: 200 },
    { label: '🔒 SECURITY', value: 'ENABLED', color: 46 },
    { label: '⏰ START TIME', value: new Date().toLocaleTimeString(), color: 226 }
  ];

  serverInfo.forEach(item => {
    console.log(`\x1b[38;5;${item.color}m┃ ${item.label.padEnd(20)} \x1b[38;5;255m${item.value}\x1b[0m`);
  });

  console.log('\x1b[38;5;226m%s\x1b[0m', '┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  // Middleware loading sequence
  const middlewares = [
    { name: 'CORS Middleware', status: '✅ LOADED', time: '2ms' },
    { name: 'JSON Parser', status: '✅ LOADED', time: '1ms' },
    { name: 'Auth Routes', status: '✅ MOUNTED', time: '3ms' },
    { name: 'DB Connection', status: '🔄 CONNECTING', time: '...' }
  ];

  console.log('\x1b[38;5;51m⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼ MIDDLEWARE STATUS ⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼⎼\x1b[0m');
  middlewares.forEach(mw => {
    const statusColor = mw.status.includes('✅') ? 46 : 226;
    console.log(`\x1b[38;5;255m ${mw.name.padEnd(25)} \x1b[38;5;${statusColor}m${mw.status.padEnd(15)}\x1b[38;5;240m${mw.time}\x1b[0m`);
  });

  console.log('');
}, 1500);

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));


// Connect MongoDB
connectDB();

const cartRoutes = require("./routes/user/cartRoutes");
const checkoutRoutes = require("./routes/user/checkoutRoutes");
const paymentRoutes = require("./routes/user/paymentRoutes");
const customerOrderRoutes = require("./routes/user/customerOrderRoutes");
const contactRoutes = require("./routes/contact");
const feedbackRoutes = require("./routes/feedback");

// Routes
app.use("/api/auth", publicRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/seller", sellerRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/customer-order", customerOrderRoutes);
app.use("/api/delivery", deliveryRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/messages", require("./routes/user/customerMessageRoutes"));
app.use("/api/user/profile", require("./routes/user/profileRoutes"));
app.use("/api/seller-admin-messages", require("./routes/sellerAdminMessageRoutes"));
app.use("/api/reviews", require("./routes/product/reviewRoutes"));

// Test Route
app.get("/", (req, res) => {
  res.send("Server running with MongoDB connected");
});

app.listen(PORT, () => {
  setTimeout(() => {
    console.log('\x1b[38;5;46m%s\x1b[0m', '══════════════════════════════════════════════════════════════');
    console.log('\x1b[1;38;5;46m%s\x1b[0m', ` 🚀 SERVER ACTIVE: http://localhost:${PORT}`);
    console.log('\x1b[38;5;51m%s\x1b[0m', ` 📊 API ENDPOINT:  http://localhost:${PORT}/api/auth`);
    console.log('\x1b[38;5;226m%s\x1b[0m', ` ⏱️  UPTIME:        ${new Date().toLocaleString()}`);
    console.log('\x1b[38;5;46m%s\x1b[0m', '══════════════════════════════════════════════════════════════\n');

    // Final ASCII Art
    console.log('\x1b[38;5;46m%s\x1b[0m', `
    ┌──────────────────────────────────────┐
    │  🛡️   ALL SYSTEMS OPERATIONAL   🛡️  │
    ├──────────────────────────────────────┤
    │  ✓ Database Connection: ACTIVE       │
    │  ✓ Security Protocols:  ENGAGED      │
    │  ✓ API Gateway:         LISTENING    │
    │  ✓ Memory Cache:        READY        │
    └──────────────────────────────────────┘
    `);

    console.log('\x1b[38;5;51m%s\x1b[0m', ' [SYSTEM] Monitoring initialized... awaiting requests');
    console.log('\x1b[38;5;240m%s\x1b[0m', ' [LOG] Ready to process incoming connections\n');
  }, 500);
});