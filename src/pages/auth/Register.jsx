import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BookOpen, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Card } from '../../components/ui';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [loading, setLoading] = useState(false);

  // Etats pour afficher/cacher les mots de passe
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);

    try {
      await register(
        form.fullname,
        form.email,
        form.password,
        form.confirmPassword
      );

      toast.success('Bienvenue !');
      navigate('/generate');

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Erreur lors de l'inscription."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 via-white to-gray-50 px-4">

      <Card className="w-full max-w-md p-8">

        <div className="flex items-center gap-2 justify-center mb-6 text-brand-700">
          <BookOpen className="w-7 h-7" />
          <span className="font-semibold text-xl">
            StoryForge AI
          </span>
        </div>


        <h1 className="text-xl font-semibold text-center mb-1">
          Créer un compte
        </h1>

        <p className="text-sm text-gray-500 text-center mb-6">
          Générez des histoires uniques grâce à l'IA.
        </p>


        <form onSubmit={handleSubmit} className="space-y-4">

          <Input
            label="Nom complet"
            name="fullname"
            value={form.fullname}
            onChange={handleChange}
            required
          />


          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />


          {/* Mot de passe avec oeil */}
          <div className="relative">

            <Input
              label="Mot de passe"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-gray-500 hover:text-brand-600"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>

          </div>


          {/* Confirmation mot de passe avec oeil */}
          <div className="relative">

            <Input
              label="Confirmer le mot de passe"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-3 top-9 text-gray-500 hover:text-brand-600"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>

          </div>


          <Button
            type="submit"
            className="w-full"
            loading={loading}
          >
            Créer mon compte
          </Button>

        </form>


        <p className="text-sm text-center text-gray-500 mt-6">

          Déjà inscrit ?{' '}

          <Link
            to="/login"
            className="text-brand-600 font-medium hover:underline"
          >
            Se connecter
          </Link>

        </p>


      </Card>

    </div>
  );
}