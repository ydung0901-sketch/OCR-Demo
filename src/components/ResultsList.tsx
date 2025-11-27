import React, { useState } from 'react';
import {
  Search,
  Eye,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  Loader,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { OCRResult } from '../App';
import ResultDetail from './ResultDetail';

interface ResultsListProps {
  results: OCRResult[];
  onUpdateResult: (id: string, data: OCRResult['data']) => void;
  onDeleteResult: (id: string) => void;
  currentUser: string;
}

const statusConfig = {
  completed: {
    label: 'Hoàn thành',
    color: 'text-green-700 bg-green-100',
    icon: CheckCircle
  },
  processing: {
    label: 'Đang xử lý',
    color: 'text-blue-700 bg-blue-100',
    icon: Loader
  },
  failed: {
    label: 'Thất bại',
    color: 'text-red-700 bg-red-100',
    icon: XCircle
  },
  pending: {
    label: 'Chờ xử lý',
    color: 'text-yellow-700 bg-yellow-100',
    icon: Clock
  }
};

type SortField = 'uploadDate' | 'fileName' | 'status' | 'fullName';
type SortDirection = 'asc' | 'desc';

export default function ResultsList({
  results,
  onUpdateResult,
  onDeleteResult,
  currentUser
}: ResultsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedResult, setSelectedResult] = useState<OCRResult | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [sortField, setSortField] = useState<SortField>('uploadDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [showImageModal, setShowImageModal] = useState<string | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredResults = results
    .filter(result => {
      const matchesSearch =
        result.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.data.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        result.data.idNumber.includes(searchTerm);

      const matchesFilter =
        filterStatus === 'all' || result.status === filterStatus;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      let comparison = 0;
      
      switch (sortField) {
        case 'uploadDate':
          comparison = new Date(a.uploadDate).getTime() - new Date(b.uploadDate).getTime();
          break;
        case 'fileName':
          comparison = a.fileName.localeCompare(b.fileName);
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
        case 'fullName':
          comparison = a.data.fullName.localeCompare(b.data.fullName);
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

  const handleView = (result: OCRResult) => {
    setSelectedResult(result);
    setIsEditing(false);
  };

  const handleEdit = (result: OCRResult) => {
    setSelectedResult(result);
    setIsEditing(true);
  };

  const handleSave = (updatedData: OCRResult['data']) => {
    if (selectedResult) {
      onUpdateResult(selectedResult.id, updatedData);
      setSelectedResult({ ...selectedResult, data: updatedData });
      setIsEditing(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa kết quả này?')) {
      onDeleteResult(id);
      if (selectedResult?.id === id) {
        setSelectedResult(null);
      }
    }
  };

  const statusCounts = {
    all: results.length,
    completed: results.filter(r => r.status === 'completed').length,
    processing: results.filter(r => r.status === 'processing').length,
    failed: results.filter(r => r.status === 'failed').length,
    pending: results.filter(r => r.status === 'pending').length
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4 inline ml-1" />
    ) : (
      <ChevronDown className="w-4 h-4 inline ml-1" />
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-gray-900 mb-6">Danh sách kết quả OCR</h2>

        {/* Search */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên file, họ tên, số CMND/CCCD..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              filterStatus === 'all'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
            }`}
          >
            Tất cả ({statusCounts.all})
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              filterStatus === 'completed'
                ? 'bg-green-600 text-white border-green-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
            }`}
          >
            Hoàn thành ({statusCounts.completed})
          </button>
          <button
            onClick={() => setFilterStatus('processing')}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              filterStatus === 'processing'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
            }`}
          >
            Đang xử lý ({statusCounts.processing})
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              filterStatus === 'pending'
                ? 'bg-yellow-600 text-white border-yellow-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
            }`}
          >
            Chờ xử lý ({statusCounts.pending})
          </button>
          <button
            onClick={() => setFilterStatus('failed')}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              filterStatus === 'failed'
                ? 'bg-red-600 text-white border-red-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
            }`}
          >
            Thất bại ({statusCounts.failed})
          </button>
        </div>
      </div>

      {/* Table */}
      {filteredResults.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Không tìm thấy kết quả nào</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    STT
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Ảnh
                  </th>
                  <th
                    className="px-4 py-3 text-left text-gray-700 whitespace-nowrap cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('fileName')}
                  >
                    Tên file <SortIcon field="fileName" />
                  </th>
                  <th
                    className="px-4 py-3 text-left text-gray-700 whitespace-nowrap cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('uploadDate')}
                  >
                    Thời gian upload <SortIcon field="uploadDate" />
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Người upload
                  </th>
                  <th
                    className="px-4 py-3 text-left text-gray-700 whitespace-nowrap cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('status')}
                  >
                    Trạng thái <SortIcon field="status" />
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Số CMND/CCCD
                  </th>
                  <th
                    className="px-4 py-3 text-left text-gray-700 whitespace-nowrap cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('fullName')}
                  >
                    Họ và tên <SortIcon field="fullName" />
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Ngày sinh
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Giới tính
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Quê quán
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Nơi thường trú
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Ngày hết hạn
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 whitespace-nowrap">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredResults.map((result, index) => {
                  const StatusIcon = statusConfig[result.status].icon;
                  return (
                    <tr key={result.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3">
                        <div
                          className="w-16 h-16 bg-gray-100 rounded overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => setShowImageModal(result.imageUrl)}
                        >
                          <img
                            src={result.imageUrl}
                            alt={result.fileName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-900 max-w-xs">
                        <div className="truncate" title={result.fileName}>
                          {result.fileName}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                        {result.uploadDate}
                      </td>
                      <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                        {result.uploadedBy}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs whitespace-nowrap ${
                            statusConfig[result.status].color
                          }`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig[result.status].label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                        {result.data.idNumber || '-'}
                      </td>
                      <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                        {result.data.fullName || '-'}
                      </td>
                      <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                        {result.data.dateOfBirth || '-'}
                      </td>
                      <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                        {result.data.gender || '-'}
                      </td>
                      <td className="px-4 py-3 text-gray-900 max-w-xs">
                        <div className="truncate" title={result.data.placeOfOrigin}>
                          {result.data.placeOfOrigin || '-'}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-900 max-w-xs">
                        <div className="truncate" title={result.data.placeOfResidence}>
                          {result.data.placeOfResidence || '-'}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-900 whitespace-nowrap">
                        {result.data.expiryDate || '-'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2 whitespace-nowrap">
                          <button
                            onClick={() => handleView(result)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          {result.status === 'completed' && (
                            <button
                              onClick={() => handleEdit(result)}
                              className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                              title="Sửa"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(result.id)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Xóa"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full my-8">
            <ResultDetail
              result={selectedResult}
              isEditing={isEditing}
              onSave={handleSave}
              onClose={() => setSelectedResult(null)}
            />
          </div>
        </div>
      )}

      {/* Image Modal */}
      {showImageModal && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setShowImageModal(null)}
        >
          <button
            onClick={() => setShowImageModal(null)}
            className="absolute top-4 right-4 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded transition-colors"
          >
            Đóng
          </button>
          <img
            src={showImageModal}
            alt="Preview"
            className="max-w-full max-h-full object-contain"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}