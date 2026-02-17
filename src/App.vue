<template>
  <div id="bg-wrap">
    <div class="grain"></div>
    <nav class="topnav">
      <router-link to="/" class="nav-brand">
        <span class="brand-icon">🍺</span>
        <span class="brand-text">B-Group</span>
      </router-link>
      <div class="nav-links">
        <router-link to="/" class="nav-link">Archive</router-link>
        <router-link to="/add" class="nav-cta">+ Add Visit</router-link>
      </div>
    </nav>
    <main>
      <router-view />
    </main>
    <footer class="site-footer">
      <span>B-Group Restaurant Tracker &mdash; Prost! 🍻</span>
    </footer>
  </div>
</template>

<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0f0c07;
    --surface: #1a1508;
    --surface2: #241d0d;
    --amber: #d4870a;
    --amber-light: #f0a820;
    --amber-pale: #f5c842;
    --cream: #f2e8c9;
    --cream-dim: #c8b98a;
    --muted: #7a6a48;
    --red-accent: #c0392b;
    --green-accent: #2ecc71;
    --border: rgba(212, 135, 10, 0.2);
    --border-strong: rgba(212, 135, 10, 0.45);
    --shadow: 0 4px 32px rgba(0,0,0,0.6);
    --radius: 10px;
    --font-display: 'Playfair Display', Georgia, serif;
    --font-body: 'Lora', Georgia, serif;
    --font-mono: 'DM Mono', 'Courier New', monospace;
  }

  html, body {
    background: var(--bg);
    color: var(--cream);
    font-family: var(--font-body);
    min-height: 100vh;
  }

  #bg-wrap {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    position: relative;
    background:
      radial-gradient(ellipse at 20% 0%, rgba(180,100,0,0.12) 0%, transparent 55%),
      radial-gradient(ellipse at 80% 100%, rgba(150,80,0,0.08) 0%, transparent 55%),
      var(--bg);
  }

  .grain {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    opacity: 0.045;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-size: 200px 200px;
  }

  /* NAV */
  .topnav {
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 2rem;
    height: 64px;
    background: rgba(15, 12, 7, 0.92);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }

  .nav-brand {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    text-decoration: none;
    color: var(--amber-light);
  }
  .brand-icon { font-size: 1.4rem; }
  .brand-text {
    font-family: var(--font-display);
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .nav-links { display: flex; align-items: center; gap: 1.5rem; }

  .nav-link {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--cream-dim);
    text-decoration: none;
    transition: color 0.2s;
  }
  .nav-link:hover, .nav-link.router-link-active { color: var(--amber-light); }

  .nav-cta {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    background: var(--amber);
    color: var(--bg);
    text-decoration: none;
    padding: 0.45rem 1.1rem;
    border-radius: 6px;
    font-weight: 500;
    transition: background 0.2s, transform 0.1s;
  }
  .nav-cta:hover { background: var(--amber-light); transform: translateY(-1px); }

  main { flex: 1; position: relative; z-index: 1; }

  .site-footer {
    z-index: 1;
    text-align: center;
    padding: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--muted);
    border-top: 1px solid var(--border);
  }

  /* SHARED COMPONENTS */
  .container { max-width: 1100px; margin: 0 auto; padding: 2.5rem 2rem; }
  .page-title {
    font-family: var(--font-display);
    font-size: 2.6rem;
    font-weight: 700;
    color: var(--amber-pale);
    margin-bottom: 0.3rem;
  }
  .page-subtitle {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--muted);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 2.5rem;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 1.5rem;
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
  }
  .card:hover {
    border-color: var(--border-strong);
    transform: translateY(-2px);
    box-shadow: var(--shadow);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.6rem 1.3rem;
    border-radius: 6px;
    font-family: var(--font-mono);
    font-size: 0.82rem;
    letter-spacing: 0.05em;
    cursor: pointer;
    border: none;
    transition: all 0.2s;
    text-decoration: none;
  }
  .btn-primary { background: var(--amber); color: var(--bg); font-weight: 500; }
  .btn-primary:hover { background: var(--amber-light); transform: translateY(-1px); }
  .btn-ghost { background: transparent; color: var(--cream-dim); border: 1px solid var(--border-strong); }
  .btn-ghost:hover { color: var(--cream); border-color: var(--amber); }
  .btn-danger { background: transparent; color: var(--red-accent); border: 1px solid rgba(192,57,43,0.35); }
  .btn-danger:hover { background: rgba(192,57,43,0.15); }

  /* FORM STYLES */
  .form-group { margin-bottom: 1.4rem; }
  .form-label {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--amber);
    margin-bottom: 0.5rem;
  }
  .form-input, .form-textarea, .form-select {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--cream);
    font-family: var(--font-body);
    font-size: 0.95rem;
    padding: 0.65rem 0.9rem;
    outline: none;
    transition: border-color 0.2s;
  }
  .form-input:focus, .form-textarea:focus, .form-select:focus {
    border-color: var(--amber);
    box-shadow: 0 0 0 2px rgba(212,135,10,0.15);
  }
  .form-textarea { resize: vertical; min-height: 100px; }
  .form-select option { background: var(--surface2); }

  /* STARS */
  .stars { display: inline-flex; gap: 3px; }
  .star { font-size: 1.1rem; cursor: pointer; transition: transform 0.1s; user-select: none; }
  .star:hover { transform: scale(1.2); }
  .star.filled { color: var(--amber-light); }
  .star.empty { color: var(--muted); }

  /* TAGS */
  .tag {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.06em;
    background: rgba(212,135,10,0.12);
    color: var(--amber-light);
    border: 1px solid rgba(212,135,10,0.25);
    border-radius: 4px;
    padding: 0.2rem 0.55rem;
  }

  .tag-person {
    background: rgba(46,204,113,0.1);
    color: #6edda0;
    border-color: rgba(46,204,113,0.2);
  }

  .divider {
    height: 1px;
    background: var(--border);
    margin: 2rem 0;
  }

  @media (max-width: 640px) {
    .topnav { padding: 0 1rem; }
    .container { padding: 1.5rem 1rem; }
    .page-title { font-size: 1.9rem; }
  }
</style>
