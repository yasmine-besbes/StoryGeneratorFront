import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Search, Trash2, Library, Plus } from 'lucide-react';
import { storyApi } from '../../api/story';
import { Card, Input, Select, Spinner, EmptyState, Button } from '../../components/ui';

export default function LibraryPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('recent');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await storyApi.getAll({ search: search || undefined, sort });
      setStories(data.stories);
    } catch {
      toast.error('Erreur lors du chargement de vos histoires.');
    } finally {
      setLoading(false);
    }
  }, [search, sort]);

  useEffect(() => {
    const timeout = setTimeout(load, 300); // debounce recherche
    return () => clearTimeout(timeout);
  }, [load]);

  const handleDelete = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm('Supprimer définitivement cette histoire ?')) return;
    try {
      await storyApi.remove(id);
      setStories((prev) => prev.filter((s) => s.id !== id));
      toast.success('Histoire supprimée.');
    } catch {
      toast.error('Erreur lors de la suppression.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-semibold">Mes histoires</h1>
        <Link to="/generate">
          <Button><Plus className="w-4 h-4" /> Nouvelle histoire</Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par titre, personnage, résumé..."
            className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"
          />
        </div>
        <Select value={sort} onChange={(e) => setSort(e.target.value)} className="sm:w-48">
          <option value="recent">Plus récentes</option>
          <option value="oldest">Plus anciennes</option>
        </Select>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner className="w-6 h-6 text-brand-500" /></div>
      ) : stories.length === 0 ? (
        <EmptyState
          icon={Library}
          title="Aucune histoire pour le moment"
          description="Générez votre première histoire pour la voir apparaître ici."
          action={<Link to="/generate"><Button>Générer une histoire</Button></Link>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stories.map((story) => (
            <Link key={story.id} to={`/story/${story.id}`}>
              <Card className="p-5 h-full hover:shadow-md hover:border-brand-200 transition-all cursor-pointer group">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-medium text-gray-800 line-clamp-2">{story.title}</h3>
                  <button
                    onClick={(e) => handleDelete(story.id, e)}
                    className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                {story.summary && <p className="text-sm text-gray-500 mt-2 line-clamp-3">{story.summary}</p>}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {story.theme && (
                    <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">{story.theme}</span>
                  )}
                  {story.tone && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{story.tone}</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  {new Date(story.created_at).toLocaleDateString('fr-FR')} · {story.word_count} mots
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
