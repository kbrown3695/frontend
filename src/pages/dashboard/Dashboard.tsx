// src/pages/dashboard/Dashboard.tsx
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Dashboard content here */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
          <h2 className="text-lg font-semibold mb-2">Welcome, {user?.name}</h2>
          <p className="text-gray-600 dark:text-gray-300">
            You are logged in as {user?.role}
          </p>
        </div>
      </div>
    </div>
  );
}
