/**
 * Форма создания/редактирования продукта
 */

import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Save, Package } from 'lucide-react';
import { productR2Storage } from '../utils/r2Storage';
import { Product, toIso } from '../types';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const productSchema = z.object({
  name: z.string().min(2, 'Минимум 2 символа'),
  sku: z.string().min(2, 'Минимум 2 символа'),
  category: z.string().min(2, 'Минимум 2 символа'),
  price: z.coerce.number().nonnegative('Не может быть отрицательным'),
  productionTime: z.coerce.number().nonnegative('Не может быть отрицательным'),
  dailyCapacity: z.coerce.number().int().nonnegative('Не может быть отрицательным'),
  unit: z.string().min(1),
  status: z.enum(['active', 'inactive'])
});

type ProductFormValues = z.infer<typeof productSchema>;

const ProductForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, reset } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      sku: '',
      category: '',
      price: 0,
      productionTime: 0,
      dailyCapacity: 0,
      unit: 'шт',
      status: 'active'
    }
  });
  const [loading, setLoading] = React.useState(false);

  // Загрузка данных продукта для редактирования
  useEffect(() => {
    if (isEdit && id) {
      const loadProduct = async () => {
        setLoading(true);
        try {
          const product = await productR2Storage.getProduct(id);
          if (product) {
            reset({
              name: product.name,
              sku: product.sku,
              category: product.category,
              price: product.price,
              productionTime: product.productionTime,
              dailyCapacity: product.dailyCapacity,
              unit: product.unit,
              status: product.status
            })
          }
        } catch (error) {
          console.error('Ошибка загрузки продукта:', error);
        } finally {
          setLoading(false);
        }
      };
      loadProduct();
    }
  }, [id, isEdit]);

  const onSubmit = async (values: ProductFormValues) => {
    const now = toIso(new Date())
    const productData: Omit<Product, 'id'> = {
      ...values,
      createdAt: now,
      updatedAt: now
    }
    try {
      if (isEdit && id) {
        await productR2Storage.updateProduct(id, { ...productData, updatedAt: toIso(new Date()) })
      } else {
        await productR2Storage.createProduct(productData)
      }
      navigate('/products')
    } catch (err) {
      console.error('Ошибка сохранения продукта:', err)
      alert('Ошибка при сохранении продукта')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-8 h-8 animate-pulse mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Загрузка данных продукта...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Заголовок */}
      <div className="mb-6">
        <button 
          onClick={() => navigate('/products')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Назад к списку
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isEdit ? 'Редактирование продукта' : 'Добавление нового продукта'}
            </h1>
            <p className="text-gray-600 mt-1">
              {isEdit ? 'Внесите изменения в данные продукта' : 'Заполните информацию о новом продукте'}
            </p>
          </div>
        </div>
      </div>

      {/* Форма */}
      <div className="max-w-2xl mx-auto">
  <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow p-6" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Основная информация */}
            <div className="md:col-span-2">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Основная информация</h2>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Название продукта *
              </label>
              <input
                type="text"
                {...register('name')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Введите название продукта"
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Артикул (SKU) *
              </label>
              <input
                type="text"
                {...register('sku')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Введите артикул"
                aria-invalid={!!errors.sku}
              />
              {errors.sku && <p className="mt-1 text-sm text-red-600">{errors.sku.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Категория *
              </label>
              <input
                type="text"
                {...register('category')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Введите категорию"
                aria-invalid={!!errors.category}
              />
              {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Статус
              </label>
              <select
                id="product-status"
                {...register('status')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Статус продукта"
              >
                <option value="active">Активен</option>
                <option value="inactive">Неактивен</option>
              </select>
            </div>

            {/* Производственные параметры */}
            <div className="md:col-span-2 mt-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Производственные параметры</h2>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Цена (₽) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                {...register('price')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                aria-invalid={!!errors.price}
              />
              {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Время производства (часы) *
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                {...register('productionTime')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.0"
                aria-invalid={!!errors.productionTime}
              />
              {errors.productionTime && <p className="mt-1 text-sm text-red-600">{errors.productionTime.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Дневная мощность *
              </label>
              <input
                type="number"
                min="0"
                {...register('dailyCapacity')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0"
                aria-invalid={!!errors.dailyCapacity}
              />
              {errors.dailyCapacity && <p className="mt-1 text-sm text-red-600">{errors.dailyCapacity.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Единица измерения *
              </label>
              <select
                id="product-unit"
                {...register('unit')}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Единица измерения"
              >
                <option value="шт">Штуки</option>
                <option value="кг">Килограммы</option>
                <option value="л">Литры</option>
                <option value="м">Метры</option>
                <option value="уп">Упаковки</option>
              </select>
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50"
            >
              <Save className="w-5 h-5 mr-2" />
              {isSubmitting ? 'Сохранение...' : (isEdit ? 'Сохранить изменения' : 'Создать продукт')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
