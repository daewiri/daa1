(() => {
  'use strict';

  const STORAGE_KEYS = {
    CUSTOM_VIDEOS: 'daa_pulse_custom_videos_v1',
    VOTES: 'daa_pulse_votes_v1',
    BOUND_IDS: 'daa_pulse_bound_ids_v1',
    YT_KEY: 'daa_pulse_yt_key_v1',
    YT_QUERY: 'daa_pulse_yt_query_v1'
  };

  const DATA = window.DAA_DATA;

  const state = {
    videos: [],
    votes: {}, // { [videoId]: { pos: number, neg: number } }
    selectedStrategy: 'all',
    sentimentFilter: 'all',
    sortBy: 'latest',
    searchQuery: '',
    sentimentPeriod: 'week', // 'week' | 'month' | 'year'
    selectedMonth: '2026-12',
    selectedRegime: 'all',
    playingInlineIds: new Set(),
    activeModalVideoId: null,
    ytApiKey: '',
    ytQuery: '동적 자산배분 BAA VAA HAA'
  };

  // ---------- Utilities ----------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractYouTubeId(input) {
    const raw = (input || '').trim();
    if (!raw) return '';
    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
    try {
      const url = new URL(raw);
      if (url.hostname.includes('youtu.be')) {
        return url.pathname.replace('/', '').slice(0, 11);
      }
      if (url.searchParams.get('v')) {
        return url.searchParams.get('v').slice(0, 11);
      }
      const parts = url.pathname.split('/').filter(Boolean);
      const idx = parts.findIndex((p) => p === 'shorts' || p === 'embed');
      if (idx !== -1 && parts[idx + 1]) {
        return parts[idx + 1].slice(0, 11);
      }
    } catch (_) {
      // ignore invalid URL
    }
    return '';
  }

  function getVideoStats(video) {
    const delta = state.votes[video.id] || { pos: 0, neg: 0 };
    const pos = video.positiveCount + delta.pos;
    const neg = video.negativeCount + delta.neg;
    const total = pos + neg;
    const posRate = total > 0 ? Math.round((pos / total) * 100) : 50;
    return { pos, neg, total, posRate, negRate: 100 - posRate };
  }

  function loadState() {
    let customVideos = [];
    try {
      customVideos = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_VIDEOS) || '[]');
    } catch (_) {
      customVideos = [];
    }
    try {
      state.votes = JSON.parse(localStorage.getItem(STORAGE_KEYS.VOTES) || '{}');
    } catch (_) {
      state.votes = {};
    }
    let boundIds = {};
    try {
      boundIds = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOUND_IDS) || '{}');
    } catch (_) {
      boundIds = {};
    }
    state.ytApiKey = localStorage.getItem(STORAGE_KEYS.YT_KEY) || '';
    state.ytQuery = localStorage.getItem(STORAGE_KEYS.YT_QUERY) || state.ytQuery;
    state.videos = [...customVideos, ...DATA.curatedVideos].map((v) =>
      boundIds[v.id] ? { ...v, youtubeId: boundIds[v.id] } : v
    );
  }

  function bindYouTubeIdToVideo(videoId, ytId) {
    let boundIds = {};
    try {
      boundIds = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOUND_IDS) || '{}');
    } catch (_) {
      boundIds = {};
    }
    boundIds[videoId] = ytId;
    localStorage.setItem(STORAGE_KEYS.BOUND_IDS, JSON.stringify(boundIds));
    state.videos = state.videos.map((v) => (v.id === videoId ? { ...v, youtubeId: ytId } : v));
  }

  function saveCustomVideo(video) {
    let customVideos = [];
    try {
      customVideos = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_VIDEOS) || '[]');
    } catch (_) {
      customVideos = [];
    }
    customVideos.unshift(video);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_VIDEOS, JSON.stringify(customVideos));
    state.videos = [video, ...state.videos];
  }

  function recordVote(videoId, type) {
    if (!state.votes[videoId]) {
      state.votes[videoId] = { pos: 0, neg: 0 };
    }
    if (type === 'pos') state.votes[videoId].pos += 1;
    else state.votes[videoId].neg += 1;

    localStorage.setItem(STORAGE_KEYS.VOTES, JSON.stringify(state.votes));
    renderVideos();
    renderStrategySentimentBreakdown();
    renderHero();

    if (state.activeModalVideoId === videoId) {
      const video = state.videos.find((v) => v.id === videoId);
      if (video) {
        const stats = getVideoStats(video);
        document.getElementById('modal-pos-count').textContent = stats.pos;
        document.getElementById('modal-neg-count').textContent = stats.neg;
      }
    }
  }

  // ---------- Hero Strip ----------
  function renderHero() {
    document.getElementById('hero-video-count').textContent = `${state.videos.length}개`;

    const latestWeek = DATA.sentimentSeries.week[DATA.sentimentSeries.week.length - 1];
    document.getElementById('hero-positive-rate').textContent = `${latestWeek.positive}%`;
    document.getElementById('hero-positive-hint').textContent = `${latestWeek.label} 기준 (${latestWeek.note})`;

    const monthData = DATA.monthlyStrategies[state.selectedMonth];
    if (monthData) {
      const offCount = monthData.strategies.filter((s) => s.regime === 'offensive').length;
      const defCount = monthData.strategies.filter((s) => s.regime === 'defensive').length;
      const neuCount = monthData.strategies.filter((s) => s.regime === 'neutral').length;
      document.getElementById('hero-strategy-summary').textContent =
        `공격 ${offCount} · 혼합 ${neuCount} · 방어 ${defCount}`;
      document.getElementById('hero-strategy-month').textContent = monthData.monthLabel;
    }
  }

  // ---------- Video Curation ----------
  function renderStrategyChips() {
    const container = document.getElementById('strategy-chips');
    container.innerHTML = DATA.strategies
      .map(
        (s) => `
      <button class="chip ${state.selectedStrategy === s.id ? 'active' : ''}" data-strategy="${s.id}" type="button">
        ${escapeHtml(s.label)}
      </button>
    `
      )
      .join('');

    container.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedStrategy = btn.dataset.strategy;
        renderStrategyChips();
        renderVideos();
      });
    });
  }

  function getFilteredVideos() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.videos
      .filter((v) => {
        if (state.selectedStrategy !== 'all' && v.strategy !== state.selectedStrategy) return false;
        const stats = getVideoStats(v);
        if (state.sentimentFilter === 'positive' && stats.posRate < 50) return false;
        if (state.sentimentFilter === 'negative' && stats.posRate >= 50) return false;
        if (q) {
          const hay = `${v.title} ${v.channel} ${v.summary} ${(v.tags || []).join(' ')} ${v.strategy}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const sa = getVideoStats(a);
        const sb = getVideoStats(b);
        if (state.sortBy === 'positiveRate') return sb.posRate - sa.posRate;
        if (state.sortBy === 'negativeRate') return sb.negRate - sa.negRate;
        if (state.sortBy === 'engagement') return sb.total - sa.total;
        return (b.publishedAt || '').localeCompare(a.publishedAt || '');
      });
  }

  function renderVideos() {
    const grid = document.getElementById('video-grid');
    const empty = document.getElementById('video-empty');
    const list = getFilteredVideos();

    if (list.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }

    empty.classList.add('hidden');
    grid.innerHTML = list
      .map((v) => {
        const stats = getVideoStats(v);
        const hasRealId = Boolean(v.youtubeId);
        const isPlayingInline = hasRealId && state.playingInlineIds.has(v.id);
        const thumbUrl = hasRealId
          ? `https://i.ytimg.com/vi/${encodeURIComponent(v.youtubeId)}/hqdefault.jpg`
          : '';
        const externalUrl = hasRealId
          ? `https://www.youtube.com/watch?v=${encodeURIComponent(v.youtubeId)}`
          : `https://www.youtube.com/results?search_query=${encodeURIComponent(v.searchQuery || v.title)}`;

        const sentimentBadge =
          stats.posRate >= 50
            ? `<span class="badge badge-pos">긍정 ${stats.posRate}%</span>`
            : `<span class="badge badge-neg">부정 ${stats.negRate}%</span>`;

        let mediaHtml = '';
        if (isPlayingInline) {
          mediaHtml = `
            <div class="thumb-wrap">
              <button class="inline-close-btn" data-stop-inline="${escapeHtml(v.id)}" type="button">✕ 닫기</button>
              <iframe
                src="https://www.youtube.com/embed/${encodeURIComponent(v.youtubeId)}?autoplay=1"
                title="${escapeHtml(v.title)}"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
              </iframe>
            </div>
          `;
        } else if (hasRealId) {
          mediaHtml = `
            <div class="thumb-wrap" data-play-inline="${escapeHtml(v.id)}">
              <img src="${thumbUrl}" alt="${escapeHtml(v.title)}" loading="lazy"
                   onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" />
              <div class="thumb-fallback hidden">
                <strong>${escapeHtml(v.strategy)}</strong>
                <span>${escapeHtml(v.channel)}</span>
              </div>
              <span class="thumb-duration">${escapeHtml(v.duration || '영상')}</span>
              <div class="thumb-play"><div class="play-circle">▶</div></div>
            </div>
          `;
        } else {
          mediaHtml = `
            <div class="thumb-wrap">
              <div class="thumb-fallback">
                <span class="badge badge-accent">${escapeHtml(v.strategy)}</span>
                <strong>${escapeHtml(v.channel)}</strong>
                <span>아래 URL 입력으로 바로 재생 연결</span>
              </div>
              <span class="thumb-duration">${escapeHtml(v.duration || '영상')}</span>
            </div>
          `;
        }

        const inlineBindHtml = !hasRealId
          ? `
            <div class="inline-bind-row">
              <input type="text" placeholder="유튜브 URL 붙여넣기..." data-inline-input="${escapeHtml(v.id)}" aria-label="유튜브 URL 입력" />
              <button class="btn btn-outline btn-sm" type="button" data-inline-bind="${escapeHtml(v.id)}">연결</button>
            </div>
          `
          : '';

        return `
          <article class="video-card" data-id="${escapeHtml(v.id)}">
            ${mediaHtml}
            <div class="video-body">
              <div class="video-top-meta">
                <span class="badge badge-accent">${escapeHtml(v.strategy)}</span>
                ${sentimentBadge}
              </div>
              <h3 class="video-title" ${hasRealId ? `data-play-inline="${escapeHtml(v.id)}"` : ''}>${escapeHtml(v.title)}</h3>
              <div class="video-channel">
                <span>${escapeHtml(v.channel)}</span>
                <span>${escapeHtml(v.publishedAt)} · 조회 ${escapeHtml(v.views || '-')}</span>
              </div>
              <p class="video-summary">${escapeHtml(v.summary)}</p>
              ${inlineBindHtml}
              <div class="sentiment-mini">
                <div class="sentiment-bar-track" aria-label="긍정 ${stats.posRate}% / 부정 ${stats.negRate}%">
                  <div class="sentiment-bar-pos" style="width: ${stats.posRate}%"></div>
                </div>
                <div class="sentiment-counts">
                  <span class="text-pos">긍정 ${stats.pos}</span>
                  <span class="text-neg">부정 ${stats.neg}</span>
                </div>
                <div class="card-vote-actions">
                  <button class="card-vote-btn pos" data-vote="pos" data-id="${escapeHtml(v.id)}" type="button">👍 공감</button>
                  <button class="card-vote-btn neg" data-vote="neg" data-id="${escapeHtml(v.id)}" type="button">👎 우려</button>
                  <a class="card-direct-link" href="${externalUrl}" target="_blank" rel="noopener noreferrer">
                    ${hasRealId ? 'YouTube ↗' : '검색 ↗'}
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-play-inline]').forEach((el) => {
      el.addEventListener('click', () => {
        state.playingInlineIds.add(el.dataset.playInline);
        renderVideos();
      });
    });

    grid.querySelectorAll('[data-stop-inline]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.playingInlineIds.delete(btn.dataset.stopInline);
        renderVideos();
      });
    });

    grid.querySelectorAll('[data-inline-bind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.inlineBind;
        const input = grid.querySelector(`[data-inline-input="${id}"]`);
        const ytId = extractYouTubeId(input ? input.value : '');
        if (!ytId) {
          alert('올바른 유튜브 URL 또는 11자리 영상 ID를 입력해 주세요.');
          return;
        }
        bindYouTubeIdToVideo(id, ytId);
        state.playingInlineIds.add(id);
        renderVideos();
      });
    });

    grid.querySelectorAll('[data-vote]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        recordVote(btn.dataset.id, btn.dataset.vote);
      });
    });
  }

  // ---------- Sentiment Chart (주 / 월 / 년) ----------
  function renderSentimentSection() {
    const series = DATA.sentimentSeries[state.sentimentPeriod] || [];
    const periodNames = { week: '주간 (주)', month: '월간 (월)', year: '연간 (년)' };

    document.getElementById('chart-title').textContent = `${periodNames[state.sentimentPeriod]} 긍정 vs 부정 비율`;

    if (series.length === 0) return;

    const avgPos = Math.round(series.reduce((acc, d) => acc + d.positive, 0) / series.length);
    const avgNeg = 100 - avgPos;
    const totalSamples = series.reduce((acc, d) => acc + d.total, 0);

    const last = series[series.length - 1];
    const prev = series[series.length - 2] || last;
    const deltaPos = last.positive - prev.positive;
    const deltaSign = deltaPos >= 0 ? `+${deltaPos}%p` : `${deltaPos}%p`;

    document.getElementById('kpi-pos').textContent = `${avgPos}%`;
    document.getElementById('kpi-pos-delta').textContent = `최근(${last.label}): ${last.positive}% (${deltaSign})`;
    document.getElementById('kpi-neg').textContent = `${avgNeg}%`;
    document.getElementById('kpi-neg-delta').textContent = `최근(${last.label}): ${last.negative}%`;
    document.getElementById('kpi-total').textContent = `${totalSamples.toLocaleString()}건`;
    document.getElementById('kpi-period-name').textContent = `최근 ${series.length}개 구간 합산`;

    renderSvgChart(series);
    renderStrategySentimentBreakdown();
  }

  function renderSvgChart(series) {
    const wrap = document.getElementById('sentiment-chart-wrap');
    const tooltip = document.getElementById('chart-tooltip');

    const W = 640;
    const H = 260;
    const padL = 40;
    const padR = 16;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const step = plotW / series.length;
    const barW = Math.min(42, step * 0.56);

    const gridLines = [0, 25, 50, 75, 100]
      .map((pct) => {
        const y = padT + plotH * (1 - pct / 100);
        return `
          <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.14)" stroke-dasharray="${pct === 50 ? '4 4' : '0'}" />
          <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="11">${pct}%</text>
        `;
      })
      .join('');

    const bars = series
      .map((d, idx) => {
        const cx = padL + step * idx + step / 2;
        const x = cx - barW / 2;
        const posH = (d.positive / 100) * plotH;
        const negH = (d.negative / 100) * plotH;
        const posY = padT + plotH - posH;
        const negY = padT;

        return `
          <g class="chart-bar-group" data-idx="${idx}" style="cursor: pointer;">
            <rect x="${x}" y="${negY}" width="${barW}" height="${negH}" rx="4" fill="#f43f5e" opacity="0.82" />
            <rect x="${x}" y="${posY}" width="${barW}" height="${posH}" rx="4" fill="#10b981" opacity="0.92" />
            <text x="${cx}" y="${posY + Math.min(18, posH / 2 + 4)}" text-anchor="middle" fill="#ecfdf5" font-size="11" font-weight="700">${d.positive}%</text>
            <text x="${cx}" y="${H - 10}" text-anchor="middle" fill="#94a3b8" font-size="11">${escapeHtml(d.label)}</text>
          </g>
        `;
      })
      .join('');

    wrap.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="긍정 및 부정 반응 비율 차트">
        ${gridLines}
        ${bars}
      </svg>
    `;

    wrap.querySelectorAll('.chart-bar-group').forEach((g) => {
      g.addEventListener('mouseenter', (e) => {
        const d = series[Number(g.dataset.idx)];
        tooltip.innerHTML = `
          <div><strong>${escapeHtml(d.label)}</strong></div>
          <div class="text-pos">긍정: ${d.positive}%</div>
          <div class="text-neg">부정: ${d.negative}%</div>
          <div class="text-muted">표본: ${d.total.toLocaleString()}건</div>
          <div class="text-muted">${escapeHtml(d.note)}</div>
        `;
        tooltip.classList.remove('hidden');
        positionTooltip(e, wrap.parentElement, tooltip);
      });
      g.addEventListener('mousemove', (e) => positionTooltip(e, wrap.parentElement, tooltip));
      g.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
    });
  }

  function positionTooltip(event, container, tooltip) {
    const rect = container.getBoundingClientRect();
    const x = event.clientX - rect.left + 12;
    const y = event.clientY - rect.top - 10;
    tooltip.style.left = `${Math.min(x, rect.width - 175)}px`;
    tooltip.style.top = `${Math.max(8, y)}px`;
  }

  function renderStrategySentimentBreakdown() {
    const container = document.getElementById('strategy-sentiment-list');
    const grouped = {};

    state.videos.forEach((v) => {
      const stats = getVideoStats(v);
      if (!grouped[v.strategy]) grouped[v.strategy] = { pos: 0, neg: 0 };
      grouped[v.strategy].pos += stats.pos;
      grouped[v.strategy].neg += stats.neg;
    });

    const entries = Object.entries(grouped)
      .map(([strategy, counts]) => {
        const total = counts.pos + counts.neg;
        const posRate = total > 0 ? Math.round((counts.pos / total) * 100) : 50;
        return { strategy, posRate, negRate: 100 - posRate, total };
      })
      .sort((a, b) => b.posRate - a.posRate);

    container.innerHTML = entries
      .map(
        (item) => `
        <div class="ss-row">
          <div class="ss-head">
            <strong>${escapeHtml(item.strategy)}</strong>
            <span><span class="text-pos">긍정 ${item.posRate}%</span> · <span class="text-neg">부정 ${item.negRate}%</span></span>
          </div>
          <div class="sentiment-bar-track">
            <div class="sentiment-bar-pos" style="width: ${item.posRate}%"></div>
          </div>
        </div>
      `
      )
      .join('');
  }

  // ---------- Monthly Strategy Board ----------
  function renderMonthlyStrategies() {
    const monthData = DATA.monthlyStrategies[state.selectedMonth];
    if (!monthData) return;

    document.getElementById('market-context-banner').innerHTML =
      `<strong>${escapeHtml(monthData.monthLabel)} 시장 브리핑:</strong> ${escapeHtml(monthData.marketContext)}`;

    const filtered = monthData.strategies.filter(
      (s) => state.selectedRegime === 'all' || s.regime === state.selectedRegime
    );

    const grid = document.getElementById('strategy-grid');
    grid.innerHTML = filtered
      .map((s) => {
        const regimeBadgeClass =
          s.regime === 'offensive' ? 'badge-pos' : s.regime === 'defensive' ? 'badge-neg' : 'badge-warn';

        const canaryHtml = s.canaryStatus
          .map(
            (c) => `
            <span class="canary-pill ${c.ok ? 'ok' : 'fail'}">
              ${escapeHtml(c.ticker)} ${escapeHtml(c.score)}
            </span>
          `
          )
          .join('');

        const allocHtml = s.allocations
          .map(
            (a) => `
            <div class="alloc-row">
              <div class="alloc-label">
                <span><strong>${escapeHtml(a.ticker)}</strong> · ${escapeHtml(a.name)}</span>
                <span><strong>${a.weight}%</strong></span>
              </div>
              <div class="alloc-track">
                <div class="alloc-fill" style="width: ${a.weight}%"></div>
              </div>
            </div>
          `
          )
          .join('');

        return `
          <article class="strategy-card">
            <div class="strategy-card-head">
              <div>
                <h3 class="strategy-name">${escapeHtml(s.name)}</h3>
                <span class="strategy-fullname">${escapeHtml(s.fullName)}</span>
              </div>
              <span class="badge ${regimeBadgeClass}">${escapeHtml(s.regimeLabel)}</span>
            </div>

            <div>
              <div class="canary-section-title">카나리아 / 모멘텀 시그널</div>
              <div class="canary-pills">${canaryHtml}</div>
            </div>

            <div>
              <div class="alloc-section-title">이달의 적용 포트폴리오</div>
              <div class="alloc-list">${allocHtml}</div>
            </div>

            <p class="strategy-rationale">${escapeHtml(s.rationale)}</p>
          </article>
        `;
      })
      .join('');
  }

  // ---------- Canary Simulator ----------
  function updateSimulator() {
    const spy = document.getElementById('sim-spy').checked;
    const vea = document.getElementById('sim-vea').checked;
    const vwo = document.getElementById('sim-vwo').checked;
    const bnd = document.getElementById('sim-bnd').checked;
    const tip = document.getElementById('sim-tip').checked;

    const all4 = spy && vea && vwo && bnd;
    const posCanary2 = (vwo ? 1 : 0) + (bnd ? 1 : 0);

    const results = [
      {
        name: 'VAA (G4)',
        status: all4 ? '공격 모드 (SPY/EFA 등 최고 모멘텀 100%)' : '방어 모드 (LQD/IEF/SHY 중 1종 100% 대피)'
      },
      {
        name: 'BAA (G4 / G12)',
        status: all4 ? '공격 모드 (G4 1위 또는 G12 상위 6종)' : '방어 모드 (카나리아 음수 발생 → 안전자산 7종 중 상위 3종)'
      },
      {
        name: 'DAA (방어형)',
        status:
          posCanary2 === 2
            ? '공격 모드 (안전자산 0% / 공격자산 100%)'
            : posCanary2 === 1
              ? '혼합 모드 (안전자산 50% / 공격자산 50%)'
              : '완전 방어 (안전자산 100%)'
      },
      {
        name: 'HAA (하이브리드)',
        status: tip ? '공격 모드 (TIP 플러스 → 공격 8종 중 상위 4종)' : '방어 모드 (TIP 마이너스 → IEF/BIL 대피)'
      }
    ];

    document.getElementById('sim-results').innerHTML = results
      .map(
        (r) => `
        <div class="sim-box">
          <h4>${escapeHtml(r.name)}</h4>
          <p>${escapeHtml(r.status)}</p>
        </div>
      `
      )
      .join('');
  }

  // ---------- Modals ----------
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('hidden');
    if (id === 'video-modal') {
      document.getElementById('modal-iframe').src = '';
      state.activeModalVideoId = null;
    }
  }

  function openVideoModal(videoId) {
    const video = state.videos.find((v) => v.id === videoId);
    if (!video) return;

    state.activeModalVideoId = videoId;
    const stats = getVideoStats(video);
    const hasRealId = Boolean(video.youtubeId);
    const isFileProtocol = window.location.protocol === 'file:';

    const externalUrl = hasRealId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(video.searchQuery || video.title)}`;

    document.getElementById('modal-video-title').textContent = video.title;
    document.getElementById('modal-channel').textContent = video.channel;
    document.getElementById('modal-strategy').textContent = video.strategy;
    document.getElementById('modal-date').textContent = video.publishedAt;
    document.getElementById('modal-summary').textContent = video.summary;
    document.getElementById('modal-pos-count').textContent = stats.pos;
    document.getElementById('modal-neg-count').textContent = stats.neg;

    const ytLink = document.getElementById('modal-youtube-link');
    const fallbackLink = document.getElementById('modal-fallback-link');
    const iframe = document.getElementById('modal-iframe');
    const fallbackBox = document.getElementById('modal-player-fallback');
    const fallbackMsg = document.getElementById('modal-player-msg');
    const bindBar = document.getElementById('modal-bind-bar');
    const bindInput = document.getElementById('modal-bind-input');

    ytLink.href = externalUrl;
    ytLink.textContent = hasRealId ? 'YouTube에서 열기 ↗' : 'YouTube에서 검색 ↗';
    fallbackLink.href = externalUrl;
    fallbackLink.textContent = hasRealId ? 'YouTube에서 바로 시청 ↗' : 'YouTube에서 관련 영상 검색 ↗';

    if (hasRealId && !isFileProtocol) {
      iframe.classList.remove('hidden');
      fallbackBox.classList.add('hidden');
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(video.youtubeId)}`;
    } else {
      iframe.src = '';
      iframe.classList.add('hidden');
      fallbackBox.classList.remove('hidden');
      fallbackMsg.textContent = hasRealId
        ? '로컬 파일(file://) 환경에서는 YouTube 보안 정책으로 임베드 재생이 차단될 수 있습니다. 아래 버튼으로 YouTube에서 바로 시청하세요.'
        : '큐레이션 주제 카드입니다. YouTube에서 관련 영상을 바로 검색하거나, 아래 입력란에 실제 유튜브 URL을 연결해 저장할 수 있습니다.';
    }

    bindBar.classList.remove('hidden');
    bindInput.value = hasRealId ? `https://www.youtube.com/watch?v=${video.youtubeId}` : '';

    openModal('video-modal');
  }

  // ---------- Optional YouTube Data API v3 Search ----------
  function syncApiUi() {
    const badge = document.getElementById('api-badge');
    const fetchBtn = document.getElementById('btn-fetch-youtube');
    if (state.ytApiKey) {
      badge.textContent = 'YouTube API 연동됨';
      badge.className = 'badge badge-pos';
      fetchBtn.classList.remove('hidden');
    } else {
      badge.textContent = '큐레이션 샘플 + 로컬 저장';
      badge.className = 'badge badge-muted';
      fetchBtn.classList.add('hidden');
    }
  }

  async function fetchYouTubeLive() {
    if (!state.ytApiKey) return;
    const btn = document.getElementById('btn-fetch-youtube');
    btn.disabled = true;
    btn.textContent = '검색 중...';

    try {
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&q=${encodeURIComponent(state.ytQuery)}&key=${encodeURIComponent(state.ytApiKey)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();

      const existingIds = new Set(state.videos.map((v) => v.youtubeId));
      let added = 0;

      (json.items || []).forEach((item) => {
        const ytId = item.id && item.id.videoId;
        if (!ytId || existingIds.has(ytId)) return;
        const sn = item.snippet;
        const title = sn.title || '제목 없음';
        let strategy = 'GENERAL';
        ['BAA', 'VAA', 'HAA', 'DAA', 'LAA'].forEach((k) => {
          if (title.toUpperCase().includes(k)) strategy = k;
        });
        const newVideo = {
          id: `yt_${ytId}`,
          youtubeId: ytId,
          title,
          channel: sn.channelTitle || 'YouTube',
          publishedAt: (sn.publishedAt || '').slice(0, 10) || '2026-12-06',
          duration: 'YouTube',
          views: '실시간',
          strategy,
          sentiment: 'positive',
          positiveCount: 10,
          negativeCount: 2,
          summary: sn.description || 'YouTube Data API를 통해 수집된 영상입니다.',
          tags: [strategy, '실시간검색']
        };
        saveCustomVideo(newVideo);
        added += 1;
      });

      renderVideos();
      renderHero();
      renderStrategySentimentBreakdown();
      alert(added > 0 ? `실시간 검색으로 새 영상 ${added}개를 추가했습니다.` : '이미 수집된 영상들입니다.');
    } catch (err) {
      alert(`YouTube API 호출에 실패했습니다: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.textContent = '유튜브 실시간 검색';
    }
  }

  // ---------- Event Binding ----------
  function bindEvents() {
    document.getElementById('video-search').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderVideos();
    });

    document.getElementById('sentiment-filter').addEventListener('change', (e) => {
      state.sentimentFilter = e.target.value;
      renderVideos();
    });

    document.getElementById('video-sort').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderVideos();
    });

    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      state.selectedStrategy = 'all';
      state.sentimentFilter = 'all';
      state.searchQuery = '';
      document.getElementById('video-search').value = '';
      document.getElementById('sentiment-filter').value = 'all';
      renderStrategyChips();
      renderVideos();
    });

    // Period segmented buttons (주 / 월 / 년)
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sentimentPeriod = btn.dataset.period;
        document.querySelectorAll('.seg-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderSentimentSection();
      });
    });

    // Monthly strategy controls
    document.getElementById('strategy-month-select').addEventListener('change', (e) => {
      state.selectedMonth = e.target.value;
      renderMonthlyStrategies();
      renderHero();
    });

    document.querySelectorAll('.regime-filter-row .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedRegime = btn.dataset.regime;
        document.querySelectorAll('.regime-filter-row .chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderMonthlyStrategies();
      });
    });

    // Modal vote buttons
    document.getElementById('modal-vote-pos').addEventListener('click', () => {
      if (state.activeModalVideoId) recordVote(state.activeModalVideoId, 'pos');
    });
    document.getElementById('modal-vote-neg').addEventListener('click', () => {
      if (state.activeModalVideoId) recordVote(state.activeModalVideoId, 'neg');
    });
    document.getElementById('modal-bind-btn').addEventListener('click', () => {
      if (!state.activeModalVideoId) return;
      const ytId = extractYouTubeId(document.getElementById('modal-bind-input').value);
      if (!ytId) {
        alert('올바른 유튜브 URL 또는 11자리 영상 ID를 입력해 주세요.');
        return;
      }
      bindYouTubeIdToVideo(state.activeModalVideoId, ytId);
      renderVideos();
      openVideoModal(state.activeModalVideoId);
    });

    // Close modal triggers
    document.querySelectorAll('[data-close]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.close));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['video-modal', 'add-modal', 'api-modal', 'sim-modal'].forEach(closeModal);
      }
    });

    // Add Video modal
    document.getElementById('btn-open-add-modal').addEventListener('click', () => openModal('add-modal'));
    document.getElementById('add-video-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const urlVal = document.getElementById('input-url').value;
      const ytId = extractYouTubeId(urlVal);
      if (!ytId) {
        alert('올바른 유튜브 URL 또는 11자리 영상 ID를 입력해 주세요.');
        return;
      }
      const sentiment = document.getElementById('input-sentiment').value;
      const newVideo = {
        id: `custom_${Date.now()}`,
        youtubeId: ytId,
        title: document.getElementById('input-title').value.trim(),
        channel: document.getElementById('input-channel').value.trim() || '직접 추가',
        publishedAt: new Date().toISOString().slice(0, 10),
        duration: '사용자 추가',
        views: '-',
        strategy: document.getElementById('input-strategy').value,
        sentiment,
        positiveCount: sentiment === 'positive' ? 10 : 2,
        negativeCount: sentiment === 'negative' ? 10 : 2,
        summary: document.getElementById('input-summary').value.trim() || '사용자가 직접 큐레이션한 동적 자산배분 영상입니다.',
        tags: ['직접추가']
      };
      saveCustomVideo(newVideo);
      e.target.reset();
      closeModal('add-modal');
      renderVideos();
      renderStrategySentimentBreakdown();
      renderHero();
    });

    // API modal
    document.getElementById('btn-open-api-modal').addEventListener('click', () => {
      document.getElementById('input-api-key').value = state.ytApiKey;
      document.getElementById('input-api-query').value = state.ytQuery;
      openModal('api-modal');
    });

    document.getElementById('api-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.ytApiKey = document.getElementById('input-api-key').value.trim();
      state.ytQuery = document.getElementById('input-api-query').value.trim() || '동적 자산배분 BAA VAA HAA';
      localStorage.setItem(STORAGE_KEYS.YT_KEY, state.ytApiKey);
      localStorage.setItem(STORAGE_KEYS.YT_QUERY, state.ytQuery);
      syncApiUi();
      closeModal('api-modal');
    });

    document.getElementById('btn-clear-api').addEventListener('click', () => {
      state.ytApiKey = '';
      localStorage.removeItem(STORAGE_KEYS.YT_KEY);
      document.getElementById('input-api-key').value = '';
      syncApiUi();
      closeModal('api-modal');
    });

    document.getElementById('btn-fetch-youtube').addEventListener('click', fetchYouTubeLive);

    // Simulator modal
    document.getElementById('btn-open-simulator').addEventListener('click', () => {
      updateSimulator();
      openModal('sim-modal');
    });
    ['sim-spy', 'sim-vea', 'sim-vwo', 'sim-bnd', 'sim-tip'].forEach((id) => {
      document.getElementById(id).addEventListener('change', updateSimulator);
    });

    // Top nav active state
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }

  // ---------- Init ----------
  function init() {
    loadState();
    syncApiUi();
    renderHero();
    renderStrategyChips();
    renderVideos();
    renderSentimentSection();
    renderMonthlyStrategies();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
