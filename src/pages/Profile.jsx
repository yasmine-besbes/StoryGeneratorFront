import { useState } from 'react';
import toast from 'react-hot-toast';
import { User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../api/auth';
import { Card, Input, Button } from '../components/ui';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ fullname: user?.fullname || '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authApi.updateProfile(form);
      updateUser(data.user);
      toast.success('Profil mis à jour.');
    } catch {
      toast.error('Erreur lors de la mise à jour.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <User className="w-5 h-5 text-brand-600" />
        <h1 className="text-2xl font-semibold">Mon profil</h1>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Nom complet" value={form.fullname} onChange={(e) => setForm({ fullname: e.target.value })} />
          <Input label="Email" value={user?.email} disabled className="bg-gray-50 text-gray-400" />
          <Button type="submit" loading={loading}>Enregistrer</Button>
        </form>
      </Card>
    </div>
  );
}
