import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import {
  CheckCircle,
  Package,
  Truck,
  MapPin,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  CreditCard,
  Download,
  ShoppingBag,
  Home,
  Shield,
  RefreshCw,
  Printer,
  Share2,
  MessageCircle,
  TrendingUp,
  Star,
  Heart,
  ChevronRight,
  PhoneCall
} from 'lucide-react';

const Success = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/customer-order/${orderId}`);
        const data = await response.json();
        if (data.success) {
          setOrder(data.order);
        } else {
          console.error("Order not found");
        }
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadInvoice = () => {
    alert("Invoice download feature would trigger here.");
    setIsDownloading(true);

    try {
      // Create HTML for XLS
      const tableHeader = `
        <table border="1">
          <thead>
            <tr style="background-color: #f3f4f6;">
              <th colspan="4" style="font-size: 18px; padding: 10px;">ORDER INVOICE: ${order.orderId}</th>
            </tr>
            <tr>
              <th colspan="2" style="text-align: left;">Customer: ${order.shippingInfo.fullName}</th>
              <th colspan="2" style="text-align: right;">Date: ${new Date().toLocaleDateString()}</th>
            </tr>
            <tr style="background-color: #ef4444; color: white;">
              <th>Product Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
      `;

      const tableBody = order.items.map(item => `
        <tr>
          <td>${item.name}</td>
          <td>$${item.price.toFixed(2)}</td>
          <td>${item.quantity}</td>
          <td>$${(item.price * item.quantity).toFixed(2)}</td>
        </tr>
      `).join('');

      const tableFooter = `
          </tbody>
          <tfoot>
            <tr><td colspan="4"></td></tr>
            <tr>
              <td colspan="3" style="text-align: right; font-weight: bold;">Subtotal:</td>
              <td>$${order.totals.subtotal.toFixed(2)}</td>
            </tr>
            <tr>
              <td colspan="3" style="text-align: right; font-weight: bold;">Discount:</td>
              <td>-$${order.totals.discount.toFixed(2)}</td>
            </tr>
            <tr>
              <td colspan="3" style="text-align: right; font-weight: bold;">Delivery:</td>
              <td>$${order.totals.deliveryCost.toFixed(2)}</td>
            </tr>
            <tr>
              <td colspan="3" style="text-align: right; font-weight: bold;">Tax:</td>
              <td>$${order.totals.tax.toFixed(2)}</td>
            </tr>
            <tr style="background-color: #3b82f6; color: white;">
              <td colspan="3" style="text-align: right; font-weight: bold; font-size: 16px;">GRAND TOTAL:</td>
              <td style="font-weight: bold; font-size: 16px;">$${order.totals.total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      `;

      const fullHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
          <head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Invoice</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head>
          <body>${tableHeader}${tableBody}${tableFooter}</body>
        </html>
      `;

      // Create Blob and Download
      const blob = new Blob([fullHtml], { type: 'application/vnd.ms-excel' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice_${order.orderId}.xls`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (error) {
      console.error("Error generating XLS:", error);
    } finally {
      setTimeout(() => setIsDownloading(false), 800);
    }
  };

  const renderStars = (rating = 5) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(<Star key={i} className={`w-4 h-4 ${i <= rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} />);
    }
    return stars;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-blue-600 text-white rounded-lg">Go Home</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Styles for Printing */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: block !important; }
          body { background: white; }
          .max-w-7xl { width: 100% !important; max-width: none !important; margin: 0 !important; }
          .bg-white { border: none !important; box-shadow: none !important; }
          .rounded-2xl { border-radius: 0 !important; }
          .print-container { padding: 20px !important; }
        }
        .print-only { display: none; }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 print-container">
        {/* Success Header */}
        <div className="text-center mb-12 no-print">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Order Successful!</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Thank you for your purchase! Your order has been confirmed and is being processed.
          </p>
          <div className="mt-4 px-4 py-2 bg-green-100 text-green-800 rounded-full inline-flex items-center">
            <Shield className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Order ID: {order.orderId}</span>
          </div>
        </div>

        {/* Print Only Header */}
        <div className="print-only mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Receipt</h2>
          <p className="text-gray-600">Generated on {new Date().toLocaleString()}</p>
          <hr className="my-4 border-gray-300" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Order Details */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <Package className="w-6 h-6 mr-2 text-blue-600" /> Order Details
                </h2>
                <span className="text-sm text-gray-500">Items: {order.items.length}</span>
              </div>
              <div className="divide-y divide-gray-100">
                {order.items.map((item, idx) => (
                  <div key={idx} className="p-6 flex flex-col sm:flex-row gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover no-print" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping & Payment Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" /> Shipping Info
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="font-bold text-gray-900">{order.shippingInfo.fullName}</p>
                  <p>{order.shippingInfo.address}</p>
                  <p>{order.shippingInfo.city}, {order.shippingInfo.zipCode}</p>
                  <p>{order.shippingInfo.country}</p>
                  <p className="pt-2 flex items-center"><Phone className="w-4 h-4 mr-1" /> {order.shippingInfo.phone}</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2 text-blue-600" /> Payment Info
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Method: <span className="uppercase font-bold text-gray-900">{order.paymentInfo.method}</span></p>
                  <p>Status: <span className="text-green-600 font-bold uppercase">{order.paymentInfo.status}</span></p>
                  <p className="text-xs break-all">ID: {order.paymentInfo.transactionId}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Financial Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${order.totals.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-${order.totals.discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>${order.totals.deliveryCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>${order.totals.tax.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-gray-200 flex justify-between items-end">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-blue-600">${order.totals.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3 no-print">
                <button onClick={handlePrint} className="w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center font-semibold">
                  <Printer className="w-5 h-5 mr-2" /> Print Receipt
                </button>
                <button onClick={handleDownloadInvoice} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center font-semibold">
                  <Download className="w-5 h-5 mr-2" /> Download Invoice
                </button>
                <button onClick={() => navigate('/')} className="w-full py-3 bg-gray-900 text-white rounded-lg hover:bg-black flex items-center justify-center font-semibold">
                  <ShoppingBag className="w-5 h-5 mr-2" /> Continue Shopping
                </button>
              </div>
            </div>

            {/* Support Box */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 no-print">
              <MessageCircle className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">Our support team is available 24/7 if you have questions about your order.</p>
              <button className="flex items-center text-blue-600 font-bold hover:underline">
                Contact Support <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ArrowRight = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
);

export default Success;