import { useState, useEffect, useCallback, useRef } from "react";

// ─── CONFIG ────────────────────────────────────────────────────────────────────
const API_BASE = import.meta.env.VITE_API_BASE;// 🔁 replace with your Render URL

// ─── STYLES ────────────────────────────────────────────────────────────────────
const injectStyles = () => {
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Outfit:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #0f0e0c;
      --bg2:      #161512;
      --bg3:      #1e1c18;
      --bg4:      #252320;
      --border:   rgba(255,255,255,0.07);
      --border2:  rgba(255,255,255,0.12);
      --gold:     #c9a84c;
      --gold2:    #e8c96a;
      --gold-dim: rgba(201,168,76,0.15);
      --gold-glow:rgba(201,168,76,0.25);
      --text:     #f0ece4;
      --text2:    #a09a8e;
      --text3:    #5c5750;
      --green:    #4caf7d;
      --green-bg: rgba(76,175,125,0.12);
      --red:      #e05c5c;
      --red-bg:   rgba(224,92,92,0.12);
      --radius:   10px;
      --radius-lg:16px;
      --shadow:   0 4px 24px rgba(0,0,0,0.4);
      --shadow-lg:0 12px 48px rgba(0,0,0,0.6);
      --transition:0.18s ease;
    }

    body {
      font-family: 'Outfit', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      line-height: 1.6;
    }

    /* scrollbar */
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg2); }
    ::-webkit-scrollbar-thumb { background: var(--bg4); border-radius: 4px; }

    /* Layout */
    .app-shell { display: flex; min-height: 100vh; }

    /* Sidebar */
    .sidebar {
      width: 240px;
      background: var(--bg2);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0; bottom: 0;
      z-index: 50;
      transition: transform var(--transition);
    }

    .sidebar-logo {
      padding: 1.75rem 1.5rem 1.25rem;
      border-bottom: 1px solid var(--border);
    }

    .logo-mark {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--gold);
      letter-spacing: -0.02em;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo-icon {
      width: 32px; height: 32px;
      background: var(--gold-dim);
      border: 1px solid var(--gold);
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 15px;
    }

    .sidebar-nav {
      padding: 1rem 0.75rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .nav-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--text3);
      padding: 0.75rem 0.75rem 0.4rem;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0.55rem 0.75rem;
      border-radius: var(--radius);
      cursor: pointer;
      font-size: 14px;
      font-weight: 400;
      color: var(--text2);
      border: none;
      background: none;
      width: 100%;
      text-align: left;
      transition: all var(--transition);
    }

    .nav-item:hover { background: var(--bg3); color: var(--text); }

    .nav-item.active {
      background: var(--gold-dim);
      color: var(--gold2);
      font-weight: 500;
    }

    .nav-item .icon { width: 18px; text-align: center; font-size: 16px; }

    .sidebar-footer {
      padding: 1rem;
      border-top: 1px solid var(--border);
    }

    /* Main content */
    .main {
      margin-left: 240px;
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    /* Topbar */
    .topbar {
      height: 62px;
      background: var(--bg2);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      position: sticky;
      top: 0;
      z-index: 40;
    }

    .page-title {
      font-family: 'Playfair Display', serif;
      font-size: 1.15rem;
      font-weight: 600;
      color: var(--text);
    }

    .topbar-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .user-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: 999px;
      padding: 4px 12px 4px 4px;
      font-size: 13px;
      color: var(--text2);
    }

    .avatar {
      width: 28px; height: 28px;
      border-radius: 50%;
      background: var(--gold-dim);
      border: 1px solid var(--gold);
      display: flex; align-items: center; justify-content: center;
      font-size: 12px;
      font-weight: 600;
      color: var(--gold);
    }

    /* Page content */
    .page-content { padding: 2rem; flex: 1; }

    /* Stats row */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.25rem 1.5rem;
      position: relative;
      overflow: hidden;
    }

    .stat-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: var(--gold);
      opacity: 0.5;
    }

    .stat-label {
      font-size: 12px;
      font-weight: 500;
      color: var(--text3);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      margin-bottom: 6px;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 600;
      color: var(--text);
      font-family: 'Playfair Display', serif;
      line-height: 1;
    }

    .stat-sub {
      font-size: 12px;
      color: var(--text3);
      margin-top: 4px;
    }

    /* Toolbar */
    .toolbar {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }

    .search-wrap {
      position: relative;
      flex: 1;
      min-width: 200px;
    }

    .search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text3);
      font-size: 15px;
      pointer-events: none;
    }

    .search-input {
      width: 100%;
      background: var(--bg2);
      border: 1px solid var(--border2);
      border-radius: var(--radius);
      padding: 0.55rem 0.85rem 0.55rem 2.4rem;
      font-family: 'Outfit', sans-serif;
      font-size: 14px;
      color: var(--text);
      outline: none;
      transition: border-color var(--transition), box-shadow var(--transition);
    }

    .search-input::placeholder { color: var(--text3); }

    .search-input:focus {
      border-color: var(--gold);
      box-shadow: 0 0 0 3px var(--gold-glow);
    }

    select {
      background: var(--bg2);
      border: 1px solid var(--border2);
      border-radius: var(--radius);
      padding: 0.55rem 0.85rem;
      font-family: 'Outfit', sans-serif;
      font-size: 14px;
      color: var(--text2);
      outline: none;
      cursor: pointer;
      -webkit-appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23706a5f' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 10px center;
      padding-right: 2rem;
      transition: border-color var(--transition);
    }

    select:focus { border-color: var(--gold); outline: none; }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 0.55rem 1.1rem;
      border-radius: var(--radius);
      font-family: 'Outfit', sans-serif;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      border: 1px solid var(--border2);
      background: var(--bg3);
      color: var(--text2);
      transition: all var(--transition);
      white-space: nowrap;
    }

    .btn:hover { background: var(--bg4); color: var(--text); border-color: var(--border2); }
    .btn:active { transform: scale(0.98); }

    .btn-primary {
      background: var(--gold);
      color: #0f0e0c;
      border-color: var(--gold);
      font-weight: 600;
    }

    .btn-primary:hover { background: var(--gold2); border-color: var(--gold2); color: #0f0e0c; }

    .btn-ghost { background: transparent; border-color: transparent; }
    .btn-ghost:hover { background: var(--bg3); border-color: var(--border); }

    .btn-danger { background: var(--red-bg); color: var(--red); border-color: transparent; }
    .btn-danger:hover { background: rgba(224,92,92,0.2); }

    .btn-sm { padding: 0.35rem 0.75rem; font-size: 13px; }
    .btn-icon { padding: 0.4rem 0.5rem; }

    /* Books grid */
    .books-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }

    .book-card {
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
      display: flex;
      flex-direction: column;
    }

    .book-card:hover {
      border-color: var(--border2);
      transform: translateY(-2px);
      box-shadow: var(--shadow);
    }

    .book-card-spine {
      height: 4px;
      background: linear-gradient(90deg, var(--gold), var(--gold2));
      opacity: 0.6;
    }

    .book-card-body { padding: 1.25rem; flex: 1; display: flex; flex-direction: column; gap: 0.6rem; }

    .book-genre-chip {
      display: inline-flex;
      align-items: center;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      background: var(--bg3);
      border: 1px solid var(--border);
      color: var(--text3);
      padding: 2px 8px;
      border-radius: 999px;
      width: fit-content;
    }

    .book-title {
      font-family: 'Playfair Display', serif;
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text);
      line-height: 1.35;
    }

    .book-author {
      font-size: 13px;
      color: var(--text2);
      font-style: italic;
    }

    .book-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.85rem 1.25rem;
      border-top: 1px solid var(--border);
      background: var(--bg3);
    }

    .book-price {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--gold);
      font-family: 'Playfair Display', serif;
    }

    .stock-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 500;
      padding: 3px 8px;
      border-radius: 999px;
    }

    .in-stock { background: var(--green-bg); color: var(--green); }
    .out-stock { background: var(--red-bg); color: var(--red); }

    .stock-dot {
      width: 6px; height: 6px;
      border-radius: 50%;
      background: currentColor;
    }

    .card-actions {
      display: flex;
      gap: 6px;
      padding: 0 1.25rem 1rem;
    }

    /* Empty state */
    .empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      padding: 5rem 2rem;
      text-align: center;
      color: var(--text3);
    }

    .empty-icon { font-size: 3rem; opacity: 0.4; }
    .empty h3 { font-size: 1.1rem; color: var(--text2); font-weight: 500; }
    .empty p { font-size: 14px; max-width: 300px; }

    /* Loading */
    .spinner-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4rem;
    }

    .spinner {
      width: 36px; height: 36px;
      border: 2px solid var(--border2);
      border-top-color: var(--gold);
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    /* Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.7);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      backdrop-filter: blur(4px);
      animation: fadeIn 0.15s ease;
    }

    @keyframes fadeIn { from { opacity: 0; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(16px) scale(0.98); } }

    .modal {
      background: var(--bg2);
      border: 1px solid var(--border2);
      border-radius: var(--radius-lg);
      padding: 2rem;
      width: 100%;
      max-width: 480px;
      box-shadow: var(--shadow-lg);
      animation: slideUp 0.2s ease;
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
    }

    .modal-title {
      font-family: 'Playfair Display', serif;
      font-size: 1.2rem;
      font-weight: 600;
    }

    /* Form */
    .form-group { margin-bottom: 1rem; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }

    label {
      display: block;
      font-size: 13px;
      font-weight: 500;
      color: var(--text2);
      margin-bottom: 5px;
    }

    input[type="text"],
    input[type="email"],
    input[type="password"],
    input[type="number"] {
      width: 100%;
      background: var(--bg3);
      border: 1px solid var(--border2);
      border-radius: var(--radius);
      padding: 0.6rem 0.85rem;
      font-family: 'Outfit', sans-serif;
      font-size: 14px;
      color: var(--text);
      outline: none;
      transition: border-color var(--transition), box-shadow var(--transition);
    }

    input::placeholder { color: var(--text3); }

    input:focus {
      border-color: var(--gold);
      box-shadow: 0 0 0 3px var(--gold-glow);
    }

    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 0.6rem 0.85rem;
    }

    .toggle-label { font-size: 14px; color: var(--text2); }

    .toggle {
      position: relative;
      width: 38px; height: 22px;
      cursor: pointer;
    }

    .toggle input { opacity: 0; width: 0; height: 0; }

    .toggle-track {
      position: absolute;
      inset: 0;
      background: var(--bg4);
      border-radius: 999px;
      border: 1px solid var(--border2);
      transition: background var(--transition);
    }

    .toggle input:checked + .toggle-track { background: var(--gold); border-color: var(--gold); }

    .toggle-thumb {
      position: absolute;
      top: 3px; left: 3px;
      width: 16px; height: 16px;
      background: white;
      border-radius: 50%;
      transition: transform var(--transition);
    }

    .toggle input:checked ~ .toggle-thumb { transform: translateX(16px); }

    .form-footer { display: flex; gap: 8px; justify-content: flex-end; margin-top: 1.5rem; }

    /* Auth page */
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg);
      padding: 1rem;
      position: relative;
      overflow: hidden;
    }

    .auth-bg-pattern {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(circle at 20% 50%, rgba(201,168,76,0.04) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(201,168,76,0.03) 0%, transparent 40%);
      pointer-events: none;
    }

    .auth-card {
      background: var(--bg2);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 2.5rem;
      width: 100%;
      max-width: 420px;
      box-shadow: var(--shadow-lg);
      position: relative;
      z-index: 1;
    }

    .auth-logo {
      text-align: center;
      margin-bottom: 2rem;
    }

    .auth-logo .logo-mark {
      justify-content: center;
      font-size: 1.5rem;
    }

    .auth-logo p {
      font-size: 13px;
      color: var(--text3);
      margin-top: 6px;
    }

    .auth-tabs {
      display: flex;
      background: var(--bg3);
      border-radius: var(--radius);
      padding: 3px;
      margin-bottom: 1.75rem;
      border: 1px solid var(--border);
    }

    .auth-tab {
      flex: 1;
      text-align: center;
      padding: 0.5rem;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      border: none;
      background: none;
      color: var(--text3);
      font-family: 'Outfit', sans-serif;
      transition: all var(--transition);
    }

    .auth-tab.active {
      background: var(--bg2);
      color: var(--text);
      box-shadow: 0 1px 4px rgba(0,0,0,0.3);
    }

    /* Alerts */
    .alert {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 0.75rem 1rem;
      border-radius: var(--radius);
      font-size: 13.5px;
      margin-bottom: 1rem;
    }

    .alert-error { background: var(--red-bg); color: var(--red); border: 1px solid rgba(224,92,92,0.2); }
    .alert-success { background: var(--green-bg); color: var(--green); border: 1px solid rgba(76,175,125,0.2); }

    /* Toast */
    .toast-container {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      z-index: 999;
      display: flex;
      flex-direction: column;
      gap: 8px;
      pointer-events: none;
    }

    .toast {
      background: var(--bg3);
      border: 1px solid var(--border2);
      border-radius: var(--radius);
      padding: 0.75rem 1rem;
      font-size: 14px;
      box-shadow: var(--shadow);
      animation: slideUp 0.2s ease;
      max-width: 300px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .toast-success { border-left: 3px solid var(--green); color: var(--text); }
    .toast-error   { border-left: 3px solid var(--red); color: var(--text); }

    /* Confirm dialog */
    .confirm-modal {
      max-width: 360px;
    }

    .confirm-body {
      font-size: 14px;
      color: var(--text2);
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .sidebar { transform: translateX(-100%); }
      .sidebar.open { transform: translateX(0); }
      .main { margin-left: 0; }
      .page-content { padding: 1rem; }
      .books-grid { grid-template-columns: 1fr; }
      .form-grid { grid-template-columns: 1fr; }
      .stats-row { grid-template-columns: 1fr 1fr; }
      .topbar { padding: 0 1rem; }
      .toolbar { gap: 0.5rem; }
    }

    @media (max-width: 480px) {
      .stats-row { grid-template-columns: 1fr; }
    }

    /* Fade-in animations for cards */
    @keyframes cardIn {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .book-card {
      animation: cardIn 0.3s ease both;
    }

    .book-card:nth-child(1)  { animation-delay: 0.03s; }
    .book-card:nth-child(2)  { animation-delay: 0.06s; }
    .book-card:nth-child(3)  { animation-delay: 0.09s; }
    .book-card:nth-child(4)  { animation-delay: 0.12s; }
    .book-card:nth-child(5)  { animation-delay: 0.15s; }
    .book-card:nth-child(6)  { animation-delay: 0.18s; }

    .delete-confirm-icon {
      width: 48px; height: 48px;
      background: var(--red-bg);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px;
      margin-bottom: 1rem;
    }
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
};

// ─── ICONS (inline SVG) ──────────────────────────────────────────────────────
const Icon = ({ name, size = 16, style: s }) => {
  const icons = {
    book: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}><path d="M12 5v14M5 12h14"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={s}><path d="M18 6 6 18M6 6l12 12"/></svg>,
    logout: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    grid: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    info: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={s}><polyline points="20 6 9 17 4 12"/></svg>,
    alert: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><triangle points="10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={s}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  };
  return icons[name] || null;
};

// ─── API HELPERS ─────────────────────────────────────────────────────────────
const apiFetch = async (path, options = {}, token = null) => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

// ─── TOAST ───────────────────────────────────────────────────────────────────
const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const show = useCallback((msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);
  return { toasts, show };
};

const ToastContainer = ({ toasts }) => (
  <div className="toast-container">
    {toasts.map(t => (
      <div key={t.id} className={`toast toast-${t.type}`}>
        {t.type === "success" ? <Icon name="check" size={14} /> : <Icon name="alert" size={14} />}
        {t.msg}
      </div>
    ))}
  </div>
);

// ─── AUTH PAGE ───────────────────────────────────────────────────────────────
const AuthPage = ({ onAuth }) => {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const path = tab === "login" ? "/users/login" : "/users/register";
      const body = tab === "login"
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };
      const res = await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
      onAuth(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-pattern" />
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-mark">
            <div className="logo-icon">📚</div>
            Folio
          </div>
          <p>Your personal book management system</p>
        </div>

        <div className="auth-tabs">
          <button className={`auth-tab ${tab === "login" ? "active" : ""}`} onClick={() => { setTab("login"); setError(""); }}>Sign In</button>
          <button className={`auth-tab ${tab === "register" ? "active" : ""}`} onClick={() => { setTab("register"); setError(""); }}>Create Account</button>
        </div>

        {error && (
          <div className="alert alert-error">
            <Icon name="alert" size={15} />
            {error}
          </div>
        )}

        <form onSubmit={submit}>
          {tab === "register" && (
            <div className="form-group">
              <label>Full name</label>
              <input type="text" placeholder="Jane Doe" value={form.name} onChange={set("name")} required />
            </div>
          )}
          <div className="form-group">
            <label>Email address</label>
            <input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder={tab === "register" ? "Min. 6 characters" : "Your password"} value={form.password} onChange={set("password")} required minLength={6} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "0.5rem", padding: "0.7rem", justifyContent: "center", fontSize: "15px" }} disabled={loading}>
            {loading ? "Please wait…" : tab === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
};

// ─── BOOK FORM MODAL ─────────────────────────────────────────────────────────
const GENRES = ["Fiction", "Non-Fiction", "Science Fiction", "Fantasy", "Mystery", "Thriller", "Biography", "History", "Self-Help", "Romance", "Horror", "Poetry", "Other"];

const BookModal = ({ book, onClose, onSave }) => {
  const [form, setForm] = useState({
    title: book?.title || "",
    author: book?.author || "",
    genre: book?.genre || "Fiction",
    price: book?.price ?? "",
    inStock: book?.inStock ?? true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSave({ ...form, price: parseFloat(form.price) });
      onClose();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{book ? "Edit Book" : "Add New Book"}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><Icon name="x" size={18} /></button>
        </div>

        {error && <div className="alert alert-error"><Icon name="alert" size={15} />{error}</div>}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" placeholder="Book title" value={form.title} onChange={set("title")} required />
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Author</label>
              <input type="text" placeholder="Author name" value={form.author} onChange={set("author")} required />
            </div>
            <div className="form-group">
              <label>Genre</label>
              <select value={form.genre} onChange={set("genre")} style={{ width: "100%" }}>
                {GENRES.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Price (₹)</label>
            <input type="number" placeholder="0.00" min="0" step="0.01" value={form.price} onChange={set("price")} required />
          </div>
          <div className="form-group">
            <div className="toggle-row">
              <span className="toggle-label">In Stock</span>
              <label className="toggle">
                <input type="checkbox" checked={form.inStock} onChange={set("inStock")} />
                <div className="toggle-track" />
                <div className="toggle-thumb" />
              </label>
            </div>
          </div>
          <div className="form-footer">
            <button type="button" className="btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving…" : book ? "Save Changes" : "Add Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── CONFIRM MODAL ───────────────────────────────────────────────────────────
const ConfirmModal = ({ title, message, onConfirm, onClose, loading }) => (
  <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="modal confirm-modal">
      <div className="delete-confirm-icon">🗑️</div>
      <div className="modal-title" style={{ marginBottom: "0.5rem" }}>{title}</div>
      <p className="confirm-body">{message}</p>
      <div className="form-footer">
        <button className="btn" onClick={onClose}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
          {loading ? "Deleting…" : "Delete"}
        </button>
      </div>
    </div>
  </div>
);

// ─── BOOK CARD ────────────────────────────────────────────────────────────────
const BookCard = ({ book, isAuth, onEdit, onDelete }) => (
  <div className="book-card">
    <div className="book-card-spine" />
    <div className="book-card-body">
      <span className="book-genre-chip">{book.genre}</span>
      <div className="book-title">{book.title}</div>
      <div className="book-author">by {book.author}</div>
    </div>
    <div className="book-card-footer">
      <div className="book-price">₹{parseFloat(book.price).toFixed(2)}</div>
      <span className={`stock-badge ${book.inStock ? "in-stock" : "out-stock"}`}>
        <span className="stock-dot" />
        {book.inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
    {isAuth && (
      <div className="card-actions">
        <button className="btn btn-sm" style={{ flex: 1, justifyContent: "center" }} onClick={() => onEdit(book)}>
          <Icon name="edit" size={14} /> Edit
        </button>
        <button className="btn btn-sm btn-danger" style={{ flex: 1, justifyContent: "center" }} onClick={() => onDelete(book)}>
          <Icon name="trash" size={14} /> Delete
        </button>
      </div>
    )}
  </div>
);

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  useEffect(() => { injectStyles(); }, []);

  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("folio_user") || "null"); } catch { return null; }
  });

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");

  const [modal, setModal] = useState(null); // null | { type: 'add'|'edit'|'delete', book? }
  const [actionLoading, setActionLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { toasts, show: toast } = useToast();

  const handleAuth = (userData) => {
    setUser(userData);
    localStorage.setItem("folio_user", JSON.stringify(userData));
    toast("Welcome back, " + userData.name + "! 👋");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("folio_user");
  };

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFetch("/books");
      setBooks(res.data || []);
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const handleSave = async (form) => {
    setActionLoading(true);
    try {
      if (modal.book) {
        await apiFetch(`/books/${modal.book._id}`, { method: "PUT", body: JSON.stringify(form) }, user.token);
        toast("Book updated successfully");
      } else {
        await apiFetch("/books", { method: "POST", body: JSON.stringify(form) }, user.token);
        toast("Book added successfully");
      }
      await fetchBooks();
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    setActionLoading(true);
    try {
      await apiFetch(`/books/${modal.book._id}`, { method: "DELETE" }, user.token);
      toast("Book deleted");
      await fetchBooks();
      setModal(null);
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setActionLoading(false);
    }
  };

  const filtered = books.filter(b => {
    const q = search.toLowerCase();
    const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
    const matchG = genreFilter === "All" || b.genre === genreFilter;
    const matchS = stockFilter === "All" || (stockFilter === "In Stock" ? b.inStock : !b.inStock);
    return matchQ && matchG && matchS;
  });

  const genres = ["All", ...Array.from(new Set(books.map(b => b.genre))).sort()];
  const inStockCount = books.filter(b => b.inStock).length;
  const avgPrice = books.length ? (books.reduce((a, b) => a + b.price, 0) / books.length).toFixed(2) : "0.00";

  if (!user) return <AuthPage onAuth={handleAuth} />;

  return (
    <div className="app-shell">
      {/* Sidebar backdrop on mobile */}
      {sidebarOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 49 }} onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <div className="logo-mark">
            <div className="logo-icon">📚</div>
            Folio
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-label">Library</div>
          <button className="nav-item active">
            <span className="icon"><Icon name="grid" size={16} /></span>
            All Books
          </button>
          {user && (
            <>
              <div className="nav-label" style={{ marginTop: "0.5rem" }}>Manage</div>
              <button className="nav-item" onClick={() => { setModal({ type: "add" }); setSidebarOpen(false); }}>
                <span className="icon"><Icon name="plus" size={16} /></span>
                Add New Book
              </button>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-pill" style={{ marginBottom: "0.75rem", width: "100%" }}>
            <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</span>
          </div>
          <button className="btn" style={{ width: "100%", justifyContent: "center" }} onClick={logout}>
            <Icon name="logout" size={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="main">
        {/* Topbar */}
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button className="btn btn-ghost btn-icon" style={{ display: "none" }} id="menu-btn" onClick={() => setSidebarOpen(o => !o)}>
              <Icon name="menu" size={20} />
            </button>
            <style>{`@media(max-width:768px){#menu-btn{display:flex!important}}`}</style>
            <span className="page-title">Book Catalog</span>
          </div>
          <div className="topbar-right">
            {user && (
              <button className="btn btn-primary btn-sm" onClick={() => setModal({ type: "add" })}>
                <Icon name="plus" size={15} /> Add Book
              </button>
            )}
            <div className="user-pill">
              <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
              <span style={{ display: "none" }} id="user-name-show">{user.name}</span>
              <style>{`@media(min-width:480px){#user-name-show{display:block!important}}`}</style>
            </div>
          </div>
        </header>

        <div className="page-content">
          {/* Stats */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-label">Total Books</div>
              <div className="stat-value">{books.length}</div>
              <div className="stat-sub">in the catalog</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">In Stock</div>
              <div className="stat-value">{inStockCount}</div>
              <div className="stat-sub">{books.length - inStockCount} out of stock</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Avg. Price</div>
              <div className="stat-value">₹{avgPrice}</div>
              <div className="stat-sub">across all titles</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Genres</div>
              <div className="stat-value">{genres.length - 1}</div>
              <div className="stat-sub">unique categories</div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="toolbar">
            <div className="search-wrap">
              <span className="search-icon"><Icon name="search" size={15} /></span>
              <input
                className="search-input"
                placeholder="Search by title or author…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select value={genreFilter} onChange={e => setGenreFilter(e.target.value)}>
              {genres.map(g => <option key={g}>{g}</option>)}
            </select>
            <select value={stockFilter} onChange={e => setStockFilter(e.target.value)}>
              {["All", "In Stock", "Out of Stock"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          {/* Books */}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">📖</div>
              <h3>{books.length === 0 ? "No books yet" : "No results found"}</h3>
              <p>{books.length === 0 ? "Add your first book to get started." : "Try adjusting your search or filters."}</p>
              {books.length === 0 && user && (
                <button className="btn btn-primary" onClick={() => setModal({ type: "add" })}>
                  <Icon name="plus" size={15} /> Add First Book
                </button>
              )}
            </div>
          ) : (
            <>
              <div style={{ fontSize: "13px", color: "var(--text3)", marginBottom: "1rem" }}>
                Showing {filtered.length} of {books.length} books
              </div>
              <div className="books-grid">
                {filtered.map(book => (
                  <BookCard
                    key={book._id}
                    book={book}
                    isAuth={!!user}
                    onEdit={(b) => setModal({ type: "edit", book: b })}
                    onDelete={(b) => setModal({ type: "delete", book: b })}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      {(modal?.type === "add" || modal?.type === "edit") && (
        <BookModal
          book={modal.book}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}

      {modal?.type === "delete" && (
        <ConfirmModal
          title="Delete Book"
          message={`Are you sure you want to delete "${modal.book.title}"? This action cannot be undone.`}
          onConfirm={handleDelete}
          onClose={() => setModal(null)}
          loading={actionLoading}
        />
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
}
