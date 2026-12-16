import { FormEvent, useState } from 'react';
import { submitContato } from '../services/api';
import { Button, ButtonLink } from './ui/Button';
import { SectionHeader } from './ui/SectionHeader';

interface FormFeedback {
  type: 'success' | 'error';
  text: string;
}

export function RecruiterContactForm() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (nome.trim().length < 2 || mensagem.trim().length < 10) {
      setFeedback({
        type: 'error',
        text: 'Informe seu nome e uma mensagem com pelo menos 10 caracteres.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContato({
        nome: nome.trim(),
        email: email.trim(),
        empresa: empresa.trim() || undefined,
        assunto: assunto.trim(),
        mensagem: mensagem.trim(),
      });
      setFeedback({
        type: 'success',
        text: `${result.message} (Protocolo: ${result.contato.id.slice(0, 8)})`,
      });
      setNome('');
      setEmail('');
      setEmpresa('');
      setAssunto('');
      setMensagem('');
    } catch (error) {
      setFeedback({
        type: 'error',
        text: error instanceof Error ? error.message : 'Erro ao enviar contato.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contato" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="03 — Contato"
          title="Contato para Recrutadores"
          subtitle="Disponível para conversas técnicas e oportunidades como Engenheiro Full-Stack ou Backend. Toda mensagem é validada via Zod, salva em PostgreSQL e gera notificação interna imediata."
        />

        <div className="contact-grid">
          <div className="contact-aside">
            <div className="contact-card">
              <div className="contact-card__eyebrow">Entrevista &amp; Código</div>
              <h3 className="contact-card__title">Repositórios auditáveis</h3>
              <p className="contact-card__text" style={{ marginBottom: 16 }}>
                Todo o código-fonte, histórico de commits, scripts de governança SQL e pipelines de
                CI/CD estão abertos para revisão técnica no GitHub.
              </p>
              <ButtonLink
                href="https://github.com/GuilhermeLopesTavaresDev"
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                size="sm"
              >
                github.com/GuilhermeLopesTavaresDev ↗
              </ButtonLink>
            </div>

            <div className="contact-card">
              <div className="contact-card__eyebrow">Pipeline desta Requisição</div>
              <h3 className="contact-card__title">POST /api/contato</h3>
              <p className="contact-card__text">
                Passa por rate limiting dedicado, validação de schema <code>Zod</code>, persistência
                via <code>create_mensagem.sql</code>, disparo no dispatcher de notificações e
                trilha em <code>audit_logs</code>.
              </p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contato-nome">Nome *</label>
                <input
                  id="contato-nome"
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex.: Ana Paula Ferreira"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contato-email">E-mail corporativo *</label>
                <input
                  id="contato-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ana@empresa.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contato-empresa">Empresa / Consultoria</label>
                <input
                  id="contato-empresa"
                  type="text"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                  placeholder="Opcional"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contato-assunto">Assunto *</label>
                <input
                  id="contato-assunto"
                  type="text"
                  required
                  value={assunto}
                  onChange={(e) => setAssunto(e.target.value)}
                  placeholder="Ex.: Vaga Full-Stack TypeScript"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contato-mensagem">Mensagem *</label>
              <textarea
                id="contato-mensagem"
                rows={5}
                required
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                placeholder="Conte um pouco sobre a vaga, o time ou o desafio técnico..."
              />
            </div>

            {feedback && (
              <div
                className={`form-feedback form-feedback--${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
              >
                {feedback.text}
              </div>
            )}

            <div>
              <Button type="submit" variant="primary" disabled={submitting}>
                {submitting ? 'Enviando...' : 'Enviar Mensagem →'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
