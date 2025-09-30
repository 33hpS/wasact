/**
 * Страница истории операций
 */

import React from 'react';
import { MainLayout } from '../components/Layout/MainLayout';

const HistoryPage: React.FC = () => {
  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">История операций</h1>
        <p className="text-gray-600">Журнал всех изменений и действий в системе</p>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Журнал событий</h2>
            <div className="space-x-2 flex items-center">
              <label htmlFor="history-filter" className="sr-only">Фильтр действий</label>
              <select id="history-filter" aria-label="Фильтр действий" className="border rounded px-3 py-2">
                <option>Все действия</option>
                <option>Изменения сотрудников</option>
                <option>Расчеты ЗП</option>
                <option>Учет выработки</option>
              </select>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                🔍 Фильтровать
              </button>
            </div>
          </div>
        </div>

        <div className="divide-y">
          <div className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium">Добавлен новый сотрудник</span>
              <span className="text-sm text-gray-500">27.09.2024 14:30</span>
            </div>
            <p className="text-gray-600 text-sm">Иванов Петр Сергеевич - Слесарь 4 разряда</p>
            <div className="flex items-center mt-2">
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">СОТРУДНИКИ</span>
              <span className="ml-2 text-xs text-gray-500">Пользователь: Администратор</span>
            </div>
          </div>

          <div className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium">Расчет заработной платы</span>
              <span className="text-sm text-gray-500">27.09.2024 13:15</span>
            </div>
            <p className="text-gray-600 text-sm">Расчет за сентябрь 2024 - 24 сотрудника</p>
            <div className="flex items-center mt-2">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">ЗАРПЛАТА</span>
              <span className="ml-2 text-xs text-gray-500">Пользователь: Бухгалтер</span>
            </div>
          </div>

          <div className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium">Изменение данных участка</span>
              <span className="text-sm text-gray-500">27.09.2024 11:45</span>
            </div>
            <p className="text-gray-600 text-sm">Участок №3 - обновлены коэффициенты сложности</p>
            <div className="flex items-center mt-2">
              <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">УЧАСТКИ</span>
              <span className="ml-2 text-xs text-gray-500">Пользователь: Мастер</span>
            </div>
          </div>

          <div className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className="font-medium">Учет выработки продукции</span>
              <span className="text-sm text-gray-500">27.09.2024 10:20</span>
            </div>
            <p className="text-gray-600 text-sm">Добавлена выработка за 26.09.2024 - 145 единиц</p>
            <div className="flex items-center mt-2">
              <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">ПРОДУКЦИЯ</span>
              <span className="ml-2 text-xs text-gray-500">Пользователь: Кладовщик</span>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default HistoryPage;
