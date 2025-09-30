/**
 * Страница аналитики и отчетов
 */

import React from 'react';
import MainLayout from '../components/Layout/MainLayout';

const AnalyticsPage: React.FC = () => {
  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Аналитика и отчеты</h1>
        <p className="text-gray-600">Визуализация данных, динамика показателей, аналитические отчеты</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">📈 Динамика выработки</h3>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">График выработки по периодам</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">💰 Анализ заработной платы</h3>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">Диаграмма распределения ЗП</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Сводные отчеты</h2>
          <div className="space-x-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
              📊 Сформировать отчет
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
              📤 Экспорт в Excel
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-4 py-3">Показатель</th>
                <th className="px-4 py-3">Текущий месяц</th>
                <th className="px-4 py-3">Прошлый месяц</th>
                <th className="px-4 py-3">Динамика</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b">
                <td className="px-4 py-3 font-medium text-gray-900">Общая выработка</td>
                <td className="px-4 py-3">1,245 ед.</td>
                <td className="px-4 py-3">1,180 ед.</td>
                <td className="px-4 py-3 text-green-600">+5.5%</td>
              </tr>
              <tr className="bg-white border-b">
                <td className="px-4 py-3 font-medium text-gray-900">Фонд оплаты труда</td>
                <td className="px-4 py-3">850,000 ₽</td>
                <td className="px-4 py-3">820,000 ₽</td>
                <td className="px-4 py-3 text-green-600">+3.7%</td>
              </tr>
              <tr className="bg-white border-b">
                <td className="px-4 py-3 font-medium text-gray-900">Средняя ЗП</td>
                <td className="px-4 py-3">42,500 ₽</td>
                <td className="px-4 py-3">41,000 ₽</td>
                <td className="px-4 py-3 text-green-600">+3.7%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
};

export default AnalyticsPage;
