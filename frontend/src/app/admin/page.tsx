'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { ContactMessage } from '@/types';
import { Mail, Phone, LogIn, AlertCircle, Newspaper, MessageSquare, LogOut, Terminal, Activity, Database, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const router = useRouter();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await api.get('/contact');
      setMessages(response.data.messages);
      setError(null);
    } catch (error: any) {
      if (error.response?.status === 401) {
        router.push('/admin/login');
      } else {
        setError('Erreur lors du chargement des messages.');
      }
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.patch(`/contact/${id}`, { status });
      fetchMessages();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      router.push('/admin/login');
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-accent font-mono">LOADING...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="bg-slate-900 border-2 border-red-600 p-8 max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-red-500 mb-2 font-mono text-center">ACCESS.DENIED</h2>
          <p className="text-slate-400 mb-6 text-center font-mono text-sm">{error}</p>
          <button
            onClick={() => router.push('/admin/login')}
            className="w-full bg-slate-800 hover:bg-primary border-2 border-primary text-white px-6 py-3 font-mono transition flex items-center justify-center gap-2"
          >
            <LogIn className="w-5 h-5" />
            LOGIN
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary-800 to-primary-900">
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: 'linear-gradient(#00e68a 1px, transparent 1px), linear-gradient(90deg, #00e68a 1px, transparent 1px)', backgroundSize: '40px 40px'}}></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="bg-white/5 backdrop-blur-sm border-2 border-accent/20 rounded-2xl p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                  <Terminal className="w-7 h-7 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-white">Dashboard Admin</h1>
              </div>
              <div className="flex items-center gap-2 text-sm text-accent">
                <Activity className="w-4 h-4 animate-pulse" />
                <span>Système actif</span>
                <span>|</span>
                <span>{new Date().toLocaleDateString('fr-FR')}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="bg-white/10 hover:bg-red-600 border-2 border-white/20 hover:border-red-600 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              Déconnexion
            </button>
          </div>
        </div>
      
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => router.push('/admin/news')}
            className="bg-white/10 backdrop-blur-sm border-2 border-accent/30 hover:border-accent hover:bg-white/20 p-6 rounded-2xl transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                <Newspaper className="w-7 h-7 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-sm text-accent/80">Module</div>
                <div className="text-xl font-bold text-white">Actualités</div>
              </div>
            </div>
            <div className="text-sm text-white/70">Gérer les actualités du site</div>
          </button>
          
          <div className="bg-white/10 backdrop-blur-sm border-2 border-accent/30 p-6 rounded-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center">
                <MessageSquare className="w-7 h-7 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-sm text-accent/80">Module</div>
                <div className="text-xl font-bold text-white">Messages</div>
              </div>
            </div>
            <div className="text-3xl font-bold text-accent mb-1">{messages.length}</div>
            <div className="text-sm text-white/70">Messages reçus</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 p-6 rounded-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                <Database className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <div className="text-sm text-white/60">Statut</div>
                <div className="text-xl font-bold text-white">Base de données</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/70">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              Connectée
            </div>
          </div>
        </div>
      
        <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl overflow-hidden">
          <div className="bg-primary-800/50 border-b border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 bg-accent rounded-full"></div>
              <h2 className="text-2xl font-bold text-white">Messages reçus</h2>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-primary-900/50 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 text-left text-accent font-semibold">ID</th>
                  <th className="px-6 py-4 text-left text-accent font-semibold">Nom</th>
                  <th className="px-6 py-4 text-left text-accent font-semibold">Contact</th>
                  <th className="px-6 py-4 text-left text-accent font-semibold">Sujet</th>
                  <th className="px-6 py-4 text-left text-accent font-semibold">Message</th>
                  <th className="px-6 py-4 text-left text-accent font-semibold">Date</th>
                  <th className="px-6 py-4 text-left text-accent font-semibold">Statut</th>
                  <th className="px-6 py-4 text-left text-accent font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {messages.map((msg) => (
                  <tr key={msg.id} className="hover:bg-white/5 transition cursor-pointer" onClick={() => setSelectedMessage(msg)}>
                    <td className="px-6 py-4 text-accent font-semibold">#{String(msg.id).padStart(3, '0')}</td>
                    <td className="px-6 py-4 text-white font-medium">{msg.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 text-xs">
                        <span className="flex items-center gap-1 text-white/70">
                          <Mail className="w-3 h-3" />
                          {msg.email}
                        </span>
                        {msg.phone && (
                          <span className="flex items-center gap-1 text-white/70">
                            <Phone className="w-3 h-3" />
                            {msg.phone}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate text-white">{msg.subject}</td>
                    <td className="px-6 py-4 max-w-xs truncate text-white/70">{msg.message}</td>
                    <td className="px-6 py-4 text-xs text-white/60">
                      {new Date(msg.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          msg.status === 'PENDING'
                            ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                            : msg.status === 'READ'
                            ? 'bg-accent/20 text-accent border border-accent/30'
                            : 'bg-white/10 text-white/60 border border-white/20'
                        }`}
                      >
                        {msg.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={msg.status}
                        onChange={(e) => { e.stopPropagation(); updateStatus(msg.id, e.target.value); }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white/10 border-2 border-white/20 text-white px-3 py-2 rounded-lg text-xs focus:border-accent outline-none"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="READ">READ</option>
                        <option value="ARCHIVED">ARCHIVED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {messages.length === 0 && (
          <div className="text-center py-12 text-white/60 text-lg">Aucun message pour le moment</div>
        )}

        {selectedMessage && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedMessage(null)}>
            <div className="bg-slate-900 border-2 border-accent/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="bg-primary-800/50 border-b border-accent/30 p-6 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-white">Détails du message</h3>
                <button onClick={() => setSelectedMessage(null)} className="bg-white/10 hover:bg-accent border-2 border-accent/50 hover:border-accent p-2 transition group">
                  <X className="w-5 h-5 text-accent group-hover:text-slate-900" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-accent text-sm font-semibold">ID</label>
                  <p className="text-white font-mono">#{String(selectedMessage.id).padStart(3, '0')}</p>
                </div>
                <div>
                  <label className="text-accent text-sm font-semibold">Nom</label>
                  <p className="text-white text-lg">{selectedMessage.name}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-accent text-sm font-semibold flex items-center gap-2"><Mail className="w-4 h-4" />Email</label>
                    <p className="text-white">{selectedMessage.email}</p>
                  </div>
                  {selectedMessage.phone && (
                    <div>
                      <label className="text-accent text-sm font-semibold flex items-center gap-2"><Phone className="w-4 h-4" />Téléphone</label>
                      <p className="text-white">{selectedMessage.phone}</p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="text-accent text-sm font-semibold">Sujet</label>
                  <p className="text-white text-lg">{selectedMessage.subject}</p>
                </div>
                <div>
                  <label className="text-accent text-sm font-semibold">Message</label>
                  <p className="text-white/90 leading-relaxed bg-white/5 p-4 rounded-lg">{selectedMessage.message}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-accent text-sm font-semibold">Date</label>
                    <p className="text-white">{new Date(selectedMessage.createdAt).toLocaleDateString('fr-FR', { dateStyle: 'full' })}</p>
                  </div>
                  <div>
                    <label className="text-accent text-sm font-semibold">Statut</label>
                    <select
                      value={selectedMessage.status}
                      onChange={(e) => { updateStatus(selectedMessage.id, e.target.value); setSelectedMessage({...selectedMessage, status: e.target.value as any}); }}
                      className="bg-white/10 border-2 border-white/20 text-white px-3 py-2 rounded-lg text-sm focus:border-accent outline-none w-full"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="READ">READ</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
