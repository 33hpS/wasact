/**
 * Утилиты для работы с localStorage и управлением данными
 */

import { Employee, Department, Product, ProductionRecord, SalaryCalculation } from '../types';

const STORAGE_KEYS = {
  EMPLOYEES: 'production_employees',
  DEPARTMENTS: 'production_departments', 
  PRODUCTS: 'production_products',
  PRODUCTION_RECORDS: 'production_records',
  SALARY_CALCULATIONS: 'salary_calculations',
  SETTINGS: 'production_settings'
};

/**
 * Базовые операции с localStorage
 */
export const storage = {
  // Получить данные по ключу
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Ошибка чтения из localStorage: ${key}`, error);
      return null;
    }
  },

  // Сохранить данные по ключу
  set<T>(key: string, data: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Ошибка записи в localStorage: ${key}`, error);
    }
  },

  // Удалить данные по ключу
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Ошибка удаления из localStorage: ${key}`, error);
    }
  },

  // Очистить все данные приложения
  clearAll(): void {
    Object.values(STORAGE_KEYS).forEach(key => {
      this.remove(key);
    });
  }
};

/**
 * Управление сотрудниками
 */
export const employeeStorage = {
  // Получить всех сотрудников
  getEmployees(): Employee[] {
    return storage.get<Employee[]>(STORAGE_KEYS.EMPLOYEES) || [];
  },

  // Сохранить сотрудников
  saveEmployees(employees: Employee[]): void {
    storage.set(STORAGE_KEYS.EMPLOYEES, employees);
  },

  // Добавить нового сотрудника
  addEmployee(employee: Omit<Employee, 'id'>): Employee {
    const employees = this.getEmployees();
    const newEmployee: Employee = {
      ...employee,
      id: Date.now().toString()
    };
    employees.push(newEmployee);
    this.saveEmployees(employees);
    return newEmployee;
  },

  // Обновить сотрудника
  updateEmployee(id: string, updates: Partial<Employee>): Employee | null {
    const employees = this.getEmployees();
    const index = employees.findIndex(emp => emp.id === id);
    
    if (index !== -1) {
      employees[index] = { ...employees[index], ...updates };
      this.saveEmployees(employees);
      return employees[index];
    }
    
    return null;
  },

  // Удалить сотрудника
  deleteEmployee(id: string): boolean {
    const employees = this.getEmployees();
    const filtered = employees.filter(emp => emp.id !== id);
    
    if (filtered.length !== employees.length) {
      this.saveEmployees(filtered);
      return true;
    }
    
    return false;
  }
};

/**
 * Управление участками
 */
export const departmentStorage = {
  // Получить все участки
  getDepartments(): Department[] {
    return storage.get<Department[]>(STORAGE_KEYS.DEPARTMENTS) || [];
  },

  // Сохранить участки
  saveDepartments(departments: Department[]): void {
    storage.set(STORAGE_KEYS.DEPARTMENTS, departments);
  },

  // Добавить новый участок
  addDepartment(department: Omit<Department, 'id'>): Department {
    const departments = this.getDepartments();
    const newDepartment: Department = {
      ...department,
      id: Date.now().toString()
    };
    departments.push(newDepartment);
    this.saveDepartments(departments);
    return newDepartment;
  }
};

/**
 * Экспорт/импорт данных
 */
export const dataManager = {
  // Экспорт всех данных в JSON
  exportData(): string {
    const data = {
      employees: employeeStorage.getEmployees(),
      departments: departmentStorage.getDepartments(),
      products: storage.get(STORAGE_KEYS.PRODUCTS) || [],
      productionRecords: storage.get(STORAGE_KEYS.PRODUCTION_RECORDS) || [],
      salaryCalculations: storage.get(STORAGE_KEYS.SALARY_CALCULATIONS) || [],
      settings: storage.get(STORAGE_KEYS.SETTINGS) || {},
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    return JSON.stringify(data, null, 2);
  },

  // Импорт данных из JSON
  importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.employees) employeeStorage.saveEmployees(data.employees);
      if (data.departments) departmentStorage.saveDepartments(data.departments);
      if (data.products) storage.set(STORAGE_KEYS.PRODUCTS, data.products);
      if (data.productionRecords) storage.set(STORAGE_KEYS.PRODUCTION_RECORDS, data.productionRecords);
      if (data.salaryCalculations) storage.set(STORAGE_KEYS.SALARY_CALCULATIONS, data.salaryCalculations);
      if (data.settings) storage.set(STORAGE_KEYS.SETTINGS, data.settings);
      
      return true;
    } catch (error) {
      console.error('Ошибка импорта данных:', error);
      return false;
    }
  },

  // Скачать файл экспорта
  downloadExport(): void {
    const data = this.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `production-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  // Сброс всех данных
  resetData(): void {
    if (confirm('Вы уверены, что хотите удалить все данные? Это действие нельзя отменить.')) {
      storage.clearAll();
      alert('Все данные были успешно удалены.');
    }
  },

  // Загрузка демо-данных
  loadDemoData(): void {
    const demoData = {
      employees: [
        {
          id: '1',
          fullName: 'Иванов Петр Сергеевич',
          position: 'Слесарь',
          departmentId: '1',
          grade: 4,
          salaryType: 'piecework' as const,
          hireDate: '2023-01-15',
          isActive: true
        },
        {
          id: '2', 
          fullName: 'Сидорова Мария Ивановна',
          position: 'Контролер',
          departmentId: '2',
          grade: 3,
          salaryType: 'salary' as const,
          baseSalary: 45000,
          hireDate: '2023-03-20',
          isActive: true
        }
      ],
      departments: [
        {
          id: '1',
          name: 'Сборочный участок',
          description: 'Основной сборочный цех',
          complexityFactor: 1.2,
          baseRate: 250
        },
        {
          id: '2',
          name: 'Контроль качества',
          description: 'Отдел технического контроля',
          complexityFactor: 1.1,
          baseRate: 280
        }
      ]
    };

    employeeStorage.saveEmployees(demoData.employees);
    departmentStorage.saveDepartments(demoData.departments);
    
    alert('Демо-данные успешно загружены!');
  }
};
