/**
 * Страница регистрации Face ID
 */

import React, { useState, useRef } from 'react';
import MainLayout from '../components/Layout/MainLayout';

const FaceRegisterPage: React.FC = () => {
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const employees = [
    { id: '1', name: 'Иванов Петр Сергеевич', position: 'Слесарь' },
    { id: '2', name: 'Сидорова Мария Ивановна', position: 'Контролер' },
    { id: '3', name: 'Петров Алексей Владимирович', position: 'Наладчик' }
  ];

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      alert('Ошибка доступа к камере. Проверьте разрешения.');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        setPhoto(canvasRef.current.toDataURL('image/png'));
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
    }
  };

  const saveFaceData = () => {
    if (!selectedEmployee || !photo) {
      alert('Выберите сотрудника и сделайте фото');
      return;
    }
    alert('Данные Face ID успешно сохранены!');
    setSelectedEmployee('');
    setPhoto(null);
    stopCamera();
  };

  return (
    <MainLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Регистрация Face ID</h1>
        <p className="text-gray-600">Добавление биометрических данных сотрудников для системы контроля доступа</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Левая колонка - форма выбора сотрудника */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">👤 Выбор сотрудника</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Сотрудник
            </label>
            <select 
              value={selectedEmployee}
              onChange={(e) => setSelectedEmployee(e.target.value)}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Выберите сотрудника</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.name} - {emp.position}
                </option>
              ))}
            </select>
          </div>

          {selectedEmployee && (
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <h4 className="font-medium text-blue-900">Информация о сотруднике</h4>
              <p className="text-blue-700 text-sm">
                {employees.find(e => e.id === selectedEmployee)?.name}
              </p>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={isCameraActive ? stopCamera : startCamera}
              className={`w-full py-2 px-4 rounded transition-colors ${
                isCameraActive 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isCameraActive ? '📷 Остановить камеру' : '📷 Включить камеру'}
            </button>

            {isCameraActive && (
              <button
                onClick={capturePhoto}
                className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors"
              >
                📸 Сделать фото
              </button>
            )}
          </div>
        </div>

        {/* Правая колонка - камера и предпросмотр */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">📷 Съемка фото</h3>
          
          <div className="aspect-video bg-gray-100 rounded-lg mb-4 overflow-hidden">
            {isCameraActive ? (
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline
                className="w-full h-full object-cover"
              />
            ) : photo ? (
              <img 
                src={photo} 
                alt="Захваченное фото" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="text-4xl mb-2">📷</div>
                  <p>Включите камеру для начала съемки</p>
                </div>
              </div>
            )}
          </div>

          <canvas ref={canvasRef} className="hidden" />

          {photo && (
            <button
              onClick={saveFaceData}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              💾 Сохранить Face ID
            </button>
          )}
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
        <h4 className="font-medium text-yellow-800 mb-2">💡 Инструкция по регистрации:</h4>
        <ul className="text-yellow-700 text-sm space-y-1">
          <li>1. Выберите сотрудника из списка</li>
          <li>2. Включите камеру и попросите сотрудника встать перед ней</li>
          <li>3. Сделайте четкое фото лица сотрудника</li>
          <li>4. Сохраните данные Face ID</li>
        </ul>
      </div>
    </MainLayout>
  );
};

export default FaceRegisterPage;
