import React, { useState } from 'react';
import { X, Edit2, Save, ZoomIn } from 'lucide-react';
import { OCRResult } from '../App';

interface ResultDetailProps {
  result: OCRResult;
  isEditing: boolean;
  onSave: (data: OCRResult['data']) => void;
  onClose: () => void;
}

export default function ResultDetail({
  result,
  isEditing,
  onSave,
  onClose
}: ResultDetailProps) {
  const [editData, setEditData] = useState(result.data);
  const [showFullImage, setShowFullImage] = useState(false);

  const handleSave = () => {
    onSave(editData);
  };

  const handleFieldChange = (field: keyof OCRResult['data'], value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-gray-900">Chi tiết kết quả OCR</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Image Preview - Left Side */}
            <div className="lg:w-1/2 flex-shrink-0">
              <div className="relative sticky top-4">
                <div className="aspect-video bg-gray-100 rounded overflow-hidden">
                  <img
                    src={result.imageUrl}
                    alt={result.fileName}
                    className="w-full h-full object-contain"
                  />
                </div>
                <button
                  onClick={() => setShowFullImage(true)}
                  className="absolute top-2 right-2 p-2 bg-black/50 hover:bg-black/70 text-white rounded transition-colors"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                
                <div className="mt-4 space-y-1">
                  <p className="text-gray-700">
                    <strong>File:</strong> {result.fileName}
                  </p>
                  <p className="text-gray-700">
                    <strong>Ngày upload:</strong> {result.uploadDate}
                  </p>
                </div>
              </div>
            </div>

            {/* Text Content - Right Side */}
            <div className="lg:w-1/2 flex-1">
              {/* OCR Data */}
              {result.status === 'completed' && (
                <div className="space-y-3">
                  <h4 className="text-gray-900">Thông tin OCR</h4>

                  {/* ID Number */}
                  <div>
                    <label className="block text-gray-700 mb-1">
                      Số CMND/CCCD
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.idNumber}
                        onChange={e => handleFieldChange('idNumber', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <p className="text-gray-900">{result.data.idNumber}</p>
                    )}
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-gray-700 mb-1">Họ và tên</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.fullName}
                        onChange={e => handleFieldChange('fullName', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <p className="text-gray-900">{result.data.fullName}</p>
                    )}
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="block text-gray-700 mb-1">Ngày sinh</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.dateOfBirth}
                        onChange={e =>
                          handleFieldChange('dateOfBirth', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <p className="text-gray-900">{result.data.dateOfBirth}</p>
                    )}
                  </div>

                  {/* Gender */}
                  <div>
                    <label className="block text-gray-700 mb-1">Giới tính</label>
                    {isEditing ? (
                      <select
                        value={editData.gender}
                        onChange={e => handleFieldChange('gender', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      >
                        <option value="Nam">Nam</option>
                        <option value="Nữ">Nữ</option>
                      </select>
                    ) : (
                      <p className="text-gray-900">{result.data.gender}</p>
                    )}
                  </div>

                  {/* Nationality */}
                  <div>
                    <label className="block text-gray-700 mb-1">Quốc tịch</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.nationality}
                        onChange={e =>
                          handleFieldChange('nationality', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <p className="text-gray-900">{result.data.nationality}</p>
                    )}
                  </div>

                  {/* Place of Origin */}
                  <div>
                    <label className="block text-gray-700 mb-1">Quê quán</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.placeOfOrigin}
                        onChange={e =>
                          handleFieldChange('placeOfOrigin', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <p className="text-gray-900">{result.data.placeOfOrigin}</p>
                    )}
                  </div>

                  {/* Place of Residence */}
                  <div>
                    <label className="block text-gray-700 mb-1">Nơi thường trú</label>
                    {isEditing ? (
                      <textarea
                        value={editData.placeOfResidence}
                        onChange={e =>
                          handleFieldChange('placeOfResidence', e.target.value)
                        }
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <p className="text-gray-900">{result.data.placeOfResidence}</p>
                    )}
                  </div>

                  {/* Expiry Date */}
                  <div>
                    <label className="block text-gray-700 mb-1">Ngày hết hạn</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.expiryDate}
                        onChange={e =>
                          handleFieldChange('expiryDate', e.target.value)
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                      />
                    ) : (
                      <p className="text-gray-900">{result.data.expiryDate}</p>
                    )}
                  </div>

                  {/* Save Button */}
                  {isEditing && (
                    <button
                      onClick={handleSave}
                      className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <Save className="w-5 h-5" />
                      Lưu thay đổi
                    </button>
                  )}
                </div>
              )}

              {result.status === 'processing' && (
                <div className="py-8 text-center">
                  <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-blue-600">Đang xử lý OCR...</p>
                </div>
              )}

              {result.status === 'failed' && (
                <div className="py-8 text-center">
                  <p className="text-red-600">
                    Không thể nhận diện giấy tờ. Vui lòng upload lại với ảnh rõ nét hơn.
                  </p>
                </div>
              )}

              {result.status === 'pending' && (
                <div className="py-8 text-center">
                  <p className="text-yellow-600">Đang chờ xử lý...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full Image Modal */}
      {showFullImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setShowFullImage(false)}
        >
          <button
            onClick={() => setShowFullImage(false)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={result.imageUrl}
            alt={result.fileName}
            className="max-w-full max-h-full object-contain"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}