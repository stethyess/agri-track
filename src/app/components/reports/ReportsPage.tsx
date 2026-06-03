import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface ReportsPageProps {
  onNavigate: (page: string) => void;
}

export default function ReportsPage({ onNavigate }: ReportsPageProps) {
  const { user } = useAuth();
  const [reportData, setReportData] = useState({
    crops: [] as any[],
    livestock: [] as any[],
    activities: [] as any[],
  });

  useEffect(() => {
    loadData();
  }, [user?.id]);

  const loadData = () => {
    const crops = JSON.parse(localStorage.getItem(`crops_${user?.id}`) || '[]');
    const livestock = JSON.parse(localStorage.getItem(`livestock_${user?.id}`) || '[]');
    const activities = JSON.parse(localStorage.getItem(`activities_${user?.id}`) || '[]');
    setReportData({ crops, livestock, activities });
  };

  const downloadReport = (reportType: string) => {
    let content = '';
    const schoolName = user?.schoolName || 'School';
    const date = new Date().toLocaleDateString();

    if (reportType === 'crops') {
      content = `CROP PERFORMANCE REPORT\n`;
      content += `School: ${schoolName}\n`;
      content += `Date: ${date}\n`;
      content += `\n${'='.repeat(60)}\n\n`;

      if (reportData.crops.length === 0) {
        content += 'No crops recorded yet.\n';
      } else {
        reportData.crops.forEach((crop, index) => {
          content += `${index + 1}. ${crop.cropName}\n`;
          content += `   Planting Date: ${new Date(crop.plantingDate).toLocaleDateString()}\n`;
          content += `   Harvest Date: ${new Date(crop.harvestDate).toLocaleDateString()}\n`;
          content += `   Farm Size: ${crop.farmSize} acres\n`;
          content += `   Status: ${crop.status}\n`;
          if (crop.fertilizer) content += `   Fertilizer: ${crop.fertilizer}\n`;
          content += `\n`;
        });

        content += `\nSUMMARY\n`;
        content += `Total Crops: ${reportData.crops.length}\n`;
        content += `Planted: ${reportData.crops.filter(c => c.status === 'planted').length}\n`;
        content += `Growing: ${reportData.crops.filter(c => c.status === 'growing').length}\n`;
        content += `Ready: ${reportData.crops.filter(c => c.status === 'ready').length}\n`;
        content += `Harvested: ${reportData.crops.filter(c => c.status === 'harvested').length}\n`;
      }
    } else if (reportType === 'livestock') {
      content = `LIVESTOCK PERFORMANCE REPORT\n`;
      content += `School: ${schoolName}\n`;
      content += `Date: ${date}\n`;
      content += `\n${'='.repeat(60)}\n\n`;

      if (reportData.livestock.length === 0) {
        content += 'No livestock recorded yet.\n';
      } else {
        reportData.livestock.forEach((item, index) => {
          content += `${index + 1}. ${item.livestockType}\n`;
          content += `   Quantity: ${item.quantity}\n`;
          content += `   Feeding Schedule: ${item.feedingSchedule}\n`;
          if (item.lastVaccination) content += `   Last Vaccination: ${new Date(item.lastVaccination).toLocaleDateString()}\n`;
          if (item.nextVaccination) content += `   Next Vaccination: ${new Date(item.nextVaccination).toLocaleDateString()}\n`;
          if (item.notes) content += `   Notes: ${item.notes}\n`;
          content += `\n`;
        });

        content += `\nSUMMARY\n`;
        content += `Total Livestock Types: ${reportData.livestock.length}\n`;
        content += `Total Animals: ${reportData.livestock.reduce((sum, item) => sum + item.quantity, 0)}\n`;
      }
    } else if (reportType === 'activities') {
      content = `MONTHLY FARM ACTIVITY REPORT\n`;
      content += `School: ${schoolName}\n`;
      content += `Date: ${date}\n`;
      content += `\n${'='.repeat(60)}\n\n`;

      if (reportData.activities.length === 0) {
        content += 'No activities recorded yet.\n';
      } else {
        const sorted = [...reportData.activities].sort((a, b) =>
          new Date(b.activityDate).getTime() - new Date(a.activityDate).getTime()
        );

        sorted.forEach((activity, index) => {
          content += `${index + 1}. ${activity.activityName}\n`;
          content += `   Type: ${activity.activityType}\n`;
          content += `   Date: ${new Date(activity.activityDate).toLocaleDateString()}\n`;
          content += `   Status: ${activity.status}\n`;
          if (activity.description) content += `   Details: ${activity.description}\n`;
          content += `\n`;
        });

        content += `\nSUMMARY\n`;
        content += `Total Activities: ${reportData.activities.length}\n`;
        content += `Completed: ${reportData.activities.filter(a => a.status === 'completed').length}\n`;
        content += `Pending: ${reportData.activities.filter(a => a.status === 'pending').length}\n`;
      }
    }

    // Create and download file
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${reportType}_report_${date.replace(/\//g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const reportCards = [
    {
      title: 'Crop Performance Report',
      description: 'Detailed report of all crops including planting dates, harvest dates, and status',
      icon: '🌱',
      type: 'crops',
      stats: {
        total: reportData.crops.length,
        label: 'crops tracked',
      },
    },
    {
      title: 'Livestock Performance Report',
      description: 'Comprehensive livestock records including feeding, vaccinations, and health',
      icon: '🐄',
      type: 'livestock',
      stats: {
        total: reportData.livestock.reduce((sum, item) => sum + item.quantity, 0),
        label: 'animals tracked',
      },
    },
    {
      title: 'Monthly Activity Report',
      description: 'Summary of all farm activities completed and pending',
      icon: '📋',
      type: 'activities',
      stats: {
        total: reportData.activities.length,
        label: 'activities logged',
      },
    },
  ];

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
              <h1 className="text-xl font-bold text-gray-900">Reports & Analytics</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Crops</p>
                <p className="text-3xl font-bold mt-1">{reportData.crops.length}</p>
              </div>
              <div className="text-5xl opacity-80">🌱</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Livestock</p>
                <p className="text-3xl font-bold mt-1">
                  {reportData.livestock.reduce((sum, item) => sum + item.quantity, 0)}
                </p>
              </div>
              <div className="text-5xl opacity-80">🐄</div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Total Activities</p>
                <p className="text-3xl font-bold mt-1">{reportData.activities.length}</p>
              </div>
              <div className="text-5xl opacity-80">📋</div>
            </div>
          </div>
        </div>

        {/* Report Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportCards.map((report, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="text-5xl mb-4">{report.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{report.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{report.description}</p>

                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-2xl font-bold text-gray-900">{report.stats.total}</p>
                  <p className="text-sm text-gray-600">{report.stats.label}</p>
                </div>

                <button
                  onClick={() => downloadReport(report.type)}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Download Report</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Overview</h3>

          {reportData.activities.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No activity data available yet. Start logging activities to see analytics.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Activity Type Breakdown */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">Activities by Type</h4>
                {Object.entries(
                  reportData.activities.reduce((acc: any, activity) => {
                    acc[activity.activityType] = (acc[activity.activityType] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([type, count]) => {
                  const percentage = ((count as number) / reportData.activities.length) * 100;
                  return (
                    <div key={type} className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-700">{type}</span>
                        <span className="text-sm text-gray-600">{count} ({percentage.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Status Breakdown */}
              <div className="pt-4 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Activity Status</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <p className="text-2xl font-bold text-green-700">
                      {reportData.activities.filter(a => a.status === 'completed').length}
                    </p>
                    <p className="text-sm text-green-600">Completed</p>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                    <p className="text-2xl font-bold text-yellow-700">
                      {reportData.activities.filter(a => a.status === 'pending').length}
                    </p>
                    <p className="text-sm text-yellow-600">Pending</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
