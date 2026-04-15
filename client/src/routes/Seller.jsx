import React from 'react';
import { Route } from 'react-router-dom';
import ProtectedRoute from '../components/route/ProtectedRoute.jsx';

// Store Components
import StoreDashboard from '../pages/StoreDashboard/StoreDashboard.jsx';
import StoreHome from '../pages/StoreDashboard/StoreHome/StoreHome.jsx';
import AddProduct from '../pages/StoreDashboard/StoreAddProduct/StoreAddProduct.jsx';
import ProductTable from '../pages/StoreDashboard/StoreProductTable/StoreProductTable.jsx';
import AddEvent1 from '../pages/StoreDashboard/StoreAddEvent/StoreAddEvent.jsx';
import EventTable1 from '../pages/StoreDashboard/StoreEventTable/StoreEventTable.jsx';
import AddOffer1 from '../pages/StoreDashboard/StoreAddOffer/StoreAddOffer.jsx';
import OfferTable1 from '../pages/StoreDashboard/StoreOfferTable/StoreOfferTable.jsx';
import StoreAddAds from '../pages/StoreDashboard/StoreAdd_Ads/StoreAds.jsx';
import AdsTable1 from '../pages/StoreDashboard/StoreAdsTable/StoreAdsTable.jsx';
import CustomizedStore from '../pages/StoreDashboard/StoreCustomizedStore/StoreCustomizedStore.jsx';
import Store from '../pages/StoreDashboard/store/store.jsx';
import SellerProfile from '../pages/StoreDashboard/StoreSellerProfile/StoreSellerProfile.jsx';
import SettingStoreDashboard from '../pages/StoreDashboard/StoreSettingStoreDashboard/StoreSettingStoreDashboard.jsx';
import EditProfile from '../pages/StoreDashboard/EditStoreSellerProfile/EditStoreSellerProfile.jsx';
import StoreOrder from '../pages/StoreDashboard/StoreOrder/StoreOrder.jsx';
import StoreCalendar from '../pages/StoreDashboard/StoreCalendar/StoreCalendar.jsx';
import StoreMessages from '../pages/StoreDashboard/StoreMessages/StoreMessages.jsx';
import CustomerReviewsProduct from '../pages/StoreDashboard/CustomerReviewsProduct/CustomerReviewsProduct.jsx';

const SellerRoutes = () => (
    <Route element={<ProtectedRoute allowedRoles={['seller']} />}>
        <Route path="/store-dashboard" element={<StoreDashboard />}>
            <Route index element={<StoreHome />} />
            <Route path="calendar" element={<StoreCalendar />} />
            <Route path="messages" element={<StoreMessages />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="add-product/:id" element={<AddProduct />} />
            <Route path="product-table" element={<ProductTable />} />
            <Route path="add-event" element={<AddEvent1 />} />
            <Route path="add-event/:id" element={<AddEvent1 />} />
            <Route path="event-table" element={<EventTable1 />} />
            <Route path="add-offer" element={<AddOffer1 />} />
            <Route path="add-offer/:id" element={<AddOffer1 />} />
            <Route path="offer-table" element={<OfferTable1 />} />
            <Route path="add-ads" element={<StoreAddAds />} />
            <Route path="add-ads/:id" element={<StoreAddAds />} />
            <Route path="ads-table" element={<AdsTable1 />} />
            <Route path="customize" element={<CustomizedStore />} />
            <Route path="visit" element={<Store />} />
            <Route path="profile" element={<SellerProfile />} />
            <Route path="edit-profile" element={<EditProfile />} />
            <Route path="orders" element={<StoreOrder />} />
            <Route path="settings" element={<SettingStoreDashboard />} />
            <Route path="product-reviews" element={<CustomerReviewsProduct />} />
        </Route>
    </Route>
);

export default SellerRoutes;
