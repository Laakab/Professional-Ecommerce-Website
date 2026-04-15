import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Save, User, Phone, MapPin, Truck, FileText, Calendar,
    CreditCard, Camera, ChevronRight, AlertCircle, CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EditDeliverProfile = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        profilePhoto: '',
        cnic: '',
        gender: '',
        dateOfBirth: '',
        bloodGroup: '',
        country: '',
        city: '',
        address: '',
        deliveryZone: '',
        preferredArea: '',
        vehicleType: 'bike',
        vehicleRegNumber: '',
        drivingLicense: '',
        licenseExpiry: '',
        vehicleOwnership: ''
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                if (!user) {
                    setLoading(false);
                    return;
                }
                const response = await fetch(`/api/delivery/profile?deliveryBoyId=${user._id}`);
                const data = await response.json();

                if (response.ok) {
                    setFormData(prev => ({
                        ...prev,
                        ...data,
                        // Ensure defaults if fields are missing
                        vehicleType: data.vehicleType || 'bike'
                    }));
                }
            } catch (err) {
                console.error("Error loading profile:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const [profileImageFile, setProfileImageFile] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImageFile(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        setSuccess('');

        try {
            const user = JSON.parse(localStorage.getItem('user'));

            const submitData = new FormData();

            // Append deliveryBoyId manually
            submitData.append('deliveryBoyId', user._id);

            // Append file if selected
            if (profileImageFile) {
                submitData.append('profilePhoto', profileImageFile);
            }

            // Append all other fields from formData
            Object.keys(formData).forEach(key => {
                // Skip profilePhoto as it's handled separately (either file or existing string)
                // If checking for string (existing url), we might want to keep it if no new file
                if (key === 'profilePhoto') {
                    // Only append existing URL if no new file is selected, to handle "remove photo" or "keep existing" scenarios if supported
                    // For now, if no file, we assume we keep existing. But if we send text for 'profilePhoto', multer might ignore it or controller needs to handle it.
                    // Controller logic: if req.file exists, it overwrites. If not, it uses req.body.profilePhoto
                    if (!profileImageFile && formData[key]) {
                        submitData.append(key, formData[key]);
                    }
                } else {
                    // Append other fields if they have values
                    if (formData[key] !== null && formData[key] !== undefined) {
                        submitData.append(key, formData[key]);
                    }
                }
            });

            const response = await fetch('/api/delivery/update-profile', {
                method: 'POST',
                body: submitData
            });

            // Check if response is JSON
            const contentType = response.headers.get("content-type");
            let data;
            if (contentType && contentType.indexOf("application/json") !== -1) {
                data = await response.json();
            } else {
                // If not JSON, probably an error page (500/404)
                const text = await response.text();
                throw new Error(text || "Server error");
            }

            if (response.ok) {
                setSuccess('Profile updated successfully!');
                setTimeout(() => navigate('/deliver-dashboard/profile'), 1500);
            } else {
                setError(data.message || 'Failed to update profile');
            }
        } catch (err) {
            setError('An error occurred while updating profile.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading profile data...</div>;

    const inputClasses = "w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all outline-none";
    const labelClasses = "flex items-center gap-2 text-sm font-bold text-gray-700 mb-2";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6"
        >
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Edit Profile</h1>
                    <p className="text-gray-500">Update your delivery profile information</p>
                </div>
                <button
                    type="button"
                    onClick={() => navigate('/deliver-dashboard/profile')}
                    className="text-gray-500 hover:text-gray-700 font-medium"
                >
                    Cancel
                </button>
            </div>

            {error && (
                <div className="p-4 bg-red-50 text-red-700 rounded-xl flex items-center gap-2">
                    <AlertCircle size={20} />
                    {error}
                </div>
            )}

            {success && (
                <div className="p-4 bg-green-50 text-green-700 rounded-xl flex items-center gap-2">
                    <CheckCircle size={20} />
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <User className="text-blue-600" size={20} />
                        Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className={labelClasses}>Full Name</label>
                            <input
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="Enter full name"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Profile Photo</label>
                            <div className="flex items-center gap-4">
                                {formData.profilePhoto && typeof formData.profilePhoto === 'string' && (
                                    <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200">
                                        <img
                                            src={formData.profilePhoto}
                                            alt="Current Profile"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                )}
                                <input
                                    type="file"
                                    name="profilePhoto"
                                    onChange={handleFileChange}
                                    className="w-full p-2 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                    accept="image/*"
                                />
                            </div>
                        </div>
                        <div>
                            <label className={labelClasses}>Email (Read-only)</label>
                            <input
                                name="email"
                                value={formData.email}
                                disabled
                                className={`${inputClasses} opacity-60 cursor-not-allowed`}
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Phone Number</label>
                            <input
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="Enter phone number"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>CNIC / ID</label>
                            <input
                                name="cnic"
                                value={formData.cnic}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="Government ID confirmation"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Date of Birth</label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={formData.dateOfBirth ? new Date(formData.dateOfBirth).toISOString().split('T')[0] : ''}
                                onChange={handleChange}
                                className={inputClasses}
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClasses}>Blood Group</label>
                            <input
                                name="bloodGroup"
                                value={formData.bloodGroup}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="e.g. O+"
                            />
                        </div>
                    </div>
                </div>

                {/* Address */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <MapPin className="text-green-600" size={20} />
                        Address & Location
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className={labelClasses}>Full Address</label>
                            <input
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="Street address"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>City</label>
                            <input
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="City"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Country</label>
                            <input
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="Country"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Delivery Zone</label>
                            <input
                                name="deliveryZone"
                                value={formData.deliveryZone}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="Primary operational zone"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Preferred Area</label>
                            <input
                                name="preferredArea"
                                value={formData.preferredArea}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="Secondary or preferred area"
                            />
                        </div>
                    </div>
                </div>

                {/* Vehicle */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Truck className="text-orange-600" size={20} />
                        Vehicle Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className={labelClasses}>Vehicle Type</label>
                            <select
                                name="vehicleType"
                                value={formData.vehicleType}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                <option value="bike">Motorcycle (Bike)</option>
                                <option value="car">Car</option>
                                <option value="van">Van / Truck</option>
                                <option value="cyclist">Bicycle</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClasses}>Registration Number</label>
                            <input
                                name="vehicleRegNumber"
                                value={formData.vehicleRegNumber}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="License Plate No."
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Driving License</label>
                            <input
                                name="drivingLicense"
                                value={formData.drivingLicense}
                                onChange={handleChange}
                                className={inputClasses}
                                placeholder="License Number"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>License Expiry</label>
                            <input
                                type="date"
                                name="licenseExpiry"
                                value={formData.licenseExpiry ? new Date(formData.licenseExpiry).toISOString().split('T')[0] : ''}
                                onChange={handleChange}
                                className={inputClasses}
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Vehicle Ownership</label>
                            <select
                                name="vehicleOwnership"
                                value={formData.vehicleOwnership}
                                onChange={handleChange}
                                className={inputClasses}
                            >
                                <option value="">Select Ownership</option>
                                <option value="Private/Personal">Private / Personal</option>
                                <option value="Company Provided">Company Provided</option>
                                <option value="Rented">Rented</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {saving ? (
                            <span>Saving...</span>
                        ) : (
                            <>
                                <Save size={20} />
                                Save Changes
                            </>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/deliver-dashboard/profile')}
                        className="px-8 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default EditDeliverProfile;
