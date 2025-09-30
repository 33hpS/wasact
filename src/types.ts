/**
 * Основные типы данных для приложения.
 * ВАЖНО: Все временные значения хранятся как ISO строки (string),
 * чтобы избежать несогласованности при сериализации (localStorage / R2 / export JSON).
 */

/** Базовый временной штамп */
export type ISODateTime = string; // ISO 8601
export type ISODate = string;     // YYYY-MM-DD

/** Тип продукта */
export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  productionTime: number; // часы / длительность изготовления единицы
  dailyCapacity: number;  // макс. выпуск в день
  unit: string;           // шт, кг и т.д.
  status: 'active' | 'inactive';
  stock?: number;         // текущий складской остаток (опционально)
  minStock?: number;      // минимальный порог запаса (опционально)
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
}

/** Тип участка / отдела */
export interface Department {
  id: string;
  name: string;
  description?: string;
  complexityFactor: number; // коэффициент сложности
  baseRate: number;         // базовая ставка для расчётов
  createdAt?: ISODateTime;
  updatedAt?: ISODateTime;
}

/** Тип сотрудника (упрощённый) */
export interface Employee {
  id: string;
  name: string;            // Полное имя
  department: string;      // Название или ID отдела (TODO: нормализовать на departmentId)
  position: string;
  status: 'active' | 'inactive';
  faceRegistered: boolean;
  lastCheckin?: ISODateTime;
  createdAt: ISODateTime;
}

/** Запись производственной операции */
export interface ProductionRecord {
  id: string;
  date: ISODate;           // День, к которому относится операция
  timestamp: ISODateTime;  // Точный момент
  employeeId: string;
  productId: string;
  quantity: number;
  unitCost?: number;       // Себестоимость единицы
  notes?: string;
}

/** Запись учёта времени (приход/уход/перерыв) */
export interface TimeRecord {
  id: string;
  employeeId: string;
  action: 'checkin' | 'checkout' | 'break_start' | 'break_end';
  timestamp: ISODateTime;
  date: ISODate;
}

/** Расчёт заработной платы за период */
export interface SalaryCalculation {
  id: string;
  period: string; // YYYY-MM
  generatedAt: ISODateTime;
  totalAmount: number;
  employeeBreakdown: Array<{
    employeeId: string;
    base: number;
    bonuses: number;
    penalties: number;
    total: number;
  }>;
}

/** Аналитические агрегаты */
export interface AnalyticsData {
  date: ISODate;
  production: number;
  efficiency: number;
  quality: number;
}

/** Историческая запись (журнал) */
export interface HistoryRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  action: 'checkin' | 'checkout' | 'production' | 'quality_check';
  productId?: string;
  productName?: string;
  quantity?: number;
  timestamp: ISODateTime;
  notes?: string;
}

/** Утилита: хелпер для преобразования Date -> ISO */
export const toIso = (d: Date | string | number): ISODateTime => new Date(d).toISOString();

