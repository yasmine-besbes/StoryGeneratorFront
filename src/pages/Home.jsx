import { Link } from 'react-router-dom';
import { Sparkles, Wand2, Library, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto text-center py-12">
      <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-xs font-medium px-3 py-1 rounded-full mb-6">
        <Sparkles className="w-3.5 h-3.5" />
        Génération d'histoires par IA
      </div>
      <h1 className="text-4xl font-semibold tracking-tight mb-4">
        Laissez l'IA écrire vos prochaines histoires
      </h1>
      <p className="text-gray-500 text-lg mb-8 max-w-xl mx-auto">
        Thème, personnages, ton, longueur : personnalisez chaque détail et obtenez une
        histoire unique en quelques secondes.
      </p>

      <div className="flex gap-3 justify-center">
        <Link to={user ? '/generate' : '/register'}>
          <Button className="px-6 py-3 text-base">
            <Wand2 className="w-4 h-4" /> Commencer à créer
          </Button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mt-16 text-left">
        <Feature icon={Wand2} title="Génération sur mesure" text="Thème, ton, longueur, personnages : tout est personnalisable." />
        <Feature icon={Library} title="Historique complet" text="Retrouvez, modifiez et exportez toutes vos créations." />
        <Feature icon={Heart} title="Suggestions intelligentes" text="L'IA apprend vos goûts et vous propose de nouvelles idées." />
      </div>
    </div>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <div className="p-5 rounded-xl border border-gray-200 bg-white">
      <Icon className="w-5 h-5 text-brand-600 mb-3" />
      <h3 className="font-medium text-gray-800 mb-1">{title}</h3>
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  );
}
