import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BookOpen, TrendingUp, Clock, Sparkles, RefreshCw } from 'lucide-react';
import { dashboardApi, recommendationApi } from '../api';
import { Card, Spinner, Button } from '../components/ui';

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

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [reco, setReco] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recoLoading, setRecoLoading] = useState(false);

  const loadDashboard = async () => {
    try {
      const { data } = await dashboardApi.get();
      setStats(data);
    } catch {
      toast.error('Erreur lors du chargement du tableau de bord.');
    }
  };

  const loadCachedReco = async () => {
    try {
      const { data } = await recommendationApi.getCached();
      setReco(data.recommendation);
    } catch {
      // Pas encore de recommandation calculée : normal pour un nouvel utilisateur.
    }
  };

  useEffect(() => {
    Promise.all([loadDashboard(), loadCachedReco()]).finally(() => setLoading(false));
  }, []);

  const handleRefreshReco = async () => {
    setRecoLoading(true);
    try {
      const { data } = await recommendationApi.refresh();
      setReco(data.recommendation);
      toast.success('Recommandations mises à jour !');
    } catch {
      toast.error('Erreur lors du calcul des recommandations.');
    } finally {
      setRecoLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center py-16"><Spinner className="w-6 h-6 text-brand-500" /></div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Tableau de bord</h1>

      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard icon={BookOpen} label="Histoires créées" value={stats?.totalStories ?? 0} />
        <StatCard icon={TrendingUp} label="Mots en moyenne" value={stats?.averageWordCount ?? 0} />
        <StatCard icon={Clock} label="Thème favori" value={stats?.favoriteTheme || '—'} />
      </div>

      {/* Module 11 : Recommandation IA */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-600" />
            <h2 className="font-medium">Suggestions pour vous</h2>
          </div>
          <button
            onClick={handleRefreshReco}
            disabled={recoLoading}
            className="text-xs text-gray-400 hover:text-brand-600 flex items-center gap-1"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${recoLoading ? 'animate-spin' : ''}`} />
            Actualiser
          </button>
        </div>

        {!reco ? (
          <p className="text-sm text-gray-400">
            Générez quelques histoires pour recevoir des suggestions personnalisées, ou{' '}
            <button onClick={handleRefreshReco} className="text-brand-600 underline">
              calculez-les maintenant
            </button>
            .
          </p>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 text-xs text-gray-500">
              {reco.preferred_genre && (
                <span>
                  Genre favori : <b className="text-gray-700">{reco.preferred_genre}</b>
                </span>
              )}
              {reco.preferred_tone && (
                <span>
                  · Ton favori : <b className="text-gray-700">{reco.preferred_tone}</b>
                </span>
              )}
              {reco.active_period && (
                <span>
                  · Vous écrivez surtout le <b className="text-gray-700">{reco.active_period}</b>
                </span>
              )}
            </div>

            <RecoRow title="Thèmes à explorer" items={reco.recommended_themes} field="theme" />
            <RecoRow title="Personnages suggérés" items={reco.recommended_characters} field="character" />
            <RecoRow title="Lieux suggérés" items={reco.recommended_settings} field="setting" />
          </div>
        )}
      </Card>
    </div>
  );
}

function RecoRow({ title, items, field }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 mb-2">{title}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Link
            key={item}
            to="/generate"
            state={{ prefill: { [field]: item } }}
            className="text-xs bg-gray-50 border border-gray-200 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 px-3 py-1.5 rounded-full transition-colors"
          >
            {item}
          </Link>
        ))}
      </div>
    </div>
  );
}
