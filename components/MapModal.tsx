import React, { useState } from 'react';

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddressSelect: (address: string) => void;
}

export const MapModal: React.FC<MapModalProps> = ({ isOpen, onClose, onAddressSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAddress, setSelectedAddress] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would use a geocoding API.
    // Here, we'll just simulate a result.
    if (searchQuery.trim()) {
        setSelectedAddress(`123 Đường ${searchQuery}, Phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh`);
    } else {
        setSelectedAddress('227 Đ. Nguyễn Văn Cừ, Phường 4, Quận 5, Thành phố Hồ Chí Minh')
    }
  };

  const handleConfirm = () => {
    if (selectedAddress) {
      onAddressSelect(selectedAddress);
    }
  };
  
  React.useEffect(() => {
    if (isOpen) {
        setSearchQuery('');
        setSelectedAddress('');
    }
  }, [isOpen])

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full flex flex-col max-h-[80vh]" onClick={e => e.stopPropagation()}>
        <header className="p-4 border-b">
          <h2 className="text-xl font-bold text-brand-text">Chọn địa chỉ giao hàng</h2>
        </header>

        <div className="p-4 flex-1 flex flex-col">
            <form onSubmit={handleSearch} className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm kiếm địa chỉ..."
                    className="flex-grow block w-full rounded-md border-gray-300 shadow-sm focus:border-brand-green focus:ring-brand-green sm:text-sm"
                />
                <button type="submit" className="px-4 py-2 bg-brand-green text-white rounded-md hover:bg-green-700">Tìm</button>
            </form>

            <div className="flex-1 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 mb-4">
                <p>[Bản đồ mô phỏng]</p>
            </div>
            
            <div className="bg-gray-50 p-3 rounded-md">
                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ đã chọn:</label>
                <p className="text-sm text-brand-text h-10">{selectedAddress || 'Vui lòng tìm kiếm hoặc chọn 1 điểm trên bản đồ.'}</p>
            </div>
        </div>

        <footer className="p-4 bg-gray-50 border-t flex justify-end space-x-3">
          <button onClick={onClose} className="px-6 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Hủy</button>
          <button 
            onClick={handleConfirm}
            disabled={!selectedAddress}
            className="px-6 py-2 bg-brand-green text-white rounded-md text-sm font-medium hover:bg-green-700 disabled:bg-gray-400"
          >
            Xác nhận địa chỉ
          </button>
        </footer>
      </div>
    </div>
  );
};