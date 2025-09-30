/**
 * Страница управления номенклатурой продукции с интеграцией R2 Storage
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Plus, Search, Filter, Edit, Trash2, Package, BarChart3, RefreshCw, Calendar, Zap } from 'lucide-react';
import { productR2Storage } from '../utils/r2Storage';
import { Product } from '../types';
import { StatCard } from '../components/common/StatCard';
import { MainLayout } from '../components/Layout/MainLayout';

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Загрузка продуктов из R2 Storage
  const loadProducts = async () => {
    try {
      setLoading(true);
      const productsData = await productR2Storage.getProducts();
      setProducts(productsData);
    } catch (error) {
      console.error('Ошибка загрузки продуктов:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Удаление продукта
  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm('Вы уверены, что хотите удалить этот продукт?')) {
      try {
        await productR2Storage.deleteProduct(productId);
        await loadProducts(); // Перезагружаем список
      } catch (error) {
        console.error('Ошибка удаления продукта:', error);
        alert('Ошибка при удалении продукта');
      }
    }
  };

  // Фильтрация продуктов
  const filteredProducts = products.filter((product: Product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Получение уникальных категорий
  const categories = ['all', ...Array.from(new Set(products.map((p: Product) => p.category)))]

  const ProductCard = ({ product }: { product: Product }) => (
    <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{product.name}</h3>
            <p className="text-gray-600 text-sm">SKU: {product.sku}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          product.status === 'active' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {product.status === 'active' ? 'Активен' : 'Неактивен'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Категория</p>
          <p className="font-medium">{product.category}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Цена</p>
          <p className="font-medium">{product.price} ₽</p>
        </div>
        <div>
          <p className="text-sm text-gray-600 flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            Время производства
          </p>
          <p className="font-medium">{product.productionTime} дней</p>
        </div>
        <div>
          <p className="text-sm text-gray-600 flex items-center">
            <Zap className="w-4 h-4 mr-1" />
            Дневная мощность
          </p>
          <p className="font-medium">{product.dailyCapacity} {product.unit}</p>
        </div>
      </div>

      <div className="flex space-x-2">
        <Link 
          to={`/products/edit/${product.id}`}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-center flex items-center justify-center space-x-2"
        >
          <Edit className="w-4 h-4" />
          <span>Редактировать</span>
        </Link>
        <button
          onClick={() => handleDeleteProduct(product.id)}
          className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
        >
          <Trash2 className="w-4 h-4" />
          <span>Удалить</span>
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <RefreshCw className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Загрузка продуктов...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          {/* Заголовок и кнопка добавления */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Номенклатура продукции</h1>
              <p className="text-gray-600 mt-2">Управление списком производимой продукции</p>
            </div>
            <Link
              to="/products/new"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Добавить продукт</span>
            </Link>
          </div>

          {/* Статистика */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard title="Всего продуктов" value={products.length} icon={Package} colorClass="bg-blue-500" />
            <StatCard title="Активных" value={products.filter((p: Product) => p.status === 'active').length} icon={BarChart3} colorClass="bg-green-500" />
            <StatCard title="Категорий" value={Array.from(new Set(products.map((p: Product) => p.category))).length} icon={Filter} colorClass="bg-purple-500" />
            <StatCard title="Низкий запас" value={products.filter((p: Product) => (typeof p.stock === 'number' && typeof p.minStock === 'number' && p.stock < p.minStock)).length} icon={Zap} colorClass="bg-red-500" />
          </div>

          {/* Поиск и фильтры */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Поиск по названию или SKU..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <label htmlFor="category-filter" className="sr-only">Категория</label>
                <select
                  id="category-filter"
                  aria-label="Фильтр по категории"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'Все категории' : category}
                    </option>
                  ))}
                </select>
                <button
                  onClick={loadProducts}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                >
                  <RefreshCw className="w-5 h-5" />
                  <span>Обновить</span>
                </button>
              </div>
            </div>
          </div>

          {/* Список продуктов */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Продукты не найдены</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm || selectedCategory !== 'all' 
                  ? 'Попробуйте изменить параметры поиска' 
                  : 'Добавьте первый продукт в номенклатуру'
                }
              </p>
              <Link
                to="/products/new"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Добавить продукт</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductsPage;
