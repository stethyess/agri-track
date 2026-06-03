import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface ActivitiesPageProps {
  onNavigate: (page: string) => void;
}

interface Activity {
  id: string;
  activityName: string;
  activityType: string;
  activityDate: string;
  description: string;
  status: 'pending' | 'completed';
}

export default function ActivitiesPage({ onNavigate }: ActivitiesPageProps) {
  const { user } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [formData, setFormData] = useState<Partial<Activity>>({
    activityName: '',
    activityType: '',
    activityDate: '',
    description: '',
    status: 'pending',
  });

  useEffect(() => {
    loadActivities();
  }, [user?.id]);

  const loadActivities = () => {
    const stored = localStorage.getItem(`activities_${user?.id}`);
    if (stored) {
      setActivities(JSON.parse(stored));
    }
  };

  const saveActivities = (newActivities: Activity[]) => {
    localStorage.setItem(`activities_${user?.id}`, JSON.stringify(newActivities));
    setActivities(newActivities);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newActivity: Activity = {
      id: `activity_${Date.now()}`,
      ...formData as Activity,
    };
    saveActivities([...activities, newActivity]);
    setFormData({
      activityName: '',
      activityType: '',
      activityDate: '',
      description: '',
      status: 'pending',
    });
    setShowForm(false);
  };

  const toggleStatus = (id: string) => {
    const updated = activities.map(a =>
      a.id === id ? { ...a, status: a.status === 'pending' ? 'completed' : 'pending' } as Activity : a
    );
    saveActivities(updated);
  };

  const deleteActivity = (id: string) => {
    if (confirm('Are you sure you want to delete this activity?')) {
      saveActivities(activities.filter(a => a.id !== id));
    }
  };

  const getActivityIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      'Watering': '💧',
      'Weeding': '🌿',
      'Harvesting': '🌾',
      'Feeding': '🥬',
      'Cleaning': '🧹',
      'Planting': '🌱',
      'Fertilizing': '🧪',
      'Other': '📝',
    };
    return icons[type] || '📝';
  };

  const filteredActivities = activities.filter(a => {
    if (filter === 'all') return true;
    return a.status === filter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => onNavigate('dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h1 className="text-xl font-bold text-gray-900">Activity Tracking</h1>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              + Log Activity
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-6">
          {(['all', 'pending', 'completed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === status
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status !== 'all' && (
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-opacity-20 bg-white">
                  {activities.filter(a => a.status === status).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Add Activity Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Log Activity</h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Activity Type *</label>
                    <select
                      value={formData.activityType}
                      onChange={(e) => setFormData({ ...formData, activityType: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select type</option>
                      <option value="Watering">Watering</option>
                      <option value="Weeding">Weeding</option>
                      <option value="Harvesting">Harvesting</option>
                      <option value="Feeding">Feeding Animals</option>
                      <option value="Cleaning">Cleaning Animal Houses</option>
                      <option value="Planting">Planting</option>
                      <option value="Fertilizing">Fertilizing</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Activity Name *</label>
                    <input
                      type="text"
                      value={formData.activityName}
                      onChange={(e) => setFormData({ ...formData, activityName: e.target.value })}
                      required
                      placeholder="e.g., Water maize field"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                    <input
                      type="date"
                      value={formData.activityDate}
                      onChange={(e) => setFormData({ ...formData, activityDate: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                      placeholder="Additional details about this activity..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as Activity['status'] })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="pending">Pending</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Log Activity
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Activities List */}
        {filteredActivities.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-5xl">📝</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {filter === 'all' ? 'No activities yet' : `No ${filter} activities`}
            </h3>
            <p className="text-gray-600 mb-4">Start by logging your first farm activity</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Log Your First Activity
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredActivities
              .sort((a, b) => new Date(b.activityDate).getTime() - new Date(a.activityDate).getTime())
              .map((activity) => (
                <div
                  key={activity.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <button
                        onClick={() => toggleStatus(activity.id)}
                        className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                          activity.status === 'completed'
                            ? 'bg-green-600 border-green-600'
                            : 'border-gray-300 hover:border-green-600'
                        }`}
                      >
                        {activity.status === 'completed' && (
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>

                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-2xl">{getActivityIcon(activity.activityType)}</span>
                          <div>
                            <h3 className={`text-lg font-semibold ${
                              activity.status === 'completed' ? 'text-gray-500 line-through' : 'text-gray-900'
                            }`}>
                              {activity.activityName}
                            </h3>
                            <div className="flex items-center space-x-3 mt-1">
                              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                {activity.activityType}
                              </span>
                              <span className="text-sm text-gray-600">
                                {new Date(activity.activityDate).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        {activity.description && (
                          <p className="text-sm text-gray-600 mt-2 ml-11">{activity.description}</p>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteActivity(activity.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg ml-4"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </main>
    </div>
  );
}
