import React from 'react';
import { Route } from 'react-router-dom';
import ProtectedRoute from '../components/route/ProtectedRoute.jsx';

// Admin Components
import AdminDashboard from '../pages/Admin/AdminDashboard.jsx';
import AdminHome from '../pages/Admin/AdminHome.jsx';
import AddCategory from '../pages/Admin/AddCategory/AddCategory.jsx';
import CategoryTable from '../pages/Admin/CategoryTable/CategoryTable.jsx';
import AddEvent from '../pages/Admin/AddEvent/AddEvent.jsx';
import AdminCalendar from '../pages/Admin/AdminCalendar/AdminCalendar.jsx';
import EventTable from '../pages/Admin/EventTable/EventTable.jsx';
import AddOffer from '../pages/Admin/AddOffer/AddOffer.jsx';
import OfferTable from '../pages/Admin/OfferTable/OfferTable.jsx';
import Add_Ads from '../pages/Admin/Add_Ads/Ads.jsx';
import AdsTable from '../pages/Admin/AdsTable/AdsTable.jsx';
import AdminProfile from '../pages/Admin/AdminProfile/AdminProfile.jsx';
import EditAdminProfile from '../pages/Admin/EditAdminProfile/EditAdminProfile.jsx';
import SellerRequest from '../pages/Admin/SellerRequest/SellerRequest.jsx';
import DeliverRequest from '../pages/Admin/DeliverRequest/DeliverRequest.jsx';
import UserManagement from '../pages/Admin/UserManagement/UserManagement.jsx';
import SettingAdminDashboard from '../pages/Admin/SettingAdminDashboard/SettingAdminDashboard.jsx';
import AdminCustomizedStore from '../pages/Admin/CustomizedStore/CustomizedStore.jsx';
import AddBanner from '../pages/Admin/AddBanner/AddBanner.jsx';
import BannerTable from '../pages/Admin/BannerTable/BannerTable.jsx';
import AddCarousel from '../pages/Admin/AddCarousel/AddCarousel.jsx';
import CarouselTable from '../pages/Admin/CarouselTable/CarouselTable.jsx';
import FeedbackTable from '../pages/Admin/FeedbackTable/FeedbackTable.jsx';
import ContactTable from '../pages/Admin/ContactTable/ContactTable.jsx';

const AdminRoutes = () => (
    <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route path="/admin-dashboard" element={<AdminDashboard />}>
            <Route index element={<AdminHome />} />
            <Route path="add-category" element={<AddCategory />} />
            <Route path="add-category/:id" element={<AddCategory />} />
            <Route path="category-table" element={<CategoryTable />} />
            <Route path="add-event" element={<AddEvent />} />
            <Route path="add-event/:id" element={<AddEvent />} />
            <Route path="admin-calendar" element={<AdminCalendar />} />
            <Route path="event-table" element={<EventTable />} />
            <Route path="add-offer" element={<AddOffer />} />
            <Route path="add-offer/:id" element={<AddOffer />} />
            <Route path="offer-table" element={<OfferTable />} />
            <Route path="add-ads" element={<Add_Ads />} />
            <Route path="add-ads/:id" element={<Add_Ads />} />
            <Route path="ads-table" element={<AdsTable />} />
            <Route path="add-banner" element={<AddBanner />} />
            <Route path="add-banner/:id" element={<AddBanner />} />
            <Route path="banner-table" element={<BannerTable />} />
            <Route path="add-carousel" element={<AddCarousel />} />
            <Route path="add-carousel/:id" element={<AddCarousel />} />
            <Route path="carousel-table" element={<CarouselTable />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="edit-profile" element={<EditAdminProfile />} />
            <Route path="seller-requests" element={<SellerRequest />} />
            <Route path="delivery-requests" element={<DeliverRequest />} />
            <Route path="user-management" element={<UserManagement />} />
            <Route path="settings" element={<SettingAdminDashboard />} />
            <Route path="customized-store" element={<AdminCustomizedStore />} />
            <Route path="feedback-table" element={<FeedbackTable />} />
            <Route path="contact-table" element={<ContactTable />} />
        </Route>
    </Route>
);

export default AdminRoutes;
