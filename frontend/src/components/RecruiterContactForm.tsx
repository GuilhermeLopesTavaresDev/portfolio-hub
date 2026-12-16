import { FormEvent, useState } from 'react';
import { submitContato } from '../services/api';

export function RecruiterContactForm() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (nome.trim().length < 2 || mensagem.trim().length < 10) {
      setFeedback({
        type: 'error',
        text: 'Preencha seu nome e uma mensagem com pelo menos 10 caracteres.',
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
    <section id="contato" className="section" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Contato Direto</div>
            <h2 className="section-title">Contato para Recrutadores</h2>
          </div>
          <p className="section-desc">
            Aberto a oportunidades como Engenheiro Full-Stack ou Backend. Mensagens enviadas aqui
            são validadas via Zod, persistidas no PostgreSQL e disparam notificação interna imediata.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-aside">
            <div className="contact-info-box">
              <h4>Fluxo desta requisição</h4>
              <p>
                <code>POST /api/contato</code> passa por rate limiting estrito, validação de schema
                Zod, persistência via <code>create_mensagem.sql</code>, criação de notificação no
                dispatcher e registro em <code>audit_logs</code>.
              </p>
            </div>
            <div className="contact-info-box">
              <h4>Repositórios & Código</h4>
              <p style={{ marginBottom: 12 }}>
                Explore o histórico de commits, arquitetura e pipelines de CI/CD diretamente no
                GitHub.
              </p>
              <a
                href="https://github.com/GuilhermeLopesTavaresDev"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                github.com/GuilhermeLopesTavaresDev ↗
              </a>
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
                  placeholder="Ex.: Oportunidade Full-Stack TypeScript"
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
                className={`form-feedback ${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
              >
                {feedback.text}
              </div>
            )}

            <div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Enviando...' : 'Enviar Mensagem →'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
