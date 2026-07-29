import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Sparkles, Wand2, X, Plus } from 'lucide-react';
import { storyGenApi } from '../../api/story';
import { Button, Input, Textarea, Select, Card } from '../../components/ui';

const THEMES = ['Fantasy', 'Science-fiction', 'Mystère', 'Aventure', 'Romance', 'Horreur', 'Comédie', 'Historique'];
const TONES = ['Dramatique', 'Humoristique', 'Épique', 'Mélancolique', 'Léger', 'Suspense'];
const LENGTHS = [
  { value: 'très courte', label: 'Très courte (~150 mots)' },
  { value: 'courte', label: 'Courte (~400 mots)' },
  { value: 'moyenne', label: 'Moyenne (~800 mots)' },
  { value: 'longue', label: 'Longue (~1500 mots)' },
];
const AUDIENCES = ['Enfant', 'Adolescent', 'Adulte'];
const POV = ['Première personne', 'Troisième personne'];

function TagInput({ label, values, onChange, placeholder }) {
  const [draft, setDraft] = useState('');

  const addTag = () => {
    const v = draft.trim();
    if (v && !values.includes(v)) {
      onChange([...values, v]);
      setDraft('');
    }
  };

  return (
    <div>
      <span className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>
      <div className="flex gap-2 mb-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTag();
            }
          }}
          placeholder={placeholder}
          className="flex-1 px-3.5 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"
        />
        <button type="button" onClick={addTag} className="px-3 rounded-lg bg-gray-100 hover:bg-gray-200">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {values.map((v) => (
          <span
            key={v}
            className="inline-flex items-center gap-1 bg-brand-50 text-brand-700 text-xs px-2.5 py-1 rounded-full"
          >
            {v}
            <button type="button" onClick={() => onChange(values.filter((x) => x !== v))}>
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Generator() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    theme: 'Fantasy',
    character: '',
    setting: '',
    era: '',
    tone: 'Dramatique',
    length: 'moyenne',
    audience: 'Adulte',
    point_of_view: 'Troisième personne',
    creativity_level: 60,
    author_style: '',
    constraints_include: [],
    constraints_avoid: [],
    ...(location.state?.prefill || {}),
  });

  const set = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await storyGenApi.generate(form);
      toast.success('Histoire générée avec succès !');
      navigate(`/story/${data.story.id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la génération.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1 rounded-full mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Générateur d'histoires IA
        </div>
        <h1 className="text-2xl font-semibold">Créez votre histoire</h1>
        <p className="text-gray-500 text-sm mt-1">
          Personnalisez chaque détail, l'IA se charge du reste.
        </p>
      </div>

      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <Select label="Thème" value={form.theme} onChange={(e) => set({ theme: e.target.value })}>
              {THEMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </Select>
            <Select label="Ton" value={form.tone} onChange={(e) => set({ tone: e.target.value })}>
              {TONES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </Select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Personnage principal"
              placeholder="ex: une jeune exploratrice courageuse"
              value={form.character}
              onChange={(e) => set({ character: e.target.value })}
            />
            <Input
              label="Lieu"
              placeholder="ex: une cité flottante au-dessus des nuages"
              value={form.setting}
              onChange={(e) => set({ setting: e.target.value })}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Époque"
              placeholder="ex: Moyen Âge, futur lointain..."
              value={form.era}
              onChange={(e) => set({ era: e.target.value })}
            />
            <Input
              label="Style d'auteur (inspiration)"
              placeholder="ex: conte merveilleux, style épique..."
              value={form.author_style}
              onChange={(e) => set({ author_style: e.target.value })}
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <Select label="Longueur" value={form.length} onChange={(e) => set({ length: e.target.value })}>
              {LENGTHS.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </Select>
            <Select label="Public" value={form.audience} onChange={(e) => set({ audience: e.target.value })}>
              {AUDIENCES.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </Select>
            <Select label="Point de vue" value={form.point_of_view} onChange={(e) => set({ point_of_view: e.target.value })}>
              {POV.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </Select>
          </div>

          <div>
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-1.5">
              <span>Niveau de créativité</span>
              <span className="text-brand-600">{form.creativity_level}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={form.creativity_level}
              onChange={(e) => set({ creativity_level: Number(e.target.value) })}
              className="w-full accent-brand-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Fidèle aux instructions</span>
              <span>Très créatif</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <TagInput
              label="Éléments à inclure"
              values={form.constraints_include}
              onChange={(v) => set({ constraints_include: v })}
              placeholder="ex: un dragon (Entrée pour ajouter)"
            />
            <TagInput
              label="Éléments à éviter"
              values={form.constraints_avoid}
              onChange={(v) => set({ constraints_avoid: v })}
              placeholder="ex: violence (Entrée pour ajouter)"
            />
          </div>

          <Button type="submit" className="w-full" loading={loading}>
            <Wand2 className="w-4 h-4" />
            Générer mon histoire
          </Button>
        </form>
      </Card>
    </div>
  );
}
