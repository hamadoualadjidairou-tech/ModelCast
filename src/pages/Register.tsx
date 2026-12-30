import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'talent' | 'recruiter'>('talent');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!accepted) {
      setError('Vous devez accepter la politique de confidentialité (18+).');
      return;
    }

    setLoading(true);

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role,
          first_name: firstName,
          last_name: lastName,
          phone,
          organization_name: role === 'recruiter' ? organizationName : null,
        },
      },
    });

    if (authError) {
      setError(authError.message || 'Erreur lors de la création du compte.');
      setLoading(false);
      return;
    }

    navigate(role === 'recruiter' ? '/recruteur' : '/talent');
  };

  return (
    <div className="min-h-screen bg-[#101114] text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-center mb-2">
          Rejoindre <span className="text-[#D4B36A]">ModelCast</span>
        </h1>
        <p className="text-gray-400 text-sm text-center mb-6">
          Créez votre compte Talent ou Recruteur
        </p>

        {/* Choix du rôle */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => setRole('talent')}
            className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
              role === 'talent'
                ? 'bg-[#D4B36A] text-[#101114] border-[#D4B36A]'
                : 'bg-transparent text-gray-300 border-white/15 hover:border-[#D4B36A]'
            }`}
          >
            Talent
          </button>
          <button
            type="button"
            onClick={() => setRole('recruiter')}
            className={`py-2.5 rounded-xl text-sm font-semibold border transition ${
              role === 'recruiter'
                ? 'bg-[#D4B36A] text-[#101114] border-[#D4B36A]'
                : 'bg-transparent text-gray-300 border-white/15 hover:border-[#D4B36A]'
            }`}
          >
            Recruteur
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Prénom</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-[#101114] border border-white/15 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-[#D4B36A]"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Nom</label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-[#101114] border border-white/15 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-[#D4B36A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Téléphone</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+237 6XX XXX XXX"
              className="w-full bg-[#101114] border border-white/15 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#D4B36A]"
            />
          </div>

          {role === 'recruiter' && (
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Nom de l’organisation / agence
              </label>
              <input
                type="text"
                required
                value={organizationName}
                onChange={(e) => setOrganizationName(e.target.value)}
                className="w-full bg-[#101114] border border-white/15 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#D4B36A]"
              />
            </div>
          )}

          <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#101114] border border-white/15 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#D4B36A]"
              placeholder="vous@exemple.com"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Mot de passe</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#101114] border border-white/15 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-[#D4B36A]"
              placeholder="6 caractères minimum"
            />
          </div>

          <label className="flex items-start gap-2 text-xs text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-0.5 accent-[#D4B36A]"
            />
            <span>
              Je confirme avoir 18 ans ou plus et j’accepte la politique de confidentialité de ModelCast.
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D4B36A] text-[#101114] font-semibold py-3 rounded-xl hover:bg-[#c5a35a] transition disabled:opacity-50"
          >
            {loading ? 'Création du compte...' : 'Créer mon compte'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Déjà inscrit ?{' '}
          <Link to="/connexion" className="text-[#D4B36A] hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
