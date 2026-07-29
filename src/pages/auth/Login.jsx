import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { BookOpen, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Card } from '../../components/ui';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [loading, setLoading] = useState(false);

  // Etat pour afficher/cacher le mot de passe
  const [showPassword, setShowPassword] = useState(false);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await login(
        form.email,
        form.password,
        form.rememberMe
      );

      toast.success('Connexion réussie.');

      navigate(location.state?.from || '/generate');

    } catch (err) {

      toast.error(
        err.response?.data?.message ||
        'Email ou mot de passe incorrect.'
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
          Connexion
        </h1>


        <p className="text-sm text-gray-500 text-center mb-6">
          Ravi de vous revoir.
        </p>


        <form onSubmit={handleSubmit} className="space-y-4">


          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />


          {/* Mot de passe avec bouton oeil */}
          <div className="relative">

            <Input
              label="Mot de passe"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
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



          <label className="flex items-center gap-2 text-sm text-gray-600">

            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
            />

            Se souvenir de moi

          </label>



          <Button
            type="submit"
            className="w-full"
            loading={loading}
          >
            Se connecter
          </Button>


        </form>



        <p className="text-sm text-center text-gray-500 mt-6">

          Pas encore de compte ?{' '}

          <Link
            to="/register"
            className="text-brand-600 font-medium hover:underline"
          >
            S'inscrire
          </Link>

        </p>


      </Card>

    </div>
  );
}