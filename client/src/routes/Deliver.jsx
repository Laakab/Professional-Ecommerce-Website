import React from 'react';
import { Route } from 'react-router-dom';
import ProtectedRoute from '../components/route/ProtectedRoute.jsx';

// Deliver Components
import DeliverDashboard from '../pages/DeliverDashboard/DeliverDashboard.jsx';
import DeliverHome from '../pages/DeliverDashboard/DeliverHome/DeliverHome.jsx';
import AssignedDeliveries from '../pages/DeliverDashboard/AssignedDeliveries/AssignedDeliveries.jsx';
import DeliveryHistory from '../pages/DeliverDashboard/DeliveryHistory/DeliveryHistory.jsx';
import PerformanceMetrics from '../pages/DeliverDashboard/PerformanceMetrics/PerformanceMetrics.jsx';
import RoutePlanning from '../pages/DeliverDashboard/RoutePlanning/RoutePlanning.jsx';
import Earnings from '../pages/DeliverDashboard/Earnings/Earnings.jsx';
import DeliverProfile from '../pages/DeliverDashboard/DeliverProfile/DeliverProfile.jsx';
import SettingDeliverDashboard from '../pages/DeliverDashboard/SettingDeliverDashboard/SettingDeliverDashboard.jsx';
import EditDeliverProfile from '../pages/DeliverDashboard/EditDeliverProfile/EditDeliverProfile.jsx';

const DeliverRoutes = () => (
    <Route element={<ProtectedRoute allowedRoles={['delivery']} />}>
        <Route path="/deliver-dashboard" element={<DeliverDashboard />}>
            <Route index element={<DeliverHome />} />
            <Route path="assigned" element={<AssignedDeliveries />} />
            <Route path="history" element={<DeliveryHistory />} />
            <Route path="performance" element={<PerformanceMetrics />} />
            <Route path="route-planning" element={<RoutePlanning />} />
            <Route path="earnings" element={<Earnings />} />
            <Route path="profile" element={<DeliverProfile />} />
            <Route path="edit-profile" element={<EditDeliverProfile />} />
            <Route path="settings" element={<SettingDeliverDashboard />} />
        </Route>
    </Route>
);

export default DeliverRoutes;
