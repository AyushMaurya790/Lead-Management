import React, { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import SearchBar from './components/SearchBar';
import FilterOptions from './components/FilterOptions';
import Modal from './components/Modal';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import { productAPI } from './services/api';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    stockStatus: ''
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProducts = async (params = {}) => {
    setLoading(true);
    try {
      const response = await productAPI.getAll(params);
      setProducts(response.data.data);
    } catch (error) {
      showToast('Failed to fetch products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleSearch = () => {
    const params = { search: searchTerm, ...filters };
    fetchProducts(params);
  };

  const handleApplyFilters = () => {
    const params = { search: searchTerm, ...filters };
    fetchProducts(params);
  };

  const handleResetFilters = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      stockStatus: ''
    });
    setSearchTerm('');
    fetchProducts();
  };

  const handleCreateProduct = async (productData) => {
    try {
      await productAPI.create(productData);
      showToast('Product created successfully');
      setIsModalOpen(false);
      fetchProducts();
    } catch (error) {
      showToast(error.response?.data?.error || 'Failed to create product', 'error');
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      await productAPI.update(editingProduct._id, productData);
      showToast('Product updated successfully');
      setIsModalOpen(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      showToast(error.response?.data?.error || 'Failed to update product', 'error');
    }
  };

  const handleDeleteProduct = async () => {
    try {
      await productAPI.delete(deleteProduct._id);
      showToast('Product deleted successfully');
      setDeleteProduct(null);
      fetchProducts();
    } catch (error) {
      showToast(error.response?.data?.error || 'Failed to delete product', 'error');
    }
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-8 flex items-center justify-between">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 drop-shadow-lg tracking-tight">Product Management</h1>
          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 hover:from-blue-600 hover:to-purple-600 transition-all duration-200 font-semibold text-lg"
          >
            <Plus size={22} />
            Add Product
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-10">
          <div className="lg:col-span-3 space-y-6">
            <div className="flex gap-4 items-center">
              <div className="flex-1">
                <SearchBar
                  value={searchTerm}
                  onChange={setSearchTerm}
                  onSearch={handleSearch}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <FilterOptions
                filters={filters}
                onChange={setFilters}
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6">
          <ProductList
            products={products}
            loading={loading}
            onEdit={openEditModal}
            onDelete={setDeleteProduct}
          />
        </div>
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        title={editingProduct ? 'Edit Product' : 'Create New Product'}
      >
        <ProductForm
          product={editingProduct}
          onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingProduct(null);
          }}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteProduct}
        onClose={() => setDeleteProduct(null)}
        onConfirm={handleDeleteProduct}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteProduct?.name}"? This action cannot be undone.`}
      />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}
    </div>
  );
}

export default App;
