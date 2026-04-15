import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Camera,
    Save,
    Shield,
    Clock,
    Edit2
} from 'lucide-react';

const CustomerProfile = () => {
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || {});
    const [isEditing, setIsEditing] = useState(false);

    // Mock state for profile fields that might not be in basic auth user object
    const [profileData, setProfileData] = useState({
        name: user.fullName || user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        city: user.city || '',
        zip: user.zip || '',
        avatar: user.profileImage || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop'
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        const fetchProfile = async () => {
            if (user._id) {
                try {
                    const res = await fetch(`/api/user/profile/${user._id}`);
                    if (res.ok) {
                        const data = await res.json();
                        setProfileData({
                            name: data.fullName || '',
                            email: data.email || '',
                            phone: data.phone || '',
                            address: data.address || '',
                            city: data.city || '',
                            zip: data.zip || '',
                            avatar: data.profileImage || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop'
                        });
                        // Update local storage if needed to keep sync
                        const localUser = JSON.parse(localStorage.getItem('user'));
                        if (localUser) {
                            localStorage.setItem('user', JSON.stringify({ ...localUser, ...data }));
                        }
                    }
                } catch (error) {
                    console.error("Error fetching profile:", error);
                }
            }
        };
        fetchProfile();
    }, [user._id]);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileData(prev => ({ ...prev, avatar: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        try {
            const formData = new FormData();
            formData.append('fullName', profileData.name);
            formData.append('phone', profileData.phone);
            formData.append('address', profileData.address);
            formData.append('city', profileData.city);
            formData.append('zip', profileData.zip);

            if (selectedFile) {
                formData.append('profileImage', selectedFile);
            }

            const response = await fetch(`/api/user/profile/${user._id}`, {
                method: 'PUT',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    const updatedUser = { ...user, ...data.user, fullName: data.user.fullName }; // Ensure structure
                    localStorage.setItem('user', JSON.stringify(updatedUser));
                    setUser(updatedUser);
                    setIsEditing(false);
                    alert("Profile updated successfully!");
                }
            } else {
                alert("Failed to update profile.");
            }
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("An error occurred.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Header Banner */}
                    <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600 relative">
                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    <div className="relative px-8 pb-8">
                        {/* Profile Image & Basic Info */}
                        <div className="flex flex-col sm:flex-row items-end -mt-16 sm:-mt-20 mb-8 gap-6">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="relative group"
                            >
                                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
                                    <img
                                        src={profileData.avatar}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageChange}
                                    className="hidden"
                                    accept="image/*"
                                />
                                <button
                                    onClick={() => isEditing && fileInputRef.current?.click()}
                                    className={`absolute bottom-2 right-2 p-2 rounded-full shadow-lg transition-colors ${isEditing
                                            ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                                            : 'bg-gray-400 text-white cursor-not-allowed'
                                        }`}
                                >
                                    <Camera className="w-4 h-4" />
                                </button>
                            </motion.div>

                            <div className="flex-1 mb-2 text-center sm:text-left">
                                <h1 className="text-3xl font-bold text-gray-900">{profileData.name || 'User Name'}</h1>
                                <p className="text-gray-500 font-medium flex items-center justify-center sm:justify-start gap-2 mt-1">
                                    <Shield className="w-4 h-4 text-blue-500" />
                                    {user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Customer'} Account
                                </p>
                            </div>

                            <div className="mb-2">
                                <button
                                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                                    className={`px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all ${isEditing
                                        ? 'bg-green-600 text-white hover:bg-green-700 shadow-green-200'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                                        } shadow-sm`}
                                >
                                    {isEditing ? (
                                        <>
                                            <Save className="w-4 h-4" /> Save Changes
                                        </>
                                    ) : (
                                        <>
                                            <Edit2 className="w-4 h-4" /> Edit Profile
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Main Content Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left Column - Contact Info */}
                            <div className="lg:col-span-2 space-y-8">
                                <section>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <User className="w-5 h-5 text-blue-600" />
                                        Personal Information
                                    </h2>
                                    <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-500 mb-1">Full Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={profileData.name}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                    className={`w-full px-4 py-2.5 rounded-lg border ${isEditing ? 'border-gray-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-500' : 'border-transparent bg-gray-50'
                                                        } transition-all outline-none`}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
                                                <div className="relative">
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        value={profileData.email}
                                                        onChange={handleChange}
                                                        disabled={true} // Usually email is not editable directly
                                                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-transparent bg-gray-50 text-gray-500 cursor-not-allowed"
                                                    />
                                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-500 mb-1">Phone Number</label>
                                                <div className="relative">
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        value={profileData.phone}
                                                        onChange={handleChange}
                                                        disabled={!isEditing}
                                                        placeholder="+1 234 567 8900"
                                                        className={`w-full pl-10 pr-4 py-2.5 rounded-lg border ${isEditing ? 'border-gray-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-500' : 'border-transparent bg-gray-50'
                                                            } transition-all outline-none`}
                                                    />
                                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-blue-600" />
                                        Address Details
                                    </h2>
                                    <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-6 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="grid grid-cols-1 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-500 mb-1">Street Address</label>
                                                <input
                                                    type="text"
                                                    name="address"
                                                    value={profileData.address}
                                                    onChange={handleChange}
                                                    disabled={!isEditing}
                                                    placeholder="123 Main St, Apt 4B"
                                                    className={`w-full px-4 py-2.5 rounded-lg border ${isEditing ? 'border-gray-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-500' : 'border-transparent bg-gray-50'
                                                        } transition-all outline-none`}
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-6">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-500 mb-1">City</label>
                                                    <input
                                                        type="text"
                                                        name="city"
                                                        value={profileData.city}
                                                        onChange={handleChange}
                                                        disabled={!isEditing}
                                                        placeholder="New York"
                                                        className={`w-full px-4 py-2.5 rounded-lg border ${isEditing ? 'border-gray-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-500' : 'border-transparent bg-gray-50'
                                                            } transition-all outline-none`}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-500 mb-1">Zip Code</label>
                                                    <input
                                                        type="text"
                                                        name="zip"
                                                        value={profileData.zip}
                                                        onChange={handleChange}
                                                        disabled={!isEditing}
                                                        placeholder="10001"
                                                        className={`w-full px-4 py-2.5 rounded-lg border ${isEditing ? 'border-gray-300 focus:ring-2 focus:ring-blue-100 focus:border-blue-500' : 'border-transparent bg-gray-50'
                                                            } transition-all outline-none`}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* Right Column - Account Stats */}
                            <div className="space-y-6">
                                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white shadow-xl">
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                        <Shield className="w-5 h-5 text-emerald-400" />
                                        Account Status
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center py-2 border-b border-gray-700/50">
                                            <span className="text-gray-300">Member Since</span>
                                            <span className="font-mono font-medium">{new Date().getFullYear()}</span>
                                        </div>
                                        <div className="flex justify-between items-center py-2 border-b border-gray-700/50">
                                            <span className="text-gray-300">Status</span>
                                            <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
                                                Active
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center py-2">
                                            <span className="text-gray-300">Last Login</span>
                                            <span className="font-medium flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> Just now
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                                    <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                                    <div className="space-y-3">
                                        <button className="w-full py-2 px-4 rounded-lg bg-blue-50 text-blue-600 font-medium hover:bg-blue-100 transition-colors text-left flex items-center gap-2">
                                            <MapPin className="w-4 h-4" /> Manage Addresses
                                        </button>
                                        <button className="w-full py-2 px-4 rounded-lg bg-gray-50 text-gray-600 font-medium hover:bg-gray-100 transition-colors text-left flex items-center gap-2">
                                            <Shield className="w-4 h-4" /> Privacy Settings
                                        </button>
                                        <button className="w-full py-2 px-4 rounded-lg bg-red-50 text-red-600 font-medium hover:bg-red-100 transition-colors text-left flex items-center gap-2">
                                            Change Password
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerProfile;
