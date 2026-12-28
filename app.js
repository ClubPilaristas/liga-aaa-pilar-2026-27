/* ==========================================================================
   Liga Antiguos Alumnos El Pilar · Temporada 2026-27
   Lógica de interfaz, navegación, búsquedas y renderizado modular
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.LIGA_DATA;
  if (!DATA) {
    console.error("No se encontró window.LIGA_DATA. Revisa que data.js cargue antes que app.js.");
    return;
  }

  const FAV_STORAGE_KEY = "liga-aa-pilar-fav-team";

  function loadFavoriteTeam() {
    try {
      return window.localStorage.getItem(FAV_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  }

  function saveFavoriteTeam(teamName) {
    try {
      if (teamName) window.localStorage.setItem(FAV_STORAGE_KEY, teamName);
      else window.localStorage.removeItem(FAV_STORAGE_KEY);
    } catch {
      // Sin almacenamiento persistente disponible
    }
  }

  const state = {
    activeTab: "inicio",
    activeSegundaGroup: "g1",
    activeMobileSection: { dh: "tabla", primera: "tabla", segunda: "tabla" },
    activeRound: { dh: "last", primera: "last", g1: "last", g2: "last", g3: "last" },
    highlightedTeam: null,
    favoriteTeam: loadFavoriteTeam(),
    rulesQuery: "",
    modalTeam: null
  };

  /* ------------------------------------------------------------------------
     Utilidades seguras (escape HTML y normalización para búsquedas)
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function highlightMatches(text, query) {
    const safeText = escapeHtml(text);
    const cleanQuery = (query || "").trim();
    if (!cleanQuery) return safeText;

    const escapedRegex = cleanQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escapedRegex})`, "gi");
    return safeText.replace(regex, '<mark class="search-highlight">$1</mark>');
  }

  function getGD(row) {
    if (typeof row.dg === "number") return row.dg;
    if (typeof row.gf === "number" && typeof row.gc === "number") return row.gf - row.gc;
    return 0;
  }

  function formatGD(val) {
    return val > 0 ? `+${val}` : String(val);
  }

  function compareStandingsRows(a, b) {
    if ((b.pts ?? 0) !== (a.pts ?? 0)) return (b.pts ?? 0) - (a.pts ?? 0);
    const gdDiff = getGD(b) - getGD(a);
    if (gdDiff !== 0) return gdDiff;
    return (b.gf ?? 0) - (a.gf ?? 0);
  }

  function getZoneForPosition(zones, pos) {
    if (!Array.isArray(zones)) return null;
    return zones.find((z) => z.positions.includes(pos)) || null;
  }

  /* ------------------------------------------------------------------------
     Índice global de equipos (para el buscador y ficha rápida)
     ------------------------------------------------------------------------ */
  function buildTeamIndex() {
    const entries = [];

    const addDivision = (div, groupId = null, groupName = null) => {
      const source = groupId ? div.groups[groupId] : div;
      const divisionLabel = groupName ? `${div.name} · ${groupName}` : div.name;
      const teamMap = new Map();

      (source.standings || []).forEach((row, idx) => {
        const pos = row.pos ?? idx + 1;
        teamMap.set(row.team, {
          team: row.team,
          tab: div.id,
          groupId,
          divisionLabel,
          pos,
          stats: { ...row, dg: getGD(row) },
          lastMatch: null,
          nextMatch: null,
          history: [],
          form: []
        });
      });

      const ensureTeam = (name) => {
        if (!name) return null;
        if (!teamMap.has(name)) {
          teamMap.set(name, {
            team: name,
            tab: div.id,
            groupId,
            divisionLabel,
            pos: null,
            stats: null,
            lastMatch: null,
            nextMatch: null,
            history: [],
            form: []
          });
        }
        return teamMap.get(name);
      };

      // Construir histórico cronológico completo (J1 -> última jornada)
      const roundBuckets = new Map();
      (source.roundsHistory || []).forEach((r) => {
        if (typeof r.round === "number") {
          roundBuckets.set(r.round, { round: r.round, label: r.label || `Jornada ${r.round}`, results: r.results || [] });
        }
      });

      const lastNumMatch = String(div.lastRoundLabel || "").match(/(\d+)/);
      const lastRoundNum = lastNumMatch ? parseInt(lastNumMatch[1], 10) : 99;
      roundBuckets.set(lastRoundNum, {
        round: lastRoundNum,
        label: div.lastRoundLabel || `Jornada ${lastRoundNum}`,
        results: source.lastResults || []
      });

      Array.from(roundBuckets.values())
        .sort((a, b) => a.round - b.round)
        .forEach((bucket) => {
          (bucket.results || []).forEach((m) => {
            if (!m || m.bye) return;
            const home = ensureTeam(m.home);
            const away = ensureTeam(m.away);
            const isPostponed = m.status === "APLAZADO";
            const hasScore = !isPostponed && typeof m.homeScore === "number" && typeof m.awayScore === "number";

            if (home) {
              const res = hasScore ? (m.homeScore > m.awayScore ? "G" : m.homeScore === m.awayScore ? "E" : "P") : null;
              home.history.push({
                round: bucket.round,
                label: bucket.label,
                isHome: true,
                opponent: m.away,
                teamScore: hasScore ? m.homeScore : null,
                oppScore: hasScore ? m.awayScore : null,
                status: isPostponed ? "APLAZADO" : "PLAYED",
                result: res,
                note: m.note || ""
              });
            }

            if (away) {
              const res = hasScore ? (m.awayScore > m.homeScore ? "G" : m.awayScore === m.homeScore ? "E" : "P") : null;
              away.history.push({
                round: bucket.round,
                label: bucket.label,
                isHome: false,
                opponent: m.home,
                teamScore: hasScore ? m.awayScore : null,
                oppScore: hasScore ? m.homeScore : null,
                status: isPostponed ? "APLAZADO" : "PLAYED",
                result: res,
                note: m.note || ""
              });
            }
          });
        });

      (source.lastResults || []).forEach((m) => {
        const home = ensureTeam(m.home);
        const away = ensureTeam(m.away);
        if (home) home.lastMatch = m;
        if (away) away.lastMatch = m;
      });

      (source.nextMatches || []).forEach((m) => {
        const home = ensureTeam(m.home);
        const away = ensureTeam(m.away);
        if (home) home.nextMatch = m;
        if (away) away.nextMatch = m;
      });

      teamMap.forEach((entry) => {
        entry.form = entry.history
          .filter((h) => h.status === "PLAYED" && h.result)
          .slice(-5);
        entries.push(entry);
      });
    };

    addDivision(DATA.dh);
    addDivision(DATA.primera);
    Object.values(DATA.segunda.groups).forEach((grp) => {
      addDivision(DATA.segunda, grp.id, grp.name);
    });

    return entries.sort((a, b) => a.team.localeCompare(b.team, "es"));
  }

  let TEAM_INDEX = buildTeamIndex();

  /* ------------------------------------------------------------------------
     Bloques HTML reutilizables
     ------------------------------------------------------------------------ */
  function renderEmptyState(title, text) {
    return `
      <div class="empty-state">
        <p class="empty-state-title">${escapeHtml(title)}</p>
        <p class="empty-state-text">${escapeHtml(text)}</p>
      </div>
    `;
  }

  function renderFormPills(form) {
    if (!form || form.length === 0) {
      return '<span class="form-empty">-</span>';
    }
    return `<div class="form-pills" aria-label="Racha de últimos ${form.length} partidos (de más antiguo a más reciente)">${form
      .map((item, idx) => {
        const cls = item.result === "G" ? "is-g" : item.result === "E" ? "is-e" : "is-p";
        const latest = idx === form.length - 1 ? " is-latest" : "";
        const verb = item.result === "G" ? "Victoria" : item.result === "E" ? "Empate" : "Derrota";
        const title = `J${item.round}: ${verb} ${item.teamScore}-${item.oppScore} vs ${item.opponent}`;
        return `<span class="form-pill ${cls}${latest}" title="${escapeHtml(title)}">${escapeHtml(item.result)}</span>`;
      })
      .join("")}</div>`;
  }

  function getTeamForm(teamName) {
    const entry = TEAM_INDEX.find((e) => e.team === teamName);
    return entry ? entry.form : [];
  }

  function renderStandingsCard(title, badgeText, standings, zones, extraNote = "", footnote = "") {
    let bodyHtml = "";

    if (!standings || standings.length === 0) {
      bodyHtml = renderEmptyState(
        "Clasificación pendiente de cargar",
        "Añade los equipos en data.js o adjunta el documento oficial para mostrar la tabla actualizada."
      );
    } else {
      const rowsHtml = standings
        .map((row, idx) => {
          const pos = row.pos ?? idx + 1;
          const zone = getZoneForPosition(zones, pos);
          const zoneClass = zone ? `zone-${zone.key}` : "";
          const isHl = state.highlightedTeam && state.highlightedTeam === row.team ? "is-highlighted" : "";
          const dg = getGD(row);
          const noteMarker = row.note ? `<span class="team-row-note" title="${escapeHtml(row.note)}">*</span>` : "";
          const favMarker = state.favoriteTeam === row.team ? '<span class="team-fav-badge" title="Tu equipo favorito">★</span>' : "";
          const formHtml = renderFormPills(getTeamForm(row.team));

          return `
            <tr class="${zoneClass} ${isHl}" data-team-row="${escapeHtml(row.team)}">
              <td class="pos-cell">${escapeHtml(pos)}º</td>
              <td class="col-team">
                <button type="button" class="team-link-btn" data-open-team="${escapeHtml(row.team)}">${escapeHtml(row.team)}</button>${noteMarker}${favMarker}
              </td>
              <td>${escapeHtml(row.pj ?? "-")}</td>
              <td class="col-hide-mobile">${escapeHtml(row.pg ?? "-")}</td>
              <td class="col-hide-mobile">${escapeHtml(row.pe ?? "-")}</td>
              <td class="col-hide-mobile">${escapeHtml(row.pp ?? "-")}</td>
              <td class="col-hide-mobile">${escapeHtml(row.gf ?? "-")}</td>
              <td class="col-hide-mobile">${escapeHtml(row.gc ?? "-")}</td>
              <td>${escapeHtml(formatGD(dg))}</td>
              <td class="col-hide-mobile" title="Últimos 5 partidos (izquierda más antiguo → derecha más reciente)">${formHtml}</td>
              <td class="pts-cell">${escapeHtml(row.pts ?? "-")}</td>
            </tr>
          `;
        })
        .join("");

      bodyHtml = `
        <div class="table-wrap">
          <table class="standings-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th class="col-team">Equipo</th>
                <th title="Partidos jugados">PJ</th>
                <th class="col-hide-mobile" title="Partidos ganados">PG</th>
                <th class="col-hide-mobile" title="Partidos empatados">PE</th>
                <th class="col-hide-mobile" title="Partidos perdidos">PP</th>
                <th class="col-hide-mobile" title="Goles a favor">GF</th>
                <th class="col-hide-mobile" title="Goles en contra">GC</th>
                <th title="Diferencia de goles">DG</th>
                <th class="col-hide-mobile" title="Racha de últimos 5 partidos">Racha</th>
                <th title="Puntos">PTS</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    }

    const legendHtml =
      zones && zones.length
        ? `<div class="zone-legend">
            ${zones
              .map(
                (z) => `<span class="legend-item"><span class="legend-swatch ${escapeHtml(z.swatch)}"></span>${escapeHtml(z.label)}</span>`
              )
              .join("")}
          </div>`
        : "";

    const footnoteHtml = footnote ? `<div class="standing-footnote">${escapeHtml(footnote)}</div>` : "";
    const noteHtml = extraNote ? `<div class="card-body" style="padding-top:0;"><div class="zone-note">${extraNote}</div></div>` : "";

    return `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${escapeHtml(title)}</h3>
          <span class="badge badge-blue">${escapeHtml(badgeText)}</span>
        </div>
        ${standings && standings.length ? bodyHtml : `<div class="card-body">${bodyHtml}</div>`}
        ${footnoteHtml}
        ${legendHtml}
        ${noteHtml}
      </article>
    `;
  }

  function renderSubtabs(divKey) {
    const active = state.activeMobileSection[divKey] || "tabla";
    const tabs = [
      { id: "tabla", label: "Tabla" },
      { id: "jornadas", label: "Jornadas" },
      { id: "premios", label: "Pichichi/MVP" },
      { id: "avisos", label: "Avisos" }
    ];
    return `
      <div class="division-subtabs" role="tablist" aria-label="Secciones de la categoría">
        ${tabs
          .map(
            (t) => `
              <button
                type="button"
                class="subtab-btn ${active === t.id ? "is-active" : ""}"
                data-mobile-subtab="${escapeHtml(t.id)}"
                data-subtab-div="${escapeHtml(divKey)}"
                role="tab"
                aria-selected="${active === t.id ? "true" : "false"}"
              >
                ${escapeHtml(t.label)}
              </button>
            `
          )
          .join("")}
      </div>
    `;
  }

  function renderRoundBrowserCard(scopeKey, div, source, groupLabel = "") {
    const history = Array.isArray(source.roundsHistory) ? source.roundsHistory : [];
    const selected = state.activeRound[scopeKey] || "last";

    const options = [
      `<option value="next" ${selected === "next" ? "selected" : ""}>Próxima · ${escapeHtml(div.nextRoundLabel)} (${escapeHtml(div.nextRoundDates)})</option>`,
      `<option value="last" ${selected === "last" ? "selected" : ""}>Última · ${escapeHtml(div.lastRoundLabel)}</option>`,
      ...history
        .slice()
        .sort((a, b) => (b.round || 0) - (a.round || 0))
        .map(
          (r) => `<option value="j${escapeHtml(r.round)}" ${selected === `j${r.round}` ? "selected" : ""}>${escapeHtml(r.label || `Jornada ${r.round}`)}</option>`
        )
    ].join("");

    let contentHtml = "";
    let badgeText = "";
    let cardTitle = "";

    const prefix = groupLabel ? `${groupLabel} · ` : "";

    if (selected === "next") {
      cardTitle = `Horarios · ${prefix}${div.nextRoundLabel}`;
      badgeText = div.nextRoundDates;
      contentHtml = renderMatchesInner(source.nextMatches, "schedule", "Horarios pendientes de cargar.");
    } else if (selected === "last") {
      cardTitle = `Resultados · ${prefix}${div.lastRoundLabel}`;
      badgeText = "Última jornada";
      const lastMvp = source.mvp || div.mvp || div.globalMvp || null;
      contentHtml =
        renderMatchesInner(source.lastResults, "results", "Resultados pendientes de cargar.") +
        (lastMvp && lastMvp.player
          ? `<div class="round-mvp-inline"><strong>★ MVP ${escapeHtml(div.lastRoundLabel)}:</strong> ${escapeHtml(lastMvp.player)} (${escapeHtml(lastMvp.team)})</div>`
          : "");
    } else {
      const roundNum = parseInt(selected.replace("j", ""), 10);
      const item = history.find((r) => r.round === roundNum);
      if (item) {
        const lbl = item.label || `Jornada ${item.round}`;
        cardTitle = `Resultados · ${prefix}${lbl}`;
        badgeText = "Histórico";
        contentHtml =
          renderMatchesInner(item.results, "results", "No hay partidos registrados para esta jornada.") +
          (item.mvp && item.mvp.player
            ? `<div class="round-mvp-inline"><strong>★ MVP ${escapeHtml(lbl)}:</strong> ${escapeHtml(item.mvp.player)} (${escapeHtml(item.mvp.team)})</div>`
            : "");
      } else {
        cardTitle = `Resultados · ${prefix}${div.lastRoundLabel}`;
        badgeText = "Última jornada";
        contentHtml = renderMatchesInner(source.lastResults, "results", "Resultados pendientes de cargar.");
      }
    }

    return `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${escapeHtml(cardTitle)}</h3>
          <span class="badge ${selected === "next" ? "badge-gold" : "badge-navy"}">${escapeHtml(badgeText)}</span>
        </div>
        <div class="card-body">
          <div class="round-selector-bar">
            <label class="round-selector-label" for="round-select-${escapeHtml(scopeKey)}">Seleccionar jornada:</label>
            <select id="round-select-${escapeHtml(scopeKey)}" class="round-select" data-round-scope="${escapeHtml(scopeKey)}">
              ${options}
            </select>
          </div>
          ${contentHtml}
        </div>
      </article>
    `;
  }

  function renderMatchesInner(matches, mode, emptyText) {
    if (!matches || matches.length === 0) {
      return renderEmptyState(
        mode === "results" ? "Resultados pendientes de cargar" : "Horarios pendientes de cargar",
        emptyText
      );
    }

    return `<div class="matches-list">${matches
      .map((m) => {
        if (m.bye) {
          return `
            <div class="match-row is-bye">
              <span class="match-team is-home">${escapeHtml(m.home)}</span>
              <span class="match-bye-badge">DESCANSA</span>
            </div>
          `;
        }

        let center = "";
        if (m.status === "APLAZADO") {
          center = `<span class="match-score is-postponed">APLAZADO</span>`;
        } else if (mode === "results") {
          center = `<span class="match-score">${escapeHtml(m.homeScore)} - ${escapeHtml(m.awayScore)}</span>`;
        } else {
          center = `<span class="match-time">${escapeHtml(m.time || "Hora TBD")}</span>`;
        }

        const metaParts = [m.date, m.venue, m.note].filter(Boolean);
        const metaHtml = metaParts.length
          ? `<div class="match-meta">${metaParts.map((p) => `<span>${escapeHtml(p)}</span>`).join(" · ")}</div>`
          : "";

        return `
          <div class="match-row">
            <span class="match-team is-home">${escapeHtml(m.home)}</span>
            <div class="match-center">${center}</div>
            <span class="match-team is-away">${escapeHtml(m.away)}</span>
            ${metaHtml}
          </div>
        `;
      })
      .join("")}</div>`;
  }

  function renderMatchesCard(title, badgeText, matches, mode, emptyText) {
    let inner = "";

    if (!matches || matches.length === 0) {
      inner = renderEmptyState(
        mode === "results" ? "Resultados pendientes de cargar" : "Horarios pendientes de cargar",
        emptyText
      );
    } else {
      inner = `<div class="matches-list">${matches
        .map((m) => {
          if (m.bye) {
            return `
              <div class="match-row is-bye">
                <span class="match-team is-home">${escapeHtml(m.home)}</span>
                <span class="match-bye-badge">DESCANSA</span>
              </div>
            `;
          }

          let center = "";
          if (m.status === "APLAZADO") {
            center = `<span class="match-score is-postponed">APLAZADO</span>`;
          } else if (mode === "results") {
            center = `<span class="match-score">${escapeHtml(m.homeScore)} - ${escapeHtml(m.awayScore)}</span>`;
          } else {
            center = `<span class="match-time">${escapeHtml(m.time || "Hora TBD")}</span>`;
          }

          const metaParts = [m.date, m.venue, m.note].filter(Boolean);
          const metaHtml = metaParts.length
            ? `<div class="match-meta">${metaParts.map((p) => `<span>${escapeHtml(p)}</span>`).join(" · ")}</div>`
            : "";

          return `
            <div class="match-row">
              <span class="match-team is-home">${escapeHtml(m.home)}</span>
              <div class="match-center">${center}</div>
              <span class="match-team is-away">${escapeHtml(m.away)}</span>
              ${metaHtml}
            </div>
          `;
        })
        .join("")}</div>`;
    }

    return `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${escapeHtml(title)}</h3>
          <span class="badge ${mode === "results" ? "badge-navy" : "badge-gold"}">${escapeHtml(badgeText)}</span>
        </div>
        <div class="card-body">${inner}</div>
      </article>
    `;
  }

  function renderMvpCard(mvp, fallbackRound) {
    if (!mvp || !mvp.player) {
      return `
        <article class="card">
          <div class="card-header">
            <h3 class="card-title">MVP de la jornada</h3>
            <span class="badge badge-gold">${escapeHtml(fallbackRound)}</span>
          </div>
          <div class="card-body">
            ${renderEmptyState("MVP pendiente", "Se mostrará aquí el jugador más valioso tras cargar el acta oficial.")}
          </div>
        </article>
      `;
    }

    return `
      <div class="mvp-spotlight">
        <span class="mvp-spotlight-label">★ MVP · ${escapeHtml(mvp.round || fallbackRound)}</span>
        <h3 class="mvp-spotlight-player">${escapeHtml(mvp.player)}</h3>
        <p class="mvp-spotlight-team">${escapeHtml(mvp.team)}</p>
        ${mvp.note ? `<p class="mvp-spotlight-note">${escapeHtml(mvp.note)}</p>` : ""}
      </div>
    `;
  }

  function renderPichichiCard(list) {
    let body = "";

    if (!list || list.length === 0) {
      body = renderEmptyState("Tabla de goleadores pendiente", "Actualiza el array pichichi en data.js para mostrar los máximos goleadores.");
    } else {
      body = `
        <div class="table-wrap">
          <table class="pichichi-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Jugador</th>
                <th>Equipo</th>
                <th>Goles</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (item, idx) => `
                  <tr>
                    <td><strong>${escapeHtml(item.pos ?? idx + 1)}</strong></td>
                    <td><strong>${escapeHtml(item.player)}</strong></td>
                    <td style="color: var(--text-muted);">${escapeHtml(item.team)}</td>
                    <td class="pichichi-goals">${escapeHtml(item.goals)}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">Trofeo Pichichi</h3>
          <span class="badge badge-gold">Goleadores</span>
        </div>
        <div class="card-body" style="${list && list.length ? "padding: 8px 18px 14px;" : ""}">${body}</div>
      </article>
    `;
  }

  function renderNoticesCard(title, badgeText, notices, emptyText) {
    let inner = "";

    if (!notices || notices.length === 0) {
      inner = renderEmptyState("Sin registros cargados", emptyText);
    } else {
      inner = `<div class="notice-list">${notices
        .map((n) => {
          const cls = n.type === "danger" ? "is-danger" : n.type === "warning" ? "is-warning" : "";
          return `
            <div class="notice-item ${cls}">
              <div class="notice-item-title">${escapeHtml(n.title)}</div>
              ${n.detail ? `<div class="notice-item-text">${escapeHtml(n.detail)}</div>` : ""}
            </div>
          `;
        })
        .join("")}</div>`;
    }

    return `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${escapeHtml(title)}</h3>
          <span class="badge badge-blue">${escapeHtml(badgeText)}</span>
        </div>
        <div class="card-body">${inner}</div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     1. Render: Inicio / Resumen
     ------------------------------------------------------------------------ */
  function renderInicio() {
    const panel = document.getElementById("panel-inicio");
    const totalTeams = DATA.dh.teamCount + DATA.primera.teamCount + DATA.segunda.teamCount;

    const getLeaderText = (standings) => {
      if (!standings || standings.length === 0) return "Pendiente de cargar";
      return `${standings[0].team} (${standings[0].pts} pts)`;
    };

    const getMvpSummary = (label, mvp, roundLabel) => {
      if (!mvp || !mvp.player) {
        return `
          <div class="mvp-mini">
            <span class="mvp-mini-label">${escapeHtml(label)} · ${escapeHtml(roundLabel)}</span>
            <span class="mvp-mini-player">Pendiente</span>
            <span class="mvp-mini-team">Sin acta cargada todavía</span>
          </div>
        `;
      }
      return `
        <div class="mvp-mini">
          <span class="mvp-mini-label">★ ${escapeHtml(label)} · ${escapeHtml(mvp.round || roundLabel)}</span>
          <span class="mvp-mini-player">${escapeHtml(mvp.player)}</span>
          <span class="mvp-mini-team">${escapeHtml(mvp.team)}</span>
        </div>
      `;
    };

    const segundaMvp =
      DATA.segunda.globalMvp || DATA.segunda.groups.g1.mvp || DATA.segunda.groups.g2.mvp || DATA.segunda.groups.g3.mvp || null;

    const favEntry = state.favoriteTeam ? TEAM_INDEX.find((e) => e.team === state.favoriteTeam) : null;
    const favCardHtml = favEntry
      ? `
        <section class="fav-team-card" aria-label="Mi equipo favorito">
          <div class="fav-team-top">
            <div>
              <span class="fav-team-eyebrow">★ Mi equipo · ${escapeHtml(favEntry.divisionLabel)}</span>
              <h3 class="fav-team-name">${escapeHtml(favEntry.team)}</h3>
            </div>
            <div>${renderFormPills(favEntry.form)}</div>
          </div>
          ${
            favEntry.stats
              ? `<div class="fav-team-stats">
                  <span><strong>${escapeHtml(favEntry.pos)}º</strong> en tabla</span>
                  <span><strong>${escapeHtml(favEntry.stats.pts)}</strong> pts</span>
                  <span><strong>${escapeHtml(favEntry.stats.pj)}</strong> PJ</span>
                  <span>DG <strong>${escapeHtml(formatGD(favEntry.stats.dg))}</strong></span>
                </div>`
              : ""
          }
          <div class="fav-team-footer">
            <div class="fav-team-next">
              <strong>Próximo:</strong>
              ${
                favEntry.nextMatch
                  ? favEntry.nextMatch.bye
                    ? "DESCANSA esta jornada"
                    : `${escapeHtml(favEntry.nextMatch.home)} vs ${escapeHtml(favEntry.nextMatch.away)} · ${escapeHtml([favEntry.nextMatch.date, favEntry.nextMatch.time].filter(Boolean).join(" "))}`
                  : "Por confirmar"
              }
            </div>
            <div class="fav-team-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-team="${escapeHtml(favEntry.team)}">Ver ficha</button>
              <button type="button" class="btn btn-ghost btn-sm" data-goto-team="${escapeHtml(favEntry.team)}" data-goto-tab="${escapeHtml(favEntry.tab)}" data-goto-group="${escapeHtml(favEntry.groupId || "")}">Ver tabla</button>
              <button type="button" class="btn btn-ghost btn-sm" data-unpin-fav="true" title="Quitar favorito">Quitar</button>
            </div>
          </div>
        </section>
      `
      : "";

    panel.innerHTML = `
      <section class="hero-banner">
        <div class="hero-grid">
          <div>
            <span class="hero-tag">${escapeHtml(DATA.meta.school)} · ${escapeHtml(DATA.meta.address)}</span>
            <h2 class="hero-title">${escapeHtml(DATA.meta.title)}<br/>${escapeHtml(DATA.meta.season)}</h2>
            <p class="hero-text">
              Clasificaciones, resultados, horarios, goleadores, MVPs, partidos aplazados, sistema de competición y normativa oficial en un solo lugar.
            </p>
          </div>
          <div class="hero-stats" aria-label="Resumen de la competición">
            <div class="hero-stat">
              <span class="hero-stat-num">3</span>
              <span class="hero-stat-label">Divisiones</span>
            </div>
            <div class="hero-stat">
              <span class="hero-stat-num">${totalTeams}</span>
              <span class="hero-stat-label">Equipos</span>
            </div>
            <div class="hero-stat">
              <span class="hero-stat-num">5</span>
              <span class="hero-stat-label">Tablas / Grupos</span>
            </div>
          </div>
        </div>
      </section>

      ${favCardHtml}

      <div class="division-cards-grid">
        <article class="division-card">
          <div class="division-card-top">
            <div>
              <h3 class="division-card-title">${escapeHtml(DATA.dh.name)}</h3>
              <p class="division-card-meta">${escapeHtml(DATA.dh.teamCount)} equipos · ${escapeHtml(DATA.dh.phaseLabel)}</p>
            </div>
            <span class="badge badge-gold">${escapeHtml(DATA.dh.lastRoundLabel)}</span>
          </div>
          <div class="division-card-info">
            <span><strong>Líder:</strong> ${escapeHtml(getLeaderText(DATA.dh.standings))}</span>
            <span><strong>Próxima jornada:</strong> ${escapeHtml(DATA.dh.nextRoundLabel)} (${escapeHtml(DATA.dh.nextRoundDates)})</span>
          </div>
          <div class="division-card-footer">
            <button type="button" class="btn btn-primary btn-sm" data-goto-tab="dh">Ver clasificación</button>
          </div>
        </article>

        <article class="division-card">
          <div class="division-card-top">
            <div>
              <h3 class="division-card-title">${escapeHtml(DATA.primera.name)}</h3>
              <p class="division-card-meta">${escapeHtml(DATA.primera.teamCount)} equipos · ${escapeHtml(DATA.primera.phaseLabel)}</p>
            </div>
            <span class="badge badge-blue">${escapeHtml(DATA.primera.lastRoundLabel)}</span>
          </div>
          <div class="division-card-info">
            <span><strong>Líder:</strong> ${escapeHtml(getLeaderText(DATA.primera.standings))}</span>
            <span><strong>Próxima jornada:</strong> ${escapeHtml(DATA.primera.nextRoundLabel)} (${escapeHtml(DATA.primera.nextRoundDates)})</span>
          </div>
          <div class="division-card-footer">
            <button type="button" class="btn btn-primary btn-sm" data-goto-tab="primera">Ver clasificación</button>
          </div>
        </article>

        <article class="division-card">
          <div class="division-card-top">
            <div>
              <h3 class="division-card-title">${escapeHtml(DATA.segunda.name)}</h3>
              <p class="division-card-meta">${escapeHtml(DATA.segunda.teamCount)} equipos · 3 Grupos</p>
            </div>
            <span class="badge badge-navy">${escapeHtml(DATA.segunda.lastRoundLabel)}</span>
          </div>
          <div class="division-card-info">
            <span><strong>Fase actual:</strong> ${escapeHtml(DATA.segunda.phaseLabel)} (Oro / Plata / Bronce)</span>
            <span><strong>Próxima jornada:</strong> ${escapeHtml(DATA.segunda.nextRoundLabel)} (${escapeHtml(DATA.segunda.nextRoundDates)})</span>
          </div>
          <div class="division-card-footer">
            <button type="button" class="btn btn-primary btn-sm" data-goto-tab="segunda">Ver grupos</button>
          </div>
        </article>
      </div>

      <div class="home-grid">
        <article class="card">
          <div class="card-header">
            <h3 class="card-title">Últimos MVPs destacados</h3>
            <span class="badge badge-gold">Premios jornada</span>
          </div>
          <div class="card-body">
            <div class="mvp-grid">
              ${getMvpSummary("Div. Honor", DATA.dh.mvp, DATA.dh.lastRoundLabel)}
              ${getMvpSummary("1ª División", DATA.primera.mvp, DATA.primera.lastRoundLabel)}
              ${getMvpSummary("2ª División", segundaMvp, DATA.segunda.lastRoundLabel)}
            </div>
          </div>
        </article>

        <article class="card">
          <div class="card-header">
            <h3 class="card-title">Aviso · Próximos partidos</h3>
            <span class="badge badge-blue">Enero 2027</span>
          </div>
          <div class="card-body">
            <div class="schedule-notice-list">
              <div class="schedule-notice-item">
                <div>
                  <strong>División de Honor · ${escapeHtml(DATA.dh.nextRoundLabel)}</strong>
                  <div><span>${escapeHtml(DATA.dh.nextRoundDates)}</span></div>
                </div>
                <button type="button" class="btn btn-ghost btn-sm" data-goto-tab="dh">Horarios</button>
              </div>
              <div class="schedule-notice-item">
                <div>
                  <strong>Primera División · ${escapeHtml(DATA.primera.nextRoundLabel)}</strong>
                  <div><span>${escapeHtml(DATA.primera.nextRoundDates)}</span></div>
                </div>
                <button type="button" class="btn btn-ghost btn-sm" data-goto-tab="primera">Horarios</button>
              </div>
              <div class="schedule-notice-item">
                <div>
                  <strong>Segunda División · ${escapeHtml(DATA.segunda.nextRoundLabel)}</strong>
                  <div><span>${escapeHtml(DATA.segunda.nextRoundDates)}</span></div>
                </div>
                <button type="button" class="btn btn-ghost btn-sm" data-goto-tab="segunda">Horarios</button>
              </div>
            </div>
          </div>
        </article>
      </div>

      <section class="channel-card" aria-label="Canal oficial de comunicación">
        <div>
          <h3>Canal oficial de la Liga</h3>
          <p>Para cualquier consulta, aplazamiento, gestión de fichas o comunicación reglamentaria, utiliza exclusivamente el correo oficial.</p>
        </div>
        <a href="mailto:${escapeHtml(DATA.meta.email)}" class="channel-email-pill">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
          </svg>
          ${escapeHtml(DATA.meta.email)}
        </a>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Render: División de Honor
     ------------------------------------------------------------------------ */
  function renderDH() {
    const d = DATA.dh;
    const panel = document.getElementById("panel-dh");
    const mobileSec = state.activeMobileSection.dh || "tabla";

    panel.innerHTML = `
      <header class="section-header">
        <div>
          <span class="section-eyebrow">${escapeHtml(d.phaseLabel)} · ${escapeHtml(d.teamCount)} equipos</span>
          <h2 class="section-title">${escapeHtml(d.name)}</h2>
          <p class="section-subtitle">Última jornada: ${escapeHtml(d.lastRoundLabel)} · Próxima jornada: ${escapeHtml(d.nextRoundLabel)} (${escapeHtml(d.nextRoundDates)})</p>
        </div>
        <span class="badge badge-gold">Temporada 2026-27</span>
      </header>

      ${renderSubtabs("dh")}

      <div class="division-layout" data-mobile-section="${escapeHtml(mobileSec)}">
        <div class="division-stack">
          <div data-section="tabla">
            ${renderStandingsCard(`Clasificación · ${d.phaseLabel}`, d.lastRoundLabel, d.standings, d.zones)}
          </div>
          <div data-section="jornadas">
            ${renderRoundBrowserCard("dh", d, d)}
          </div>
        </div>
        <div class="division-stack">
          <div data-section="premios" class="division-stack">
            ${renderMvpCard(d.mvp, d.lastRoundLabel)}
            ${renderPichichiCard(d.pichichi)}
          </div>
          <div data-section="avisos">
            ${renderNoticesCard("Avisos y partidos aplazados", "DH", d.notices, "No hay avisos ni aplazamientos registrados en data.js.")}
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Render: Primera División
     ------------------------------------------------------------------------ */
  function renderPrimera() {
    const d = DATA.primera;
    const panel = document.getElementById("panel-primera");
    const combinedPostponed = d.postponed || [];
    const mobileSec = state.activeMobileSection.primera || "tabla";

    panel.innerHTML = `
      <header class="section-header">
        <div>
          <span class="section-eyebrow">${escapeHtml(d.phaseLabel)} · ${escapeHtml(d.teamCount)} equipos</span>
          <h2 class="section-title">${escapeHtml(d.name)}</h2>
          <p class="section-subtitle">Última jornada: ${escapeHtml(d.lastRoundLabel)} · Próxima jornada: ${escapeHtml(d.nextRoundLabel)} (${escapeHtml(d.nextRoundDates)})</p>
        </div>
        <span class="badge badge-blue">Temporada 2026-27</span>
      </header>

      ${renderSubtabs("primera")}

      <div class="division-layout" data-mobile-section="${escapeHtml(mobileSec)}">
        <div class="division-stack">
          <div data-section="tabla">
            ${renderStandingsCard(`Clasificación · ${d.phaseLabel}`, d.lastRoundLabel, d.standings, d.zones)}
          </div>
          <div data-section="jornadas">
            ${renderRoundBrowserCard("primera", d, d)}
          </div>
        </div>
        <div class="division-stack">
          <div data-section="premios" class="division-stack">
            ${renderMvpCard(d.mvp, d.lastRoundLabel)}
            ${renderPichichiCard(d.pichichi)}
          </div>
          <div data-section="avisos" class="division-stack">
            ${renderNoticesCard("Partidos aplazados y nuevas fechas", "Calendario", combinedPostponed, "La lista detallada de partidos aplazados con sus nuevas fechas aparecerá aquí.")}
            ${d.notices && d.notices.length ? renderNoticesCard("Avisos de la categoría", "1ª División", d.notices, "") : ""}
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Render: Segunda División (3 grupos + comparativa mejores 4º y 7º)
     ------------------------------------------------------------------------ */
  function renderCrossGroupTable(position, title, badgeText, noteText) {
    const candidates = Object.values(DATA.segunda.groups)
      .map((grp) => {
        const row = (grp.standings || []).find((r, idx) => (r.pos ?? idx + 1) === position);
        return row ? { ...row, groupName: grp.name } : null;
      })
      .filter(Boolean)
      .sort(compareStandingsRows);

    if (candidates.length === 0) {
      return `
        <article class="card">
          <div class="card-header">
            <h3 class="card-title">${escapeHtml(title)}</h3>
            <span class="badge badge-blue">${escapeHtml(badgeText)}</span>
          </div>
          <div class="card-body">
            ${renderEmptyState("Pendiente de datos de los 3 grupos", noteText)}
          </div>
        </article>
      `;
    }

    const rows = candidates
      .map(
        (row, idx) => `
          <tr>
            <td class="pos-cell">${idx + 1}º</td>
            <td class="col-team"><strong>${escapeHtml(row.team)}</strong></td>
            <td>${escapeHtml(row.groupName)}</td>
            <td>${escapeHtml(row.pj ?? "-")}</td>
            <td>${escapeHtml(formatGD(getGD(row)))}</td>
            <td class="pts-cell">${escapeHtml(row.pts ?? "-")}</td>
          </tr>
        `
      )
      .join("");

    return `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${escapeHtml(title)}</h3>
          <span class="badge badge-blue">${escapeHtml(badgeText)}</span>
        </div>
        <div class="table-wrap">
          <table class="standings-table">
            <thead>
              <tr>
                <th>#</th>
                <th class="col-team">Equipo</th>
                <th>Grupo</th>
                <th>PJ</th>
                <th>DG</th>
                <th>PTS</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="card-body" style="padding-top:10px;">
          <p class="zone-note" style="margin:0;">${escapeHtml(noteText)}</p>
        </div>
      </article>
    `;
  }

  function renderSegunda() {
    const d = DATA.segunda;
    const grp = d.groups[state.activeSegundaGroup] || d.groups.g1;
    const panel = document.getElementById("panel-segunda");

    const phaseNote =
      "<strong>Pase a Fase 2:</strong> 1º a 3º van a <strong>Serie Oro</strong> (junto con el <strong>mejor 4º</strong>). 5º y 6º van a <strong>Serie Plata</strong> (más los dos 4º restantes y los dos mejores 7º). 8º a 10º van a <strong>Serie Bronce</strong> (junto con el peor 7º).";

    const grpPichichi = (grp.pichichi && grp.pichichi.length) ? grp.pichichi : (d.globalPichichi || []);
    const grpMvp = grp.mvp || d.globalMvp || null;
    const grpNotices = (grp.notices && grp.notices.length) ? grp.notices : (d.globalNotices || []);
    const mobileSec = state.activeMobileSection.segunda || "tabla";
    const footnote = (grp.standings || []).some((r) => r.note)
      ? "* " + grp.standings.find((r) => r.note).note
      : "";

    panel.innerHTML = `
      <header class="section-header">
        <div>
          <span class="section-eyebrow">${escapeHtml(d.phaseLabel)} · ${escapeHtml(d.teamCount)} equipos</span>
          <h2 class="section-title">${escapeHtml(d.name)}</h2>
          <p class="section-subtitle">Última jornada: ${escapeHtml(d.lastRoundLabel)} · Próxima jornada: ${escapeHtml(d.nextRoundLabel)} (${escapeHtml(d.nextRoundDates)})${d.noteHeader ? ` · ${escapeHtml(d.noteHeader)}` : ""}</p>
        </div>
        <span class="badge badge-navy">${escapeHtml(grp.name)}</span>
      </header>

      <div class="group-selector" role="tablist" aria-label="Grupos de Segunda División">
        ${Object.values(d.groups)
          .map(
            (g) => `
              <button
                type="button"
                class="group-btn ${g.id === grp.id ? "is-active" : ""}"
                data-segunda-group="${escapeHtml(g.id)}"
                role="tab"
                aria-selected="${g.id === grp.id ? "true" : "false"}"
              >
                ${escapeHtml(g.name)}
              </button>
            `
          )
          .join("")}
      </div>

      ${renderSubtabs("segunda")}

      <div class="division-layout" data-mobile-section="${escapeHtml(mobileSec)}">
        <div class="division-stack">
          <div data-section="tabla">
            ${renderStandingsCard(`Clasificación · ${grp.name}`, d.lastRoundLabel, grp.standings, d.zones, phaseNote, footnote)}
          </div>
          <div data-section="jornadas">
            ${renderRoundBrowserCard(grp.id, d, grp, grp.name)}
          </div>
        </div>
        <div class="division-stack">
          <div data-section="premios" class="division-stack">
            ${renderMvpCard(grpMvp, `Segunda División · ${d.lastRoundLabel}`)}
            ${renderPichichiCard(grpPichichi)}
          </div>
          <div data-section="avisos">
            ${renderNoticesCard("Avisos y sanciones", "2ª División", grpNotices, `No hay avisos ni sanciones cargados para ${grp.name}.`)}
          </div>
        </div>
      </div>

      <div class="cross-group-grid" data-mobile-section="${escapeHtml(mobileSec)}">
        ${renderCrossGroupTable(4, "Comparativa de 4º clasificados", "Mejor 4º → Oro", "El mejor 4º entre Grupo 1, 2 y 3 accede a Serie Oro; los otros dos 4º pasan a Serie Plata.")}
        ${renderCrossGroupTable(7, "Comparativa de 7º clasificados", "2 mejores 7º → Plata", "Los dos mejores 7º entre los tres grupos pasan a Serie Plata; el restante disputa Serie Bronce.")}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Render: Sistema de Competición
     ------------------------------------------------------------------------ */
  function renderSistema() {
    const panel = document.getElementById("panel-sistema");

    panel.innerHTML = `
      <header class="section-header">
        <div>
          <span class="section-eyebrow">Estructura deportiva 2026-27</span>
          <h2 class="section-title">Sistema de Competición</h2>
          <p class="section-subtitle">Resumen visual de formatos, fases, ascensos, descensos y torneos de Copa en todas las categorías.</p>
        </div>
      </header>

      <div class="format-grid">
        ${DATA.competitionSystem
          .map(
            (item) => `
              <article class="format-card ${escapeHtml(item.accent)}">
                <div class="format-card-head">
                  <h3>${escapeHtml(item.title)}</h3>
                  <span class="badge ${item.accent === "is-gold" ? "badge-gold" : "badge-blue"}">${escapeHtml(item.badge)}</span>
                </div>
                <p style="margin:0; font-size:13.5px; color:var(--text-muted);">${escapeHtml(item.summary)}</p>
                <div class="format-stages">
                  ${item.stages
                    .map(
                      (st) => `
                        <div class="format-stage ${escapeHtml(st.tone || "")}">
                          <strong>${escapeHtml(st.title)}</strong>
                          <p>${escapeHtml(st.text)}</p>
                        </div>
                      `
                    )
                    .join("")}
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     6. Render: Normativa y Reglas (con buscador en tiempo real y acordeones)
     ------------------------------------------------------------------------ */
  function renderAccordionItems(items, query) {
    const q = normalizeText(query);
    const filtered = items.filter((it) => {
      if (!q) return true;
      return normalizeText(it.title).includes(q) || normalizeText(it.body).includes(q);
    });

    if (filtered.length === 0) {
      return renderEmptyState("Sin coincidencias", "Prueba con otro término de búsqueda.");
    }

    return filtered
      .map(
        (it) => `
          <details class="accordion-item" ${q ? "open" : ""}>
            <summary class="accordion-trigger">
              <span>${highlightMatches(it.title, query)}</span>
              <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </summary>
            <div class="accordion-content">
              <p>${highlightMatches(it.body, query)}</p>
              ${it.pending ? '<span class="accordion-pending">Pendiente de texto oficial íntegro 2026-27</span>' : ""}
            </div>
          </details>
        `
      )
      .join("");
  }

  function updateRulesLists() {
    const generalContainer = document.getElementById("rules-general-list");
    const gameContainer = document.getElementById("rules-game-list");
    const countEl = document.getElementById("rules-result-count");
    if (!generalContainer || !gameContainer || !countEl) return;

    const q = normalizeText(state.rulesQuery);
    const generalMatches = DATA.rules.general.filter(
      (it) => !q || normalizeText(it.title).includes(q) || normalizeText(it.body).includes(q)
    ).length;
    const gameMatches = DATA.rules.game.filter(
      (it) => !q || normalizeText(it.title).includes(q) || normalizeText(it.body).includes(q)
    ).length;
    const total = generalMatches + gameMatches;

    generalContainer.innerHTML = renderAccordionItems(DATA.rules.general, state.rulesQuery);
    gameContainer.innerHTML = renderAccordionItems(DATA.rules.game, state.rulesQuery);
    countEl.textContent = `${total} ${total === 1 ? "artículo" : "artículos"}`;
  }

  function renderNormativa() {
    const panel = document.getElementById("panel-normativa");
    panel.innerHTML = `
      <header class="section-header">
        <div>
          <span class="section-eyebrow">Documentación oficial</span>
          <h2 class="section-title">Normativa y Reglas 2026-27</h2>
          <p class="section-subtitle">Filtra en tiempo real por palabra clave (ej. "seguro", "2010", "31 de enero", "10'", "4 segundos", "porteros").</p>
        </div>
      </header>

      <div class="rules-toolbar">
        <div class="rules-search-wrap">
          <svg class="rules-search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <label for="rules-search-input" class="sr-only">Buscar en normativa y reglas</label>
          <input
            type="search"
            id="rules-search-input"
            class="rules-search-input"
            placeholder="Buscar artículo o regla en tiempo real..."
            value="${escapeHtml(state.rulesQuery)}"
          />
        </div>
        <div class="rules-actions">
          <span id="rules-result-count" class="rules-count"></span>
          <button type="button" class="btn btn-ghost btn-sm" id="rules-expand-all">Expandir todo</button>
          <button type="button" class="btn btn-ghost btn-sm" id="rules-collapse-all">Contraer todo</button>
        </div>
      </div>

      <div class="rules-blocks-grid">
        <section class="card">
          <div class="card-header">
            <h3 class="card-title">Normativa General 2026-27</h3>
            <span class="badge badge-blue">${DATA.rules.general.length} artículos</span>
          </div>
          <div class="card-body">
            <div class="accordion-list" id="rules-general-list"></div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <h3 class="card-title">Reglas de Juego 2026-27</h3>
            <span class="badge badge-gold">${DATA.rules.game.length} bloques</span>
          </div>
          <div class="card-body">
            <div class="accordion-list" id="rules-game-list"></div>
          </div>
        </section>
      </div>
    `;

    updateRulesLists();

    const searchInput = document.getElementById("rules-search-input");
    searchInput.addEventListener("input", (e) => {
      state.rulesQuery = e.target.value;
      updateRulesLists();
    });

    document.getElementById("rules-expand-all").addEventListener("click", () => {
      panel.querySelectorAll("details.accordion-item").forEach((d) => (d.open = true));
    });
    document.getElementById("rules-collapse-all").addEventListener("click", () => {
      panel.querySelectorAll("details.accordion-item").forEach((d) => (d.open = false));
    });
  }

  /* ------------------------------------------------------------------------
     Banner de estado de datos y pie de página
     ------------------------------------------------------------------------ */
  function renderMetaBanner() {
    const banner = document.getElementById("data-status-banner");
    const footerUpdated = document.getElementById("footer-updated");

    if (footerUpdated) {
      footerUpdated.textContent = `Actualización: ${DATA.meta.lastUpdated}`;
    }

    const segCountEl = document.getElementById("tab-count-segunda");
    if (segCountEl) {
      segCountEl.textContent = String(DATA.segunda.teamCount);
    }

    if (DATA.meta.dataStatus === "pending" && DATA.meta.dataStatusMessage) {
      banner.hidden = false;
      banner.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0; margin-top:1px;" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <div><strong>Datos oficiales pendientes de carga:</strong> ${escapeHtml(DATA.meta.dataStatusMessage)}</div>
      `;
    } else {
      banner.hidden = true;
    }
  }

  /* ------------------------------------------------------------------------
     Navegación entre pestañas
     ------------------------------------------------------------------------ */
  function switchTab(tabId, options = {}) {
    const validTabs = ["inicio", "dh", "primera", "segunda", "sistema", "normativa"];
    if (!validTabs.includes(tabId)) tabId = "inicio";
    state.activeTab = tabId;

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const active = panel.id === `panel-${tabId}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    if (tabId === "segunda" && options.groupId && DATA.segunda.groups[options.groupId]) {
      state.activeSegundaGroup = options.groupId;
      renderSegunda();
    } else if (tabId === "dh") {
      renderDH();
    } else if (tabId === "primera") {
      renderPrimera();
    } else if (tabId === "segunda") {
      renderSegunda();
    }

    if (options.highlightTeam) {
      state.highlightedTeam = options.highlightTeam;
      if (tabId === "dh") renderDH();
      if (tabId === "primera") renderPrimera();
      if (tabId === "segunda") renderSegunda();

      requestAnimationFrame(() => {
        const activePanel = document.getElementById(`panel-${tabId}`);
        const row = activePanel?.querySelector(`[data-team-row="${CSS.escape(options.highlightTeam)}"]`);
        if (row) {
          row.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    } else if (!options.keepScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ------------------------------------------------------------------------
     Modal ficha rápida de equipo
     ------------------------------------------------------------------------ */
  function syncModalFavButton() {
    const favBtn = document.getElementById("team-modal-fav");
    if (!favBtn || !state.modalTeam) return;
    const isFav = state.favoriteTeam === state.modalTeam.team;
    favBtn.classList.toggle("is-active", isFav);
    favBtn.setAttribute("aria-pressed", isFav ? "true" : "false");
    favBtn.querySelector(".fav-star").textContent = isFav ? "★" : "☆";
    favBtn.querySelector(".fav-label").textContent = isFav ? "En Inicio" : "Favorito";
  }

  function openTeamModal(teamName) {
    const entry = TEAM_INDEX.find((e) => e.team === teamName);
    if (!entry) return;
    state.modalTeam = entry;

    document.getElementById("team-modal-division").textContent = entry.divisionLabel;
    document.getElementById("team-modal-title").textContent = entry.team;
    syncModalFavButton();

    const statsHtml = entry.stats
      ? `
        <div class="modal-stats-row">
          <div class="modal-stat-box"><strong>${escapeHtml(entry.pos)}º</strong><span>Posición</span></div>
          <div class="modal-stat-box"><strong>${escapeHtml(entry.stats.pts)}</strong><span>Puntos</span></div>
          <div class="modal-stat-box"><strong>${escapeHtml(entry.stats.pj)}</strong><span>Jugados</span></div>
          <div class="modal-stat-box"><strong>${escapeHtml(formatGD(entry.stats.dg))}</strong><span>DG</span></div>
        </div>
        <div class="modal-stats-sub">
          <div class="modal-stat-mini"><strong>${escapeHtml(entry.stats.pg ?? "-")}</strong><span>G</span></div>
          <div class="modal-stat-mini"><strong>${escapeHtml(entry.stats.pe ?? "-")}</strong><span>E</span></div>
          <div class="modal-stat-mini"><strong>${escapeHtml(entry.stats.pp ?? "-")}</strong><span>P</span></div>
          <div class="modal-stat-mini"><strong>${escapeHtml(entry.stats.gf ?? "-")}</strong><span>GF</span></div>
          <div class="modal-stat-mini"><strong>${escapeHtml(entry.stats.gc ?? "-")}</strong><span>GC</span></div>
        </div>
        ${entry.stats.note ? `<div class="modal-note-box"><strong>Nota oficial:</strong> ${escapeHtml(entry.stats.note)}</div>` : ""}
      `
      : `<p style="margin:0; font-size:13.5px; color:var(--text-muted);">Estadísticas pendientes de cargar en clasificación.</p>`;

    const formBoxHtml = `
      <div class="modal-form-box">
        <div>
          <div class="modal-form-label">Racha últimos 5 partidos</div>
          <div class="modal-form-hint">Izquierda más antiguo → derecha más reciente</div>
        </div>
        ${renderFormPills(entry.form)}
      </div>
    `;

    const nextMatchHtml = entry.nextMatch
      ? `<div class="notice-item is-warning"><div class="notice-item-title">Próximo partido</div><div class="notice-item-text">${
          entry.nextMatch.bye
            ? "DESCANSA esta jornada"
            : `${escapeHtml(entry.nextMatch.home)} vs ${escapeHtml(entry.nextMatch.away)} · ${escapeHtml([entry.nextMatch.date, entry.nextMatch.time, entry.nextMatch.venue].filter(Boolean).join(" · "))}`
        }</div></div>`
      : `<div class="notice-item"><div class="notice-item-title">Próximo partido</div><div class="notice-item-text">Pendiente de publicar horario.</div></div>`;

    const historyItems = (entry.history || []).slice().reverse();
    const historyHtml = historyItems.length
      ? `
        <div>
          <h3 class="modal-history-title">Historial de la temporada (${historyItems.length} ${historyItems.length === 1 ? "partido" : "partidos"})</h3>
          <div class="modal-history-list">
            ${historyItems
              .map((h) => {
                const isPostponed = h.status === "APLAZADO";
                const loc = h.isHome ? "vs" : "@";
                const pillCls = h.result === "G" ? "is-g" : h.result === "E" ? "is-e" : "is-p";
                const right = isPostponed
                  ? '<span class="history-badge-postponed">APLAZADO</span>'
                  : `<div class="history-result"><span class="history-score">${escapeHtml(h.teamScore)} - ${escapeHtml(h.oppScore)}</span><span class="form-pill ${pillCls}">${escapeHtml(h.result)}</span></div>`;

                return `
                  <div class="history-row ${isPostponed ? "is-postponed" : ""}">
                    <span class="history-round">J${escapeHtml(h.round)}</span>
                    <div class="history-match">
                      <span>${loc} <strong>${escapeHtml(h.opponent)}</strong></span>
                      ${h.note ? `<span class="history-note">${escapeHtml(h.note)}</span>` : ""}
                    </div>
                    ${right}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    document.getElementById("team-modal-body").innerHTML = statsHtml + formBoxHtml + nextMatchHtml + historyHtml;
    document.getElementById("team-modal").hidden = false;
  }

  function closeTeamModal() {
    document.getElementById("team-modal").hidden = true;
    state.modalTeam = null;
  }

  /* ------------------------------------------------------------------------
     Buscador global de equipos en la cabecera
     ------------------------------------------------------------------------ */
  function setupGlobalSearch() {
    const input = document.getElementById("global-team-search");
    const clearBtn = document.getElementById("clear-global-search");
    const dropdown = document.getElementById("global-search-results");
    const wrapper = document.getElementById("global-search-wrapper");

    const closeDropdown = () => {
      dropdown.hidden = true;
      input.setAttribute("aria-expanded", "false");
    };

    const renderResults = () => {
      const q = normalizeText(input.value);
      clearBtn.hidden = !input.value;

      if (!q) {
        closeDropdown();
        return;
      }

      if (TEAM_INDEX.length === 0) {
        dropdown.innerHTML = `<div class="search-empty">Aún no hay equipos cargados en <code>data.js</code>. Cuando se importen las actas podrás buscar cualquiera de los 53 equipos al instante.</div>`;
        dropdown.hidden = false;
        input.setAttribute("aria-expanded", "true");
        return;
      }

      const matches = TEAM_INDEX.filter(
        (e) => normalizeText(e.team).includes(q) || normalizeText(e.divisionLabel).includes(q)
      ).slice(0, 12);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-empty">No se encontraron equipos para "${escapeHtml(input.value)}".</div>`;
      } else {
        dropdown.innerHTML = matches
          .map(
            (e) => `
              <button type="button" class="search-result-item" role="option" data-search-team="${escapeHtml(e.team)}">
                <div>
                  <div class="search-result-name">${escapeHtml(e.team)}</div>
                  <div class="search-result-meta">${escapeHtml(e.divisionLabel)}</div>
                </div>
                <span class="search-result-pos">${e.pos ? `${escapeHtml(e.pos)}º` : "Ver"}</span>
              </button>
            `
          )
          .join("");
      }

      dropdown.hidden = false;
      input.setAttribute("aria-expanded", "true");
    };

    input.addEventListener("input", renderResults);
    input.addEventListener("focus", () => {
      if (input.value.trim()) renderResults();
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      clearBtn.hidden = true;
      closeDropdown();
      input.focus();
    });

    dropdown.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-search-team]");
      if (!btn) return;
      const teamName = btn.dataset.searchTeam;
      closeDropdown();
      openTeamModal(teamName);
    });

    document.addEventListener("click", (e) => {
      if (!wrapper.contains(e.target)) closeDropdown();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDropdown();
        closeTeamModal();
        const installModal = document.getElementById("install-modal");
        if (installModal) installModal.hidden = true;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Fallback del logo si assets/logo-liga.jpg aún no existe
     ------------------------------------------------------------------------ */
  function setupLogoFallback() {
    const img = document.getElementById("brand-logo-img");
    const wrap = img?.closest(".brand-logo-wrap");
    if (!img || !wrap) return;

    const showFallback = () => wrap.classList.add("is-fallback");
    img.addEventListener("error", showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  }

  /* ------------------------------------------------------------------------
     PWA: Registro de Service Worker + botón "Instalar app"
     ------------------------------------------------------------------------ */
  function setupPWA() {
    const installBtn = document.getElementById("install-app-btn");
    const installModal = document.getElementById("install-modal");
    const installModalBody = document.getElementById("install-modal-body");
    const installClose = document.getElementById("install-modal-close");
    const installOk = document.getElementById("install-modal-ok");

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    let deferredPrompt = null;

    // Registrar Service Worker solo en https:// o localhost
    if (
      "serviceWorker" in navigator &&
      (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
    ) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./sw.js", { updateViaCache: "none" })
          .then((reg) => {
            reg.update();
          })
          .catch((err) => {
            console.warn("No se pudo registrar el Service Worker:", err);
          });
      });
    }

    if (!installBtn || isStandalone) return;

    const openInstallGuide = () => {
      if (isIOS) {
        installModalBody.innerHTML = `
          <p style="margin:0; color:var(--text-muted); font-size:13.5px;">Para instalar la liga como app en tu <strong>iPhone o iPad</strong>:</p>
          <ol class="install-steps">
            <li>Abre esta web en <strong>Safari</strong>.</li>
            <li>Pulsa el botón <strong>Compartir</strong> (el cuadrado con la flecha hacia arriba).</li>
            <li>Desliza y elige <strong>«Añadir a pantalla de inicio»</strong>.</li>
            <li>Pulsa <strong>Añadir</strong>. ¡Listo! Ya aparecerá con el escudo oficial.</li>
          </ol>
        `;
      } else {
        installModalBody.innerHTML = `
          <p style="margin:0; color:var(--text-muted); font-size:13.5px;">Para instalar la liga como app en tu dispositivo:</p>
          <ol class="install-steps">
            <li><strong>Android (Chrome):</strong> abre el menú (⋮) y pulsa <strong>«Instalar aplicación»</strong> o «Añadir a pantalla de inicio».</li>
            <li><strong>Ordenador (Chrome / Edge):</strong> pulsa el icono de instalación en la barra de direcciones (a la derecha).</li>
          </ol>
          <p style="margin:0; font-size:12.5px; color:var(--text-subtle);">Nota: la instalación directa solo funciona una vez publicada la web con <code>https://</code>.</p>
        `;
      }
      installModal.hidden = false;
    };

    const closeInstallGuide = () => {
      installModal.hidden = true;
    };

    if (installClose) installClose.addEventListener("click", closeInstallGuide);
    if (installOk) installOk.addEventListener("click", closeInstallGuide);
    if (installModal) {
      installModal.addEventListener("click", (e) => {
        if (e.target.id === "install-modal") closeInstallGuide();
      });
    }

    // Mostrar botón si es iOS (guía manual) o al recibir beforeinstallprompt
    if (isIOS) {
      installBtn.hidden = false;
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.hidden = false;
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      installBtn.hidden = true;
    });

    installBtn.addEventListener("click", async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          installBtn.hidden = true;
        }
        deferredPrompt = null;
      } else {
        openInstallGuide();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Botón Compartir (hoja nativa en móvil / WhatsApp directo en escritorio)
     ------------------------------------------------------------------------ */
  function setupShareButton() {
    const shareBtn = document.getElementById("share-app-btn");
    if (!shareBtn) return;

    const OFFICIAL_URL = "https://clubpilaristas.github.io/liga-aaa-pilar-2026-27/";
    const shareUrl = location.protocol === "https:" ? location.href.split("#")[0] : OFFICIAL_URL;
    const shareTitle = `${DATA.meta.title} · ${DATA.meta.season}`;
    const shareText = `Sigue la ${DATA.meta.title} (${DATA.meta.season}): clasificaciones, resultados, horarios, racha, Pichichi, MVP y normativa.`;

    shareBtn.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      const waText = encodeURIComponent(`${shareText}\n${shareUrl}`);
      window.open(`https://wa.me/?text=${waText}`, "_blank", "noopener,noreferrer");
    });
  }

  /* ------------------------------------------------------------------------
     Inicialización
     ------------------------------------------------------------------------ */
  function init() {
    setupLogoFallback();
    setupPWA();
    setupShareButton();
    renderMetaBanner();
    renderInicio();
    renderDH();
    renderPrimera();
    renderSegunda();
    renderSistema();
    renderNormativa();
    setupGlobalSearch();

    // Botones de navegación en cabecera
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("brand-home").addEventListener("click", () => switchTab("inicio"));

    // Delegación de eventos dentro de <main>
    document.querySelector(".site-main").addEventListener("click", (e) => {
      const unpinBtn = e.target.closest("[data-unpin-fav]");
      if (unpinBtn) {
        state.favoriteTeam = "";
        saveFavoriteTeam("");
        renderInicio();
        renderDH();
        renderPrimera();
        renderSegunda();
        return;
      }

      const gotoTeamBtn = e.target.closest("[data-goto-team]");
      if (gotoTeamBtn) {
        switchTab(gotoTeamBtn.dataset.gotoTab, {
          groupId: gotoTeamBtn.dataset.gotoGroup || null,
          highlightTeam: gotoTeamBtn.dataset.gotoTeam
        });
        return;
      }

      const gotoBtn = e.target.closest("[data-goto-tab]");
      if (gotoBtn) {
        switchTab(gotoBtn.dataset.gotoTab);
        return;
      }

      const groupBtn = e.target.closest("[data-segunda-group]");
      if (groupBtn) {
        state.activeSegundaGroup = groupBtn.dataset.segundaGroup;
        state.highlightedTeam = null;
        renderSegunda();
        return;
      }

      const subtabBtn = e.target.closest("[data-mobile-subtab]");
      if (subtabBtn) {
        const divKey = subtabBtn.dataset.subtabDiv;
        state.activeMobileSection[divKey] = subtabBtn.dataset.mobileSubtab;
        if (divKey === "dh") renderDH();
        if (divKey === "primera") renderPrimera();
        if (divKey === "segunda") renderSegunda();
        return;
      }

      const teamBtn = e.target.closest("[data-open-team]");
      if (teamBtn) {
        openTeamModal(teamBtn.dataset.openTeam);
      }
    });

    document.querySelector(".site-main").addEventListener("change", (e) => {
      const sel = e.target.closest("[data-round-scope]");
      if (!sel) return;
      const scope = sel.dataset.roundScope;
      state.activeRound[scope] = sel.value;
      if (scope === "dh") renderDH();
      else if (scope === "primera") renderPrimera();
      else renderSegunda();
    });

    // Eventos del modal
    const modalFavBtn = document.getElementById("team-modal-fav");
    if (modalFavBtn) {
      modalFavBtn.addEventListener("click", () => {
        if (!state.modalTeam) return;
        const name = state.modalTeam.team;
        state.favoriteTeam = state.favoriteTeam === name ? "" : name;
        saveFavoriteTeam(state.favoriteTeam);
        syncModalFavButton();
        renderInicio();
        renderDH();
        renderPrimera();
        renderSegunda();
      });
    }
    document.getElementById("team-modal-close").addEventListener("click", closeTeamModal);
    document.getElementById("team-modal-dismiss").addEventListener("click", closeTeamModal);
    document.getElementById("team-modal").addEventListener("click", (e) => {
      if (e.target.id === "team-modal") closeTeamModal();
    });
    document.getElementById("team-modal-goto").addEventListener("click", () => {
      if (!state.modalTeam) return;
      const target = state.modalTeam;
      closeTeamModal();
      switchTab(target.tab, { groupId: target.groupId, highlightTeam: target.team });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
