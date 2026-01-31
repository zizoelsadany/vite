import React, { useState } from 'react';
import { Download, Upload, Save, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DataBackup: React.FC = () => {
  const { state } = useApp();
  const [importData, setImportData] = useState('');
  const [message, setMessage] = useState('');

  // Export all data to JSON file
  const exportData = () => {
    try {
      const dataToExport = {
        version: '1.0',
        timestamp: new Date().toISOString(),
        data: {
          vetInfo: state.vetInfo,
          projects: state.projects,
          courses: state.courses,
          darkMode: state.darkMode
        }
      };

      const dataStr = JSON.stringify(dataToExport, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `vet-website-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setMessage('✅ تم تصدير البيانات بنجاح!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ حدث خطأ أثناء التصدير');
      console.error('Export error:', error);
    }
  };

  // Import data from JSON file
  const importDataFromFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedData = JSON.parse(content);
        
        // Validate data structure
        if (importedData.data && 
            importedData.data.vetInfo && 
            importedData.data.projects && 
            importedData.data.courses) {
          
          setImportData(content);
          setMessage('✅ تم استيراد الملف بنجاح! اضغط "استعادة البيانات" لتطبيقها.');
        } else {
          setMessage('❌ ملف النسخة الاحتياطية غير صالح');
        }
      } catch (error) {
        setMessage('❌ خطأ في قراءة الملف');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
  };

  // Restore data from imported JSON
  const restoreData = () => {
    try {
      const importedData = JSON.parse(importData);
      
      if (importedData.data) {
        // Save to localStorage
        localStorage.setItem('vet-vetInfo', JSON.stringify(importedData.data.vetInfo));
        localStorage.setItem('vet-projects', JSON.stringify(importedData.data.projects));
        localStorage.setItem('vet-courses', JSON.stringify(importedData.data.courses));
        localStorage.setItem('vet-darkMode', JSON.stringify(importedData.data.darkMode));

        setMessage('✅ تم استعادة البيانات بنجاح! قم بتحديث الصفحة.');
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    } catch (error) {
      setMessage('❌ خطأ في استعادة البيانات');
      console.error('Restore error:', error);
    }
  };

  // Clear all data
  const clearAllData = () => {
    if (window.confirm('هل أنت متأكد من حذف جميع البيانات؟ هذا الإجراء لا يمكن التراجع عنه.')) {
      localStorage.removeItem('vet-vetInfo');
      localStorage.removeItem('vet-projects');
      localStorage.removeItem('vet-courses');
      localStorage.removeItem('vet-darkMode');
      
      setMessage('✅ تم حذف جميع البيانات. قم بتحديث الصفحة.');
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        نسخ احتياطي واستعادة البيانات
      </h2>
      
      {message && (
        <div className="mb-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded-lg">
          {message}
        </div>
      )}

      <div className="space-y-6">
        {/* Export Section */}
        <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
            <Download className="h-5 w-5 mr-2" />
            تصدير البيانات
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            قم بتصدير جميع بيانات الموقع (المعلومات الشخصية، المشاريع، الكورسات، والصور) إلى ملف نسخة احتياطية.
          </p>
          <button
            onClick={exportData}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
          >
            <Download className="h-4 w-4 mr-2" />
            تحميل نسخة احتياطية
          </button>
        </div>

        {/* Import Section */}
        <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
            <Upload className="h-5 w-5 mr-2" />
            استعادة البيانات
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            قم باستعادة البيانات من ملف نسخة احتياطية محفوظ مسبقاً.
          </p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                اختر ملف النسخة الاحتياطية
              </label>
              <input
                type="file"
                accept=".json"
                onChange={importDataFromFile}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {importData && (
              <button
                onClick={restoreData}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                استعادة البيانات
              </button>
            )}
          </div>
        </div>

        {/* Clear Data Section */}
        <div className="border border-red-200 dark:border-red-600 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-3">
            حذف جميع البيانات
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            قم بحذف جميع البيانات وإعادة الموقع إلى الحالة الافتراضية.
          </p>
          <button
            onClick={clearAllData}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            حذف جميع البيانات
          </button>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-600 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3">
            📋 كيفية الاستخدام
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
            <li>لحفظ بياناتك: اضغط "تحميل نسخة احتياطية"</li>
            <li>احفظ الملف في مكان آمن على جهازك</li>
            <li>لنقل البيانات لجهاز آخر: انقل ملف النسخة الاحتياطية</li>
            <li>في الجهاز الجديد: اختر الملف واضغط "استعادة البيانات"</li>
            <li>البيانات تشمل: الصور، المشاريع، الكورسات، والمعلومات الشخصية</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default DataBackup;
