'use client';

import { useMemo, useState } from 'react';

const pizzas = [
  { name: 'Margherita', emoji: '🍕', desc: 'Sauce tomate, fromage, basilic frais', m: 13, f: 21, tags: ['Végétarien', 'Classique'] },
  { name: 'Neptune', emoji: '🐟', desc: 'Sauce tomate, fromage, thon, olive', m: 17, f: 29, tags: ['Poisson'] },
  { name: '4 Fromages', emoji: '🧀', desc: 'Sauce au choix (tomate ou blanche), mozzarella + roquefort + camembert + parmesan', m: 20, f: 34, tags: ['Végétarien', 'Premium'] },
  { name: 'Lecci', emoji: '🍗', desc: 'Sauce au choix (tomate ou blanche), mozzarella, poulet, champignon, pomme de terre', m: 19, f: 32, tags: ['Poulet'] },
  { name: 'Turkish', emoji: '🌯', desc: 'Sauce tomate, mozzarella, chawarma, sauce barbecue', m: 19, f: 32, tags: ['Viande'] },
  { name: '4 Saisons', emoji: '🌿', desc: 'Sauce tomate, mozzarella, jambon fumé, champignon, poivron, tomate cerise, oignon, artichaut, olive', m: 19, f: 32, tags: ['Copieux'] },
  { name: 'Spicy', emoji: '🌶️', desc: 'Sauce spicy, mozzarella, viande hachée, piment', m: 19, f: 32, tags: ['Piquant', 'Viande'] },
  { name: 'Hawaï', emoji: '🍍', desc: 'Sauce tomate, mozzarella, jambon fumé, ananas', m: 19, f: 32, tags: ['Sucré-Salé'] },
  { name: 'Chèvre Miel', emoji: '🍯', desc: 'Sauce blanche, mozzarella, chèvre, miel, noix', m: 20, f: 34, tags: ['Premium', 'Végétarien'] },
];

const baguettes = [
  { name: 'Baguette Thon', desc: 'Sauce tomate, mozzarella, hrissa arbi, légumes sautés, thon', price: 15 },
  { name: 'Baguette Escalope', desc: 'Sauce tomate, mozzarella, hrissa arbi, légumes sautés, escalope', price: 17 },
  { name: 'Baguette Chawarma', desc: 'Sauce tomate, mozzarella, hrissa arbi, légumes sautés, chawarma', price: 17 },
];

const makloubs = [
  { name: 'Escalope', price: 11 },
  { name: 'Chawarma', price: 11 },
  { name: 'Viande hachée', price: 12 },
  { name: 'Thon', price: 9.5 },
  { name: 'Escalope pané', price: 12 },
  { name: 'Cordon bleu', price: 12 },
];

const boissons = [
  { name: 'Eau', price: 2 },
  { name: 'Soda', price: 2.5 },
];

const kidsItem = { name: 'Menu Enfant', desc: 'Nuggets + Frites + jus + cadeau', price: 7 };
const featuredItem = { name: 'Makloub Mala Tounsi', desc: 'Pâte Rose, Escalope ou Chawarma', price: 13 };

const tagClass = {
  Végétarien: 'tag-veg',
  Classique: 'tag-cls',
  Poisson: 'tag-fish',
  Premium: 'tag-prem',
  Poulet: 'tag-chkn',
  Viande: 'tag-meat',
  Copieux: 'tag-full',
  Piquant: 'tag-spicy',
  'Sucré-Salé': 'tag-sweet',
};

function normalizeSearch(value) {
  return value
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function itemMatches(item, query) {
  const haystack = [item.name, item.desc, item.price, item.m, item.f, ...(item.tags || [])]
    .filter(Boolean)
    .join(' ');

  return normalizeSearch(haystack).includes(query);
}

function SectionHead({ icon, title, withLine = false }) {
  return (
    <div className="section-head">
      <span className="section-head-icon" aria-hidden="true">
        {icon}
      </span>
      <h2>{title}</h2>
      {withLine && <div className="section-line" />}
    </div>
  );
}

function PizzaCard({ pizza, index }) {
  return (
    <article className="card reveal" style={{ transitionDelay: `${index * 0.06}s` }}>
      <div className="card-top">
        <div className="card-title-row">
          <span className="card-emoji" aria-hidden="true">
            {pizza.emoji}
          </span>
          <span className="card-name">{pizza.name}</span>
        </div>
        <div className="prices" aria-label={`Prix moyen ${pizza.m} dinars, familial ${pizza.f} dinars`}>
          <span className="badge badge-m">{pizza.m} dt</span>
          <span className="badge badge-f">{pizza.f} dt</span>
        </div>
      </div>
      <p className="card-desc">{pizza.desc}</p>
      <div className="tags">
        {pizza.tags.map((tag) => (
          <span className={`tag ${tagClass[tag] || ''}`} key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

function ItemRow({ name, desc, price }) {
  return (
    <div className="item-row">
      <div>
        <div className="item-name">{name}</div>
        {desc && <div className="item-desc">{desc}</div>}
      </div>
      <span className="badge-sm">{price} dt</span>
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState('');
  const searchQuery = normalizeSearch(search.trim());
  const isSearching = searchQuery.length > 0;

  const filtered = useMemo(
    () => ({
      pizzas: isSearching ? pizzas.filter((item) => itemMatches(item, searchQuery)) : pizzas,
      baguettes: isSearching ? baguettes.filter((item) => itemMatches(item, searchQuery)) : baguettes,
      makloubs: isSearching ? makloubs.filter((item) => itemMatches(item, searchQuery)) : makloubs,
      boissons: isSearching ? boissons.filter((item) => itemMatches(item, searchQuery)) : boissons,
      kids: !isSearching || itemMatches(kidsItem, searchQuery),
      featured: !isSearching || itemMatches(featuredItem, searchQuery),
    }),
    [isSearching, searchQuery],
  );

  const hasResults =
    filtered.pizzas.length > 0 ||
    filtered.baguettes.length > 0 ||
    filtered.makloubs.length > 0 ||
    filtered.boissons.length > 0 ||
    filtered.kids ||
    filtered.featured;

  return (
    <>
      <section className="hero">
        <div className="hero-arc hero-arc-1" />
        <div className="hero-arc hero-arc-2" />
        <div className="hero-arc hero-arc-3" />

        <img
          className="hero-logo fade-up"
          src="/mala-tounsi-logo.webp"
          alt="Mala Tounsi"
          width={640}
          height={640}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          style={{ animationDelay: '.05s' }}
        />
        <p className="hero-sub fade-up" style={{ animationDelay: '.2s' }}>
          Artisanale &nbsp;·&nbsp; Tunisienne &nbsp;·&nbsp; Savoureuse
        </p>
        <div className="hero-rule fade-up" style={{ animationDelay: '.35s' }}>
          <div className="hero-line" />
          <span>✦</span>
          <div className="hero-line r" />
        </div>
      </section>

      <main className="container">
        <div className="size-legend reveal">
          <div className="size-pill">
            <div className="size-dot m" /> Moyen = individuelle
          </div>
          <div className="size-pill">
            <div className="size-dot f" /> Familiale = grande taille
          </div>
        </div>

        <div className="search-wrap reveal">
          <label className="search-label" htmlFor="menu-search">
            Rechercher
          </label>
          <div className="search-field">
            <span className="search-icon" aria-hidden="true">
              ⌕
            </span>
            <input
              id="menu-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Pizza, makloub, thon, soda..."
              autoComplete="off"
            />
            {search && (
              <button className="search-clear" type="button" onClick={() => setSearch('')} aria-label="Effacer la recherche">
                ×
              </button>
            )}
          </div>
        </div>

        {(!isSearching || filtered.pizzas.length > 0) && (
          <section>
            <div className="reveal">
              <SectionHead icon="🍕" title="Nos Pizzas" withLine />
            </div>

            <div className="pizza-grid">
              {filtered.pizzas.map((pizza, index) => (
                <PizzaCard pizza={pizza} index={index} key={pizza.name} />
              ))}
            </div>
          </section>
        )}

        {(filtered.baguettes.length > 0 || filtered.makloubs.length > 0 || filtered.kids || filtered.boissons.length > 0) && (
          <div className="divider reveal" />
        )}

        <div className="trio">
          {(!isSearching || filtered.baguettes.length > 0) && (
            <section className="reveal">
              <SectionHead icon="🥖" title="Baguette Farcie" />
              {filtered.baguettes.map((item) => (
                <ItemRow key={item.name} {...item} />
              ))}
            </section>
          )}

          {(!isSearching || filtered.makloubs.length > 0) && (
            <section className="reveal delay-1">
              <SectionHead icon="🫓" title="Makloub" />
              {filtered.makloubs.map((item) => (
                <ItemRow key={item.name} {...item} />
              ))}
            </section>
          )}

          {(!isSearching || filtered.kids || filtered.boissons.length > 0) && (
            <section className="reveal delay-2">
              {filtered.kids && (
                <>
                  <SectionHead icon="👶" title="Menu Enfant" />
                  <div className="kids-card">
                    <div className="kids-title">Nuggets + Frites</div>
                    <div className="kids-sub">+ jus + cadeau 🎁</div>
                    <div className="kids-price">
                      7 <span>dt</span>
                    </div>
                  </div>
                </>
              )}

              {(!isSearching || filtered.boissons.length > 0) && (
                <div className={filtered.kids ? 'section-block' : ''}>
                  <SectionHead icon="🥤" title="Boissons" />
                </div>
              )}
              {filtered.boissons.map((item) => (
                <ItemRow key={item.name} {...item} />
              ))}
            </section>
          )}
        </div>

        {!hasResults && <div className="empty-state reveal">Aucun article trouvé.</div>}

        {filtered.featured && (
          <section className="featured reveal">
            <p className="featured-eyebrow">✦ Spécialité de la maison ✦</p>
            <h2 className="featured-title gold-shimmer">Makloub Mala Tounsi</h2>
            <p className="featured-subtitle">(Pâte Rose)</p>
            <p className="featured-choice">Escalope ou Chawarma</p>
            <p className="featured-price">
              13 <span>dt</span>
            </p>
          </section>
        )}
      </main>

      <footer>Bon Appétit &nbsp;✦&nbsp; بالهناء والشفاء</footer>
    </>
  );
}
