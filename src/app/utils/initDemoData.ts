// Initialize demo users if they don't exist
export function initDemoData() {
  const users = localStorage.getItem('users');

  if (!users) {
    const demoUsers = [
      {
        id: 'admin_1',
        email: 'admin@agri.com',
        password: 'admin123',
        role: 'admin',
        approved: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'officer_1',
        email: 'officer@agri.com',
        password: 'officer123',
        role: 'officer',
        approved: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'school_1',
        schoolName: 'Green Valley High School',
        email: 'greenvalley@school.com',
        password: 'school123',
        phone: '+254 700 000 001',
        county: 'Nairobi',
        role: 'school',
        approved: true,
        createdAt: new Date().toISOString(),
      },
    ];

    localStorage.setItem('users', JSON.stringify(demoUsers));
  }
}
