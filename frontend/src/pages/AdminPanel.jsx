import { useState, useEffect } from 'react'
import { 
  Users, 
  FileText, 
  Phone, 
  Mail, 
  Calendar, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  Download,
  BarChart3
} from 'lucide-react'

const AdminPanel = () => {
  const [submissions, setSubmissions] = useState([])
  const [filteredSubmissions, setFilteredSubmissions] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [formTypeFilter, setFormTypeFilter] = useState('all')
  const [selectedSubmission, setSelectedSubmission] = useState(null)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  // Mock data - in a real app, this would come from an API
  const mockSubmissions = [
    {
      id: 1,
      formType: 'Product Inquiry',
      companyName: 'PharmaTech Solutions',
      contactName: 'Dr. Sarah Johnson',
      email: 'sarah.johnson@pharmatech.com',
      phone: '+1-555-0123',
      title: 'Research Director',
      city: 'Boston',
      postalCode: '02101',
      continent: 'North America',
      companyDescription: 'Leading pharmaceutical research company specializing in enzyme-based therapeutics.',
      comments: 'Interested in Papain Powder for our new digestive supplement formulation.',
      usingSimilarProduct: 'Yes',
      productInterest: 'Papain Powder',
      status: 'New',
      adminNotes: 'High priority - potential large order',
      submittedAt: '2024-01-15T10:30:00Z'
    },
    {
      id: 2,
      formType: 'Callback Request',
      companyName: 'FoodPro Industries',
      contactName: 'Michael Chen',
      email: 'michael.chen@foodpro.com',
      phone: '+1-555-0456',
      title: 'Production Manager',
      city: 'Chicago',
      postalCode: '60601',
      continent: 'North America',
      companyDescription: 'Food processing company with focus on meat tenderization products.',
      comments: 'Need consultation on enzyme solutions for meat processing.',
      usingSimilarProduct: 'No',
      productInterest: 'Papain Liquid',
      status: 'In Progress',
      adminNotes: 'Scheduled call for next week',
      submittedAt: '2024-01-14T14:20:00Z'
    },
    {
      id: 3,
      formType: 'General Inquiry',
      companyName: 'BioResearch Labs',
      contactName: 'Dr. Elena Rodriguez',
      email: 'elena.rodriguez@bioresearch.com',
      phone: '+1-555-0789',
      title: 'Senior Scientist',
      city: 'San Francisco',
      postalCode: '94102',
      continent: 'North America',
      companyDescription: 'Biotechnology research laboratory focusing on protein engineering.',
      comments: 'Looking for high-quality peptone for microbial culture media.',
      usingSimilarProduct: 'Yes',
      productInterest: 'Soya Peptone',
      status: 'Completed',
      adminNotes: 'Order placed successfully',
      submittedAt: '2024-01-13T09:15:00Z'
    }
  ]

  useEffect(() => {
    setSubmissions(mockSubmissions)
    setFilteredSubmissions(mockSubmissions)
  }, [])

  useEffect(() => {
    filterSubmissions()
  }, [searchTerm, statusFilter, formTypeFilter, submissions])

  const filterSubmissions = () => {
    let filtered = submissions

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(submission =>
        submission.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        submission.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(submission => submission.status === statusFilter)
    }

    // Form type filter
    if (formTypeFilter !== 'all') {
      filtered = filtered.filter(submission => submission.formType === formTypeFilter)
    }

    setFilteredSubmissions(filtered)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800'
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800'
      case 'Completed':
        return 'bg-green-100 text-green-800'
      case 'Cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getFormTypeIcon = (formType) => {
    switch (formType) {
      case 'Product Inquiry':
        return <FileText className="h-4 w-4" />
      case 'Callback Request':
        return <Phone className="h-4 w-4" />
      case 'General Inquiry':
        return <Mail className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const handleViewSubmission = (submission) => {
    setSelectedSubmission(submission)
    setIsViewModalOpen(true)
  }

  const handleEditSubmission = (submission) => {
    setSelectedSubmission(submission)
    setIsEditModalOpen(true)
  }

  const handleDeleteSubmission = (id) => {
    if (window.confirm('Are you sure you want to delete this submission?')) {
      setSubmissions(submissions.filter(s => s.id !== id))
    }
  }

  const handleStatusChange = (id, newStatus) => {
    setSubmissions(submissions.map(s => 
      s.id === id ? { ...s, status: newStatus } : s
    ))
  }

  const exportData = () => {
    const csvContent = [
      ['ID', 'Form Type', 'Company', 'Contact', 'Email', 'Phone', 'Status', 'Submitted Date'],
      ...filteredSubmissions.map(s => [
        s.id,
        s.formType,
        s.companyName,
        s.contactName,
        s.email,
        s.phone,
        s.status,
        new Date(s.submittedAt).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'submissions.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const stats = {
    total: submissions.length,
    new: submissions.filter(s => s.status === 'New').length,
    inProgress: submissions.filter(s => s.status === 'In Progress').length,
    completed: submissions.filter(s => s.status === 'Completed').length
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
              <p className="text-gray-600">Manage form submissions and inquiries</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={exportData}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Submissions</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">New</p>
                <p className="text-2xl font-bold text-blue-600">{stats.new}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Calendar className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.inProgress}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search submissions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">All Statuses</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            {/* Form Type Filter */}
            <select
              value={formTypeFilter}
              onChange={(e) => setFormTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="all">All Form Types</option>
              <option value="Product Inquiry">Product Inquiry</option>
              <option value="Callback Request">Callback Request</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>

            {/* Results Count */}
            <div className="flex items-center justify-end text-sm text-gray-600">
              {filteredSubmissions.length} of {submissions.length} submissions
            </div>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submission
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSubmissions.map((submission) => (
                  <tr key={submission.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-primary-100 rounded-lg flex items-center justify-center">
                          {getFormTypeIcon(submission.formType)}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{submission.formType}</div>
                          <div className="text-sm text-gray-500">ID: {submission.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{submission.companyName}</div>
                        <div className="text-sm text-gray-500">{submission.city}, {submission.continent}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{submission.contactName}</div>
                        <div className="text-sm text-gray-500">{submission.title}</div>
                        <div className="text-sm text-gray-500">{submission.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={submission.status}
                        onChange={(e) => handleStatusChange(submission.id, e.target.value)}
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(submission.status)} border-0 focus:ring-2 focus:ring-primary-500`}
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(submission.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleViewSubmission(submission)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleEditSubmission(submission)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteSubmission(submission.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* View Submission Modal */}
      {isViewModalOpen && selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Submission Details - {selectedSubmission.formType}
                </h3>
                <button
                  onClick={() => setIsViewModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Company Name</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.companyName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Contact Name</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.contactName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.phone}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.title}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">City</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.city}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Company Description</label>
                  <p className="text-sm text-gray-900">{selectedSubmission.companyDescription}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Comments</label>
                  <p className="text-sm text-gray-900">{selectedSubmission.comments}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Using Similar Product</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.usingSimilarProduct}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Product Interest</label>
                    <p className="text-sm text-gray-900">{selectedSubmission.productInterest}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Admin Notes</label>
                  <textarea
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    value={selectedSubmission.adminNotes}
                    onChange={(e) => setSelectedSubmission({
                      ...selectedSubmission,
                      adminNotes: e.target.value
                    })}
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setIsViewModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    // Save admin notes
                    setSubmissions(submissions.map(s => 
                      s.id === selectedSubmission.id ? selectedSubmission : s
                    ))
                    setIsViewModalOpen(false)
                  }}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel 