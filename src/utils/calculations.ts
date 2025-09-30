/**
 * Утилиты для расчетов и генерации демо-данных
 */

/**
 * Генерация демо-данных для аналитики
 */
export const generateDemoAnalyticsData = () => {
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  
  // Данные по производству
  const productionData = months.map((month, index) => ({
    month,
    type: 'production',
    production: Math.floor(Math.random() * 200) + 100,
    target: Math.floor(Math.random() * 200) + 100,
    assembly: Math.floor(Math.random() * 80) + 40,
    quality: Math.floor(Math.random() * 60) + 30,
    mechanical: Math.floor(Math.random() * 70) + 35
  }));

  // Данные по зарплате
  const salaryData = months.map((month, index) => ({
    month,
    type: 'salary',
    averageSalary: Math.floor(Math.random() * 10000) + 35000,
    minSalary: Math.floor(Math.random() * 8000) + 25000,
    maxSalary: Math.floor(Math.random() * 15000) + 45000
  }));

  // Данные по качеству
  const qualityData = months.map((month, index) => ({
    month,
    type: 'quality',
    assemblyQuality: Math.floor(Math.random() * 10) + 85,
    qualityControl: Math.floor(Math.random() * 15) + 80,
    mechanicalQuality: Math.floor(Math.random() * 12) + 83
  }));

  return [...productionData, ...salaryData, ...qualityData];
};

/**
 * Расчет статистики по сотрудникам
 */
export const calculateEmployeeStats = (employees: any[]) => {
  return {
    total: employees.length,
    present: employees.filter(emp => emp.status === 'present').length,
    absent: employees.filter(emp => emp.status === 'absent').length,
    averageEfficiency: employees.reduce((acc, emp) => acc + (emp.efficiency || 0), 0) / employees.length
  };
};

/**
 * Форматирование чисел для отображения
 */
export const formatNumber = (num: number): string => {
  return num.toLocaleString('ru-RU');
};

/**
 * Форматирование процентов
 */
export const formatPercent = (num: number): string => {
  return `${num.toFixed(1)}%`;
};

/**
 * Расчет прогресса к цели
 */
export const calculateProgress = (current: number, target: number): number => {
  return Math.min(Math.round((current / target) * 100), 100);
};