import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Plus, Edit2, Trash2, X, Save, Upload, Package, Search, Filter, Users, Shield, UserPlus, Trash } from 'lucide-react';
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, auth, OperationType, handleFirestoreError } from '../firebase';
import { useProducts } from '../hooks/useProducts';
import { useAuth } from '../hooks/useAuth';
import { useUsers } from '../hooks/useUsers';
import { Product, UserProfile, UserRole } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const productSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  description: z.string().optional(),
  price: z.number().min(0, 'Price must be positive'),
  imageUrl: z.string().min(1, 'Image is required'),
  category: z.string().min(1, 'Category is required'),
});

const userSchema = z.object({
  email: z.string().email('Invalid email'),
  role: z.enum(['admin', 'manager', 'employee']),
  displayName: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;
type UserFormData = z.infer<typeof userSchema>;

export default function AdminDashboard() {
  const { products, loading: productsLoading } = useProducts();
  const { users, loading: usersLoading } = useUsers();
  const { profile, isManager, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<'products' | 'users'>('products');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (limit to ~700KB for base64 storage in Firestore to stay under 1MB total doc size)
    if (file.size > 700 * 1024) {
      alert("Image is too large. Please select an image under 700KB for better performance and storage.");
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setValue('imageUrl', base64String, { shouldValidate: true, shouldDirty: true });
      setImagePreview(base64String);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { register, handleSubmit, reset, formState: { errors }, setValue, watch } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
  });

  const { register: registerUser, handleSubmit: handleSubmitUser, reset: resetUser, formState: { errors: userErrors } } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
  });

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const onSubmit = async (data: ProductFormData) => {
    try {
      if (editingProduct) {
        const productRef = doc(db, 'products', editingProduct.id);
        await updateDoc(productRef, {
          ...data,
          updatedAt: serverTimestamp(),
          updatedBy: auth.currentUser?.uid
        });
      } else {
        await addDoc(collection(db, 'products'), {
          ...data,
          updatedAt: serverTimestamp(),
          updatedBy: auth.currentUser?.uid
        });
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      reset();
      setImagePreview(null);
    } catch (error) {
      handleFirestoreError(error, editingProduct ? OperationType.UPDATE : OperationType.CREATE, 'products');
    }
  };

  const onUserSubmit = async (data: UserFormData) => {
    try {
      // For simplicity, we use email as ID or a random ID if we don't have the UID yet.
      // In a real app, you'd probably have a cloud function to create the user in Auth too.
      // Here we just add to the users collection.
      const userRef = doc(collection(db, 'users'));
      await setDoc(userRef, data);
      setIsUserModalOpen(false);
      resetUser();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'users');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `products/${id}`);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this user?')) return;
    try {
      await deleteDoc(doc(db, 'users', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `users/${id}`);
    }
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setValue('name', product.name);
    setValue('description', product.description || '');
    setValue('price', product.price);
    setValue('imageUrl', product.imageUrl);
    setValue('category', product.category);
    setImagePreview(product.imageUrl);
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === 'All' || p.category === selectedCategory)
  );

  if (productsLoading || (isAdmin && usersLoading)) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tighter uppercase mb-2">Management Console</h1>
            <p className="text-white/50 text-sm uppercase tracking-widest">Control center for Gopi Technology Limited</p>
          </div>
          <div className="flex gap-4">
            {isAdmin && (
              <div className="bg-zinc-900 p-1 rounded-full border border-white/10 flex">
                <button 
                  onClick={() => setActiveTab('products')}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'products' ? 'bg-white text-black' : 'text-white/50 hover:text-white'}`}
                >
                  Products
                </button>
                <button 
                  onClick={() => setActiveTab('users')}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-white text-black' : 'text-white/50 hover:text-white'}`}
                >
                  Users
                </button>
              </div>
            )}
            {activeTab === 'products' && isManager && (
              <button 
                onClick={() => { 
                  setEditingProduct(null); 
                  reset(); 
                  setImagePreview(null);
                  setIsModalOpen(true); 
                }}
                className="bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:bg-white/90 transition-all active:scale-95"
              >
                <Plus size={20} /> Add Product
              </button>
            )}
            {activeTab === 'users' && isAdmin && (
              <button 
                onClick={() => { resetUser(); setIsUserModalOpen(true); }}
                className="bg-white text-black px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:bg-white/90 transition-all active:scale-95"
              >
                <UserPlus size={20} /> Add Staff
              </button>
            )}
          </div>
        </div>

        {activeTab === 'products' ? (
          <>
            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-white/30 transition-all"
                />
              </div>
              <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                      selectedCategory === cat ? 'bg-white text-black' : 'bg-zinc-900 text-white/50 border border-white/10 hover:border-white/30'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Table */}
            <div className="bg-zinc-900/30 border border-white/10 rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-zinc-900/50">
                      <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Product</th>
                      <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Category</th>
                      <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Price</th>
                      <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredProducts.map(product => (
                      <tr key={product.id} className="hover:bg-white/5 transition-colors group">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-800 border border-white/10">
                              <img 
                                src={product.imageUrl} 
                                alt={product.name} 
                                className="w-full h-full object-cover" 
                              />
                            </div>
                            <div>
                              <p className="text-white font-bold text-sm">{product.name}</p>
                              <p className="text-white/30 text-[10px] uppercase tracking-wider truncate max-w-[200px]">{product.description || 'No description'}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-6">
                          <span className="bg-zinc-800 text-white/70 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/5">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-6 py-6">
                          <span className="text-white font-black text-sm tracking-tighter">
                            {new Intl.NumberFormat('en-TZ', { style: 'currency', currency: 'TZS' }).format(product.price)}
                          </span>
                        </td>
                        <td className="px-6 py-6 text-right">
                          <div className="flex justify-end gap-2">
                            {isManager && (
                              <button 
                                onClick={() => openEditModal(product)}
                                className="p-2 text-white/30 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                              >
                                <Edit2 size={18} />
                              </button>
                            )}
                            {isManager && (
                              <button 
                                onClick={() => handleDelete(product.id)}
                                className="p-2 text-red-500/30 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                              >
                                <Trash2 size={18} />
                              </button>
                            )}
                            {!isManager && <span className="text-white/10 text-[10px] uppercase tracking-widest italic">View Only</span>}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredProducts.length === 0 && (
                <div className="py-20 text-center">
                  <Package size={48} className="mx-auto text-white/10 mb-4" />
                  <p className="text-white/30 uppercase tracking-widest text-xs">No products found</p>
                </div>
              )}
            </div>
          </>
        ) : (
          /* User Management Table */
          <div className="bg-zinc-900/30 border border-white/10 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-zinc-900/50">
                    <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Staff Member</th>
                    <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Role</th>
                    <th className="px-6 py-6 text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map(user => (
                    <tr key={user.uid} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-6">
                        <div>
                          <p className="text-white font-bold text-sm">{user.displayName || 'No Name'}</p>
                          <p className="text-white/30 text-[10px] uppercase tracking-wider">{user.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-6">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                          user.role === 'admin' ? 'bg-white text-black border-white' : 
                          user.role === 'manager' ? 'bg-zinc-800 text-white border-white/20' : 
                          'bg-zinc-900 text-white/50 border-white/10'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-6 text-right">
                        {user.email !== auth.currentUser?.email && (
                          <button 
                            onClick={() => handleDeleteUser(user.uid)}
                            className="p-2 text-red-500/30 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                          >
                            <Trash size={18} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] overflow-y-auto p-4 flex items-start justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-zinc-900 border border-white/10 w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col my-auto max-h-[90vh]"
            >
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full overflow-hidden">
                <div className="p-6 md:p-10 border-b border-white/5 flex justify-between items-center shrink-0">
                  <h2 className="text-2xl md:text-3xl font-black tracking-tighter uppercase">
                    {editingProduct ? 'Edit Product' : 'Add Product'}
                  </h2>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="text-white/30 hover:text-white transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <div className="p-6 md:p-10 overflow-y-auto custom-scrollbar space-y-6 md:space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Product Name</label>
                      <input 
                        {...register('name')}
                        className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                        placeholder="e.g. Mechanical Keyboard"
                      />
                      {errors.name && <p className="text-red-500 text-[10px] uppercase font-bold ml-4">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Category</label>
                      <input 
                        {...register('category')}
                        className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                        placeholder="e.g. Peripherals"
                      />
                      {errors.category && <p className="text-red-500 text-[10px] uppercase font-bold ml-4">{errors.category.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Description</label>
                    <textarea 
                      {...register('description')}
                      rows={3}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all resize-none"
                      placeholder="Product details and specifications..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Price (TZS)</label>
                      <input 
                        type="number"
                        {...register('price', { valueAsNumber: true })}
                        className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                        placeholder="0.00"
                      />
                      {errors.price && <p className="text-red-500 text-[10px] uppercase font-bold ml-4">{errors.price.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Product Image</label>
                      <div className="flex flex-col gap-4">
                        <div className="flex gap-4">
                          <input 
                            {...register('imageUrl')}
                            className="flex-1 bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all text-sm"
                            placeholder="Image URL or upload below..."
                          />
                          <label className="bg-zinc-800 hover:bg-zinc-700 text-white p-4 rounded-2xl cursor-pointer transition-all border border-white/10 flex items-center justify-center shrink-0">
                            <Upload size={20} className={uploading ? 'animate-bounce' : ''} />
                            <input 
                              type="file" 
                              className="hidden" 
                              accept="image/*"
                              onChange={handleFileUpload}
                              disabled={uploading}
                            />
                          </label>
                        </div>
                        {(imagePreview || watch('imageUrl')) && (
                          <div className="relative w-full h-32 rounded-2xl overflow-hidden border border-white/10 bg-black flex items-center justify-center">
                            <img 
                              src={imagePreview || watch('imageUrl')} 
                              alt="Preview" 
                              className="w-full h-full object-contain"
                            />
                            <button 
                              type="button"
                              onClick={() => {
                                setValue('imageUrl', '', { shouldValidate: true, shouldDirty: true });
                                setImagePreview(null);
                              }}
                              className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-black text-white rounded-full transition-all"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        )}
                      </div>
                      {errors.imageUrl && <p className="text-red-500 text-[10px] uppercase font-bold ml-4">{errors.imageUrl.message}</p>}
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-10 border-t border-white/5 shrink-0">
                  <button 
                    type="submit"
                    className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:bg-white/90 transition-all active:scale-95 flex items-center justify-center gap-3 shadow-xl"
                  >
                    <Save size={20} />
                    {editingProduct ? 'Update Product' : 'Save Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* User Modal */}
      <AnimatePresence>
        {isUserModalOpen && (
          <div className="fixed inset-0 z-[100] overflow-y-auto p-4 flex items-start justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUserModalOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-zinc-900 border border-white/10 w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col my-auto max-h-[90vh]"
            >
              <form onSubmit={handleSubmitUser(onUserSubmit)} className="flex flex-col h-full overflow-hidden">
                <div className="p-6 md:p-10 border-b border-white/5 flex justify-between items-center shrink-0">
                  <h2 className="text-2xl md:text-3xl font-black tracking-tighter uppercase">Add Staff</h2>
                  <button type="button" onClick={() => setIsUserModalOpen(false)} className="text-white/30 hover:text-white transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <div className="p-6 md:p-10 overflow-y-auto custom-scrollbar space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Email Address</label>
                    <input 
                      {...registerUser('email')}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                      placeholder="staff@gopi.com"
                    />
                    {userErrors.email && <p className="text-red-500 text-[10px] uppercase font-bold ml-4">{userErrors.email.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Full Name</label>
                    <input 
                      {...registerUser('displayName')}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-4">Role</label>
                    <select 
                      {...registerUser('role')}
                      className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-white/30 transition-all appearance-none"
                    >
                      <option value="employee">Employee</option>
                      <option value="manager">Manager</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <div className="p-6 md:p-10 border-t border-white/5 shrink-0">
                  <button 
                    type="submit"
                    className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:bg-white/90 transition-all active:scale-95 flex items-center justify-center gap-3"
                  >
                    <UserPlus size={20} />
                    Add Staff Member
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

