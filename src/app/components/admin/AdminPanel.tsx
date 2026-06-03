import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface AdminPanelProps {
  onNavigate: (page: string) => void;
}

export default function AdminPanel({ onNavigate }: AdminPanelProps) {
  const { user, logout } = useAuth();
  const [pendingSchools, setPendingSchools] = useState<any[]>([]);
  const [approvedSchools, setApprovedSchools] = useState<any[]>([]);
  const [announcement, setAnnouncement] = useState('');
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false);

  useEffect(() => {
    loadSchools();
  }, []);

  const loadSchools = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const schools = users.filter((u: any) => u.role === 'school');
    setPendingSchools(schools.filter((s: any) => !s.approved));
    setApprovedSchools(schools.filter((s: any) => s.approved));
  };

  const approveSchool = (schoolId: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map((u: any) => {
      if (u.id === schoolId) {
        return { ...u, approved: true };
      }
      return u;
    });
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    loadSchools();
    alert('School approved successfully!');
  };

  const rejectSchool = (schoolId: string) => {
    if (!confirm('Are you sure you want to reject this school registration?')) return;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.filter((u: any) => u.id !== schoolId);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    loadSchools();
    alert('School registration rejected.');
  };

  const suspendSchool = (schoolId: string) => {
    if (!confirm('Are you sure you want to suspend this school?')) return;

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map((u: any) => {
      if (u.id === schoolId) {
        return { ...u, approved: false };
      }
      return u;
    });
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    loadSchools();
    alert('School suspended.');
  };

  const sendAnnouncement = () => {
    if (!announcement.trim()) return;

    const announcements = JSON.parse(localStorage.getItem('announcements') || '[]');
    announcements.push({
      id: `announcement_${Date.now()}`,
      content: announcement,
      timestamp: new Date().toISOString(),
      sender: user?.email,
    });
    localStorage.setItem('announcements', JSON.stringify(announcements));

    setAnnouncement('');
    setShowAnnouncementForm(false);
    alert('Announcement sent to all schools!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
                <p className="text-sm text-gray-500">System Administrator</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Approvals</p>
                <p className="text-3xl font-bold text-yellow-600">{pendingSchools.length}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Approved Schools</p>
                <p className="text-3xl font-bold text-green-600">{approvedSchools.length}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Schools</p>
                <p className="text-3xl font-bold text-blue-600">
                  {pendingSchools.length + approvedSchools.length}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Announcement Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Send Announcement</h2>
            {!showAnnouncementForm && (
              <button
                onClick={() => setShowAnnouncementForm(true)}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                + New Announcement
              </button>
            )}
          </div>

          {showAnnouncementForm && (
            <div className="space-y-4">
              <textarea
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                rows={4}
                placeholder="Type your announcement to all schools..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowAnnouncementForm(false);
                    setAnnouncement('');
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={sendAnnouncement}
                  disabled={!announcement.trim()}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send to All Schools
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Pending Approvals */}
        {pendingSchools.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Approvals</h2>
            <div className="space-y-4">
              {pendingSchools.map((school) => (
                <div key={school.id} className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">{school.schoolName}</h3>
                      <div className="mt-2 space-y-1 text-sm text-gray-700">
                        <p><strong>Email:</strong> {school.email}</p>
                        <p><strong>Phone:</strong> {school.phone}</p>
                        <p><strong>County:</strong> {school.county}</p>
                        <p><strong>Registered:</strong> {new Date(school.createdAt).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => approveSchool(school.id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        ✓ Approve
                      </button>
                      <button
                        onClick={() => rejectSchool(school.id)}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        ✗ Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Approved Schools */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Approved Schools</h2>
          {approvedSchools.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No approved schools yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">School Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">County</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Registered</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {approvedSchools.map((school) => (
                    <tr key={school.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{school.schoolName}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{school.email}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{school.county}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date(school.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => suspendSchool(school.id)}
                          className="text-sm text-red-600 hover:text-red-700 font-medium"
                        >
                          Suspend
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
