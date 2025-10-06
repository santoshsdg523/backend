import React, { useState } from 'react';
import { User, Phone, MapPin, Home, Users, Church, Heart, Send, X, Search, Eye, Edit, Trash2, Calendar, Mail, MessageSquare } from 'lucide-react';

export default function RequestListPage() {
  const [currentPage, setCurrentPage] = useState('form');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [requests, setRequests] = useState([
    { 
      id: 'REQ001', 
      phone: '+91 98765 43210', 
      name: 'John Doe', 
      type: 'Prayer Request', 
      assignedTo: 'Pastor Smith', 
      status: 'Pending',
      email: 'john@example.com',
      address: '123 Church Street, Delhi',
      dateSubmitted: '2024-03-15',
      gender: 'Male',
      maritalStatus: 'Married',
      membership: 'Member',
      prayerRequest: 'Please pray for my family\'s health and financial stability during these challenging times.'
    },
    { 
      id: 'REQ002', 
      phone: '+91 98765 43211', 
      name: 'Jane Smith', 
      type: 'Connect Group', 
      assignedTo: 'Leader Johnson', 
      status: 'In Progress',
      email: 'jane@example.com',
      address: '456 Faith Avenue, Mumbai',
      dateSubmitted: '2024-03-16',
      gender: 'Female',
      maritalStatus: 'Single',
      membership: 'Visitor',
      prayerRequest: 'Would love to join a connect group to meet other believers and grow in faith.'
    },
    { 
      id: 'REQ003', 
      phone: '+91 98765 43212', 
      name: 'Bob Wilson', 
      type: 'Home Visit', 
      assignedTo: 'Pastor Brown', 
      status: 'Completed',
      email: 'bob@example.com',
      address: '789 Grace Road, Bangalore',
      dateSubmitted: '2024-03-10',
      gender: 'Male',
      maritalStatus: 'Married',
      membership: 'New',
      prayerRequest: 'Request for home visit to discuss baptism and church membership.'
    }
  ]);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    gender: '',
    maritalStatus: '',
    state: '',
    city: '',
    pinCode: '',
    address: '',
    membership: '',
    connectGroup: '',
    visitType: '',
    leaderVideocall: '',
    prayerRequest: ''
  });

  const [searchValue, setSearchValue] = useState('');
  const [searchType, setSearchType] = useState('');
  const [filteredRequests, setFilteredRequests] = useState(requests);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Your request has been submitted! We will connect with you soon.');
    handleReset();
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phone: '',
      gender: '',
      maritalStatus: '',
      state: '',
      city: '',
      pinCode: '',
      address: '',
      membership: '',
      connectGroup: '',
      visitType: '',
      leaderVideocall: '',
      prayerRequest: ''
    });
  };

  const handleSearch = () => {
    let filtered = requests;
    
    if (searchValue) {
      filtered = filtered.filter(req => 
        req.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        req.phone.includes(searchValue) ||
        req.id.toLowerCase().includes(searchValue.toLowerCase())
      );
    }
    
    if (searchType) {
      filtered = filtered.filter(req => 
        req.type.toLowerCase().includes(searchType.toLowerCase())
      );
    }
    
    setFilteredRequests(filtered);
  };

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
  };

  const handleCloseDetails = () => {
    setSelectedRequest(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-500 bg-opacity-20 text-yellow-300 border-yellow-500';
      case 'In Progress':
        return 'bg-blue-500 bg-opacity-20 text-blue-300 border-blue-500';
      case 'Completed':
        return 'bg-green-500 bg-opacity-20 text-green-300 border-green-500';
      default:
        return 'bg-gray-500 bg-opacity-20 text-gray-300 border-gray-500';
    }
  };

  React.useEffect(() => {
    setFilteredRequests(requests);
  }, [requests]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Navigation */}
      <div className="bg-gray-900 border-b border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentPage('form')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                currentPage === 'form'
                  ? 'bg-yellow-500 text-gray-900'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Send className="inline mr-2" size={16} />
              Connection Form
            </button>
            <button
              onClick={() => setCurrentPage('list')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                currentPage === 'list'
                  ? 'bg-yellow-500 text-gray-900'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Search className="inline mr-2" size={16} />
              View Requests
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-8">
        {currentPage === 'form' ? (
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded-t-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-black opacity-10"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Church className="text-white" size={36} />
                  <div>
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                      Connect With Us
                    </h1>
                    <p className="text-white text-sm md:text-base italic opacity-90">
                      "Come unto me, all ye that labour and are heavy laden" - Matthew 11:28
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-b-3xl p-6 md:p-10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Personal Info */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 shadow-xl border border-gray-600 hover:border-yellow-500 transition-all">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-600">
                    <div className="p-2 bg-yellow-500 bg-opacity-20 rounded-lg">
                      <User className="text-yellow-400" size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Personal Info</h2>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2 flex items-center gap-2">
                        <Phone size={16} />
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-yellow-400 text-sm font-semibold mb-2">
                          Gender <span className="text-red-400">*</span>
                        </label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                          className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                        >
                          <option value="">Select Gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-yellow-400 text-sm font-semibold mb-2">
                          Marital Status
                        </label>
                        <select
                          name="maritalStatus"
                          value={formData.maritalStatus}
                          onChange={handleChange}
                          className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                        >
                          <option value="">Select Status</option>
                          <option value="single">Single</option>
                          <option value="married">Married</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-yellow-400 text-sm font-semibold mb-2">
                          State <span className="text-red-400">*</span>
                        </label>
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                        >
                          <option value="">Select State</option>
                          <option value="delhi">Delhi</option>
                          <option value="maharashtra">Maharashtra</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-yellow-400 text-sm font-semibold mb-2">
                          City <span className="text-red-400">*</span>
                        </label>
                        <select
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                        >
                          <option value="">Select City</option>
                          <option value="new-delhi">New Delhi</option>
                          <option value="mumbai">Mumbai</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2 flex items-center gap-2">
                        <MapPin size={16} />
                        PIN Code <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="pinCode"
                        value={formData.pinCode}
                        onChange={handleChange}
                        placeholder="Enter PIN code"
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2 flex items-center gap-2">
                        <Home size={16} />
                        Complete Address <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Enter your complete address"
                        rows="3"
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Connection */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 shadow-xl border border-gray-600 hover:border-yellow-500 transition-all">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-600">
                    <div className="p-2 bg-yellow-500 bg-opacity-20 rounded-lg">
                      <Church className="text-yellow-400" size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Connection</h2>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2">
                        Church Membership
                      </label>
                      <select
                        name="membership"
                        value={formData.membership}
                        onChange={handleChange}
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                      >
                        <option value="">Select status</option>
                        <option value="member">Member</option>
                        <option value="visitor">Visitor</option>
                        <option value="new">New</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2 flex items-center gap-2">
                        <Users size={16} />
                        Connect Group
                      </label>
                      <select
                        name="connectGroup"
                        value={formData.connectGroup}
                        onChange={handleChange}
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                      >
                        <option value="">Select status</option>
                        <option value="yes">Yes, I want to join</option>
                        <option value="no">Not interested</option>
                        <option value="already">Already in a group</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2">
                        Visit Request
                      </label>
                      <select
                        name="visitType"
                        value={formData.visitType}
                        onChange={handleChange}
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                      >
                        <option value="">Select type</option>
                        <option value="home">Home Visit</option>
                        <option value="hospital">Hospital Visit</option>
                        <option value="counseling">Counseling</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-yellow-400 text-sm font-semibold mb-2">
                        Leader Video Call
                      </label>
                      <select
                        name="leaderVideocall"
                        value={formData.leaderVideocall}
                        onChange={handleChange}
                        className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                      >
                        <option value="">Select option</option>
                        <option value="yes">Yes, please</option>
                        <option value="no">No, thank you</option>
                      </select>
                    </div>

                    <div className="mt-8 p-4 bg-yellow-500 bg-opacity-10 border-2 border-yellow-500 border-opacity-30 rounded-xl">
                      <div className="flex items-start gap-3">
                        <Heart className="text-yellow-400 mt-1 flex-shrink-0" size={20} />
                        <div>
                          <h3 className="text-yellow-400 font-semibold mb-1">How Can We Help?</h3>
                          <p className="text-gray-300 text-sm">
                            Share your needs and we'll connect you with our community. All information is kept confidential.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 shadow-xl border border-gray-600 hover:border-yellow-500 transition-all">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-600">
                    <div className="p-2 bg-yellow-500 bg-opacity-20 rounded-lg">
                      <Heart className="text-yellow-400" size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Your Message</h2>
                  </div>

                  <div>
                    <label className="block text-yellow-400 text-sm font-semibold mb-2">
                      Prayer Request & Details <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="prayerRequest"
                      value={formData.prayerRequest}
                      onChange={handleChange}
                      placeholder="Share your prayer requests, spiritual needs, how we can help connect you with our community, or any other details you'd like us to know. We will keep everything confidential and pray for you."
                      rows="18"
                      className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all resize-none"
                    />
                    <p className="text-gray-400 text-xs mt-2 italic">
                      Your privacy is important to us. All information shared will be kept strictly confidential.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-end">
                <button 
                  onClick={handleReset}
                  className="px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <X size={20} />
                  Cancel
                </button>
                <button 
                  onClick={handleSubmit}
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-600 hover:via-amber-600 hover:to-yellow-700 text-gray-900 rounded-xl font-bold transition-all shadow-lg hover:shadow-2xl flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded-t-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-black opacity-10"></div>
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Church className="text-white" size={36} />
                  <div>
                    <h1 className="text-3xl md:text-5xl font-bold text-white">
                      Connection Requests
                    </h1>
                    <p className="text-white text-sm md:text-base opacity-90 mt-1">
                      Manage and track all connection requests
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-4 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl px-6 py-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{requests.length}</div>
                    <div className="text-xs text-white opacity-80">Total</div>
                  </div>
                  <div className="w-px h-10 bg-white bg-opacity-30"></div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-300">{requests.filter(r => r.status === 'Pending').length}</div>
                    <div className="text-xs text-white opacity-80">Pending</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-b-3xl p-6 md:p-10 shadow-2xl">
              {/* Search Bar */}
              <div className="mb-8">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      placeholder="Search by name, phone, or ID..."
                      className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                    />
                  </div>

                  <div className="md:w-64">
                    <select
                      value={searchType}
                      onChange={(e) => setSearchType(e.target.value)}
                      className="w-full bg-gray-900 border-2 border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 focus:ring-opacity-50 transition-all"
                    >
                      <option value="">All Types</option>
                      <option value="prayer">Prayer Request</option>
                      <option value="connect">Connect Group</option>
                      <option value="visit">Home Visit</option>
                    </select>
                  </div>

                  <button
                    onClick={handleSearch}
                    className="px-8 py-3 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-600 hover:via-amber-600 hover:to-yellow-700 text-gray-900 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                  >
                    <Search size={20} />
                    Search
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-2xl border-2 border-gray-700">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-800 to-gray-900">
                      <th className="text-left py-4 px-6 text-yellow-400 font-bold border-b-2 border-gray-700">Request ID</th>
                      <th className="text-left py-4 px-6 text-yellow-400 font-bold border-b-2 border-gray-700">Phone Number</th>
                      <th className="text-left py-4 px-6 text-yellow-400 font-bold border-b-2 border-gray-700">Name</th>
                      <th className="text-left py-4 px-6 text-yellow-400 font-bold border-b-2 border-gray-700">Type</th>
                      <th className="text-left py-4 px-6 text-yellow-400 font-bold border-b-2 border-gray-700">Assigned To</th>
                      <th className="text-left py-4 px-6 text-yellow-400 font-bold border-b-2 border-gray-700">Status</th>
                      <th className="text-center py-4 px-6 text-yellow-400 font-bold border-b-2 border-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRequests.length > 0 ? (
                      filteredRequests.map((request, index) => (
                        <tr
                          key={request.id}
                          className={`border-b border-gray-700 hover:bg-gray-800 hover:bg-opacity-50 transition-all ${
                            index % 2 === 0 ? 'bg-gray-900 bg-opacity-30' : ''
                          }`}
                        >
                          <td className="py-4 px-6 text-yellow-300 font-mono font-semibold">{request.id}</td>
                          <td className="py-4 px-6 text-gray-300 flex items-center gap-2">
                            <Phone size={14} className="text-gray-500" />
                            {request.phone}
                          </td>
                          <td className="py-4 px-6 text-white font-semibold">{request.name}</td>
                          <td className="py-4 px-6 text-gray-300">{request.type}</td>
                          <td className="py-4 px-6 text-white">{request.assignedTo}</td>
                          <td className="py-4 px-6">
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-semibold border-2 inline-block ${getStatusColor(
                                request.status
                              )}`}
                            >
                              {request.status}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleViewDetails(request)}
                                className="p-2 bg-blue-500 bg-opacity-20 hover:bg-opacity-30 text-blue-400 rounded-lg transition-all border border-blue-500 border-opacity-30"
                                title="View Details"
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                className="p-2 bg-green-500 bg-opacity-20 hover:bg-opacity-30 text-green-400 rounded-lg transition-all border border-green-500 border-opacity-30"
                                title="Edit"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                className="p-2 bg-red-500 bg-opacity-20 hover:bg-opacity-30 text-red-400 rounded-lg transition-all border border-red-500 border-opacity-30"
                                title="Delete"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-16">
                          <Search className="mx-auto text-gray-600 mb-4" size={48} />
                          <p className="text-gray-500 text-lg font-semibold">No requests found</p>
                          <p className="text-gray-600 text-sm mt-2">Try adjusting your search filters</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Stats Footer */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl p-4 shadow-lg">
                  <div className="text-gray-900 text-sm font-semibold mb-1">Total Requests</div>
                  <div className="text-3xl font-bold text-gray-900">{requests.length}</div>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 bg-opacity-20 border-2 border-yellow-500 rounded-xl p-4 shadow-lg">
                  <div className="text-yellow-400 text-sm font-semibold mb-1">Pending</div>
                  <div className="text-3xl font-bold text-yellow-300">{requests.filter(r => r.status === 'Pending').length}</div>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 bg-opacity-20 border-2 border-blue-500 rounded-xl p-4 shadow-lg">
                  <div className="text-blue-400 text-sm font-semibold mb-1">In Progress</div>
                  <div className="text-3xl font-bold text-blue-300">{requests.filter(r => r.status === 'In Progress').length}</div>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 bg-opacity-20 border-2 border-green-500 rounded-xl p-4 shadow-lg">
                  <div className="text-green-400 text-sm font-semibold mb-1">Completed</div>
                  <div className="text-3xl font-bold text-green-300">{requests.filter(r => r.status === 'Completed').length}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-75 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={handleCloseDetails}>
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-gray-700 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 p-6 rounded-t-3xl relative">
              <div className="absolute inset-0 bg-black opacity-10 rounded-t-3xl"></div>
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                    <User className="text-white" size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white">{selectedRequest.name}</h2>
                    <p className="text-white text-sm opacity-90">{selectedRequest.id}</p>
                  </div>
                </div>
                <button
                  onClick={handleCloseDetails}
                  className="p-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-xl transition-all"
                >
                  <X className="text-white" size={24} />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Information */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 border border-gray-600">
                  <h3 className="text-yellow-400 text-lg font-bold mb-4 flex items-center gap-2">
                    <Phone size={20} />
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-gray-400 text-xs font-semibold">Phone Number</label>
                      <p className="text-white font-semibold">{selectedRequest.phone}</p>
                    </div>
                    <div>
                      <label className="text-gray-400 text-xs font-semibold">Email</label>
                      <p className="text-white font-semibold flex items-center gap-2">
                        <Mail size={14} className="text-gray-400" />
                        {selectedRequest.email}
                      </p>
                    </div>
                    <div>
                      <label className="text-gray-400 text-xs font-semibold">Address</label>
                      <p className="text-white">{selectedRequest.address}</p>
                    </div>
                  </div>
                </div>

                {/* Personal Details */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 border border-gray-600">
                  <h3 className="text-yellow-400 text-lg font-bold mb-4 flex items-center gap-2">
                    <User size={20} />
                    Personal Details
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Gender:</span>
                      <span className="text-white font-semibold">{selectedRequest.gender}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Marital Status:</span>
                      <span className="text-white font-semibold">{selectedRequest.maritalStatus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Membership:</span>
                      <span className="text-white font-semibold">{selectedRequest.membership}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Date Submitted:</span>
                      <span className="text-white font-semibold flex items-center gap-2">
                        <Calendar size={14} className="text-gray-400" />
                        {selectedRequest.dateSubmitted}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Request Details */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 border border-gray-600">
                  <h3 className="text-yellow-400 text-lg font-bold mb-4 flex items-center gap-2">
                    <Church size={20} />
                    Request Details
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Request Type:</span>
                      <span className="text-white font-semibold">{selectedRequest.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 text-sm">Assigned To:</span>
                      <span className="text-white font-semibold">{selectedRequest.assignedTo}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Status:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold border-2 ${getStatusColor(selectedRequest.status)}`}>
                        {selectedRequest.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Prayer Request */}
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl p-6 border border-gray-600">
                  <h3 className="text-yellow-400 text-lg font-bold mb-4 flex items-center gap-2">
                    <Heart size={20} />
                    Prayer Request
                  </h3>
                  <div className="bg-gray-900 rounded-xl p-4 border border-gray-600">
                    <p className="text-gray-300 text-sm leading-relaxed">{selectedRequest.prayerRequest}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-4 justify-end">
                <button className="px-6 py-3 bg-blue-500 bg-opacity-20 hover:bg-opacity-30 text-blue-400 rounded-xl font-semibold transition-all border-2 border-blue-500 flex items-center gap-2">
                  <MessageSquare size={18} />
                  Send Message
                </button>
                <button className="px-6 py-3 bg-green-500 bg-opacity-20 hover:bg-opacity-30 text-green-400 rounded-xl font-semibold transition-all border-2 border-green-500 flex items-center gap-2">
                  <Edit size={18} />
                  Edit Request
                </button>
                <button className="px-6 py-3 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-600 hover:via-amber-600 hover:to-yellow-700 text-gray-900 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl">
                  Update Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}