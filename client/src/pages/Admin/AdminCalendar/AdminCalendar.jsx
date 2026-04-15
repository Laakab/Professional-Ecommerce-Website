import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    ChevronRight,
    Calendar as CalendarIcon,
    Clock,
    MapPin,
    MoreVertical,
    Plus,
    Filter,
    AlertCircle,
    Loader2
} from 'lucide-react';

const AdminCalendar = () => {
    const navigate = useNavigate();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [events, setEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchEvents = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('/api/admin/events');
            if (response.ok) {
                const data = await response.json();
                // Map API events to calendar format
                const formattedEvents = data.map(event => ({
                    id: event._id,
                    title: event.title,
                    date: new Date(event.startDate),
                    endDate: new Date(event.endDate),
                    type: event.type || 'Campaign',
                    status: event.status,
                    time: new Date(event.startDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    description: event.description,
                    image: event.image
                }));
                setEvents(formattedEvents);
            }
        } catch (error) {
            console.error('Failed to fetch admin events:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const goToToday = () => {
        const today = new Date();
        setCurrentDate(today);
        setSelectedDate(today);
    };

    const isSameDay = (d1, d2) => {
        return d1.getDate() === d2.getDate() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getFullYear() === d2.getFullYear();
    };

    const getEventsForDay = (day) => {
        const dateToCheck = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        return events.filter(e => {
            const startDate = new Date(e.date.getFullYear(), e.date.getMonth(), e.date.getDate());
            const endDate = new Date(e.endDate.getFullYear(), e.endDate.getMonth(), e.endDate.getDate());
            return dateToCheck >= startDate && dateToCheck <= endDate;
        });
    };

    const getEventStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'ongoing': return 'bg-green-100 text-green-700 border-green-200';
            case 'upcoming': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'completed': return 'bg-gray-100 text-gray-700 border-gray-200';
            case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
        }
    };

    const renderCalendarDays = () => {
        const days = [];

        // Previous month filler days
        for (let i = 0; i < firstDayOfMonth; i++) {
            days.push(
                <div key={`prev-${i}`} className="h-32 bg-gray-50/30 border border-gray-100/50 p-2 text-gray-300 pointer-events-none">
                </div>
            );
        }

        // Current month days
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const isToday = isSameDay(date, new Date());
            const isSelected = isSameDay(date, selectedDate);
            const dayEvents = getEventsForDay(day);

            days.push(
                <motion.div
                    key={day}
                    layoutId={`day-${day}`}
                    onClick={() => setSelectedDate(date)}
                    whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                    className={`h-32 border border-gray-100 p-2 cursor-pointer transition-colors relative group
            ${isSelected ? 'bg-indigo-50/50 outline outline-2 outline-indigo-500 z-10' : 'bg-white'}
            ${isToday ? 'bg-indigo-50/20' : ''}
          `}
                >
                    <div className="flex justify-between items-start">
                        <span className={`
              w-7 h-7 flex items-center justify-center rounded-full text-sm font-semibold mb-2
              ${isToday ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'text-gray-700'}
              ${isSelected && !isToday ? 'bg-indigo-100 text-indigo-700' : ''}
            `}>
                            {day}
                        </span>
                        {dayEvents.length > 0 && (
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                        )}
                    </div>

                    <div className="space-y-1 overflow-hidden max-h-[70px]">
                        {dayEvents.map((event, idx) => (
                            <motion.div
                                key={`${event.id}-${day}`}
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className={`text-[10px] px-1.5 py-0.5 rounded border truncate font-bold uppercase tracking-tighter ${getEventStatusColor(event.status)}`}
                            >
                                {event.title}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            );
        }

        return days;
    };

    return (
        <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)]">
            {/* Main Calendar Section */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden flex flex-col"
            >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-4">
                        <div>
                            <h2 className="text-2xl font-black text-gray-800 tracking-tight">
                                {monthNames[currentDate.getMonth()]} <span className="text-indigo-600">{currentDate.getFullYear()}</span>
                            </h2>
                            <p className="text-gray-500 text-sm font-medium mt-1">Global platform events and campaign schedule</p>
                        </div>
                        <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
                        <button
                            onClick={goToToday}
                            className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-bold rounded-xl transition-colors border border-gray-200"
                        >
                            Today
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={prevMonth}
                            className="p-2 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-200 text-gray-600"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextMonth}
                            className="p-2 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-200 text-gray-600"
                        >
                            <ChevronRight size={24} />
                        </button>
                        <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
                        <button
                            onClick={() => navigate('/admin-dashboard/add-event')}
                            className="p-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-600/20 transition-all active:scale-95 flex items-center gap-2"
                        >
                            <Plus size={18} />
                            <span className="text-sm font-bold">New Event</span>
                        </button>
                    </div>
                </div>

                {/* Calendar Grid Header */}
                <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/50">
                    {daysOfWeek.map(day => (
                        <div key={day} className="py-3 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                            {day}
                        </div>
                    ))}
                </div>

                {/* Scrollable Calendar Grid */}
                <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                    {isLoading && (
                        <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px] z-20 flex items-center justify-center">
                            <div className="flex flex-col items-center gap-3">
                                <Loader2 size={40} className="text-indigo-600 animate-spin" />
                                <span className="text-indigo-600 font-bold uppercase tracking-widest text-xs">Loading Events...</span>
                            </div>
                        </div>
                    )}
                    <div className="grid grid-cols-7 grid-rows-5 min-h-full">
                        {renderCalendarDays()}
                    </div>
                </div>
            </motion.div>

            {/* Side Panel */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full lg:w-80 flex flex-col gap-6"
            >
                {/* Selected Date Details */}
                <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-6 overflow-y-auto custom-scrollbar flex-1">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-800 text-lg">Daily View</h3>
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold uppercase tracking-wide">
                            {selectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                    </div>

                    <div className="space-y-4">
                        {getEventsForDay(selectedDate.getDate()).length > 0 ? (
                            getEventsForDay(selectedDate.getDate()).map(event => (
                                <div
                                    key={`${event.id}-detail`}
                                    onClick={() => navigate(`/admin-dashboard/add-event/${event.id}`)}
                                    className="p-4 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-md transition-all group cursor-pointer"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${getEventStatusColor(event.status)}`}>
                                            {event.status}
                                        </span>
                                        <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreVertical size={16} />
                                        </button>
                                    </div>
                                    <h4 className="font-bold text-gray-800 mb-1 line-clamp-2">{event.title}</h4>
                                    <div className="flex flex-col gap-1.5 mt-2">
                                        <div className="flex items-center text-[10px] text-gray-500 gap-1.5 font-bold uppercase">
                                            <Clock size={12} className="text-indigo-500" />
                                            {event.time}
                                        </div>
                                        <div className="mt-2 text-xs text-gray-600 line-clamp-3">
                                            {event.description || 'No description provided.'}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-10">
                                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                                    <CalendarIcon className="text-gray-300" size={32} />
                                </div>
                                <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">No global events scheduled</p>
                                <button
                                    onClick={() => navigate('/admin-dashboard/add-event')}
                                    className="mt-4 px-4 py-2 bg-indigo-50 text-indigo-600 text-xs font-black rounded-lg hover:bg-indigo-100 transition-colors uppercase tracking-widest"
                                >
                                    + Create Campaign
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Stats or Upcoming */}
                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-xl shadow-indigo-600/30 p-6 text-white relative overflow-hidden flex-shrink-0">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full blur-xl -ml-8 -mb-8"></div>

                    <div className="relative z-10">
                        <h3 className="font-bold text-lg mb-1">Active Campaigns</h3>
                        <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest mb-6 opacity-80">
                            {events.filter(e => e.status === 'ongoing').length} ongoing this week
                        </p>

                        <div className="space-y-3">
                            {events.filter(e => e.status === 'ongoing').slice(0, 3).map(event => (
                                <div
                                    key={`${event.id}-active`}
                                    onClick={() => navigate(`/admin-dashboard/add-event/${event.id}`)}
                                    className="flex items-center gap-3 bg-white/10 p-2.5 rounded-xl backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer border border-white/5"
                                >
                                    <div className="w-10 h-10 bg-white rounded-lg flex flex-col items-center justify-center text-gray-800 flex-shrink-0 shadow-lg">
                                        <span className="text-[8px] font-black uppercase leading-none text-indigo-600">{monthNames[event.date.getMonth()].substring(0, 3)}</span>
                                        <span className="text-sm font-black leading-none">{event.date.getDate()}</span>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-bold text-xs truncate uppercase tracking-tight">{event.title}</p>
                                        <p className="text-[10px] text-indigo-100 font-medium">{event.time}</p>
                                    </div>
                                </div>
                            ))}
                            {events.filter(e => e.status === 'ongoing').length === 0 && (
                                <div className="text-center py-4 bg-white/10 rounded-xl border border-dashed border-white/20">
                                    <p className="text-xs font-bold uppercase tracking-tight opacity-60">No active campaigns</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminCalendar;
