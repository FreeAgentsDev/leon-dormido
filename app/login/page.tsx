'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Lock, Mail } from 'lucide-react';
import { login as loginCopy } from '@/lib/copy';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError(loginCopy.errorEmpty);
      return;
    }

    login(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <Image
              src="/leondormido.png"
              alt="León Dormido - FreeAgents"
              width={200}
              height={120}
              className="object-contain rounded-2xl border-2 border-primary p-1"
              priority
            />
          </div>
        </div>

        <div className="bg-surface border border-border-gold rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-semibold text-text font-display mb-2 tracking-tight">
            {loginCopy.headline}
          </h2>
          <p className="text-primary-subtle mb-6 text-sm">
            {loginCopy.subheadline}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-danger/20 border border-danger/30 text-danger px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-text-secondary mb-2"
              >
                {loginCopy.emailLabel}
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  strokeWidth={1.5}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-text placeholder-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder={loginCopy.emailPlaceholder}
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-text-secondary mb-2"
              >
                {loginCopy.passwordLabel}
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  strokeWidth={1.5}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
                />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-text placeholder-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder={loginCopy.passwordPlaceholder}
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full">
              {loginCopy.submitButton}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-text-secondary text-center">
              {loginCopy.demoUsers}:
              <br />
              <span className="text-primary">{loginCopy.demoClient}:</span> cliente@empresa.com
              <br />
              <span className="text-primary">{loginCopy.demoAdmin}:</span> admin@freeagents.co
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
