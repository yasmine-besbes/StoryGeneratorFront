import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Heart, Download, Wand2, Shuffle, Star, Loader2, ChevronDown, Save, ArrowLeft,
} from 'lucide-react';
import { storyApi, storyGenApi } from '../../api/story';
import { favoriteApi, feedbackApi } from '../../api';
import { Button, Card, Spinner } from '../../components/ui';

const VARIATIONS = [
  { value: 'ending', label: 'Changer la fin' },
  { value: 'hero', label: 'Changer le héros' },
  { value: 'funny', label: 'Version humoristique' },
  { value: 'dramatic', label: 'Version dramatique' },
  { value: 'longer', label: 'Étoffer l\'histoire' },
];

const EDIT_ACTIONS = [
  { value: 'rewrite', label: 'Réécrire' },
  { value: 'simplify', label: 'Simplifier' },
  { value: 'lengthen', label: 'Allonger' },
  { value: 'add_suspense', label: 'Ajouter du suspense' },
  { value: 'add_dialogue', label: 'Ajouter des dialogues' },
  { value: 'fix_errors', label: 'Corriger les fautes' },
];

const EXPORT_FORMATS = ['pdf', 'docx', 'txt', 'markdown'];

export default function StoryView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [showVariations, setShowVariations] = useState(false);
  const [showExports, setShowExports] = useState(false);
  const [rating, setRating] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await storyApi.getOne(id);
      setStory(data.story);
      try {
        const favRes = await favoriteApi.getAll();
        setIsFavorite(favRes.data.favorites.some((f) => f.story_id === Number(id)));
      } catch {
        // Non bloquant : si la vérif favoris échoue, on continue sans.
      }
    } catch (err) {
      toast.error("Impossible de charger l'histoire.");
      navigate('/library');
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    load();
  }, [load]);

  const handleMouseUp = () => {
    const sel = window.getSelection()?.toString().trim();
    setSelectedText(sel || '');
  };

  const handleToggleFavorite = async () => {
    try {
      if (isFavorite) {
        await favoriteApi.remove(story.id);
        setIsFavorite(false);
        toast.success('Retiré des favoris.');
      } else {
        await favoriteApi.add(story.id);
        setIsFavorite(true);
        toast.success('Ajouté aux favoris.');
      }
    } catch {
      toast.error('Erreur lors de la mise à jour des favoris.');
    }
  };

  const handleVariation = async (variationType) => {
    setActionLoading(true);
    setShowVariations(false);
    try {
      const { data } = await storyGenApi.regenerate(story.id, variationType);
      toast.success('Variation générée !');
      navigate(`/story/${data.story.id}`);
    } catch {
      toast.error('Erreur lors de la génération de la variation.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditAction = async (action) => {
    if (!selectedText) {
      toast.error("Sélectionnez d'abord du texte dans l'histoire.");
      return;
    }
    setActionLoading(true);
    try {
      await storyGenApi.rewrite(story.id, selectedText, action);
      toast.success('Texte modifié !');
      await load();
      setSelectedText('');
    } catch {
      toast.error("Erreur lors de l'édition du texte.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleExport = async (format) => {
    setShowExports(false);
    try {
      await storyApi.downloadExport(story.id, format, story.title.replace(/[^a-z0-9]/gi, '_'));
    } catch {
      toast.error("Erreur lors de l'export.");
    }
  };

  const handleRate = async (value) => {
    setRating(value);
    try {
      await feedbackApi.create({ story_id: story.id, rating: value });
      toast.success('Merci pour votre retour !');
    } catch {
      toast.error("Erreur lors de l'envoi du feedback.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner className="w-8 h-8 text-brand-500" />
      </div>
    );
  }

  if (!story) return null;

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={() => navigate('/library')}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> Retour à mes histoires
      </button>

      <Card className="p-6 sm:p-8 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h1 className="text-2xl font-semibold">{story.title}</h1>
            {story.summary && <p className="text-gray-500 text-sm mt-1">{story.summary}</p>}
          </div>
          <button onClick={handleToggleFavorite} className="p-2 rounded-full hover:bg-gray-100 shrink-0">
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-gray-500 mb-6">
          {story.theme && <span className="bg-gray-100 px-2.5 py-1 rounded-full">{story.theme}</span>}
          {story.tone && <span className="bg-gray-100 px-2.5 py-1 rounded-full">{story.tone}</span>}
          {story.length && <span className="bg-gray-100 px-2.5 py-1 rounded-full">{story.length}</span>}
          <span className="bg-gray-100 px-2.5 py-1 rounded-full">{story.word_count} mots</span>
        </div>

        {/* Barre d'actions IA (Modules 4, 5, 8) */}
        <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-gray-100">
          <div className="relative">
            <Button variant="secondary" onClick={() => setShowVariations((v) => !v)} loading={actionLoading}>
              <Shuffle className="w-4 h-4" /> Variations <ChevronDown className="w-3.5 h-3.5" />
            </Button>
            {showVariations && (
              <div className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-56">
                {VARIATIONS.map((v) => (
                  <button
                    key={v.value}
                    onClick={() => handleVariation(v.value)}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <Button variant="secondary" onClick={() => setShowExports((v) => !v)}>
              <Download className="w-4 h-4" /> Exporter <ChevronDown className="w-3.5 h-3.5" />
            </Button>
            {showExports && (
              <div className="absolute z-10 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 w-40">
                {EXPORT_FORMATS.map((f) => (
                  <button
                    key={f}
                    onClick={() => handleExport(f)}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 uppercase"
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Éditeur intelligent (Module 5) : sélectionner du texte fait apparaître les actions */}
        {selectedText && (
          <div className="sticky top-20 z-20 bg-brand-50 border border-brand-200 rounded-xl p-3 mb-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-brand-700 font-medium mr-1">
              Texte sélectionné — que faire ?
            </span>
            {EDIT_ACTIONS.map((a) => (
              <button
                key={a.value}
                onClick={() => handleEditAction(a.value)}
                disabled={actionLoading}
                className="text-xs bg-white border border-brand-200 text-brand-700 px-2.5 py-1.5 rounded-full hover:bg-brand-100 disabled:opacity-50"
              >
                {a.label}
              </button>
            ))}
            {actionLoading && <Loader2 className="w-4 h-4 animate-spin text-brand-600" />}
          </div>
        )}

        <div onMouseUp={handleMouseUp} className="prose-story text-gray-800 text-[15px] select-text">
          {story.content}
        </div>

        <p className="text-xs text-gray-400 mt-4 flex items-center gap-1">
          <Wand2 className="w-3.5 h-3.5" /> Astuce : sélectionnez un passage du texte pour le modifier avec l'IA.
        </p>
      </Card>

      {/* Feedback (Module 17) */}
      <Card className="p-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Que pensez-vous de cette histoire ?</h3>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => handleRate(n)}>
              <Star className={`w-6 h-6 ${n <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
