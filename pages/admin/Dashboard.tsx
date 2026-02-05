import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { productService } from '../../services/dbService';
import { Product, ProductFormData, MainCategory, SubCategory } from '../../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    description: '',
    price: 0,
    mainCategory: MainCategory.FOOD,
    subCategory: SubCategory.BREAKFAST,
    imageUrl: '',
    isFeatured: false,
    isAvailable: true
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/admin/login');
      return;
    }
    loadProducts();
  }, [navigate]);

  const loadProducts = () => {
    setProducts(productService.getAll());
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const handleCreateNew = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: 0,
      mainCategory: MainCategory.FOOD,
      subCategory: SubCategory.BREAKFAST,
      imageUrl: '',
      isFeatured: false,
      isAvailable: true
    });
    setIsModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      mainCategory: product.mainCategory,
      subCategory: product.subCategory,
      imageUrl: product.imageUrl,
      isFeatured: product.isFeatured,
      isAvailable: product.isAvailable
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      productService.delete(id);
      loadProducts();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      productService.update(editingProduct.id, formData);
    } else {
      productService.create(formData);
    }
    setIsModalOpen(false);
    loadProducts();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
        setFormData(prev => ({ ...prev, [name]: parseFloat(value) }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Filter Logic
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || p.mainCategory === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Admin Nav */}
      <nav className="bg-stone-900 text-cream px-4 py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
             <span className="font-serif font-bold text-xl">Admin Dashboard</span>
             <span className="bg-stone-700 text-xs px-2 py-1 rounded text-stone-300">Fresh as a Daisy</span>
          </div>
          <button 
            onClick={handleLogout}
            className="text-sm bg-stone-800 hover:bg-red-900 px-4 py-2 rounded transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-lg shadow-sm border border-stone-200">
          <div className="flex gap-4 w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Search products..." 
              className="border border-stone-300 p-2 rounded w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="border border-stone-300 p-2 rounded"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value={MainCategory.FOOD}>{MainCategory.FOOD}</option>
              <option value={MainCategory.DRINKS}>{MainCategory.DRINKS}</option>
            </select>
          </div>
          <button 
            onClick={handleCreateNew}
            className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded font-medium shadow-sm transition-colors w-full md:w-auto"
          >
            + Add Product
          </button>
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto border border-stone-200">
          <table className="min-w-full divide-y divide-stone-200">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-stone-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-stone-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-stone-200">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-stone-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0 bg-stone-200 rounded overflow-hidden">
                        {product.imageUrl && <img className="h-10 w-10 object-cover" src={product.imageUrl} alt="" />}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-stone-900">{product.name}</div>
                        <div className="text-xs text-stone-500 truncate max-w-[200px]">{product.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-stone-900">{product.mainCategory}</div>
                    <div className="text-xs text-stone-500">{product.subCategory}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-900">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {product.isAvailable ? (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Available
                      </span>
                    ) : (
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                        Unavailable
                      </span>
                    )}
                    {product.isFeatured && (
                       <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                       Featured
                     </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                        onClick={() => handleEdit(product)}
                        className="text-coffee-700 hover:text-coffee-900 mr-4"
                    >
                        Edit
                    </button>
                    <button 
                        onClick={() => handleDelete(product.id)}
                        className="text-red-600 hover:text-red-900"
                    >
                        Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="flex justify-between items-center p-6 border-b border-stone-200">
                <h3 className="text-lg font-bold text-stone-900">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <button 
                    onClick={() => setIsModalOpen(false)}
                    className="text-stone-400 hover:text-stone-600"
                >
                    ✕
                </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-stone-700">Product Name</label>
                        <input required type="text" name="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2" />
                    </div>
                    
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-stone-700">Description</label>
                        <textarea required name="description" value={formData.description} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2 h-20" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700">Price ($)</label>
                        <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700">Image URL</label>
                        <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2" placeholder="https://..." />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700">Main Category</label>
                        <select name="mainCategory" value={formData.mainCategory} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2">
                            {Object.values(MainCategory).map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-stone-700">Sub Category</label>
                        <select name="subCategory" value={formData.subCategory} onChange={handleChange} className="mt-1 block w-full border border-stone-300 rounded-md shadow-sm p-2">
                            {Object.values(SubCategory).map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center space-x-4 pt-4">
                        <label className="flex items-center">
                            <input type="checkbox" name="isAvailable" checked={formData.isAvailable} onChange={handleChange} className="rounded border-stone-300 text-coffee-600 shadow-sm focus:border-coffee-300 focus:ring focus:ring-coffee-200 focus:ring-opacity-50" />
                            <span className="ml-2 text-sm text-stone-700">Available</span>
                        </label>
                        <label className="flex items-center">
                            <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} className="rounded border-stone-300 text-coffee-600 shadow-sm focus:border-coffee-300 focus:ring focus:ring-coffee-200 focus:ring-opacity-50" />
                            <span className="ml-2 text-sm text-stone-700">Featured</span>
                        </label>
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-stone-300 rounded-md text-stone-700 hover:bg-stone-50">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-stone-900 text-white rounded-md hover:bg-stone-800">Save Product</button>
                </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;