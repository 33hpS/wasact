/**
 * Страница планшетного терминала прихода/ухода
 */

import React, { useState, useEffect } from 'react';

const CheckinPage: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeEmployees, setActiveEmployees] = useState([
    { id: '1', name: 'Иванов П.С.', status: 'работает', checkIn: '08:00' },
    { id: '2', name: 'Сидорова М.И.', status: 'перерыв', checkIn: '08:15' },
    { id: '3', name: 'Петров А.В.', status: 'работает', checkIn: '07:45' }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCheckIn = (employeeId: string) => {
    setActiveEmployees(employees => 
      employees.map(emp => 
        emp.id === employeeId 
          ? { ...emp, status: 'работает', checkIn: currentTime.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) }
          : emp
      )
    );
  };

  const handleCheckOut = (employeeId: string) => {
    setActiveEmployees(employees => 
      employees.filter(emp => emp.id !== employeeId)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 p-4">
      {/* Шапка терминала */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Терминал учета</h1>
            <p className="text-gray-600">Отметка прихода и ухода сотрудников</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-mono font-bold text-blue-600">
              {currentTime.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-lg text-gray-600">
              {currentTime.toLocaleDateString('ru-RU', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Основной интерфейс */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Левая колонка - быстрая отметка */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">⚡ Быстрая отметка</h2>
          
          <div className="space-y-4">
            <button className="w-full bg-green-500 text-white py-6 text-2xl font-bold rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center">
              <span className="mr-3">✅</span>
              ПРИХОД
            </button>
            
            <button className="w-full bg-red-500 text-white py-6 text-2xl font-bold rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center">
              <span className="mr-3">🚪</span>
              УХОД
            </button>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-yellow-800 text-sm">
              <strong>Поднесите карту</strong> или <strong>используйте Face ID</strong> для автоматической отметки
            </p>
          </div>
        </div>

        {/* Центральная колонка - текущие сотрудники */}
        <div className="bg-white rounded-lg shadow-lg p-6 lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">👥 На смене</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeEmployees.map(employee => (
              <div key={employee.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-lg">{employee.name}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    employee.status === 'работает' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {employee.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">Пришел: {employee.checkIn}</p>
                <div className="flex space-x-2 mt-3">
                  <button 
                    onClick={() => handleCheckOut(employee.id)}
                    className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-colors text-sm"
                  >
                    Уход
                  </button>
                  <button className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-colors text-sm">
                    Перерыв
                  </button>
                </div>
              </div>
            ))}
          </div>

          {activeEmployees.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <div className="text-6xl mb-4">👥</div>
              <p className="text-lg">На смене нет сотрудников</p>
            </div>
          )}
        </div>
      </div>

      {/* Статистика внизу */}
      <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">24</div>
            <div className="text-sm text-blue-800">Всего сотрудников</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{activeEmployees.length}</div>
            <div className="text-sm text-green-800">На смене</div>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">1</div>
            <div className="text-sm text-yellow-800">В перерыве</div>
          </div>
          <div className="p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">0</div>
            <div className="text-sm text-red-800">Опоздавших</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckinPage;
