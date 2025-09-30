/**
 * Утилиты для работы с R2 Cloudflare Storage
 * Абстракция для хранения данных в облаке
 */

import { Employee, Department, Product, ProductionRecord, SalaryCalculation, TimeRecord } from '../types';

// Базовый интерфейс для работы с R2
interface R2Storage {
  get: (key: string) => Promise<any>;
  put: (key: string, value: any) => Promise<void>;
  delete: (key: string) => Promise<void>;
  list: (prefix?: string) => Promise<string[]>;
}

// Имитация R2 хранилища (в реальном приложении здесь будет работа с Cloudflare R2)
class R2StorageMock implements R2Storage {
  private storage = new Map<string, any>();

  async get(key: string): Promise<any> {
    return this.storage.get(key) || null;
  }

  async put(key: string, value: any): Promise<void> {
    this.storage.set(key, value);
  }

  async delete(key: string): Promise<void> {
    this.storage.delete(key);
  }

  async list(prefix?: string): Promise<string[]> {
    const keys = Array.from(this.storage.keys());
    if (prefix) {
      return keys.filter(key => key.startsWith(prefix));
    }
    return keys;
  }
}

// Создаем экземпляр хранилища
const r2Storage = new R2StorageMock();

// Ключи для хранения данных в R2
const R2_KEYS = {
  EMPLOYEES: 'production/employees',
  DEPARTMENTS: 'production/departments',
  PRODUCTS: 'production/products',
  PRODUCTION_RECORDS: 'production/records',
  TIME_RECORDS: 'production/time-records',
  SALARY_CALCULATIONS: 'production/salary-calculations',
  SETTINGS: 'production/settings'
};

/**
 * Управление сотрудниками в R2
 */
export const employeeR2Storage = {
  // Получить всех сотрудников
  async getEmployees(): Promise<Employee[]> {
    return (await r2Storage.get(R2_KEYS.EMPLOYEES)) || [];
  },

  // Сохранить сотрудников
  async saveEmployees(employees: Employee[]): Promise<void> {
    await r2Storage.put(R2_KEYS.EMPLOYEES, employees);
  },

  // Добавить нового сотрудника
  async addEmployee(employee: Omit<Employee, 'id'>): Promise<Employee> {
    const employees = await this.getEmployees();
    const newEmployee: Employee = {
      ...employee,
      id: Date.now().toString()
    };
    employees.push(newEmployee);
    await this.saveEmployees(employees);
    return newEmployee;
  },

  // Обновить сотрудника
  async updateEmployee(id: string, updates: Partial<Employee>): Promise<Employee | null> {
    const employees = await this.getEmployees();
    const index = employees.findIndex(emp => emp.id === id);
    
    if (index !== -1) {
      employees[index] = { ...employees[index], ...updates };
      await this.saveEmployees(employees);
      return employees[index];
    }
    
    return null;
  },

  // Удалить сотрудника
  async deleteEmployee(id: string): Promise<boolean> {
    const employees = await this.getEmployees();
    const filtered = employees.filter(emp => emp.id !== id);
    
    if (filtered.length !== employees.length) {
      await this.saveEmployees(filtered);
      return true;
    }
    
    return false;
  },

  // Поиск сотрудника по ID
  async getEmployeeById(id: string): Promise<Employee | null> {
    const employees = await this.getEmployees();
    return employees.find(emp => emp.id === id) || null;
  }
};

/**
 * Управление участками в R2
 */
export const departmentR2Storage = {
  // Получить все участки
  async getDepartments(): Promise<Department[]> {
    return (await r2Storage.get(R2_KEYS.DEPARTMENTS)) || [];
  },

  // Сохранить участки
  async saveDepartments(departments: Department[]): Promise<void> {
    await r2Storage.put(R2_KEYS.DEPARTMENTS, departments);
  },

  // Добавить новый участок
  async addDepartment(department: Omit<Department, 'id'>): Promise<Department> {
    const departments = await this.getDepartments();
    const newDepartment: Department = {
      ...department,
      id: Date.now().toString()
    };
    departments.push(newDepartment);
    await this.saveDepartments(departments);
    return newDepartment;
  },

  // Получить участок по ID
  async getDepartmentById(id: string): Promise<Department | null> {
    const departments = await this.getDepartments();
    return departments.find(dept => dept.id === id) || null;
  }
};

/**
 * Управление продукцией в R2
 */
export const productR2Storage = {
  // Получить все продукты
  async getProducts(): Promise<Product[]> {
    return (await r2Storage.get(R2_KEYS.PRODUCTS)) || [];
  },

  // Получить продукт по ID
  async getProduct(id: string): Promise<Product | null> {
    const products = await this.getProducts();
    return products.find(p => p.id === id) || null;
  },

  // Сохранить продукты
  async saveProducts(products: Product[]): Promise<void> {
    await r2Storage.put(R2_KEYS.PRODUCTS, products);
  },

  // Добавить новый продукт
  async addProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const products = await this.getProducts();
    const newProduct: Product = {
      ...product,
      id: Date.now().toString()
    };
    products.push(newProduct);
    await this.saveProducts(products);
    return newProduct;
  },

  // Создать продукт (алиас для совместимости с формой)
  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    return this.addProduct(product);
  },

  // Обновить продукт
  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
    const products = await this.getProducts();
    const index = products.findIndex(prod => prod.id === id);
    
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      await this.saveProducts(products);
      return products[index];
    }
    
    return null;
  },

  // Удалить продукт
  async deleteProduct(id: string): Promise<boolean> {
    const products = await this.getProducts();
    const filtered = products.filter(prod => prod.id !== id);
    
    if (filtered.length !== products.length) {
      await this.saveProducts(filtered);
      return true;
    }
    
    return false;
  }
};

/**
 * Управление записями производства в R2
 */
export const productionR2Storage = {
  // Получить все записи производства
  async getProductionRecords(): Promise<ProductionRecord[]> {
    return (await r2Storage.get(R2_KEYS.PRODUCTION_RECORDS)) || [];
  },

  // Сохранить записи производства
  async saveProductionRecords(records: ProductionRecord[]): Promise<void> {
    await r2Storage.put(R2_KEYS.PRODUCTION_RECORDS, records);
  },

  // Добавить новую запись производства
  async addProductionRecord(record: Omit<ProductionRecord, 'id'>): Promise<ProductionRecord> {
    const records = await this.getProductionRecords();
    const newRecord: ProductionRecord = {
      ...record,
      id: Date.now().toString()
    };
    records.push(newRecord);
    await this.saveProductionRecords(records);
    return newRecord;
  },

  // Получить записи за определенную дату
  async getRecordsByDate(date: string): Promise<ProductionRecord[]> {
    const records = await this.getProductionRecords();
    return records.filter(record => record.date === date);
  },

  // Получить записи по сотруднику
  async getRecordsByEmployee(employeeId: string): Promise<ProductionRecord[]> {
    const records = await this.getProductionRecords();
    return records.filter(record => record.employeeId === employeeId);
  }
};

/**
 * Управление записями времени в R2
 */
export const timeR2Storage = {
  // Получить все записи времени
  async getTimeRecords(): Promise<TimeRecord[]> {
    return (await r2Storage.get(R2_KEYS.TIME_RECORDS)) || [];
  },

  // Сохранить записи времени
  async saveTimeRecords(records: TimeRecord[]): Promise<void> {
    await r2Storage.put(R2_KEYS.TIME_RECORDS, records);
  },

  // Добавить новую запись времени
  async addTimeRecord(record: Omit<TimeRecord, 'id'>): Promise<TimeRecord> {
    const records = await this.getTimeRecords();
    const newRecord: TimeRecord = {
      ...record,
      id: Date.now().toString()
    };
    records.push(newRecord);
    await this.saveTimeRecords(records);
    return newRecord;
  },

  // Получить записи за сегодня
  async getTodayRecords(): Promise<TimeRecord[]> {
    const today = new Date().toISOString().split('T')[0];
    const records = await this.getTimeRecords();
    return records.filter(record => record.date === today);
  },

  // Получить последнюю запись сотрудника
  async getLastRecordByEmployee(employeeId: string): Promise<TimeRecord | null> {
    const records = await this.getTimeRecords();
    const employeeRecords = records
      .filter(record => record.employeeId === employeeId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    
    return employeeRecords[0] || null;
  }
};

/**
 * Экспорт/импорт данных из R2
 */
export const r2DataManager = {
  // Экспорт всех данных в JSON
  async exportData(): Promise<string> {
    const data = {
      employees: await employeeR2Storage.getEmployees(),
      departments: await departmentR2Storage.getDepartments(),
      products: await productR2Storage.getProducts(),
      productionRecords: await productionR2Storage.getProductionRecords(),
      timeRecords: await timeR2Storage.getTimeRecords(),
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    return JSON.stringify(data, null, 2);
  },

  // Импорт данных в R2
  async importData(jsonData: string): Promise<boolean> {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.employees) await employeeR2Storage.saveEmployees(data.employees);
      if (data.departments) await departmentR2Storage.saveDepartments(data.departments);
      if (data.products) await productR2Storage.saveProducts(data.products);
      if (data.productionRecords) await productionR2Storage.saveProductionRecords(data.productionRecords);
      if (data.timeRecords) await timeR2Storage.saveTimeRecords(data.timeRecords);
      
      return true;
    } catch (error) {
      console.error('Ошибка импорта данных в R2:', error);
      return false;
    }
  },

  // Очистить все данные в R2
  async clearAllData(): Promise<void> {
    const keys = await r2Storage.list('production/');
    for (const key of keys) {
      await r2Storage.delete(key);
    }
  },

  // Загрузить демо-данные в R2
  async loadDemoData(): Promise<void> {
    const demoData = {
      employees: [
        {
          id: '1',
          name: 'Иванов Петр Сергеевич',
          position: 'Слесарь',
          department: 'Сборочный участок',
          status: 'active' as const,
          faceRegistered: true,
          createdAt: new Date().toISOString()
        },
        {
          id: '2', 
          name: 'Сидорова Мария Ивановна',
          position: 'Контролер',
          department: 'Контроль качества',
          status: 'active' as const,
          faceRegistered: false,
          createdAt: new Date().toISOString()
        }
      ],
      departments: [
        {
          id: '1',
          name: 'Сборочный участок',
          description: 'Основной сборочный цех',
          complexityFactor: 1.2,
          baseRate: 250,
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Контроль качества',
          description: 'Отдел технического контроля',
          complexityFactor: 1.1,
          baseRate: 280,
          createdAt: new Date().toISOString()
        }
      ],
      products: [
        {
          id: '1',
          name: 'Блок питания 12V',
          category: 'Электроника',
          sku: 'ELEC-001',
          price: 2500,
          unit: 'шт',
          productionTime: 2,
          dailyCapacity: 50,
          status: 'active' as const,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ]
    };

    await employeeR2Storage.saveEmployees(demoData.employees);
    await departmentR2Storage.saveDepartments(demoData.departments);
    await productR2Storage.saveProducts(demoData.products);
  }
};

// Экспортируем базовое хранилище для расширенного использования
export { r2Storage };
export type { R2Storage };
