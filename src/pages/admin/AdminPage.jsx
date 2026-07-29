import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Users, BookOpen, TrendingUp, ShieldCheck, Ban, CheckCircle, Trash2 } from 'lucide-react';
import { adminApi } from '../../api';
import { Card, Spinner } from '../../components/ui';

function StatCard({ icon: Icon, label, value }) {
  return (
    <Card className="p-5 flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-xl font-semibold">{value}</p>
      </div>
    </Card>
  );
}

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([adminApi.getStats(), adminApi.getUsers()]);
      setStats(statsRes.data);
      setUsers(usersRes.data.users);
    } catch {
      toast.error('Erreur lors du chargement des données admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleToggleBlock = async (u) => {
    try {
      if (u.status === 'blocked') {
        await adminApi.unblockUser(u.id);
      } else {
        await adminApi.blockUser(u.id);
      }
      setUsers((prev) =>
        prev.map((x) => (x.id === u.id ? { ...x, status: x.status === 'blocked' ? 'active' : 'blocked' } : x)),
      );
      toast.success('Statut mis à jour.');
    } catch {
      toast.error('Erreur lors de la mise à jour.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer définitivement cet utilisateur ?')) return;
    try {
      await adminApi.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('Utilisateur supprimé.');
    } catch {
      toast.error('Erreur lors de la suppression.');
    }
  };

  if (loading) {
    return <div className="flex justify-center py-16"><Spinner className="w-6 h-6 text-brand-500" /></div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-6 h-6 text-brand-600" />
        <h1 className="text-2xl font-semibold">Administration</h1>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard icon={Users} label="Utilisateurs" value={stats?.totalUsers ?? 0} />
        <StatCard icon={BookOpen} label="Histoires générées" value={stats?.totalStories ?? 0} />
        <StatCard icon={TrendingUp} label="Aujourd'hui" value={stats?.storiesToday ?? 0} />
      </div>

      <Card className="p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Utilisateur</th>
              <th className="text-left px-4 py-3 font-medium">Email</th>
              <th className="text-left px-4 py-3 font-medium">Rôle</th>
              <th className="text-left px-4 py-3 font-medium">Statut</th>
              <th className="text-right px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3">{u.fullname}</td>
                <td className="px-4 py-3 text-gray-500">{u.email}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${u.role === 'admin' ? 'bg-brand-50 text-brand-700' : 'bg-gray-100 text-gray-600'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${u.status === 'blocked' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-700'}`}>
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleToggleBlock(u)} title={u.status === 'blocked' ? 'Débloquer' : 'Bloquer'}>
                      {u.status === 'blocked' ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <Ban className="w-4 h-4 text-orange-500" />
                      )}
                    </button>
                    <button onClick={() => handleDelete(u.id)} title="Supprimer">
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
