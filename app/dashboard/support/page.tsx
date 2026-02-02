'use client';

import { useState, FormEvent } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { HelpCircle, Send, CheckCircle2, FileText, Lightbulb, MessageCircle } from 'lucide-react';
import { clientSupport } from '@/lib/copy';

export default function SupportPage() {
  const [requestType, setRequestType] = useState<
    'cambio' | 'mejora' | 'duda'
  >('duda');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setMessage('');
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const typeIcons = {
    cambio: FileText,
    mejora: Lightbulb,
    duda: MessageCircle,
  };

  const typeLabels = {
    cambio: clientSupport.typeChange,
    mejora: clientSupport.typeImprove,
    duda: clientSupport.typeQuestion,
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-text mb-8 tracking-tight font-display">
        {clientSupport.pageTitle}
      </h1>

      <div className="max-w-2xl">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle size={20} strokeWidth={1.5} className="text-primary-subtle" />
            <h2 className="text-2xl font-semibold text-text font-display">
              {clientSupport.cardTitle}
            </h2>
          </div>
          <p className="text-text-secondary mb-6 leading-relaxed">
            {clientSupport.cardDescription}
          </p>

          {isSubmitted ? (
            <div className="bg-success/10 border border-success/30 rounded-xl p-6 text-center">
              <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={24} className="text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-text font-display mb-2">
                {clientSupport.successTitle}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {clientSupport.successDescription}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="requestType"
                  className="block text-sm font-medium text-text-secondary mb-2"
                >
                  {clientSupport.typeLabel}
                </label>
                <select
                  id="requestType"
                  value={requestType}
                  onChange={(e) =>
                    setRequestType(
                      e.target.value as 'cambio' | 'mejora' | 'duda'
                    )
                  }
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-xl text-text placeholder-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="cambio">{typeLabels.cambio}</option>
                  <option value="mejora">{typeLabels.mejora}</option>
                  <option value="duda">{typeLabels.duda}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-secondary mb-2"
                >
                  {clientSupport.messageLabel}
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-xl text-text placeholder-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder={clientSupport.messagePlaceholder}
                  required
                />
              </div>

              <Button
                type="submit"
                isLoading={isSubmitting}
                className="w-full"
              >
                <Send size={18} strokeWidth={1.5} className="mr-2" />
                {clientSupport.submitButton}
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
