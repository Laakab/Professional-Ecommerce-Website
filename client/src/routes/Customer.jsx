import React from 'react';
import { Route } from 'react-router-dom';
import ProtectedRoute from '../components/route/ProtectedRoute.jsx';

import AddToCart from '../pages/AddToCart/AddToCart.jsx';
import CheckOut from '../pages/CheckOut/CheckOut.jsx';
import Payment from '../pages/Payment/Payment.jsx';
import Success from '../pages/Success/Success.jsx';
import ViewProduct from '../pages/ViewProduct/ViewProduct.jsx';
import CustomerProfile from '../pages/CustomerProfile/CustomerProfile.jsx';
import CustomerOrder from '../pages/CustomerOrder/CustomerOrder.jsx';

const CustomerRoutes = () => (
    <Route element={<ProtectedRoute allowedRoles={['customer']} />}>
        <Route path="/cart" element={<AddToCart />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/payment/:checkoutId" element={<Payment />} />
        <Route path="/success/:orderId" element={<Success />} />
        <Route path="/view-product/:id" element={<ViewProduct />} />
        <Route path="/profile" element={<CustomerProfile />} />
        <Route path="/orders" element={<CustomerOrder />} />
    </Route>
);

export default CustomerRoutes;
