'use client';

import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Eye, Calendar, Tag, LogOut, ArrowLeft, X } from 'lucide-react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

interface News {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  imageUrl?: string;
  category: string;
  status: string;
  publishedAt?: string;
  createdAt: string;
}

const categoryLabels: Record<string, string> = {
  GENERAL: 'Général',
  ACADEMIC: 'Académique',
  EVENTS: 'Événements',
  RESEARCH: 'Recherche',
  ADMISSIONS: 'Admissions',
  PARTNERSHIPS: 'Partenariats',
};

const statusLabels: Record<string, string> = {
  DRAFT: 'Brouillon',
  PUBLISHED: 'Publié',
  ARCHIVED: 'Archivé',
};

const statusColors: Record<string, string> = {
  DRAFT: 'bg-gray-500',
  PUBLISHED: 'bg-green-500',
  ARCHIVED: 'bg-red-500',
};

export default function AdminNewsPage() {
  const router = useRouter();
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [viewingNews, setViewingNews] = useState<News | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    imageUrl: '',
    category: 'GENERAL',
    status: 'DRAFT',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await api.get('/news/admin/all');
      setNews(response.data.data);
    } catch (error: any) {
      console.error('Erreur:', error);
      if (error.response?.status === 401) {
        router.push('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Envoi des données:', formData);
    try {
      if (editingNews) {
        const response = await api.put(`/news/${editingNews.id}`, formData);
        console.log('Réponse mise à jour:', response.data);
      } else {
        const response = await api.post('/news', formData);
        console.log('Réponse création:', response.data);
      }
      alert('Actualité ' + (editingNews ? 'modifiée' : 'créée') + ' avec succès !');
      setShowForm(false);
      setEditingNews(null);
      resetForm();
      fetchNews();
    } catch (error: any) {
      console.error('Erreur complète:', error);
      console.error('Réponse erreur:', error.response?.data);
      alert('Erreur: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleEdit = (item: News) => {
    setEditingNews(item);
    setFormData({
      title: item.title,
      excerpt: item.excerpt,
      content: '',
      imageUrl: '',
      category: item.category,
      status: item.status,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer cette actualité ?')) return;
    try {
      await api.delete(`/news/${id}`);
      fetchNews();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      imageUrl: '',
      category: 'GENERAL',
      status: 'DRAFT',
    });
    setImageFile(null);
    setImagePreview('');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Vérifier la taille du fichier (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        alert('L\'image est trop grande. Taille maximale: 5MB');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData(prev => ({ ...prev, imageUrl: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      router.push('/admin/login');
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px'}}></div>
      
      <div className="relative z-10 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/admin')}
                className="group bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 p-3 rounded-xl transition-all hover:scale-105"
              >
                <ArrowLeft className="w-5 h-5 text-white group-hover:text-accent transition" />
              </button>
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-white mb-1 tracking-tight">Actualités</h1>
                <p className="text-slate-400 text-sm">{news.length} article{news.length > 1 ? 's' : ''} au total</p>
              </div>
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <button
                onClick={() => { setShowForm(true); setEditingNews(null); resetForm(); }}
                className="flex-1 sm:flex-initial group bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-slate-900 px-6 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:scale-105"
              >
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                <span>Créer</span>
              </button>
              <button
                onClick={handleLogout}
                className="bg-white/5 hover:bg-red-500/20 backdrop-blur-sm border border-white/10 hover:border-red-500/50 text-white hover:text-red-400 px-4 py-3.5 rounded-xl transition-all"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl max-w-4xl w-full my-8 border-2 border-primary/10">
            <div className="bg-gradient-to-r from-primary to-primary-800 p-6 sm:p-8 rounded-t-3xl sticky top-0 z-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent rounded-xl flex items-center justify-center flex-shrink-0">
                  {editingNews ? <Edit className="w-5 h-5 sm:w-6 sm:h-6 text-primary" /> : <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />}
                </div>
                <span className="line-clamp-1">{editingNews ? 'Modifier l\'actualité' : 'Nouvelle actualité'}</span>
              </h2>
              <p className="text-white/80 mt-2 text-sm sm:text-base">Remplissez les informations ci-dessous</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-4 sm:p-8 space-y-6">
              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">1</span>
                  Titre *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all text-lg group-hover:border-gray-300"
                  placeholder="Ex: Nouvelle formation en santé publique"
                  required
                />
              </div>

              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">2</span>
                  Résumé *
                </label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  rows={3}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none resize-none transition-all group-hover:border-gray-300"
                  placeholder="Courte description de l'actualité (150 caractères max)"
                  required
                />
              </div>

              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">3</span>
                  Contenu *
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={10}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none resize-none transition-all group-hover:border-gray-300 font-mono text-sm"
                  placeholder="Contenu détaillé de l'actualité..."
                  required
                />
              </div>

              <div className="group">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">4</span>
                  Image
                </label>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <label className="flex-1 cursor-pointer">
                      <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 hover:border-primary hover:bg-primary/5 transition-all text-center group-hover:border-gray-400">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                            <Plus className="w-6 h-6 text-gray-400" />
                          </div>
                          <div className="text-sm font-semibold text-gray-700">
                            {imageFile ? imageFile.name : 'Cliquez pour sélectionner une image'}
                          </div>
                          <div className="text-xs text-gray-500">PNG, JPG jusqu'à 5MB</div>
                        </div>
                      </div>
                    </label>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-gradient-to-br from-white to-gray-50 text-gray-500 font-semibold">OU</span>
                    </div>
                  </div>
                  <input
                    type="url"
                    value={formData.imageUrl.startsWith('data:') ? '' : formData.imageUrl}
                    onChange={(e) => {
                      const url = e.target.value;
                      setImageFile(null);
                      setFormData(prev => ({ ...prev, imageUrl: url }));
                      setImagePreview(url);
                    }}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="https://example.com/image.jpg"
                    disabled={!!imageFile}
                  />
                  {imagePreview && (
                    <div className="mt-4 relative group/preview">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover/preview:opacity-100 transition-opacity rounded-2xl flex items-end p-4">
                        <span className="text-white text-sm font-semibold">Aperçu de l'image</span>
                      </div>
                      <img src={imagePreview} alt="Aperçu" className="w-full h-64 object-cover rounded-2xl border-2 border-gray-200" />
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">5</span>
                    Catégorie *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all text-lg group-hover:border-gray-300 bg-white cursor-pointer"
                  >
                    {Object.entries(categoryLabels).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>

                <div className="group">
                  <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary font-bold">6</span>
                    Statut *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all text-lg group-hover:border-gray-300 bg-white cursor-pointer"
                  >
                    {Object.entries(statusLabels).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-6 border-t-2 border-gray-100">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-primary to-primary-800 hover:from-primary-700 hover:to-primary-900 text-white py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  {editingNews ? (
                    <><Edit className="w-5 h-5" /> Mettre à jour</>
                  ) : (
                    <><Plus className="w-5 h-5" /> Créer l'actualité</>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingNews(null);
                    resetForm();
                  }}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-4 rounded-2xl font-bold transition-all hover:shadow-md"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-accent/20 rounded-full"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-slate-400 mt-4 font-medium">Chargement...</p>
          </div>
        ) : news.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-16 text-center">
            <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Newspaper className="w-10 h-10 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Aucune actualité</h3>
            <p className="text-slate-400 mb-6">Commencez par créer votre première actualité</p>
            <button
              onClick={() => { setShowForm(true); setEditingNews(null); resetForm(); }}
              className="bg-accent hover:bg-accent/90 text-slate-900 px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2 transition"
            >
              <Plus className="w-5 h-5" />
              Créer une actualité
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <div key={item.id} className="group bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 hover:border-accent/50 rounded-2xl overflow-hidden transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-accent/10">
                <div className="p-6 cursor-pointer" onClick={() => setViewingNews(item)}>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide ${
                      item.status === 'PUBLISHED' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      item.status === 'DRAFT' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                      'bg-slate-700/50 text-slate-400 border border-slate-600/30'
                    }`}>
                      {statusLabels[item.status]}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleEdit(item); }}
                        className="p-2 text-accent hover:bg-accent/10 rounded-lg transition-all hover:scale-110"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                        className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all hover:scale-110"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-accent transition">
                    {item.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-500 pt-4 border-t border-white/5">
                    <span className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      {categoryLabels[item.category]}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(item.publishedAt || item.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal de visualisation */}
        {viewingNews && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setViewingNews(null)}>
            <div className="bg-slate-900 border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-gradient-to-r from-primary to-primary-800 p-6 flex justify-between items-center border-b border-white/10 z-10">
                <h2 className="text-2xl font-bold text-white">Détails de l'actualité</h2>
                <button onClick={() => setViewingNews(null)} className="p-2 hover:bg-white/10 rounded-lg transition">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <label className="text-accent text-sm font-bold mb-2 block">Titre</label>
                  <p className="text-white text-xl font-bold">{viewingNews.title}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-accent text-sm font-bold mb-2 block">Catégorie</label>
                    <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-2 rounded-lg text-white">
                      <Tag className="w-4 h-4" />
                      {categoryLabels[viewingNews.category]}
                    </span>
                  </div>
                  <div>
                    <label className="text-accent text-sm font-bold mb-2 block">Statut</label>
                    <span className={`inline-flex px-3 py-2 rounded-lg text-sm font-bold ${
                      viewingNews.status === 'PUBLISHED' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      viewingNews.status === 'DRAFT' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                      'bg-slate-700/50 text-slate-400 border border-slate-600/30'
                    }`}>
                      {statusLabels[viewingNews.status]}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-accent text-sm font-bold mb-2 block">Résumé</label>
                  <p className="text-slate-300 leading-relaxed bg-white/5 p-4 rounded-lg">{viewingNews.excerpt}</p>
                </div>
                {viewingNews.content && (
                  <div>
                    <label className="text-accent text-sm font-bold mb-2 block">Contenu</label>
                    <p className="text-slate-300 leading-relaxed bg-white/5 p-4 rounded-lg whitespace-pre-wrap">{viewingNews.content}</p>
                  </div>
                )}
                {viewingNews.imageUrl && (
                  <div>
                    <label className="text-accent text-sm font-bold mb-2 block">Image</label>
                    <img src={viewingNews.imageUrl} alt={viewingNews.title} className="w-full h-64 object-cover rounded-lg" />
                  </div>
                )}
                <div>
                  <label className="text-accent text-sm font-bold mb-2 block">Date de publication</label>
                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <Calendar className="w-4 h-4" />
                    {formatDate(viewingNews.publishedAt || viewingNews.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
