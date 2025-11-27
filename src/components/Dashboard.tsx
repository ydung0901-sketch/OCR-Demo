import React, { useState } from 'react';
import { Upload, List, LogOut, FileText } from 'lucide-react';
import UploadDocument from './UploadDocument';
import ResultsList from './ResultsList';
import { OCRResult } from '../App';
import logo from 'figma:asset/9a5ae37efc6701e7bae41652404ee53ce2df7ebf.png';

interface DashboardProps {
  user: { email: string; name: string };
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'results'>('upload');
  const [ocrResults, setOcrResults] = useState<OCRResult[]>([
    {
      id: '1',
      fileName: 'cmnd_nguyen_van_a.jpg',
      imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
      uploadDate: '2024-01-15 10:30:00',
      uploadedBy: user.name,
      status: 'completed',
      data: {
        idNumber: '001234567890',
        fullName: 'NGUYỄN VĂN A',
        dateOfBirth: '01/01/1990',
        gender: 'Nam',
        nationality: 'Việt Nam',
        placeOfOrigin: 'Hà Nội',
        placeOfResidence: '123 Đường ABC, Quận 1, TP. Hồ Chí Minh',
        expiryDate: '01/01/2035'
      }
    },
    {
      id: '2',
      fileName: 'cccd_tran_thi_b.jpg',
      imageUrl: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80',
      uploadDate: '2024-01-14 15:45:00',
      uploadedBy: user.name,
      status: 'completed',
      data: {
        idNumber: '098765432100',
        fullName: 'TRẦN THỊ B',
        dateOfBirth: '15/05/1992',
        gender: 'Nữ',
        nationality: 'Việt Nam',
        placeOfOrigin: 'Đà Nẵng',
        placeOfResidence: '456 Đường XYZ, Quận 3, TP. Hồ Chí Minh',
        expiryDate: '15/05/2042'
      }
    },
    {
      id: '3',
      fileName: 'cccd_processing.jpg',
      imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
      uploadDate: '2024-01-16 09:15:00',
      uploadedBy: user.name,
      status: 'processing',
      data: {
        idNumber: '',
        fullName: '',
        dateOfBirth: '',
        gender: '',
        nationality: '',
        placeOfOrigin: '',
        placeOfResidence: '',
        expiryDate: ''
      }
    },
    {
      id: '4',
      fileName: 'cccd_failed.jpg',
      imageUrl: 'https://images.unsplash.com/photo-1554224311-beee4ece8c35?w=800&q=80',
      uploadDate: '2024-01-13 14:20:00',
      uploadedBy: user.name,
      status: 'failed',
      data: {
        idNumber: '',
        fullName: '',
        dateOfBirth: '',
        gender: '',
        nationality: '',
        placeOfOrigin: '',
        placeOfResidence: '',
        expiryDate: ''
      }
    }
  ]);

  const handleUpload = (files: File[]) => {
    const newResults: OCRResult[] = files.map((file, index) => ({
      id: Date.now().toString() + index,
      fileName: file.name,
      imageUrl: URL.createObjectURL(file),
      uploadDate: new Date().toLocaleString('vi-VN'),
      uploadedBy: user.name,
      status: 'pending',
      data: {
        idNumber: '',
        fullName: '',
        dateOfBirth: '',
        gender: '',
        nationality: '',
        placeOfOrigin: '',
        placeOfResidence: '',
        expiryDate: ''
      }
    }));

    setOcrResults([...newResults, ...ocrResults]);

    // Simulate OCR processing
    newResults.forEach((result, index) => {
      setTimeout(() => {
        setOcrResults(prev => 
          prev.map(r => 
            r.id === result.id 
              ? { ...r, status: 'processing' as const }
              : r
          )
        );

        setTimeout(() => {
          setOcrResults(prev => 
            prev.map(r => 
              r.id === result.id 
                ? {
                    ...r,
                    status: 'completed' as const,
                    data: {
                      idNumber: `00${Math.floor(Math.random() * 1000000000)}`,
                      fullName: 'NGUYỄN VĂN ' + String.fromCharCode(65 + index),
                      dateOfBirth: `${Math.floor(Math.random() * 28 + 1)}/${Math.floor(Math.random() * 12 + 1)}/199${Math.floor(Math.random() * 10)}`,
                      gender: Math.random() > 0.5 ? 'Nam' : 'Nữ',
                      nationality: 'Việt Nam',
                      placeOfOrigin: 'Hà Nội',
                      placeOfResidence: `${Math.floor(Math.random() * 999)} Đường ABC, Quận ${Math.floor(Math.random() * 12 + 1)}, TP. Hồ Chí Minh`,
                      expiryDate: `01/01/20${30 + Math.floor(Math.random() * 20)}`
                    }
                  }
                : r
            )
          );
        }, 3000);
      }, 1000);
    });

    setActiveTab('results');
  };

  const handleUpdateResult = (id: string, updatedData: OCRResult['data']) => {
    setOcrResults(prev =>
      prev.map(r => (r.id === id ? { ...r, data: updatedData } : r))
    );
  };

  const handleDeleteResult = (id: string) => {
    setOcrResults(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={logo} alt="VIN SMART FUTURE" className="h-10" />
              <div className="border-l border-gray-300 pl-4">
                <h1 className="text-red-900">Hệ thống OCR GTTT</h1>
                <p className="text-gray-600">Xin chào, {user.name}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-4">
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === 'upload'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Upload className="w-5 h-5" />
              Upload GTTT
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === 'results'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <List className="w-5 h-5" />
              Kết quả OCR ({ocrResults.length})
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'upload' && <UploadDocument onUpload={handleUpload} />}
        {activeTab === 'results' && (
          <ResultsList
            results={ocrResults}
            onUpdateResult={handleUpdateResult}
            onDeleteResult={handleDeleteResult}
            currentUser={user.name}
          />
        )}
      </main>
    </div>
  );
}