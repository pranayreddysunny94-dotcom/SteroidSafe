import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  ExternalLink,
  HelpCircle,
  Library,
  Search,
  ShieldCheck,
} from 'lucide-react';
import SearchBar from '../components/SearchBar';
import Accordion from '../components/Accordion';
import { FAQS } from '../data/faqs';
import {
  AUTHORITATIVE_SOURCES,
  EDUCATIONAL_TOPICS_INDEX,
  GLOSSARY_TERMS,
} from '../data/resources';
import { HEALTH_RISKS } from '../data/healthRisks';
import { MYTHS_FACTS } from '../data/mythsFacts';
import { trackVisitedModule } from '../utils/storage';

export default function Resources() {
  const [query, setQuery] = useState('');

  useEffect(() => {
    trackVisitedModule('resources');
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  // Build unified client-side search index from static educational datasets
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    const items = [
      ...EDUCATIONAL_TOPICS_INDEX.map((t) => ({
        id: `topic-${t.title}`,
        type: t.category,
        title: t.title,
        text: t.summary,
        to: t.route,
      })),
      ...HEALTH_RISKS.map((r) => ({
        id: `risk-${r.id}`,
        type: 'Health Risk',
        title: r.label,
        text: `${r.summary} ${r.effects.map((e) => e.title).join(' ')}`,
        to: `/health-risks?category=${r.id}`,
      })),
      ...MYTHS_FACTS.map((m) => ({
        id: `mf-${m.id}`,
        type: `Myth vs Fact • ${m.answer}`,
        title: m.statement,
        text: m.explanation,
        to: '/myth-fact',
      })),
      ...FAQS.map((f) => ({
        id: f.id,
        type: 'FAQ',
        title: f.question,
        text: f.answer,
        to: '#faq-section',
      })),
      ...GLOSSARY_TERMS.map((g) => ({
        id: `glossary-${g.term}`,
        type: 'Glossary',
        title: g.term,
        text: g.definition,
        to: '#glossary-section',
      })),
    ];

    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.text.toLowerCase().includes(normalizedQuery) ||
        item.type.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredFaqs = useMemo(() => {
    if (!normalizedQuery) return FAQS;
    return FAQS.filter(
      (f) =>
        f.question.toLowerCase().includes(normalizedQuery) ||
        f.answer.toLowerCase().includes(normalizedQuery) ||
        f.category.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    if (!normalizedQuery) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (g) =>
        g.term.toLowerCase().includes(normalizedQuery) ||
        g.definition.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <span className="eyebrow">
            <Library size={14} aria-hidden="true" />
            Searchable Knowledge Centre
          </span>
          <h1>Awareness Resources</h1>
          <p>
            Search educational topics, health risks, myths, FAQs, and glossary terminology—and
            explore verified public-health resources from recognized organizations.
          </p>
          <div style={{ marginTop: 24, maxWidth: 620 }}>
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search e.g. liver, testosterone, sleep, myths, corticosteroids..."
            />
          </div>
        </div>
      </section>

      {/* Live Search Matches */}
      {normalizedQuery && (
        <section className="section-sm section-surface" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Search size={19} style={{ color: 'var(--color-emerald)' }} />
              <h2 style={{ fontSize: '1.35rem' }}>
                Search Results ({searchResults.length})
              </h2>
            </div>

            {searchResults.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>
                No matches found for &ldquo;{query}&rdquo;. Try searching broader terms like
                &ldquo;heart&rdquo;, &ldquo;hormones&rdquo;, &ldquo;nutrition&rdquo;, or
                &ldquo;recovery&rdquo;.
              </p>
            ) : (
              <div className="search-results-grid">
                {searchResults.slice(0, 12).map((res) => (
                  <div key={res.id} className="card" style={{ padding: 18 }}>
                    <span className="badge badge-mint" style={{ marginBottom: 8 }}>
                      {res.type}
                    </span>
                    <h3 style={{ fontSize: '1.02rem', marginBottom: 6 }}>{res.title}</h3>
                    <p style={{ fontSize: '0.88rem' }}>{res.text}</p>
                    {res.to.startsWith('#') ? (
                      <a href={res.to} className="card-link" style={{ marginTop: 12 }}>
                        Jump to section <ArrowRight size={15} />
                      </a>
                    ) : (
                      <Link to={res.to} className="card-link" style={{ marginTop: 12 }}>
                        Open module <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section section-alt" id="faq-section">
        <div className="container" style={{ maxWidth: 940 }}>
          <div className="section-header">
            <span className="eyebrow">
              <HelpCircle size={14} />
              Frequently Asked Questions
            </span>
            <h2>Common questions answered clearly</h2>
            <p>Expand any question below for a concise, evidence-informed explanation.</p>
          </div>

          {filteredFaqs.length > 0 ? (
            <Accordion items={filteredFaqs} defaultOpenId={FAQS[0].id} />
          ) : (
            <div className="empty-state">
              <p>No FAQs match &ldquo;{query}&rdquo;.</p>
            </div>
          )}
        </div>
      </section>

      {/* Glossary */}
      <section className="section section-surface" id="glossary-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <BookOpenCheck size={14} />
              Key Terminology
            </span>
            <h2>Health &amp; Fitness Glossary</h2>
            <p>Straightforward definitions of terms frequently encountered in steroid awareness.</p>
          </div>

          {filteredGlossary.length > 0 ? (
            <div className="glossary-grid">
              {filteredGlossary.map((item) => (
                <div key={item.term} className="card">
                  <h3 style={{ fontSize: '1.08rem', color: 'var(--color-forest)', marginBottom: 8 }}>
                    {item.term}
                  </h3>
                  <p style={{ fontSize: '0.9rem' }}>{item.definition}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No glossary entries match &ldquo;{query}&rdquo;.</p>
            </div>
          )}
        </div>
      </section>

      {/* Authoritative Sources */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <ShieldCheck size={14} />
              Verified Health Authorities
            </span>
            <h2>Reliable information sources</h2>
            <p>
              For deeper clinical or public-health guidance, always refer directly to recognized
              national and international health organizations.
            </p>
          </div>

          <div className="grid-3">
            {AUTHORITATIVE_SOURCES.map((src) => (
              <div key={src.url} className="card card-hover source-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span className="badge badge-mint">{src.org}</span>
                  <span className="badge badge-info">{src.category}</span>
                </div>
                <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{src.title}</h3>
                <p style={{ fontSize: '0.9rem', flex: 1 }}>{src.description}</p>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-link"
                >
                  Visit official resource
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
