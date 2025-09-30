/**
 * Главная страница системы учета производства
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { StatCard } from '../components/common/StatCard';
import { QuickActionCard } from '../components/common/QuickActionCard';
import { 
  Users, 
  BarChart3, 
  History, 
  Clock, 
  TrendingUp, 
  Calendar,
  Package,
  DollarSign,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

interface DashboardStats {
  totalEmployees: number;
  activeToday: number;
  productionToday: number;
  pendingTasks: number;
  monthlySalary: number;
  qualityRate: number;
}

const HomePage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalEmployees: 24,
    activeToday: 18,
    productionToday: 145,
    pendingTasks: 3,
    monthlySalary: 850000,
    qualityRate: 96.5
  });

  const [recentActivities, setRecentActivities] = useState([
    {
      id: '1',
      employee: 'Иванов П.С.',
      action: 'Приход на работу',
      time: '08:30',
      status: 'success'
    },
    {
      id: '2',
      employee: 'Сидорова М.И.',
      action: 'Уход с работы',
      time: '17:45',
      status: 'success'
    },
    {
      id: '3',
      employee: 'Петров А.В.',
      action: 'Ошибка сканирования',
      time: '09:15',
      status: 'warning'
    }
  ]);

  const quickActions = [
    {
      title: 'Учет прихода/ухода',
      description: 'Отметка сотрудников',
      icon: Clock,
      path: '/checkin',
      color: 'bg-blue-500',
      count: stats.activeToday
    },
    {
      title: 'Аналитика',
      description: 'Отчеты и статистика',
      icon: BarChart3,
      path: '/analytics',
      color: 'bg-green-500',
      count: stats.productionToday
    },
    {
      title: 'История операций',
      description: 'Журнал событий',
      icon: History,
      path: '/history',
      color: 'bg-purple-500',
      count: recentActivities.length
    },
    {
      title: 'Управление сотрудниками',
      description: 'База данных',
      icon: Users,
      path: '/employees',
      color: 'bg-orange-500',
      count: stats.totalEmployees
    }
  ];

  useEffect(() => {
    // Имитация обновления данных в реальном времени
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activeToday: Math.floor(Math.random() * 5) + 16,
        productionToday: Math.floor(Math.random() * 20) + 140
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Встроенные компоненты заменены на общие StatCard и QuickActionCard

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Заголовок и приветствие */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Добро пожаловать в систему учета производства
        </h1>
        <p className="text-gray-600">
          Сегодня {new Date().toLocaleDateString('ru-RU', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Основные метрики */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Всего сотрудников" value={stats.totalEmployees} icon={Users} colorClass="bg-blue-100" trend="+2 за месяц" />
        <StatCard title="На смене сегодня" value={stats.activeToday} icon={CheckCircle} colorClass="bg-green-100" trend="100% явка" />
        <StatCard title="Выработка сегодня" value={`${stats.productionToday} ед.`} icon={Package} colorClass="bg-orange-100" trend="+12% к плану" />
        <StatCard title="Фонд оплаты" value={`${(stats.monthlySalary / 1000).toFixed(0)}K ₽`} icon={DollarSign} colorClass="bg-purple-100" trend="+3.7% к прошлому месяцу" />
      </div>

      {/* Быстрый доступ */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Быстрый доступ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <QuickActionCard key={index} {...action} />
          ))}
        </div>
      </div>

      {/* Дополнительная информация */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Последние активности */}
        <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Последние активности</h3>
            <Link 
              to="/history" 
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Посмотреть все
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' : 
                    activity.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{activity.employee}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Статус системы */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Статус системы</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Терминалы учета</span>
              <span className="flex items-center text-green-600 text-sm">
                <CheckCircle className="w-4 h-4 mr-1" />
                Работают (3/3)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">База данных</span>
              <span className="flex items-center text-green-600 text-sm">
                <CheckCircle className="w-4 h-4 mr-1" />
                Онлайн
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Камеры Face ID</span>
              <span className="flex items-center text-green-600 text-sm">
                <CheckCircle className="w-4 h-4 mr-1" />
                Активны (2/2)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Последнее обновление</span>
              <span className="text-sm text-gray-500">
                {new Date().toLocaleTimeString('ru-RU', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center">
              <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-blue-900">Отличные показатели!</p>
                <p className="text-xs text-blue-700">Производительность выше плана на 12%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Уведомления */}
      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
          <div>
            <p className="text-sm font-medium text-yellow-800">
              Запланированные мероприятия
            </p>
            <p className="text-xs text-yellow-700">
              Техническое обслуживание системы запланировано на 28.09.2024 с 23:00 до 01:00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
