import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Heart } from 'lucide-react';
import { favoriteApi } from '../../api';
import { Card, Spinner, EmptyState, Button } from '../../components/ui';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    favoriteApi
      .getAll()
      .then(({ data }) => setFavorites(data.favorites))
      .catch(() => toast.error('Erreur lors du chargement des favoris.'))
      .finally(() => setLoading(false));
  }, []);

  const handleRemove = async (storyId) => {
    try {
      await favoriteApi.remove(storyId);
      setFavorites((prev) => prev.filter((f) => f.story_id !== storyId));
      toast.success('Retiré des favoris.');
    } catch {
      toast.error('Erreur lors de la suppression.');
    }
  };

  if (loading) {
    return <div className="flex justify-center py-16"><Spinner className="w-6 h-6 text-brand-500" /></div>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Mes favoris</h1>

      {favorites.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Aucun favori pour le moment"
          description="Ajoutez des histoires à vos favoris pour les retrouver ici facilement."
          action={<Link to="/library"><Button>Voir mes histoires</Button></Link>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((fav) => (
            <Card key={fav.id} className="p-5 hover:shadow-md transition-shadow relative group">
              <button
                onClick={() => handleRemove(fav.story_id)}
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100"
              >
                <Heart className="w-4 h-4 fill-red-500 text-red-500" />
              </button>
              <Link to={`/story/${fav.story_id}`}>
                <h3 className="font-medium text-gray-800 pr-6">{fav.Story?.title}</h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-3">{fav.Story?.summary}</p>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
