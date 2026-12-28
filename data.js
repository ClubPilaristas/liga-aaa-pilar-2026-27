/* ==========================================================================
   Liga Antiguos Alumnos El Pilar · Temporada 2026-27
   Archivo central de datos (EDITAR AQUÍ CADA SEMANA)
   ==========================================================================

   Fuente cargada: carpeta oficial Google Drive "2026-27"
   - División de Honor: J1 a J8 (Torneo Apertura)
   - Primera División: J1 a J9 (Torneo Apertura)
   - Segunda División: J1 a J8 (Primera Fase · G1, G2, G3)
   - Sistema de Competición, Normativa General y Reglas de Juego 2026-27
   ========================================================================== */

window.LIGA_DATA = {
  meta: {
    title: "Liga Antiguos Alumnos El Pilar",
    season: "Temporada 2026-27",
    school: "Colegio Nuestra Señora del Pilar",
    address: "C/ Castelló 56, 28001 Madrid",
    email: "ligaantiguosalumnos@nspilar.com",
    dataStatus: "official",
    dataStatusMessage: "",
    lastUpdated: "Actas oficiales hasta DH J8 · 1ª J9 · 2ª J8 (23/12/2026)"
  },

  /* ------------------------------------------------------------------------
     DIVISIÓN DE HONOR (11 equipos)
     ------------------------------------------------------------------------ */
  dh: {
    id: "dh",
    name: "División de Honor",
    shortName: "Div. de Honor",
    teamCount: 11,
    phaseLabel: "Torneo Apertura",
    lastRoundLabel: "Jornada 8",
    nextRoundLabel: "Jornada 9",
    nextRoundDates: "16/01/2027",

    zones: [
      { key: "champion", positions: [1], label: "1º · Líder / Campeón Apertura", swatch: "swatch-gold" },
      { key: "danger", positions: [11], label: "11º · Último clasificado / Promoción", swatch: "swatch-danger" }
    ],

    standings: [
      { pos: 1, team: "PDM", pj: 8, pg: 6, pe: 0, pp: 2, gf: 38, gc: 22, dg: 16, pts: 18 },
      { pos: 2, team: "ASTON BIRRA", pj: 7, pg: 5, pe: 2, pp: 0, gf: 26, gc: 14, dg: 12, pts: 17 },
      { pos: 3, team: "APV", pj: 6, pg: 5, pe: 1, pp: 0, gf: 34, gc: 19, dg: 15, pts: 16 },
      { pos: 4, team: "BICA JUNIORS", pj: 6, pg: 4, pe: 0, pp: 2, gf: 28, gc: 13, dg: 15, pts: 12 },
      { pos: 5, team: "HISPAGES", pj: 7, pg: 4, pe: 0, pp: 3, gf: 33, gc: 31, dg: 2, pts: 12 },
      { pos: 6, team: "PILARTISTAS", pj: 7, pg: 1, pe: 3, pp: 3, gf: 20, gc: 24, dg: -4, pts: 6 },
      { pos: 7, team: "PILAZIO", pj: 7, pg: 1, pe: 3, pp: 3, gf: 21, gc: 27, dg: -6, pts: 6 },
      { pos: 8, team: "TÍPICA DE MICHU", pj: 7, pg: 2, pe: 0, pp: 5, gf: 21, gc: 39, dg: -18, pts: 6 },
      { pos: 9, team: "INTER CANNONIERI", pj: 5, pg: 1, pe: 1, pp: 3, gf: 18, gc: 19, dg: -1, pts: 4 },
      { pos: 10, team: "UD MOVIMIENTO", pj: 7, pg: 1, pe: 1, pp: 5, gf: 19, gc: 30, dg: -11, pts: 4 },
      { pos: 11, team: "FENOVAT", pj: 7, pg: 1, pe: 1, pp: 5, gf: 20, gc: 40, dg: -20, pts: 4 }
    ],

    lastResults: [
      { home: "FENOVAT", away: "PILARTISTAS", homeScore: 4, awayScore: 4 },
      { home: "INTER CANNONIERI", away: "HISPAGES", homeScore: 4, awayScore: 6 },
      { home: "ASTON BIRRA", away: "BICA JUNIORS", homeScore: 4, awayScore: 3 },
      { home: "PDM", away: "UD MOVIMIENTO", homeScore: 1, awayScore: 5 },
      { home: "APV", away: "PILAZIO", homeScore: 4, awayScore: 4 },
      { home: "TÍPICA DE MICHU", bye: true }
    ],

    nextMatches: [
      { home: "BICA JUNIORS", away: "HISPAGES", date: "16/01/2027", time: "15:00" },
      { home: "TÍPICA DE MICHU", away: "APV", date: "16/01/2027", time: "16:00" },
      { home: "ASTON BIRRA", away: "PDM", date: "16/01/2027", time: "17:00" },
      { home: "PILAZIO", away: "FENOVAT", date: "16/01/2027", time: "18:00" },
      { home: "PILARTISTAS", away: "INTER CANNONIERI", date: "16/01/2027", time: "19:00" },
      { home: "UD MOVIMIENTO", bye: true }
    ],

    roundsHistory: [
      {
        round: 7,
        label: "Jornada 7",
        mvp: {
          player: "FERNANDO MUÑOZ GARCÍA, FERNANDO MUÑOZ PERALES, JOSÉ LAFUENTE ORTIZ e IGNACIO MONTERO LAVÍN",
          team: "CAMPASACYR · LA CANASTA MECÁNICA"
        },
        results: [
          { home: "UD MOVIMIENTO", away: "ASTON BIRRA", status: "APLAZADO", note: "Pendiente de fecha" },
          { home: "BICA JUNIORS", away: "INTER CANNONIERI", status: "APLAZADO", note: "Lun 11 ene, 20:00 (patio norte)" },
          { home: "HISPAGES", away: "FENOVAT", homeScore: 8, awayScore: 4 },
          { home: "PILARTISTAS", away: "APV", homeScore: 3, awayScore: 4 },
          { home: "TÍPICA DE MICHU", away: "PDM", homeScore: 2, awayScore: 9 },
          { home: "PILAZIO", bye: true }
        ]
      },
      {
        round: 6,
        label: "Jornada 6",
        mvp: { player: "JORGE FERNÁNDEZ VILLAR", team: "APV" },
        results: [
          { home: "FENOVAT", away: "INTER CANNONIERI", homeScore: 7, awayScore: 5 },
          { home: "ASTON BIRRA", away: "TÍPICA DE MICHU", homeScore: 4, awayScore: 1 },
          { home: "PDM", away: "PILAZIO", homeScore: 4, awayScore: 2 },
          { home: "APV", away: "HISPAGES", homeScore: 5, awayScore: 3 },
          { home: "UD MOVIMIENTO", away: "BICA JUNIORS", homeScore: 0, awayScore: 6 },
          { home: "PILARTISTAS", bye: true }
        ]
      },
      {
        round: 5,
        label: "Jornada 5",
        mvp: { player: "MIGUEL LEÓN ARRIBAS", team: "TÍPICA DE MICHU" },
        results: [
          { home: "INTER CANNONIERI", away: "APV", status: "APLAZADO", note: "Lun 25 ene, 20:00 (patio norte)" },
          { home: "PILARTISTAS", away: "PDM", homeScore: 1, awayScore: 6 },
          { home: "PILAZIO", away: "ASTON BIRRA", homeScore: 3, awayScore: 3 },
          { home: "TÍPICA DE MICHU", away: "UD MOVIMIENTO", homeScore: 3, awayScore: 2 },
          { home: "BICA JUNIORS", away: "FENOVAT", homeScore: 6, awayScore: 1 },
          { home: "HISPAGES", bye: true }
        ]
      },
      {
        round: 4,
        label: "Jornada 4",
        mvp: { player: "ALEJANDRO SAINZ LETONA", team: "ASTON BIRRA" },
        results: [
          { home: "ASTON BIRRA", away: "PILARTISTAS", homeScore: 3, awayScore: 2 },
          { home: "PDM", away: "HISPAGES", homeScore: 3, awayScore: 1 },
          { home: "APV", away: "FENOVAT", homeScore: 7, awayScore: 1 },
          { home: "TÍPICA DE MICHU", away: "BICA JUNIORS", homeScore: 2, awayScore: 7 },
          { home: "UD MOVIMIENTO", away: "PILAZIO", homeScore: 5, awayScore: 7 },
          { home: "INTER CANNONIERI", bye: true }
        ]
      },
      {
        round: 3,
        label: "Jornada 3",
        mvp: { player: "MATEO SILVA BARTUREN", team: "TÍPICA DE MICHU" },
        results: [
          { home: "PILAZIO", away: "TÍPICA DE MICHU", homeScore: 3, awayScore: 5 },
          { home: "PILARTISTAS", away: "UD MOVIMIENTO", homeScore: 3, awayScore: 3 },
          { home: "BICA JUNIORS", away: "APV", homeScore: 2, awayScore: 6 },
          { home: "INTER CANNONIERI", away: "PDM", homeScore: 2, awayScore: 3 },
          { home: "HISPAGES", away: "ASTON BIRRA", homeScore: 2, awayScore: 7 },
          { home: "FENOVAT", bye: true }
        ]
      },
      {
        round: 2,
        label: "Jornada 2",
        mvp: { player: "IÑIGO MATO CUADRADO", team: "HISPAGES" },
        results: [
          { home: "UD MOVIMIENTO", away: "HISPAGES", homeScore: 2, awayScore: 4, note: "Corregido según aviso oficial J3 (antes 2-3)" },
          { home: "PILAZIO", away: "BICA JUNIORS", homeScore: 0, awayScore: 4 },
          { home: "TÍPICA DE MICHU", away: "PILARTISTAS", homeScore: 2, awayScore: 5 },
          { home: "ASTON BIRRA", away: "INTER CANNONIERI", homeScore: 1, awayScore: 1, note: "Disputado tras aplazamiento" },
          { home: "PDM", away: "FENOVAT", homeScore: 6, awayScore: 1 },
          { home: "APV", bye: true }
        ]
      },
      {
        round: 1,
        label: "Jornada 1",
        mvp: { player: "JORGE RODRÍGUEZ-CARREÑO", team: "APV" },
        results: [
          { home: "APV", away: "PDM", homeScore: 8, awayScore: 6 },
          { home: "FENOVAT", away: "ASTON BIRRA", homeScore: 2, awayScore: 4 },
          { home: "INTER CANNONIERI", away: "UD MOVIMIENTO", homeScore: 6, awayScore: 2 },
          { home: "HISPAGES", away: "TÍPICA DE MICHU", homeScore: 9, awayScore: 6 },
          { home: "PILARTISTAS", away: "PILAZIO", homeScore: 2, awayScore: 2, note: "Disputado tras aplazamiento" },
          { home: "BICA JUNIORS", bye: true }
        ]
      }
    ],

    pichichi: [
      { pos: 1, player: "RAFAEL RODRÍGUEZ-GUERRA BALAO", team: "PDM", goals: 12 },
      { pos: 2, player: "IÑIGO MATO CUADRADO", team: "HISPAGES", goals: 10 },
      { pos: 3, player: "ALEJANDRO SAINZ LETONA", team: "ASTON BIRRA", goals: 9 }
    ],

    mvp: {
      player: "JOSÉ ANTONIO MIJARES BERMEJO",
      team: "BICA JUNIORS",
      round: "Jornada 8",
      note: "MVP oficial de la Jornada 8 en División de Honor."
    },

    notices: [
      { type: "info", title: "J1 · PILARTISTAS - PILAZIO", detail: "Resultado oficial: 2 - 2" },
      { type: "info", title: "J2 · ASTON BIRRA - INTER CANNONIERI", detail: "Resultado oficial: 1 - 1" },
      { type: "warning", title: "J5 · INTER CANNONIERI - APV", detail: "Lunes 25 de enero de 2027, 20:00 horas (patio norte)." },
      { type: "danger", title: "J7 · UD MOVIMIENTO - ASTON BIRRA", detail: "Pendiente de fecha." },
      { type: "warning", title: "J7 · BICA JUNIORS - INTER CANNONIERI", detail: "Lunes 11 de enero de 2027, 20:00 horas (patio norte)." }
    ]
  },

  /* ------------------------------------------------------------------------
     PRIMERA DIVISIÓN (12 equipos)
     ------------------------------------------------------------------------ */
  primera: {
    id: "primera",
    name: "Primera División",
    shortName: "1ª División",
    teamCount: 12,
    phaseLabel: "Torneo Apertura",
    lastRoundLabel: "Jornada 9",
    nextRoundLabel: "Jornada 10",
    nextRoundDates: "13 a 16 de enero de 2027",

    zones: [
      { key: "promo", positions: [1, 2], label: "1º–2º · Zona de título / ascenso", swatch: "swatch-promo" },
      { key: "danger", positions: [11, 12], label: "11º–12º · Fase de permanencia / descenso", swatch: "swatch-danger" }
    ],

    standings: [
      { pos: 1, team: "TOMAREM FC", pj: 8, pg: 6, pe: 1, pp: 1, gf: 30, gc: 17, dg: 13, pts: 19 },
      { pos: 2, team: "LA CANASTA MECÁNICA", pj: 7, pg: 6, pe: 0, pp: 1, gf: 27, gc: 18, dg: 9, pts: 18 },
      { pos: 3, team: "RATAMUERTA", pj: 6, pg: 5, pe: 0, pp: 1, gf: 29, gc: 13, dg: 16, pts: 15 },
      { pos: 4, team: "A&G", pj: 8, pg: 5, pe: 0, pp: 3, gf: 36, gc: 26, dg: 10, pts: 15 },
      { pos: 5, team: "HO ÓPTICA TESS", pj: 8, pg: 4, pe: 2, pp: 2, gf: 28, gc: 18, dg: 10, pts: 14 },
      { pos: 6, team: "CAMPASACYR", pj: 7, pg: 3, pe: 2, pp: 2, gf: 32, gc: 19, dg: 13, pts: 11 },
      { pos: 7, team: "BOLUSSIA FC", pj: 8, pg: 3, pe: 1, pp: 4, gf: 32, gc: 27, dg: 5, pts: 10 },
      { pos: 8, team: "BANCOMOLOCOS", pj: 7, pg: 2, pe: 2, pp: 3, gf: 22, gc: 33, dg: -11, pts: 8 },
      { pos: 9, team: "VARA DE REY", pj: 8, pg: 2, pe: 1, pp: 5, gf: 25, gc: 26, dg: -1, pts: 7 },
      { pos: 10, team: "MAESE ZORRALI", pj: 8, pg: 1, pe: 1, pp: 6, gf: 13, gc: 34, dg: -21, pts: 4 },
      { pos: 11, team: "RED SHOTS", pj: 7, pg: 1, pe: 0, pp: 6, gf: 10, gc: 31, dg: -21, pts: 3 },
      { pos: 12, team: "RITITOS DE ORO", pj: 6, pg: 0, pe: 2, pp: 4, gf: 10, gc: 32, dg: -22, pts: 2 }
    ],

    lastResults: [
      { home: "BANCOMOLOCOS", away: "BOLUSSIA FC", homeScore: 2, awayScore: 6 },
      { home: "MAESE ZORRALI", away: "HO ÓPTICA TESS", homeScore: 3, awayScore: 6 },
      { home: "CAMPASACYR", away: "RATAMUERTA", status: "APLAZADO" },
      { home: "RITITOS DE ORO", away: "LA CANASTA MECÁNICA", homeScore: 4, awayScore: 6 },
      { home: "TOMAREM FC", away: "RED SHOTS", homeScore: 2, awayScore: 1 },
      { home: "A&G", away: "VARA DE REY", homeScore: 4, awayScore: 3 }
    ],

    nextMatches: [
      { home: "LA CANASTA MECÁNICA", away: "TOMAREM FC", date: "Miércoles 13 ene", time: "20:00" },
      { home: "RED SHOTS", away: "BANCOMOLOCOS", date: "Miércoles 13 ene", time: "20:45" },
      { home: "BOLUSSIA FC", away: "A&G", date: "Viernes 15 ene", time: "19:15" },
      { home: "VARA DE REY", away: "MAESE ZORRALI", date: "Viernes 15 ene", time: "20:00" },
      { home: "HO ÓPTICA TESS", away: "CAMPASACYR", date: "Sábado 16 ene", time: "11:25" },
      { home: "RATAMUERTA", away: "RITITOS DE ORO", date: "Sábado 16 ene", time: "12:15" }
    ],

    roundsHistory: [
      {
        round: 8,
        label: "Jornada 8",
        mvp: {
          player: "FERNANDO MUÑOZ GARCÍA, FERNANDO MUÑOZ PERALES, JOSÉ LAFUENTE ORTIZ e IGNACIO MONTERO LAVÍN",
          team: "CAMPASACYR · LA CANASTA MECÁNICA"
        },
        results: [
          { home: "BANCOMOLOCOS", away: "A&G", homeScore: 4, awayScore: 13 },
          { home: "BOLUSSIA FC", away: "TOMAREM FC", homeScore: 3, awayScore: 5 },
          { home: "RED SHOTS", away: "RITITOS DE ORO", status: "APLAZADO", note: "Mié 20 ene, 20:45" },
          { home: "LA CANASTA MECÁNICA", away: "CAMPASACYR", status: "APLAZADO", note: "Pendiente resolución Comité" },
          { home: "RATAMUERTA", away: "MAESE ZORRALI", homeScore: 5, awayScore: 1 },
          { home: "HO ÓPTICA TESS", away: "VARA DE REY", status: "APLAZADO", note: "Jue 14 ene, 20:00" }
        ]
      },
      {
        round: 7,
        label: "Jornada 7",
        mvp: { player: "JOSÉ LAFUENTE ORTIZ", team: "LA CANASTA MECÁNICA" },
        results: [
          { home: "A&G", away: "HO ÓPTICA TESS", homeScore: 4, awayScore: 2 },
          { home: "VARA DE REY", away: "RATAMUERTA", homeScore: 2, awayScore: 5 },
          { home: "MAESE ZORRALI", away: "LA CANASTA MECÁNICA", homeScore: 2, awayScore: 6 },
          { home: "TOMAREM FC", away: "BANCOMOLOCOS", status: "APLAZADO", note: "Mié 20 ene, 20:00" },
          { home: "RITITOS DE ORO", away: "BOLUSSIA FC", homeScore: 2, awayScore: 5 },
          { home: "CAMPASACYR", away: "RED SHOTS", homeScore: 5, awayScore: 1 }
        ]
      },
      {
        round: 6,
        label: "Jornada 6",
        mvp: { player: "ÁLVARO PACIOS BLEIN", team: "TOMAREM FC" },
        results: [
          { home: "TOMAREM FC", away: "A&G", homeScore: 4, awayScore: 2 },
          { home: "RATAMUERTA", away: "HO ÓPTICA TESS", homeScore: 1, awayScore: 6 },
          { home: "BOLUSSIA FC", away: "CAMPASACYR", homeScore: 4, awayScore: 4 },
          { home: "BANCOMOLOCOS", away: "RITITOS DE ORO", status: "APLAZADO", note: "Lun 18 ene, 20:45" },
          { home: "LA CANASTA MECÁNICA", away: "VARA DE REY", homeScore: 4, awayScore: 2 },
          { home: "RED SHOTS", away: "MAESE ZORRALI", status: "APLAZADO", note: "Vie 22 ene, 20:45" }
        ]
      },
      {
        round: 5,
        label: "Jornada 5",
        mvp: { player: "SERGIO MARTÍN FERNÁNDEZ", team: "BOLUSSIA FC" },
        results: [
          { home: "A&G", away: "RATAMUERTA", homeScore: 3, awayScore: 4, note: "Disputado tras aplazamiento" },
          { home: "HO ÓPTICA TESS", away: "LA CANASTA MECÁNICA", status: "APLAZADO", note: "Lun 21 dic, 20:45" },
          { home: "VARA DE REY", away: "RED SHOTS", homeScore: 5, awayScore: 0 },
          { home: "MAESE ZORRALI", away: "BOLUSSIA FC", homeScore: 1, awayScore: 8 },
          { home: "CAMPASACYR", away: "BANCOMOLOCOS", homeScore: 4, awayScore: 4 },
          { home: "RITITOS DE ORO", away: "TOMAREM FC", homeScore: 1, awayScore: 9, note: "Disputado tras aplazamiento" }
        ]
      },
      {
        round: 4,
        label: "Jornada 4",
        mvp: { player: "RUBÉN GARCÍA MUÑOZ", team: "VARA DE REY" },
        results: [
          { home: "RITITOS DE ORO", away: "A&G", status: "APLAZADO", note: "Lun 11 ene, 20:00" },
          { home: "TOMAREM FC", away: "CAMPASACYR", homeScore: 5, awayScore: 3 },
          { home: "BANCOMOLOCOS", away: "MAESE ZORRALI", homeScore: 3, awayScore: 0 },
          { home: "BOLUSSIA FC", away: "VARA DE REY", homeScore: 4, awayScore: 6 },
          { home: "RED SHOTS", away: "HO ÓPTICA TESS", homeScore: 1, awayScore: 2 },
          { home: "LA CANASTA MECÁNICA", away: "RATAMUERTA", status: "APLAZADO", note: "Vie 22 ene, 20:00" }
        ]
      },
      {
        round: 3,
        label: "Jornada 3",
        mvp: { player: "IGNACIO CALVO IGLESIAS", team: "BANCOMOLOCOS" },
        results: [
          { home: "A&G", away: "LA CANASTA MECÁNICA", homeScore: 2, awayScore: 6 },
          { home: "RATAMUERTA", away: "RED SHOTS", homeScore: 11, awayScore: 0 },
          { home: "HO ÓPTICA TESS", away: "BOLUSSIA FC", homeScore: 5, awayScore: 1 },
          { home: "VARA DE REY", away: "BANCOMOLOCOS", homeScore: 3, awayScore: 4 },
          { home: "MAESE ZORRALI", away: "TOMAREM FC", homeScore: 3, awayScore: 0 },
          { home: "CAMPASACYR", away: "RITITOS DE ORO", homeScore: 9, awayScore: 0 }
        ]
      },
      {
        round: 2,
        label: "Jornada 2",
        mvp: { player: "MATEO GONZÁLEZ DÍAZ", team: "HO ÓPTICA TESS" },
        results: [
          { home: "RED SHOTS", away: "LA CANASTA MECÁNICA", homeScore: 6, awayScore: 1 },
          { home: "RITITOS DE ORO", away: "MAESE ZORRALI", homeScore: 1, awayScore: 1 },
          { home: "TOMAREM FC", away: "VARA DE REY", homeScore: 3, awayScore: 2 },
          { home: "BANCOMOLOCOS", away: "HO ÓPTICA TESS", homeScore: 4, awayScore: 4 },
          { home: "BOLUSSIA FC", away: "RATAMUERTA", status: "APLAZADO", note: "Jue 14 ene, 20:45" },
          { home: "CAMPASACYR", away: "A&G", homeScore: 2, awayScore: 3 }
        ]
      },
      {
        round: 1,
        label: "Jornada 1",
        mvp: { player: "ALFONSO GÓMEZ MATESANZ", team: "RATAMUERTA" },
        results: [
          { home: "A&G", away: "RED SHOTS", homeScore: 5, awayScore: 1 },
          { home: "LA CANASTA MECÁNICA", away: "BOLUSSIA FC", homeScore: 2, awayScore: 1 },
          { home: "RATAMUERTA", away: "BANCOMOLOCOS", homeScore: 3, awayScore: 1 },
          { home: "HO ÓPTICA TESS", away: "TOMAREM FC", homeScore: 2, awayScore: 2 },
          { home: "VARA DE REY", away: "RITITOS DE ORO", homeScore: 2, awayScore: 2 },
          { home: "MAESE ZORRALI", away: "CAMPASACYR", homeScore: 2, awayScore: 5 }
        ]
      }
    ],

    pichichi: [
      { pos: 1, player: "DIEGO NÚÑEZ PARDO", team: "A&G", goals: 11 },
      { pos: 2, player: "ÁLVARO PACIOS BLEIN", team: "TOMAREM FC", goals: 11 },
      { pos: 3, player: "ALBERTO SEGOVIA FERNÁNDEZ-SHAW", team: "BOLUSSIA F.C.", goals: 10 }
    ],

    mvp: {
      player: "JAIME MORÁN DÍAZ",
      team: "LA CANASTA MECÁNICA",
      round: "Jornada 9",
      note: "MVP oficial de la Jornada 9 en Primera División."
    },

    postponed: [
      { type: "info", title: "J5 · RITITOS DE ORO - TOMAREM FC", detail: "Resultado oficial: 1 - 9" },
      { type: "info", title: "J5 · A&G - RATAMUERTA", detail: "Resultado oficial: 3 - 4" },
      { type: "warning", title: "J2 · BOLUSSIA FC - RATAMUERTA", detail: "Jueves 14 de enero, 20:45 horas." },
      { type: "warning", title: "J4 · RITITOS DE ORO - A&G", detail: "Lunes 11 de enero, 20:00 horas." },
      { type: "warning", title: "J4 · LA CANASTA MECÁNICA - RATAMUERTA", detail: "Viernes 22 de enero, 20:00 horas." },
      { type: "warning", title: "J5 · HO ÓPTICA TESS - LA CANASTA MECÁNICA", detail: "Lunes 21 de diciembre, 20:45 horas." },
      { type: "warning", title: "J6 · BANCOMOLOCOS - RITITOS DE ORO", detail: "Lunes 18 de enero, 20:45 horas." },
      { type: "warning", title: "J6 · RED SHOTS - MAESE ZORRALI", detail: "Viernes 22 de enero, 20:45 horas." },
      { type: "warning", title: "J7 · TOMAREM FC - BANCOMOLOCOS", detail: "Miércoles 20 de enero, 20:00 horas." },
      { type: "warning", title: "J8 · RED SHOTS - RITITOS DE ORO", detail: "Miércoles 20 de enero, 20:45 horas." },
      { type: "warning", title: "J8 · HO ÓPTICA TESS - VARA DE REY", detail: "Jueves 14 de enero, 20:00 horas." },
      { type: "danger", title: "J8 · LA CANASTA MECÁNICA - CAMPASACYR", detail: "Pendiente de resolución del Comité de Competición." },
      { type: "danger", title: "J9 · CAMPASACYR - RATAMUERTA", detail: "Pendiente de fecha." }
    ],

    notices: []
  },

  /* ------------------------------------------------------------------------
     SEGUNDA DIVISIÓN (29 equipos · 3 Grupos)
     ------------------------------------------------------------------------ */
  segunda: {
    id: "segunda",
    name: "Segunda División",
    shortName: "2ª División",
    teamCount: 29,
    phaseLabel: "Fase 1 · Grupos",
    lastRoundLabel: "Jornada 8",
    nextRoundLabel: "Jornada 9",
    nextRoundDates: "18 a 23 de enero de 2027",
    noteHeader: "",

    zones: [
      { key: "gold", positions: [1, 2, 3], label: "1º–3º · Serie Oro", swatch: "swatch-gold" },
      { key: "fourth", positions: [4], label: "4º · Mejor 4º → Oro · Resto → Plata", swatch: "swatch-info" },
      { key: "silver", positions: [5, 6], label: "5º–6º · Serie Plata", swatch: "swatch-silver" },
      { key: "seventh", positions: [7], label: "7º · 2 mejores 7º → Plata · Resto → Bronce", swatch: "swatch-purple" },
      { key: "bronze", positions: [8, 9, 10], label: "8º–10º · Serie Bronce", swatch: "swatch-bronze" }
    ],

    globalPichichi: [
      { pos: 1, player: "MIGUEL NORIEGA ARROYO", team: "SQUADRA AZZURRA", goals: 14 },
      { pos: 2, player: "ANTONIO GARCÍA MORALES", team: "ZENIT DE SP", goals: 14 },
      { pos: 3, player: "ALEJANDRO PRIETO CEPEDA", team: "INTER MITENTE", goals: 13 }
    ],

    globalMvp: {
      player: "ANTONIO GARCÍA MORALES",
      team: "ZENIT DE SP",
      round: "Jornada 8",
      note: "MVP oficial de la Jornada 8 en Segunda División."
    },

    globalNotices: [
      { type: "info", title: "G2 · J6 · CHICHARRITOS FC - TME WEST HAM-ON", detail: "Resultado oficial: 1 - 1" },
      { type: "warning", title: "G3 · J5 · ADE 71 - ESPAÑA", detail: "Martes 12 de enero de 2027, 20:45 horas." },
      { type: "warning", title: "G1 · J8 · BUNGA - BORDER'S FC", detail: "Martes 12 de enero de 2027, 20:00 horas." },
      { type: "warning", title: "G3 · J8 · RAPID - RED BULLS", detail: "Sábado 16 de enero de 2027, 13:05 horas." },
      { type: "danger", title: "G2 · J8 · BADEN BOYS - MAPO FC", detail: "Pendiente de fecha." },
      { type: "danger", title: "G3 · J8 · AMERICAN PIE - SPARTAK 94", detail: "Pendiente de fecha." }
    ],

    groups: {
      g1: {
        id: "g1",
        name: "Grupo 1",
        standings: [
          { pos: 1, team: "ZENIT DE SP", pj: 8, pg: 5, pe: 2, pp: 1, gf: 46, gc: 16, dg: 30, pts: 17 },
          { pos: 2, team: "BORDER'S FC", pj: 6, pg: 4, pe: 2, pp: 0, gf: 18, gc: 10, dg: 8, pts: 14 },
          { pos: 3, team: "BUNGA", pj: 6, pg: 4, pe: 1, pp: 1, gf: 18, gc: 15, dg: 3, pts: 13 },
          { pos: 4, team: "SEBAGO", pj: 7, pg: 3, pe: 2, pp: 2, gf: 24, gc: 17, dg: 7, pts: 11 },
          { pos: 5, team: "LA MAFIA", pj: 7, pg: 3, pe: 1, pp: 3, gf: 23, gc: 22, dg: 1, pts: 10 },
          { pos: 6, team: "HURACÁN 90 ARTIC", pj: 7, pg: 3, pe: 1, pp: 3, gf: 22, gc: 22, dg: 0, pts: 10 },
          { pos: 7, team: "CICLOGÉNESIS FC", pj: 7, pg: 2, pe: 1, pp: 4, gf: 16, gc: 26, dg: -10, pts: 7 },
          { pos: 8, team: "INSERSO", pj: 7, pg: 1, pe: 1, pp: 5, gf: 15, gc: 41, dg: -26, pts: 4 },
          { pos: 9, team: "SCHALKE TEMETO", pj: 7, pg: 0, pe: 1, pp: 6, gf: 14, gc: 27, dg: -13, pts: 1 }
        ],
        lastResults: [
          { home: "ZENIT DE SP", away: "SEBAGO", homeScore: 3, awayScore: 3 },
          { home: "BUNGA", away: "BORDER'S FC", status: "APLAZADO" },
          { home: "CICLOGÉNESIS FC", away: "SCHALKE TEMETO", homeScore: 3, awayScore: 2 },
          { home: "INSERSO", away: "HURACÁN 90 ARTIC", homeScore: 2, awayScore: 4 },
          { home: "LA MAFIA", bye: true }
        ],
        nextMatches: [
          { home: "SEBAGO", away: "HURACÁN 90 ARTIC", date: "Martes 19 ene", time: "20:00" },
          { home: "LA MAFIA", away: "BUNGA", date: "Jueves 21 ene", time: "20:45" },
          { home: "SCHALKE TEMETO", away: "INSERSO", date: "Sábado 23 ene", time: "9:45" },
          { home: "BORDER'S FC", away: "CICLOGÉNESIS FC", date: "Sábado 23 ene", time: "14:45" },
          { home: "ZENIT DE SP", bye: true }
        ],
        roundsHistory: [
          {
            round: 7, label: "Jornada 7",
            mvp: {
              player: "FERNANDO MUÑOZ GARCÍA, FERNANDO MUÑOZ PERALES, JOSÉ LAFUENTE ORTIZ e IGNACIO MONTERO LAVÍN",
              team: "CAMPASACYR · LA CANASTA MECÁNICA"
            },
            results: [
              { home: "HURACÁN 90 ARTIC", away: "CICLOGÉNESIS FC", homeScore: 2, awayScore: 5 },
              { home: "SCHALKE TEMETO", away: "BUNGA", homeScore: 2, awayScore: 3 },
              { home: "SEBAGO", away: "INSERSO", homeScore: 9, awayScore: 3 },
              { home: "LA MAFIA", away: "ZENIT DE SP", homeScore: 6, awayScore: 3 },
              { home: "BORDER'S FC", bye: true }
            ]
          },
          {
            round: 6, label: "Jornada 6", mvp: { player: "LUIS ORTEGA GORDILLO", team: "INGLORIUS" },
            results: [
              { home: "LA MAFIA", away: "SEBAGO", homeScore: 3, awayScore: 3 },
              { home: "CICLOGÉNESIS FC", away: "INSERSO", homeScore: 2, awayScore: 2 },
              { home: "BUNGA", away: "HURACÁN 90 ARTIC", homeScore: 3, awayScore: 3 },
              { home: "ZENIT DE SP", away: "BORDER'S FC", homeScore: 2, awayScore: 2 },
              { home: "SCHALKE TEMETO", bye: true }
            ]
          },
          {
            round: 5, label: "Jornada 5", mvp: { player: "ALEJANDRO PRIETO CEPEDA", team: "INTER MITENTE" },
            results: [
              { home: "INSERSO", away: "BUNGA", homeScore: 3, awayScore: 5 },
              { home: "SCHALKE TEMETO", away: "ZENIT DE SP", homeScore: 2, awayScore: 6 },
              { home: "SEBAGO", away: "CICLOGÉNESIS FC", homeScore: 4, awayScore: 2, note: "Disputado tras aplazamiento" },
              { home: "BORDER'S FC", away: "LA MAFIA", homeScore: 3, awayScore: 2 },
              { home: "HURACÁN 90 ARTIC", bye: true }
            ]
          },
          {
            round: 4, label: "Jornada 4", mvp: { player: "ÍÑIGO FUERTES SIERRA", team: "RED BULLS" },
            results: [
              { home: "BORDER'S FC", away: "SEBAGO", homeScore: 3, awayScore: 2 },
              { home: "ZENIT DE SP", away: "HURACÁN 90 ARTIC", homeScore: 6, awayScore: 1 },
              { home: "LA MAFIA", away: "SCHALKE TEMETO", homeScore: 4, awayScore: 2 },
              { home: "BUNGA", away: "CICLOGÉNESIS FC", homeScore: 3, awayScore: 2 },
              { home: "INSERSO", bye: true }
            ]
          },
          {
            round: 3, label: "Jornada 3", mvp: { player: "JAVIER OTAMENDI RODRÍGUEZ", team: "HURACÁN 90 ARTIC" },
            results: [
              { home: "INSERSO", away: "ZENIT DE SP", homeScore: 1, awayScore: 13 },
              { home: "HURACÁN 90 ARTIC", away: "LA MAFIA", homeScore: 6, awayScore: 2 },
              { home: "SCHALKE TEMETO", away: "BORDER'S FC", homeScore: 3, awayScore: 3 },
              { home: "SEBAGO", away: "BUNGA", homeScore: 1, awayScore: 3 },
              { home: "CICLOGÉNESIS FC", bye: true }
            ]
          },
          {
            round: 2, label: "Jornada 2", mvp: { player: "ANTONIO GARCÍA MORALES", team: "ZENIT DE SP" },
            results: [
              { home: "LA MAFIA", away: "INSERSO", homeScore: 2, awayScore: 3 },
              { home: "ZENIT DE SP", away: "CICLOGÉNESIS FC", homeScore: 9, awayScore: 0 },
              { home: "BORDER'S FC", away: "HURACÁN 90 ARTIC", homeScore: 1, awayScore: 0 },
              { home: "SCHALKE TEMETO", away: "SEBAGO", homeScore: 0, awayScore: 2 },
              { home: "BUNGA", bye: true }
            ]
          },
          {
            round: 1, label: "Jornada 1", mvp: { player: "PABLO URBINA CASCO", team: "ESPAÑA" },
            results: [
              { home: "CICLOGÉNESIS FC", away: "LA MAFIA", homeScore: 2, awayScore: 4 },
              { home: "INSERSO", away: "BORDER'S FC", homeScore: 1, awayScore: 6 },
              { home: "HURACÁN 90 ARTIC", away: "SCHALKE TEMETO", homeScore: 6, awayScore: 3, note: "Jugado 16/11/2026" },
              { home: "BUNGA", away: "ZENIT DE SP", homeScore: 1, awayScore: 4 },
              { home: "SEBAGO", bye: true }
            ]
          }
        ]
      },
      g2: {
        id: "g2",
        name: "Grupo 2",
        standings: [
          { pos: 1, team: "CHICHARRITOS FC", pj: 8, pg: 6, pe: 1, pp: 1, gf: 41, gc: 13, dg: 28, pts: 19 },
          { pos: 2, team: "BADEN BOYS", pj: 7, pg: 4, pe: 1, pp: 2, gf: 22, gc: 11, dg: 11, pts: 13 },
          { pos: 3, team: "WASP", pj: 8, pg: 4, pe: 1, pp: 3, gf: 32, gc: 25, dg: 7, pts: 13 },
          { pos: 4, team: "BUEN INTENTO", pj: 8, pg: 4, pe: 1, pp: 3, gf: 25, gc: 20, dg: 5, pts: 13 },
          { pos: 5, team: "MAPO FC", pj: 7, pg: 4, pe: 0, pp: 3, gf: 29, gc: 24, dg: 5, pts: 12 },
          { pos: 6, team: "INTER MITENTE", pj: 8, pg: 3, pe: 2, pp: 3, gf: 30, gc: 22, dg: 8, pts: 11 },
          { pos: 7, team: "INGLORIUS", pj: 8, pg: 3, pe: 2, pp: 3, gf: 22, gc: 25, dg: -3, pts: 11 },
          { pos: 8, team: "NEW TEAM", pj: 8, pg: 3, pe: 1, pp: 4, gf: 23, gc: 31, dg: -8, pts: 10 },
          { pos: 9, team: "TME WEST HAM-ON", pj: 8, pg: 2, pe: 3, pp: 3, gf: 22, gc: 27, dg: -5, pts: 9 },
          { pos: 10, team: "HABANEROS FR", pj: 8, pg: 0, pe: 0, pp: 8, gf: 16, gc: 64, dg: -48, pts: 0 }
        ],
        lastResults: [
          { home: "BUEN INTENTO", away: "NEW TEAM", homeScore: 3, awayScore: 1 },
          { home: "CHICHARRITOS FC", away: "INGLORIUS", homeScore: 8, awayScore: 1 },
          { home: "BADEN BOYS", away: "MAPO FC", status: "APLAZADO" },
          { home: "HABANEROS FR", away: "TME WEST HAM-ON", homeScore: 4, awayScore: 5 },
          { home: "WASP", away: "INTER MITENTE", homeScore: 4, awayScore: 7 }
        ],
        nextMatches: [
          { home: "MAPO FC", away: "TME WEST HAM-ON", date: "Martes 19 ene", time: "20:45" },
          { home: "INGLORIUS", away: "BUEN INTENTO", date: "Viernes 22 ene", time: "18:30" },
          { home: "INTER MITENTE", away: "CHICHARRITOS FC", date: "Sábado 23 ene", time: "10:35" },
          { home: "NEW TEAM", away: "HABANEROS FR", date: "Sábado 23 ene", time: "12:15" },
          { home: "BADEN BOYS", away: "WASP", date: "Sábado 23 ene", time: "13:05" }
        ],
        roundsHistory: [
          {
            round: 7, label: "Jornada 7",
            mvp: {
              player: "FERNANDO MUÑOZ GARCÍA, FERNANDO MUÑOZ PERALES, JOSÉ LAFUENTE ORTIZ e IGNACIO MONTERO LAVÍN",
              team: "CAMPASACYR · LA CANASTA MECÁNICA"
            },
            results: [
              { home: "MAPO FC", away: "HABANEROS FR", homeScore: 12, awayScore: 5 },
              { home: "NEW TEAM", away: "CHICHARRITOS FC", homeScore: 3, awayScore: 6 },
              { home: "INGLORIUS", away: "WASP", homeScore: 3, awayScore: 1 },
              { home: "TME WEST HAM-ON", away: "BUEN INTENTO", homeScore: 3, awayScore: 4 },
              { home: "INTER MITENTE", away: "BADEN BOYS", homeScore: 3, awayScore: 3 }
            ]
          },
          {
            round: 6, label: "Jornada 6", mvp: { player: "LUIS ORTEGA GORDILLO", team: "INGLORIUS" },
            results: [
              { home: "WASP", away: "NEW TEAM", homeScore: 9, awayScore: 1 },
              { home: "CHICHARRITOS FC", away: "TME WEST HAM-ON", homeScore: 1, awayScore: 1, note: "Disputado tras aplazamiento" },
              { home: "INTER MITENTE", away: "MAPO FC", homeScore: 2, awayScore: 3 },
              { home: "BUEN INTENTO", away: "HABANEROS FR", homeScore: 8, awayScore: 1 },
              { home: "BADEN BOYS", away: "INGLORIUS", homeScore: 1, awayScore: 2 }
            ]
          },
          {
            round: 5, label: "Jornada 5", mvp: { player: "ALEJANDRO PRIETO CEPEDA", team: "INTER MITENTE" },
            results: [
              { home: "MAPO FC", away: "BUEN INTENTO", homeScore: 3, awayScore: 1 },
              { home: "NEW TEAM", away: "BADEN BOYS", homeScore: 1, awayScore: 4 },
              { home: "TME WEST HAM-ON", away: "WASP", homeScore: 3, awayScore: 3 },
              { home: "INGLORIUS", away: "INTER MITENTE", homeScore: 1, awayScore: 2 },
              { home: "HABANEROS FR", away: "CHICHARRITOS FC", homeScore: 1, awayScore: 12 }
            ]
          },
          {
            round: 4, label: "Jornada 4", mvp: { player: "ÍÑIGO FUERTES SIERRA", team: "RED BULLS" },
            results: [
              { home: "INGLORIUS", away: "MAPO FC", homeScore: 4, awayScore: 5 },
              { home: "BADEN BOYS", away: "TME WEST HAM-ON", homeScore: 2, awayScore: 0 },
              { home: "INTER MITENTE", away: "NEW TEAM", homeScore: 3, awayScore: 4 },
              { home: "WASP", away: "HABANEROS FR", homeScore: 4, awayScore: 0 },
              { home: "CHICHARRITOS FC", away: "BUEN INTENTO", homeScore: 2, awayScore: 3 }
            ]
          },
          {
            round: 3, label: "Jornada 3", mvp: { player: "JAVIER OTAMENDI RODRÍGUEZ", team: "HURACÁN 90 ARTIC" },
            results: [
              { home: "HABANEROS FR", away: "BADEN BOYS", homeScore: 1, awayScore: 7 },
              { home: "TME WEST HAM-ON", away: "INTER MITENTE", homeScore: 5, awayScore: 2 },
              { home: "NEW TEAM", away: "INGLORIUS", homeScore: 1, awayScore: 1 },
              { home: "MAPO FC", away: "CHICHARRITOS FC", homeScore: 0, awayScore: 4 },
              { home: "BUEN INTENTO", away: "WASP", homeScore: 3, awayScore: 5 }
            ]
          },
          {
            round: 2, label: "Jornada 2", mvp: { player: "ANTONIO GARCÍA MORALES", team: "ZENIT DE SP" },
            results: [
              { home: "INTER MITENTE", away: "HABANEROS FR", homeScore: 9, awayScore: 0 },
              { home: "BADEN BOYS", away: "BUEN INTENTO", homeScore: 3, awayScore: 1 },
              { home: "NEW TEAM", away: "MAPO FC", homeScore: 4, awayScore: 3 },
              { home: "WASP", away: "CHICHARRITOS FC", homeScore: 2, awayScore: 5 },
              { home: "INGLORIUS", away: "TME WEST HAM-ON", homeScore: 3, awayScore: 3 }
            ]
          },
          {
            round: 1, label: "Jornada 1", mvp: { player: "PABLO URBINA CASCO", team: "ESPAÑA" },
            results: [
              { home: "MAPO FC", away: "WASP", homeScore: 3, awayScore: 4 },
              { home: "BUEN INTENTO", away: "INTER MITENTE", homeScore: 2, awayScore: 2 },
              { home: "HABANEROS FR", away: "INGLORIUS", homeScore: 4, awayScore: 7 },
              { home: "TME WEST HAM-ON", away: "NEW TEAM", homeScore: 2, awayScore: 8 },
              { home: "CHICHARRITOS FC", away: "BADEN BOYS", homeScore: 3, awayScore: 2 }
            ]
          }
        ]
      },
      g3: {
        id: "g3",
        name: "Grupo 3",
        standings: [
          { pos: 1, team: "SQUADRA AZZURRA", pj: 8, pg: 7, pe: 0, pp: 1, gf: 48, gc: 19, dg: 29, pts: 21 },
          { pos: 2, team: "RAPID", pj: 7, pg: 6, pe: 1, pp: 0, gf: 20, gc: 7, dg: 13, pts: 19 },
          { pos: 3, team: "DEGENERACIÓN DEL 96", pj: 8, pg: 6, pe: 0, pp: 2, gf: 34, gc: 16, dg: 18, pts: 18 },
          { pos: 4, team: "ADE 71", pj: 7, pg: 5, pe: 0, pp: 2, gf: 26, gc: 17, dg: 9, pts: 15 },
          { pos: 5, team: "RED BULLS", pj: 7, pg: 3, pe: 0, pp: 4, gf: 23, gc: 22, dg: 1, pts: 9 },
          { pos: 6, team: "ESPAÑA", pj: 7, pg: 3, pe: 0, pp: 4, gf: 16, gc: 19, dg: -3, pts: 9 },
          {
            pos: 7, team: "AMERICAN PIE", pj: 7, pg: 3, pe: 1, pp: 3, gf: 20, gc: 18, dg: 2, pts: 6,
            note: "Sanción oficial (J6): no presentado ante Degeneración del 96 (0-6 y -4 puntos en la clasificación)."
          },
          { pos: 8, team: "NERI", pj: 8, pg: 1, pe: 1, pp: 6, gf: 13, gc: 33, dg: -20, pts: 4 },
          { pos: 9, team: "SPARTAK 94", pj: 7, pg: 1, pe: 1, pp: 5, gf: 14, gc: 38, dg: -24, pts: 4 },
          { pos: 10, team: "ESCOTO FC", pj: 8, pg: 0, pe: 0, pp: 8, gf: 14, gc: 39, dg: -25, pts: 0 }
        ],
        lastResults: [
          { home: "SQUADRA AZZURRA", away: "ADE 71", homeScore: 5, awayScore: 2 },
          { home: "AMERICAN PIE", away: "SPARTAK 94", status: "APLAZADO" },
          { home: "ESPAÑA", away: "ESCOTO FC", homeScore: 2, awayScore: 0 },
          { home: "NERI", away: "DEGENERACIÓN DEL 96", homeScore: 3, awayScore: 2 },
          { home: "RAPID", away: "RED BULLS", status: "APLAZADO" }
        ],
        nextMatches: [
          { home: "ADE 71", away: "DEGENERACIÓN DEL 96", date: "Lunes 18 ene", time: "20:00" },
          { home: "SPARTAK 94", away: "ESPAÑA", date: "Jueves 21 ene", time: "20:00" },
          { home: "RED BULLS", away: "AMERICAN PIE", date: "Viernes 22 ene", time: "19:15" },
          { home: "SQUADRA AZZURRA", away: "RAPID", date: "Sábado 23 ene", time: "11:25" },
          { home: "ESCOTO FC", away: "NERI", date: "Sábado 23 ene", time: "13:55" }
        ],
        roundsHistory: [
          {
            round: 7, label: "Jornada 7",
            mvp: {
              player: "FERNANDO MUÑOZ GARCÍA, FERNANDO MUÑOZ PERALES, JOSÉ LAFUENTE ORTIZ e IGNACIO MONTERO LAVÍN",
              team: "CAMPASACYR · LA CANASTA MECÁNICA"
            },
            results: [
              { home: "SPARTAK 94", away: "RAPID", homeScore: 2, awayScore: 4 },
              { home: "ADE 71", away: "NERI", homeScore: 4, awayScore: 2 },
              { home: "ESCOTO FC", away: "AMERICAN PIE", homeScore: 3, awayScore: 8 },
              { home: "DEGENERACIÓN DEL 96", away: "ESPAÑA", homeScore: 4, awayScore: 3 },
              { home: "RED BULLS", away: "SQUADRA AZZURRA", homeScore: 2, awayScore: 6 }
            ]
          },
          {
            round: 6, label: "Jornada 6", mvp: { player: "LUIS ORTEGA GORDILLO", team: "INGLORIUS" },
            results: [
              { home: "RED BULLS", away: "ADE 71", homeScore: 1, awayScore: 5 },
              { home: "SQUADRA AZZURRA", away: "SPARTAK 94", homeScore: 7, awayScore: 1 },
              { home: "RAPID", away: "ESCOTO FC", homeScore: 3, awayScore: 1 },
              { home: "AMERICAN PIE", away: "DEGENERACIÓN DEL 96", homeScore: 0, awayScore: 6, note: "No presentado AMERICAN PIE (-4 pts)" },
              { home: "ESPAÑA", away: "NERI", homeScore: 3, awayScore: 1 }
            ]
          },
          {
            round: 5, label: "Jornada 5", mvp: { player: "ALEJANDRO PRIETO CEPEDA", team: "INTER MITENTE" },
            results: [
              { home: "NERI", away: "AMERICAN PIE", homeScore: 0, awayScore: 4 },
              { home: "DEGENERACIÓN DEL 96", away: "RAPID", homeScore: 0, awayScore: 3 },
              { home: "ESCOTO FC", away: "SQUADRA AZZURRA", homeScore: 4, awayScore: 8 },
              { home: "SPARTAK 94", away: "RED BULLS", homeScore: 1, awayScore: 8 },
              { home: "ADE 71", away: "ESPAÑA", status: "APLAZADO", note: "Mar 12 ene, 20:45" }
            ]
          },
          {
            round: 4, label: "Jornada 4", mvp: { player: "ÍÑIGO FUERTES SIERRA", team: "RED BULLS" },
            results: [
              { home: "SPARTAK 94", away: "ADE 71", homeScore: 1, awayScore: 6 },
              { home: "SQUADRA AZZURRA", away: "DEGENERACIÓN DEL 96", homeScore: 2, awayScore: 4 },
              { home: "RAPID", away: "NERI", homeScore: 3, awayScore: 1 },
              { home: "AMERICAN PIE", away: "ESPAÑA", homeScore: 4, awayScore: 0 },
              { home: "RED BULLS", away: "ESCOTO FC", homeScore: 4, awayScore: 1 }
            ]
          },
          {
            round: 3, label: "Jornada 3", mvp: { player: "JAVIER OTAMENDI RODRÍGUEZ", team: "HURACÁN 90 ARTIC" },
            results: [
              { home: "NERI", away: "SQUADRA AZZURRA", homeScore: 1, awayScore: 10 },
              { home: "DEGENERACIÓN DEL 96", away: "RED BULLS", homeScore: 2, awayScore: 1 },
              { home: "ESPAÑA", away: "RAPID", homeScore: 0, awayScore: 2 },
              { home: "ESCOTO FC", away: "SPARTAK 94", status: "APLAZADO", note: "Programado lun 23 nov" },
              { home: "ADE 71", away: "AMERICAN PIE", homeScore: 3, awayScore: 1 }
            ]
          },
          {
            round: 2, label: "Jornada 2", mvp: { player: "ANTONIO GARCÍA MORALES", team: "ZENIT DE SP" },
            results: [
              { home: "RED BULLS", away: "NERI", homeScore: 4, awayScore: 2 },
              { home: "SQUADRA AZZURRA", away: "ESPAÑA", homeScore: 5, awayScore: 3 },
              { home: "RAPID", away: "AMERICAN PIE", homeScore: 1, awayScore: 1 },
              { home: "SPARTAK 94", away: "DEGENERACIÓN DEL 96", homeScore: 2, awayScore: 10 },
              { home: "ESCOTO FC", away: "ADE 71", homeScore: 3, awayScore: 4 }
            ]
          },
          {
            round: 1, label: "Jornada 1", mvp: { player: "PABLO URBINA CASCO", team: "ESPAÑA" },
            results: [
              { home: "DEGENERACIÓN DEL 96", away: "ESCOTO FC", homeScore: 6, awayScore: 2 },
              { home: "ADE 71", away: "RAPID", homeScore: 2, awayScore: 4 },
              { home: "ESPAÑA", away: "RED BULLS", homeScore: 5, awayScore: 3 },
              { home: "NERI", away: "SPARTAK 94", homeScore: 3, awayScore: 3 },
              { home: "AMERICAN PIE", away: "SQUADRA AZZURRA", homeScore: 2, awayScore: 5 }
            ]
          }
        ]
      }
    }
  },

  /* ------------------------------------------------------------------------
     SISTEMA DE COMPETICIÓN 2026-27 (PDF oficial del 22/09/2026)
     ------------------------------------------------------------------------ */
  competitionSystem: [
    {
      id: "supercopa",
      title: "1. Supercopa",
      badge: "30 de septiembre",
      accent: "is-gold",
      summary: "Se disputa a partido único como inicio oficial de la temporada (primera edición: miércoles 30 de septiembre).",
      stages: [
        {
          tone: "is-gold",
          title: "Participantes",
          text: "Enfrentamiento 1: Campeón de la Liga de División de Honor vs Campeón de la Copa DH/1ªDIV. Enfrentamiento 2: Campeón de la Liga vs Campeón de la Copa de Segunda División."
        },
        {
          tone: "",
          title: "Si coincide campeón de Liga y Copa",
          text: "El derecho a participar en la Supercopa pasa al subcampeón de Copa."
        }
      ]
    },
    {
      id: "dh",
      title: "2. División de Honor",
      badge: "11 equipos",
      accent: "",
      summary: "Dos torneos independientes (Apertura y Clausura) a una sola vuelta, todos contra todos.",
      stages: [
        {
          tone: "is-gold",
          title: "Campeón y subcampeón",
          text: "Si ganan Apertura y Clausura equipos distintos, final a partido único. Si un equipo gana ambos y repite el mismo 2º, se proclaman campeón y subcampeón directamente. Si repite campeón pero distinto 2º, los segundos juegan partido por el subcampeonato."
        },
        {
          tone: "is-danger",
          title: "Descensos (1 sola plaza)",
          text: "Al haber 11 equipos solo desciende uno a Primera División. Si el último de Apertura y Clausura es distinto, disputan promoción de permanencia (el perdedor desciende). Si repite el mismo equipo, desciende directamente."
        },
        {
          tone: "",
          title: "Competición de Copa",
          text: "Exclusiva entre los equipos de División de Honor. Están exentos de 1ª ronda el campeón y subcampeón de DH (si un mismo equipo gana ambos torneos, solo él). El resto de plazas exentas se sortean."
        }
      ]
    },
    {
      id: "primera",
      title: "3. Primera División",
      badge: "12 equipos",
      accent: "",
      summary: "Dos torneos independientes (Apertura y Clausura) a una sola vuelta, todos contra todos.",
      stages: [
        {
          tone: "is-promo",
          title: "Campeón y ascensos (2 plazas)",
          text: "Mismas reglas de final/coincidencia que DH para decidir campeón y subcampeón. Ambos logran el ascenso directo a División de Honor."
        },
        {
          tone: "is-danger",
          title: "Permanencia y descensos (2 plazas)",
          text: "Semifinales: Último Apertura vs Último Clausura (el perdedor desciende directo) y Penúltimo Apertura vs Penúltimo Clausura (el ganador logra la permanencia). Final: ganador del cruce de últimos vs perdedor del cruce de penúltimos (el perdedor desciende)."
        },
        {
          tone: "is-danger",
          title: "Peculiaridades en descensos",
          text: "Si repite último clasificado, desciende directo. Si repite penúltimo, juega la final contra el ganador del cruce de últimos. Si repiten los mismos dos equipos en los dos últimos puestos en ambos torneos, ambos descienden sin fase de permanencia."
        },
        {
          tone: "",
          title: "Competición de Copa",
          text: "Exclusiva entre equipos de Primera División. Quedan exentos de 1ª ronda el campeón y subcampeón de Primera (solo el campeón si gana ambos torneos). Resto de exenciones por sorteo."
        }
      ]
    },
    {
      id: "segunda",
      title: "4. Segunda División",
      badge: "29 equipos · 2 fases",
      accent: "is-gold",
      summary: "Se estructura en dos fases ligueras y una nueva Copa con liguilla previa + eliminatorias. (Aplazamientos: 1 por fase/torneo sin posibilidad de adelantar para evitar contar como aplazado).",
      stages: [
        {
          tone: "",
          title: "Fase 1 · 3 grupos (6 cabezas de serie)",
          text: "Los 6 primeros no ascendidos de 2025-26 son cabezas de serie (2 por grupo a sorteo puro) y el resto por sorteo puro."
        },
        {
          tone: "is-gold",
          title: "Fase 2 · Serie Oro",
          text: "1º a 3º de cada grupo + el mejor 4º. Al finalizar: los 2 primeros ascienden a Primera División y los 3 últimos descienden a Serie Plata."
        },
        {
          tone: "is-silver",
          title: "Fase 2 · Serie Plata",
          text: "Los 2 cuartos restantes + 5º y 6º de cada grupo + los 2 mejores 7º. Al finalizar: los 3 primeros ascienden a Serie Oro y los 3 últimos descienden a Serie Bronce."
        },
        {
          tone: "is-bronze",
          title: "Fase 2 · Serie Bronce",
          text: "El 7º restante + 8º, 9º y 10º de cada grupo. Al finalizar: los 3 primeros ascienden a Serie Plata."
        },
        {
          tone: "is-promo",
          title: "Nueva Copa (liguilla + eliminatorias)",
          text: "Primera fase: liguilla a una vuelta en 10 grupos de 3 equipos (sorteo puro). Segunda fase: eliminatoria directa a sorteo puro con los 10 primeros de cada grupo + los 6 mejores segundos."
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     NORMATIVA GENERAL Y REGLAS DE JUEGO 2026-27 (PDFs oficiales 22/09/2026)
     ------------------------------------------------------------------------ */
  rules: {
    general: [
      {
        id: "gen-1",
        title: "1. Comunicaciones",
        body: "El canal de comunicación del Torneo será el correo electrónico. La dirección oficial de la organización es ligaantiguosalumnos@nspilar.com. El WhatsApp no sustituye el canal oficial."
      },
      {
        id: "gen-2",
        title: "2. Seguro médico",
        body: "El Torneo carece de seguro médico para accidentes deportivos. Los jugadores, al inscribirse en el torneo, descargan de responsabilidad a la organización ante cualquier eventualidad."
      },
      {
        id: "gen-3",
        title: "3. Inscripciones antiguos alumnos",
        body: "Se podrán inscribir nuevos jugadores, siempre que sean antiguos alumnos, durante toda la competición, debiendo haberse inscrito siempre antes del inicio del partido."
      },
      {
        id: "gen-4",
        title: "4. Inscripciones “extranjeros”, asimilados e hijos de antiguos alumnos",
        body: "Sólo se podrá incluir en cada equipo cuatro (4) jugadores no pilaristas. Además, será posible inscribir dos (2) plazas adicionales para extranjeros que lleven más de diez (10) años participando en el Torneo y dos (2) plazas para hijos de antiguos alumnos que estén jugando en el mismo equipo. En total, un máximo de ocho (8), siempre que se cumplan estos requisitos. Al finalizar los Torneos Apertura en las tres divisiones ya no se podrán incluir, sustituir o fichar nuevos extranjeros."
      },
      {
        id: "gen-5",
        title: "5. Inscripciones menores de edad",
        body: "Podrán participar jugadores menores de edad siempre con autorización paterna/materna o del tutor legal. Para la temporada 2026-27, el año de nacimiento mínimo para poder jugar es el 2010. El Torneo no dispone de seguro para accidentes deportivos, por lo que será responsabilidad del tutor legal garantizar la cobertura médica y condiciones físicas del menor."
      },
      {
        id: "gen-6",
        title: "6. Cambios de jugadores entre equipos del Torneo",
        body: "Podrán admitirse cambios de jugadores entre equipos del torneo hasta el 31 de enero. Cada jugador podrá optar a un cambio de equipo por temporada."
      },
      {
        id: "gen-7",
        title: "7. Aplazados",
        body: "Se podrá solicitar el aplazamiento de un partido por fase / torneo, no siendo acumulativos (no se pueden pedir dos en el Torneo Clausura si no se pidió en el de Apertura). Se elimina la posibilidad de mover el partido a una fecha antes de la siguiente jornada para que no cuente como aplazado."
      },
      {
        id: "gen-8",
        title: "8. Alineación indebida",
        body: "Sin ánimo de engañar: pérdida del partido por (0-2) en caso de empate o victoria del infractor. Con ánimo de engañar: expulsión automática del torneo del equipo infractor."
      },
      {
        id: "gen-9",
        title: "9. Tiempo de cortesía para el inicio de los partidos (10')",
        body: "Pasados diez minutos (10’) de la hora fijada en el calendario para el inicio del partido, se suspenderá el mismo en el caso de que un equipo no presente un mínimo de cuatro (4) jugadores."
      },
      {
        id: "gen-10",
        title: "10. No presentaciones",
        body: "Debe notificarse con al menos 12 horas de antelación (avisar con menos de 12 h equivale a no avisar). 1ª sin avisar: 0-6 y -3 puntos. 1ª avisando: 0-6 sin resta de puntos. 2ª sin avisar: 0-6 y expulsión. 2ª avisando: 0-6 y -4 puntos. 3ª no presentación: 0-6 y expulsión del Torneo."
      },
      {
        id: "gen-11",
        title: "11. Público",
        body: "Cada equipo será responsable del comportamiento de las personas, mayores o menores de edad, que lo acompañen como público, asumiendo las sanciones que pudieran derivarse en caso de conflicto."
      }
    ],

    game: [
      {
        id: "reg-intro",
        title: "Marco reglamentario (RFFM y Comité)",
        body: "Las reglas de juego son esencialmente las del Reglamento del Comité de Fútbol Sala de la Real Federación de Fútbol de Madrid (RFFM). Cualquier duda en las reglas, reglamento o sanciones será resuelta por el Comité de Competición del torneo."
      },
      {
        id: "reg-1-2",
        title: "1–2. Córner, saque de banda y distancia (5 m)",
        body: "Córner y saque de banda se realizan con el pie a balón parado (ejecución defectuosa implica cambio de equipo ejecutante). El contrario debe colocarse a cinco (5) metros; si entorpece exageradamente y el balón impacta en él, tarjeta amarilla. Pedir distancia detiene la acción."
      },
      {
        id: "reg-3-4",
        title: "3–4. Saque de puerta y lanzamiento tras parada",
        body: "El saque de puerta se realiza siempre con las manos y no puede superar el medio campo sin botar o ser tocado antes (sanción: banda desde medio campo). Tras parada y con la mano, tampoco puede superar el medio campo sin botar o tocar en un jugador. Sí puede marcar gol desde su área con cualquier otra parte del cuerpo salvo los brazos, siempre que el balón bote previamente."
      },
      {
        id: "reg-5-6",
        title: "5–6. Toques del portero y cesión",
        body: "El portero solo puede tocar el balón en su campo una vez por jugada si no lo toca un oponente (sin limitación en campo contrario; el saque cuenta como un toque). Si toca en campo contrario no puede volver a tocar en el suyo hasta que toque un rival. No puede agarrarla con las manos tras pase con el pie de un compañero salvo desvío involuntario (sí con otra parte del cuerpo distinta a manos/brazos); infracción: banda desde el punto más cercano."
      },
      {
        id: "reg-7",
        title: "7. Faltas sin barrera, penalti y doblepenalti",
        body: "Los jugadores deben colocarse a 5 metros del balón y en línea con él. Si hay gol y se incumple la distancia, el gol vale. Si no hay gol y se incumple, se repite y tarjeta amarilla al infractor."
      },
      {
        id: "reg-8-9",
        title: "8–9. Regla de los 4 segundos",
        body: "El portero dispone de 4 segundos para el saque de meta y tras parada o pase de compañero para salir de su área (sin límite fuera de ella); infracción: saque de banda desde el punto más cercano. También 4 segundos para saque de banda, córner o falta (superado el tiempo, posesión rival; en córner, saque de puerta)."
      },
      {
        id: "reg-10-11",
        title: "10–11. Sacar antes del pitido y colocación en banda",
        body: "Si se solicita distancia y se saca antes del pitido del árbitro: tarjeta amarilla al infractor. El saque de banda se realiza con el balón parado sobre la línea, pudiendo estar los pies dentro del campo."
      },
      {
        id: "reg-12-13",
        title: "12–13. Cambios y tiempo muerto",
        body: "Los cambios se piden al árbitro y solo se conceden con posesión o juego detenido sin perjudicar al poseedor; siempre por la zona de cambios y tras salir el compañero. Cada equipo tiene un (1) tiempo muerto por encuentro (solo con posesión)."
      },
      {
        id: "reg-14-15",
        title: "14–15. Faltas acumulativas y faltas dentro del área",
        body: "Solo son faltas acumulativas aquellas realizadas con el balón en juego. Todas las faltas son directas; las de dentro del área no consideradas penalti (juego peligroso) se ejecutan sobre la línea de 6 metros en el punto más cercano."
      },
      {
        id: "reg-16-17",
        title: "16–17. Tarjetas rojas y agresiones",
        body: "No aplica la roja directa por falta del último jugador ni salida en falta voluntaria del portero. Serán tarjeta roja las agresiones, los insultos graves y/o el menosprecio al árbitro."
      },
      {
        id: "reg-18-19",
        title: "18–19. Saque de centro y final del partido",
        body: "La orientación del saque de medio campo es libre y vale gol directo. Los partidos terminan cuando pite el árbitro, pudiendo haber descuento (balón lejos, lesión, altercados…)."
      },
      {
        id: "reg-20-21",
        title: "20–21. Duración de los partidos y figura arbitral",
        body: "Duración oficial: dos partes de veinticinco (25) minutos en División de Honor y dos partes de veinte (20) minutos en Primera División. El árbitro es el juez único durante el partido, siendo sus decisiones aceptadas y asumidas por todos."
      }
    ]
  }
};
