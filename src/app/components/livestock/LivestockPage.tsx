import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface LivestockPageProps {
  onNavigate: (page: string) => void;
}

interface Livestock {
  id: string;
  livestockType: string;
  quantity: number;
  feedingSchedule: string;
  lastVaccination: string;
  nextVaccination: string;
  notes: string;
}

export default function LivestockPage({ onNavigate }: LivestockPageProps) {
  const { user } = useAuth();
  const [livestock, setLivestock] = useState<Livestock[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Livestock>>({
    livestockType: '',
    quantity: 0,
    feedingSchedule: '',
    lastVaccination: '',
    nextVaccination: '',
    notes: '',
  });

  useEffect(() => {
    loadLivestock();
  }, [user?.id]);

  const loadLivestock = () => {
    const stored = localStorage.getItem(`livestock_${user?.id}`);
    if (stored) {
      setLivestock(JSON.parse(stored));
    }
  };

  const saveLivestock = (newLivestock: Livestock[]) => {
    localStorage.setItem(`livestock_${user?.id}`, JSON.stringify(newLivestock));
    setLivestock(newLivestock);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLivestock: Livestock = {
      id: `livestock_${Date.now()}`,
      ...formData as Livestock,
    };
    saveLivestock([...livestock, newLivestock]);
    setFormData({
      livestockType: '',
      quantity: 0,
      feedingSchedule: '',
      lastVaccination: '',
      nextVaccination: '',
      notes: '',
    });
    setShowForm(false);
  };

  const deleteLivestock = (id: string) => {
    if (confirm('Are you sure you want to delete this livestock entry?')) {
      saveLivestock(livestock.filter(l => l.id !== id));
    }
  };

  const getIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      'Cows': '🐄',
      'Goats': '🐐',
      'Poultry': '🐔',
      'Rabbits': '🐰',
      'Sheep': '🐑',
      'Pigs': '🐷',
    };
    return icons[type] || '🐾';
  };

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
              <h1 className="text-xl font-bold text-gray-900">Livestock Management</h1>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              + Add Livestock
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Livestock Form */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Add Livestock</h2>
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Livestock Type *</label>
                    <select
                      value={formData.livestockType}
                      onChange={(e) => setFormData({ ...formData, livestockType: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select type</option>
                      <option value="Cows">Cows</option>
                      <option value="Goats">Goats</option>
                      <option value="Poultry">Poultry</option>
                      <option value="Rabbits">Rabbits</option>
                      <option value="Sheep">Sheep</option>
                      <option value="Pigs">Pigs</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity *</label>
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                      required
                      min="1"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Feeding Schedule *</label>
                    <input
                      type="text"
                      value={formData.feedingSchedule}
                      onChange={(e) => setFormData({ ...formData, feedingSchedule: e.target.value })}
                      required
                      placeholder="e.g., Twice daily at 8am and 5pm"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Vaccination Date</label>
                    <input
                      type="date"
                      value={formData.lastVaccination}
                      onChange={(e) => setFormData({ ...formData, lastVaccination: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Next Vaccination Date</label>
                    <input
                      type="date"
                      value={formData.nextVaccination}
                      onChange={(e) => setFormData({ ...formData, nextVaccination: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={3}
                      placeholder="Additional information..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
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
                      Add Livestock
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Livestock Grid */}
        {livestock.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-5xl">🐄</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No livestock yet</h3>
            <p className="text-gray-600 mb-4">Start by adding your first livestock entry</p>
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Add Your First Livestock
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {livestock.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-4xl">{getIcon(item.livestockType)}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{item.livestockType}</h3>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteLivestock(item.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start text-sm">
                    <svg className="w-4 h-4 text-gray-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-600">{item.feedingSchedule}</span>
                  </div>

                  {item.lastVaccination && (
                    <div className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-600">
                        Last vaccinated: {new Date(item.lastVaccination).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  {item.nextVaccination && (
                    <div className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-gray-600">
                        Next vaccination: {new Date(item.nextVaccination).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  {item.notes && (
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-sm text-gray-600">{item.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
