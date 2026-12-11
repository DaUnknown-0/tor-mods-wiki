/* ============================================================================
 * TOR Mods Wiki — content data (bilingual EN/DE)
 * Each entry: { id, title:{en,de}, summary:{en,de}, body:{en,de}, badges:[{en,de}] }
 * ==========================================================================*/

const UI = {
  en: {
    langName: "English",
    nav_home: "Home",
    nav_chance: "Chance Modifier",
    nav_useful: "Forgotten Fixes",
    nav_hosttools: "Host Tools",
    nav_unknowns: "Unknown's Collection",
    nav_nightfall: "Nightfall",
    nav_atlas: "Atlas",
    nav_halloween: "Halloween",
    nav_smokescreen: "Smokescreen",
    search_placeholder: "Search features…",
    search_none: "No entries match your search.",
    on_this_page: "On this page",
    expand_all: "Expand all",
    collapse_all: "Collapse all",
    version: "Version",
    all_clients: "All clients",
    host_auth: "Host-authoritative",
    repo: "Source on GitHub",
    download: "Download latest",
    back_top: "Back to top",
    home_hero_kicker: "Companion mods for The Other Roles",
    home_hero_title: "Eight mods. One wiki.",
    home_hero_sub: "Randomized chaos, a pile of quality-of-life fixes, brand-new custom roles, a first-person view, new maps and stream protection for The Other Roles 4.8.0. Click any feature to read what it does.",
    home_explore: "Explore the mods",
    home_combined: "Combined feature highlights",
    open_mod: "Open wiki page",
    footer_note: "Not affiliated with Among Us or Innersloth LLC. A derivative work of The Other Roles, licensed under GPL-3.0.",
    disclaimer: "This mod is not affiliated with Among Us or Innersloth LLC, and the content contained therein is not endorsed or otherwise sponsored by Innersloth LLC. Portions of the materials contained herein are property of Innersloth LLC. © Innersloth LLC.",
    install_title: "Download & install",
    deps_title: "Requirements",
    toc_intro: "Jump to a section, or use the search box to filter every feature on the page.",
  },
  de: {
    langName: "Deutsch",
    nav_home: "Start",
    nav_chance: "Chance Modifier",
    nav_useful: "Forgotten Fixes",
    nav_hosttools: "Host Tools",
    nav_unknowns: "Unknown's Collection",
    nav_nightfall: "Nightfall",
    nav_atlas: "Atlas",
    nav_halloween: "Halloween",
    nav_smokescreen: "Smokescreen",
    search_placeholder: "Features durchsuchen…",
    search_none: "Keine Einträge passen zu deiner Suche.",
    on_this_page: "Auf dieser Seite",
    expand_all: "Alle aufklappen",
    collapse_all: "Alle zuklappen",
    version: "Version",
    all_clients: "Alle Clients",
    host_auth: "Host-autoritativ",
    repo: "Quellcode auf GitHub",
    download: "Neueste Version laden",
    back_top: "Nach oben",
    home_hero_kicker: "Begleit-Mods für The Other Roles",
    home_hero_title: "Acht Mods. Ein Wiki.",
    home_hero_sub: "Zufalls-Chaos, ein Haufen Komfort-Fixes, brandneue eigene Rollen, eine Ich-Perspektive, neue Karten und ein Stream-Schutz für The Other Roles 4.8.0. Klick auf ein Feature, um zu lesen, was es macht.",
    home_explore: "Mods erkunden",
    home_combined: "Kombinierte Feature-Highlights",
    open_mod: "Wiki-Seite öffnen",
    footer_note: "Nicht mit Among Us oder Innersloth LLC verbunden. Eine abgeleitete Arbeit von The Other Roles, lizenziert unter GPL-3.0.",
    disclaimer: "Dieser Mod ist nicht mit Among Us oder Innersloth LLC verbunden, und die enthaltenen Inhalte werden von Innersloth LLC weder unterstützt noch gesponsert. Teile der hierin enthaltenen Materialien sind Eigentum von Innersloth LLC. © Innersloth LLC.",
    install_title: "Download & Installation",
    deps_title: "Voraussetzungen",
    toc_intro: "Springe zu einem Abschnitt oder filtere mit der Suche alle Features der Seite.",
  }
};

/* ----- shared helpers for table rendering inside body html ----- */
function tbl(headers, rows) {
  const h = headers.map(c => `<th>${c}</th>`).join("");
  const r = rows.map(row => "<tr>" + row.map(c => `<td>${c}</td>`).join("") + "</tr>").join("");
  return `<div class="table-wrap"><table><thead><tr>${h}</tr></thead><tbody>${r}</tbody></table></div>`;
}

/* ----------------------------------------------------------------------------
 * Shield matrix — one data set, rendered per language.
 * Cell codes: b = the shield holds, p = the attack goes through,
 *             o = depends on an option, n = not applicable.
 * Row order inside a group is the order the wiki shows; the column order is
 * SHIELD_HEADS and must match the seven characters of every `v` string.
 * -------------------------------------------------------------------------- */
const SHIELD_HEADS = {
  en: ["Medic", "Time Master", "Armored", "Mini", "First kill", "Newcomer", "Spawn zone"],
  de: ["Medic", "Time Master", "Armored", "Mini", "Erstopfer", "Neuling", "Spawnschutz"]
};

const SHIELD_CELL = {
  b: `<span style="color:var(--task-green);font-weight:700" title="blocked">✓</span>`,
  p: `<span style="color:var(--crew-red);font-weight:700" title="goes through">✗</span>`,
  o: `<span style="color:var(--chance);font-weight:700" title="option">~</span>`,
  n: `<span style="color:var(--faint)">·</span>`
};

function shieldTbl(lang, rows) {
  const head = [lang === "de" ? "Interaktion" : "Interaction"].concat(SHIELD_HEADS[lang]);
  const body = rows.map(r => [`${r[lang]} <span style="color:var(--faint);font-size:.85em">${r.mod}</span>`]
    .concat(r.v.split("").map(c => SHIELD_CELL[c] || SHIELD_CELL.n)));
  return tbl(head, body);
}

const SHIELD_LEGEND = {
  en: `<p><span style="color:var(--task-green);font-weight:700">✓</span> the shield holds &nbsp; <span style="color:var(--crew-red);font-weight:700">✗</span> the attack goes through &nbsp; <span style="color:var(--chance);font-weight:700">~</span> depends on an option &nbsp; <span style="color:var(--faint)">·</span> not applicable</p>`,
  de: `<p><span style="color:var(--task-green);font-weight:700">✓</span> das Schild hält &nbsp; <span style="color:var(--crew-red);font-weight:700">✗</span> der Angriff geht durch &nbsp; <span style="color:var(--chance);font-weight:700">~</span> hängt an einer Option &nbsp; <span style="color:var(--faint)">·</span> nicht anwendbar</p>`
};

/* Group 1 — everything that goes through TOR's kill funnel (Helpers.checkMuderAttempt),
   where all seven shields apply at once. */
const SHIELD_FUNNEL = [
  { en: "Impostor kill button", de: "Impostor-Kill-Knopf", mod: "TOR", v: "bbbbbbb" },
  { en: "Sheriff shot", de: "Sheriff-Schuss", mod: "TOR", v: "bbbbbbb" },
  { en: "Jackal kill", de: "Jackal-Kill", mod: "TOR", v: "bbbbbbb" },
  { en: "Sidekick kill", de: "Sidekick-Kill", mod: "TOR", v: "bbbbbbb" },
  { en: "Vampire bite", de: "Vampire-Biss", mod: "TOR", v: "bbbbbbb" },
  { en: "Warlock curse kill", de: "Warlock-Fluch-Kill", mod: "TOR", v: "bbbbbbb" },
  { en: "Witch spell (cast and resolution)", de: "Witch-Zauber (Wurf und Auflösung)", mod: "TOR", v: "bbbbbbb" },
  { en: "Ninja marked kill", de: "Ninja-Markierungskill", mod: "TOR", v: "bbbbbbb" },
  { en: "Thief kill", de: "Thief-Kill", mod: "TOR", v: "bbbbbbb" },
  { en: "Bomber explosion", de: "Bomber-Explosion", mod: "TOR", v: "bbbbbbb" },
  { en: "Pelican swallow", de: "Pelican verschluckt", mod: "UC", v: "bbbbbbb" },
  { en: "Hunter shot", de: "Hunter-Schuss", mod: "UC", v: "bbbbbbb" },
  { en: "Copycat with a copied ability", de: "Copycat mit kopierter Fähigkeit", mod: "UC", v: "bbbbbbb" },
  { en: "Stalker strike (after 100%)", de: "Stalker-Schlag (nach 100%)", mod: "UC", v: "bbbbbbb" },
  { en: "Revenger kill after a partner's death", de: "Revenger-Kill nach Partnertod", mod: "FF", v: "bbbbbbb" },
  { en: "Sidekick kills the Jackal", de: "Sidekick tötet den Jackal", mod: "FF", v: "bbbbbbb" }
];

/* Group 2 — deaths with their own path; the funnel and therefore most shields never see them. */
const SHIELD_BYPASS = [
  { en: "Guesser shot in a meeting", de: "Guesser-Schuss im Meeting", mod: "TOR", v: "ooppppp" },
  { en: "Arsonist ignites", de: "Arsonist zündet", mod: "TOR", v: "ppppppp" },
  { en: "Lover cascade", de: "Lover-Kaskade", mod: "TOR", v: "ppppppp" },
  { en: "Lawyer or Pursuer dies with the client", de: "Lawyer oder Pursuer stirbt mit dem Klienten", mod: "TOR", v: "ppppppp" },
  { en: "Ejection by vote", de: "Rauswurf per Abstimmung", mod: "Vanilla", v: "ppppppp" },
  { en: "Tesla discharge", de: "Tesla-Entladung", mod: "UC", v: "ppppppp" },
  { en: "Saboteur task trap", de: "Saboteur-Taskfalle", mod: "UC", v: "ppppppp" },
  { en: "Poison death of the reporter", de: "Poisoner-Gifttod des Melders", mod: "UC", v: "ppppppp" },
  { en: "Maniac bomb (the blast)", de: "Maniac-Bombe (Explosion)", mod: "UC", v: "oopbbbb" },
  { en: "Thralls die with the Necromancer", de: "Thralls sterben mit dem Necromancer", mod: "UC", v: "ppppppp" }
];

/* Group 3 — abilities that target a player without killing. Since 2026-08-18 they announce
   themselves as peaceful, so both Forgotten Fixes shields let them through. */
const SHIELD_PEACEFUL = [
  { en: "Medic places a shield", de: "Medic schildet jemanden", mod: "TOR", v: "nnnnnpp" },
  { en: "Shifter swaps roles", de: "Shifter tauscht die Rolle", mod: "TOR", v: "nnnnnpp" },
  { en: "Morphling takes a sample", de: "Morphling nimmt eine Probe", mod: "TOR", v: "nnnnnpp" },
  { en: "Tracker attaches", de: "Tracker heftet sich an", mod: "TOR", v: "nnnnnpp" },
  { en: "Deputy handcuffs", de: "Deputy legt Handschellen an", mod: "TOR", v: "nnnnnpp" },
  { en: "Eraser erases a role", de: "Eraser löscht eine Rolle", mod: "TOR", v: "nnnbnpp" },
  { en: "Arsonist douses", de: "Arsonist begießt", mod: "TOR", v: "nnnbnpp" },
  { en: "Pursuer hands out a blank", de: "Pursuer gibt eine Platzpatrone", mod: "TOR", v: "nnnnnpp" },
  { en: "Silencer marks a target", de: "Silencer schaltet stumm", mod: "UC", v: "nnnnnpp" },
  { en: "Maniac plants or passes the bomb", de: "Maniac pflanzt oder übergibt die Bombe", mod: "UC", v: "nnnbnbb" }
];

/* ============================================================================
 * CHANCE MODIFIER
 * ==========================================================================*/
const CHANCE = {
  key: "chance",
  name: "Chance Modifier",
  fullName: { en: "TOR — Unknown Chaos (Chance Modifier)", de: "TOR — Unknown Chaos (Chance Modifier)" },
  version: "1.3.1",
  allClients: true,
  repo: "https://github.com/DaUnknown-0/TOR-Chance",
  download: "https://github.com/DaUnknown-0/TOR-Chance/releases/latest",
  tagline: {
    en: "Affected players get randomized speed, cooldown, vision, tasks, votes — and a per-kill success chance. Everything about them is random.",
    de: "Betroffene Spieler bekommen zufällige Geschwindigkeit, Cooldown, Sicht, Aufgaben, Stimmen — und eine Kill-Erfolgschance. Alles an ihnen ist Zufall."
  },
  intro: {
    en: "ChanceMod adds two independent features, both configured under the <strong>Modifier</strong> settings tab: the <strong>Chance modifier</strong> (random stats for marked players) and <strong>Chaos Mode</strong> (roles re-rolled after every meeting).",
    de: "ChanceMod fügt zwei unabhängige Features hinzu, beide im <strong>Modifier</strong>-Tab konfigurierbar: den <strong>Chance-Modifier</strong> (zufällige Stats für markierte Spieler) und den <strong>Chaos Mode</strong> (Rollen werden nach jedem Meeting neu ausgelost)."
  },
  install: {
    en: "<ol><li>Install <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> into your Among Us BepInEx setup.</li><li>Download the latest <code>TOR-ChanceModifier.dll</code> from the releases page.</li><li>Copy it into <code>&lt;Among Us&gt;/BepInEx/plugins/</code>.</li><li>Start the game — the host enables it under the <strong>Modifier</strong> tab (look for <code>Chance</code>).</li></ol><p>After the first install, the in-game auto-updater checks GitHub on the main menu and offers an update button — manual downloads are only needed for the initial setup.</p>",
    de: "<ol><li>Installiere <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> in dein Among-Us-BepInEx-Setup.</li><li>Lade die neueste <code>TOR-ChanceModifier.dll</code> von der Releases-Seite.</li><li>Kopiere sie nach <code>&lt;Among Us&gt;/BepInEx/plugins/</code>.</li><li>Starte das Spiel — der Host aktiviert sie im <strong>Modifier</strong>-Tab (suche nach <code>Chance</code>).</li></ol><p>Nach der ersten Installation prüft der In-Game-Auto-Updater GitHub im Hauptmenü und bietet einen Update-Button an — manuelle Downloads sind nur für die Erstinstallation nötig.</p>"
  },
  deps: {
    en: "<ul><li><strong>The Other Roles 4.8.0</strong> (hard dependency)</li></ul>",
    de: "<ul><li><strong>The Other Roles 4.8.0</strong> (harte Abhängigkeit)</li></ul>"
  },
  sections: [
    {
      id: "chance-modifier",
      title: { en: "The Chance modifier", de: "Der Chance-Modifier" },
      intro: {
        en: "A modifier assigned to random players at role-assignment time. Each carrier gets their own randomized set of stats.",
        de: "Ein Modifier, der bei der Rollenzuweisung an zufällige Spieler vergeben wird. Jeder Träger erhält einen eigenen zufälligen Satz von Stats."
      },
      entries: [
        {
          id: "assignment",
          title: { en: "Assignment", de: "Zuweisung" },
          summary: {
            en: "Given to random players at role assignment — quantity and chance are configurable.",
            de: "Wird bei der Rollenzuweisung an zufällige Spieler vergeben — Anzahl und Wahrscheinlichkeit konfigurierbar."
          },
          body: {
            en: "<p>The modifier is handed out during role assignment to a configurable number of random players, each with a configurable chance. A carrier can be active from the start of the game, or only after a configured delay.</p>",
            de: "<p>Der Modifier wird während der Rollenzuweisung an eine konfigurierbare Anzahl zufälliger Spieler vergeben, jeweils mit einer konfigurierbaren Wahrscheinlichkeit. Ein Träger kann ab Spielstart aktiv sein oder erst nach einer konfigurierten Verzögerung.</p>"
          }
        },
        {
          id: "activation-delay",
          title: { en: "Activation delay", de: "Aktivierungs-Verzögerung" },
          summary: {
            en: "Effects can kick in immediately, or after N meetings / N seconds.",
            de: "Effekte können sofort wirken oder erst nach N Meetings / N Sekunden."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Activation Delay Mode", "Immediate / Delayed", "<em>Immediate</em>: works from game start. <em>Delayed</em>: only after X meetings or X seconds."],
              ["Activation Delay Unit", "Meetings / Seconds", "Which unit the delay is measured in."],
              ["Activate After Meetings", "0–10", "Meetings until activation."],
              ["Activate After Seconds", "0–600", "Seconds until activation."]
            ]) + "<p class='note'>Task reduction is only available with <strong>Immediate</strong>, since tasks are assigned at game start.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Activation Delay Mode", "Immediate / Delayed", "<em>Immediate</em>: wirkt ab Spielstart. <em>Delayed</em>: erst nach X Meetings oder X Sekunden."],
              ["Activation Delay Unit", "Meetings / Seconds", "Gibt an, in welcher Einheit die Verzögerung gemessen wird."],
              ["Activate After Meetings", "0–10", "Meetings bis zur Aktivierung."],
              ["Activate After Seconds", "0–600", "Sekunden bis zur Aktivierung."]
            ]) + "<p class='note'>Task-Reduzierung ist nur bei <strong>Immediate</strong> verfügbar, da Tasks bei Spielstart zugewiesen werden.</p>"
          }
        },
        {
          id: "toggles",
          title: { en: "Per-effect toggles", de: "Per-Effekt-Toggles" },
          summary: {
            en: "Every effect has its own enable switch. Default: off → that stat stays vanilla.",
            de: "Jeder Effekt hat einen eigenen Enable-Toggle. Standard: aus → der Stat bleibt vanilla."
          },
          body: {
            en: "<p>Each randomization can be turned on independently. Anything left off behaves exactly like vanilla TOR.</p>" + tbl(["Toggle", "Affected options"], [
              ["Enable Speed Randomization", "Min/Max Speed"],
              ["Enable Kill Cooldown Randomization", "Min/Max Kill Cooldown"],
              ["Enable Task Reduction", "Min/Max Tasks (Immediate only)"],
              ["Enable Kill Success Chance", "Kill Success Chance %"],
              ["Enable Auto-Report", "Auto-Report Chance % (per second)"],
              ["Enable Vision Randomization", "Min/Max Vision"],
              ["Enable Vent Access", "Vent Access Chance %"],
              ["Enable Vote Multiplier", "Min/Max Vote Multiplier"],
              ["Enable Kill Distance", "Min/Max Kill Distance"],
              ["Enable Sabotage Cooldown", "Min/Max Sabotage Cooldown (impostors)"]
            ]),
            de: "<p>Jede Randomisierung lässt sich einzeln aktivieren. Was aus bleibt, verhält sich exakt wie Vanilla-TOR.</p>" + tbl(["Toggle", "Betroffene Optionen"], [
              ["Enable Speed Randomization", "Min/Max Speed"],
              ["Enable Kill Cooldown Randomization", "Min/Max Kill Cooldown"],
              ["Enable Task Reduction", "Min/Max Tasks (nur Immediate)"],
              ["Enable Kill Success Chance", "Kill Success Chance %"],
              ["Enable Auto-Report", "Auto-Report Chance % (pro Sekunde)"],
              ["Enable Vision Randomization", "Min/Max Vision"],
              ["Enable Vent Access", "Vent Access Chance %"],
              ["Enable Vote Multiplier", "Min/Max Vote Multiplier"],
              ["Enable Kill Distance", "Min/Max Kill Distance"],
              ["Enable Sabotage Cooldown", "Min/Max Sabotage Cooldown (Impostoren)"]
            ])
          }
        },
        {
          id: "effects",
          title: { en: "Effects in detail", de: "Effekte im Detail" },
          summary: {
            en: "Speed, cooldown, tasks, kill success, auto-report, vision, vents, votes, kill distance, sabotage CD.",
            de: "Geschwindigkeit, Cooldown, Aufgaben, Kill-Erfolg, Auto-Report, Sicht, Vents, Stimmen, Kill-Reichweite, Sabo-CD."
          },
          body: {
            en: tbl(["Effect", "Range", "Description"], [
              ["Speed", "0.25–3×", "Player movement speed."],
              ["Kill cooldown", "2.5–60 s", "Cooldown after a kill."],
              ["Tasks", "1–10", "Number of tasks (Immediate only)."],
              ["Kill success", "0–100 %", "Probability that a kill does <em>not</em> go through (a BlankKill)."],
              ["Auto-report", "0–100 %", "Each second: chance to auto-report the nearest body."],
              ["Vision", "0.25–5×", "Vision radius."],
              ["Vent access", "0–100 %", "Chance to be able to use vents, independent of role."],
              ["Vote multiplier", "0–3×", "Vote weight during voting."],
              ["Kill distance", "0.5–2.5", "Kill radius."],
              ["Sabotage CD", "0–60 s", "Sabotage cooldown (impostors only)."]
            ]) + "<p class='note'>Min/Max pairs are auto-sorted (Min ≤ Max enforced by the UI sync).</p>",
            de: tbl(["Effekt", "Bereich", "Beschreibung"], [
              ["Geschwindigkeit", "0,25–3×", "Bewegungsgeschwindigkeit des Spielers."],
              ["Kill-Cooldown", "2,5–60 s", "Abkühlzeit nach einem Kill."],
              ["Aufgaben", "1–10", "Anzahl Aufgaben (nur Immediate)."],
              ["Kill-Erfolg", "0–100 %", "Wahrscheinlichkeit, dass ein Kill <em>nicht</em> ausgeführt wird (BlankKill)."],
              ["Auto-Report", "0–100 %", "Jede Sekunde: Chance, die nächste Leiche automatisch zu melden."],
              ["Sichtweite", "0,25–5×", "Sichtradius."],
              ["Vent-Zugang", "0–100 %", "Chance auf Vent-Zugang, unabhängig von der Rolle."],
              ["Vote-Multiplikator", "0–3×", "Stimmgewicht bei der Abstimmung."],
              ["Kill-Reichweite", "0,5–2,5", "Kill-Radius."],
              ["Sabo-CD", "0–60 s", "Sabotage-Cooldown (nur Impostoren)."]
            ]) + "<p class='note'>Min/Max-Paare werden automatisch sortiert (Min ≤ Max durch UI-Sync erzwungen).</p>"
          }
        },
        {
          id: "rerandom",
          title: { en: "Re-randomization & player display", de: "Neu-Auslosung & Spieleranzeige" },
          summary: {
            en: "Speed/cooldown/vision re-roll after every meeting; tasks stay fixed. You see your own stats.",
            de: "Speed/Cooldown/Sicht werden nach jedem Meeting neu ausgelost; Tasks bleiben fix. Du siehst deine eigenen Werte."
          },
          body: {
            en: "<p>Speed, kill cooldown and vision are re-randomized after every meeting (on the exile wrap-up, the same hook Chaos Mode uses), so the exiled player is already dead when stats re-roll. Task counts stay fixed for the whole game.</p><p>Chance players see their own randomized values in the role intro. Other players just see <em>“You are CHAOS!”</em>. In-game the modifier shows up as <code>Chance</code> in the role list.</p>",
            de: "<p>Geschwindigkeit, Kill-Cooldown und Sicht werden nach jedem Meeting neu ausgelost (beim Exile-WrapUp, demselben Hook wie Chaos Mode), sodass der herausgewählte Spieler bereits tot ist, wenn neu gewürfelt wird. Die Aufgabenzahl bleibt das ganze Spiel über fix.</p><p>Chance-Spieler sehen ihre eigenen zufälligen Werte im Rollen-Intro. Andere Spieler sehen nur <em>„You are CHAOS!“</em>. Im Spiel erscheint der Modifier als <code>Chance</code> in der Rollenliste.</p>"
          }
        }
      ]
    },
    {
      id: "chaos-mode",
      title: { en: "Chaos Mode", de: "Chaos Mode" },
      intro: {
        en: "Independent of the Chance modifier. After every meeting, the roles of all living players are re-rolled.",
        de: "Unabhängig vom Chance-Modifier. Nach jedem Meeting werden die Rollen aller lebenden Spieler neu ausgelost."
      },
      entries: [
        {
          id: "chaos-options",
          title: { en: "Options", de: "Optionen" },
          summary: {
            en: "Toggle the reroll, choose the role pool, and choose who is affected.",
            de: "Reroll aktivieren, Rollen-Pool wählen und festlegen, wer betroffen ist."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Chaos Mode", "Off / On", "Re-rolls roles after every meeting."],
              ["Chaos: Role Pool", "All enabled roles / Only roles already in play", "“All”: new roles can appear. “In play”: only existing roles are re-distributed (multi-shifter)."],
              ["Chaos: Affected Players", "All players / Only Chance players", "Reroll everyone, or only carriers of the Chance modifier."],
              ["Chaos: Reroll Modifiers Too", "Off / On", "Also re-rolls modifiers (Invert, Tiebreaker, etc.) for affected players."],
              ["Chaos: Modifier Reroll Affects", "All players / Only Chance players", "Which players get their modifiers re-rolled — all or only Chance carriers."]
            ]),
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Chaos Mode", "Off / On", "Lost die Rollen nach jedem Meeting neu aus."],
              ["Chaos: Role Pool", "All enabled roles / Only roles already in play", "„All“: Neue Rollen können auftauchen. „In play“: Nur bestehende Rollen werden neu verteilt (Multi-Shifter)."],
              ["Chaos: Affected Players", "All players / Only Chance players", "Reroll für alle oder nur für Träger des Chance-Modifiers."],
              ["Chaos: Reroll Modifiers Too", "Off / On", "Würfelt auch Modifier (Invert, Tiebreaker, usw.) für betroffene Spieler neu."],
              ["Chaos: Modifier Reroll Affects", "All players / Only Chance players", "Welche Spieler ihre Modifier neu zugelost bekommen — alle oder nur Chance-Träger."]
            ])
          }
        },
        {
          id: "chaos-exclusions",
          title: { en: "Exclusions (always protected)", de: "Ausschlüsse (immer geschützt)" },
          summary: {
            en: "Some roles are never re-rolled to avoid breaking their mechanics.",
            de: "Einige Rollen werden nie neu ausgelost, um ihre Mechaniken nicht zu zerstören."
          },
          body: {
            en: "<p>These roles / players are never pulled into the reroll:</p><ul><li>Godfather, Mafioso, Janitor (the Mafia trio)</li><li>Deputy (while a Sheriff is alive and the Deputy could still promote)</li><li>Guesser (Nice / Evil)</li><li>Spy, Snitch</li></ul><p>This keeps Mafia from silently breaking, the Sheriff↔Deputy pair intact as a unit, and avoids reroll races.</p>",
            de: "<p>Diese Rollen / Spieler werden nie in den Reroll gezogen:</p><ul><li>Godfather, Mafioso, Janitor (das Mafia-Trio)</li><li>Deputy (solange ein Sheriff lebt und der Deputy noch promoten könnte)</li><li>Guesser (Nice / Evil)</li><li>Spy, Snitch</li></ul><p>So bricht die Mafia nicht still, das Sheriff↔Deputy-Paar bleibt als Einheit intakt, und Reroll-Races werden vermieden.</p>"
          }
        },
        {
          id: "chaos-endscreen",
          title: { en: "End-screen role history", de: "End-Screen-Rollenverlauf" },
          summary: {
            en: "The summary shows each player's full role path, e.g. Sheriff → Medic → Mayor.",
            de: "Die Zusammenfassung zeigt den vollen Rollenverlauf, z. B. Sheriff → Medic → Mayor."
          },
          body: {
            en: "<p>At game end, the role summary shows the complete role path: <code>Sheriff → Medic → Mayor</code>. Overly long paths are trimmed from the left to fit the screen width (<code>… → Mayor</code>).</p>",
            de: "<p>Am Spielende zeigt der Rollen-Summary den vollständigen Verlauf: <code>Sheriff → Medic → Mayor</code>. Zu lange Verläufe werden linksseitig auf die Bildschirmbreite gekürzt (<code>… → Mayor</code>).</p>"
          }
        }
      ]
    },
    {
      id: "security",
      title: { en: "Security & internals", de: "Sicherheit & Interna" },
      entries: [
        {
          id: "rpc-validation",
          title: { en: "Host-authoritative RPC validation", de: "Host-autoritative RPC-Validierung" },
          badges: [{ en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Gameplay RPCs are accepted only from the host; a modified client can't set stats or roles for others.",
            de: "Gameplay-RPCs werden nur vom Host akzeptiert; ein modifizierter Client kann keine Stats oder Rollen für andere setzen."
          },
          body: {
            en: "<p>The RPCs that re-roll stats, reassign roles, and activate the modifier (<strong>SetValues (200)</strong>, <strong>ChaosReassign (201)</strong> and <strong>Activation (250)</strong>) are accepted only when the sender is the lobby host (<code>OwnerId == HostId</code>). Non-host senders are logged and the RPC is consumed. The version handshake (RPC 251) stays open to all clients by design.</p><p>Since 1.3.1 every incoming message is also checked against its real sender, and the updater only replaces the plugin with a real plugin file and gives up after a timeout.</p>",
            de: "<p>Die RPCs, die Stats neu auslosen, Rollen neu zuweisen und den Modifier aktivieren (<strong>SetValues (200)</strong>, <strong>ChaosReassign (201)</strong> und <strong>Activation (250)</strong>) werden nur akzeptiert, wenn der Sender der Lobby-Host ist (<code>OwnerId == HostId</code>). Nicht-Host-Sender werden geloggt und der RPC verworfen. Der Version-Handshake (RPC 251) bleibt bewusst für alle Clients offen.</p><p>Seit 1.3.1 wird außerdem jede eingehende Nachricht gegen ihren echten Absender geprüft, und der Updater ersetzt das Plugin nur durch eine echte Plugin-Datei und gibt nach einer Zeitgrenze auf.</p>"
          }
        }
      ]
    }
  ]
};

/* ============================================================================
 * USEFUL TOR STUFF
 * ==========================================================================*/
const USEFUL = {
  key: "useful",
  name: "Forgotten Fixes",
  fullName: { en: "TOR - Forgotten Fixes", de: "TOR - Forgotten Fixes" },
  version: "1.7.10",
  allClients: true,
  repo: "https://github.com/DaUnknown-0/Useful-TOR-stuff",
  download: "https://github.com/DaUnknown-0/Useful-TOR-stuff/releases/latest",
  tagline: {
    en: "A bundle of quality-of-life fixes and new role options for TOR 4.8.0, plus a cross-mod Mod Manager, a 25-language localization engine, mod sync, a newcomer kill shield, a browser settings editor, per-player music, in-game feedback notes and custom pets.",
    de: "Ein Bündel aus Komfort-Fixes und neuen Rollen-Optionen für TOR 4.8.0, plus ein Mod-übergreifender Mod Manager, eine 25-Sprachen-Lokalisierung, Mod-Abgleich, ein Newcomer-Kill-Schild, ein Browser-Einstellungs-Editor, Musik pro Spieler, Feedback-Notizen im Spiel und eigene Haustiere."
  },
  intro: {
    en: "TOR - Forgotten Fixes (formerly Useful TOR Stuff) adds new options to TOR 4.8.0 and fixes bugs without touching TOR's source. It resolves TOR types via reflection, so every patch degrades to a no-op (with a log warning) rather than crashing if TOR's internals change. Most win-checks and meeting overrides are host-authoritative: they apply regardless of who has the mod. Recent releases added a localization engine for the whole mod family, a meeting map ping, mod sync in the lobby, a kill shield for session newcomers, a random Impostor count, Multi-Jester, true modifier chances, the WebConfig browser settings page and a fairness gate for hosts without the mod. Since 1.5 it also brings per-player music for the Role Draft, menus, lobby, meetings and the reactor, settings presets without a limit, role history on the end screen, built-in feedback notes, an intro film and custom pets. 1.7.7 adds a trust check for incoming network messages and works around dozens of TOR bugs found in a full code audit.",
    de: "TOR - Forgotten Fixes (früher Useful TOR Stuff) fügt TOR 4.8.0 neue Optionen hinzu und behebt Bugs ohne Änderung an TORs Quellcode. Es löst TOR-Typen per Reflection auf, sodass jeder Patch zu einem No-Op (mit Log-Warnung) degradiert, statt abzustürzen, wenn sich TORs Interna ändern. Die meisten Win-Checks und Meeting-Overrides sind host-autoritativ: sie wirken unabhängig davon, wer den Mod hat. Die letzten Releases brachten eine Lokalisierungs-Engine für die ganze Mod-Familie, einen Meeting-Map-Ping, Mod-Abgleich in der Lobby, ein Kill-Schild für Session-Neulinge, eine zufällige Impostor-Anzahl, Multi-Jester, echte Modifier-Chancen, die WebConfig-Browser-Einstellungsseite und ein Fairness-Gate für Hosts ohne den Mod. Seit 1.5 kommen Musik pro Spieler für Role Draft, Menüs, Lobby, Meetings und Reaktor, Settings-Presets ohne Limit, ein Rollenverlauf auf dem Endbildschirm, eingebaute Feedback-Notizen, ein Intro-Film und eigene Haustiere dazu. 1.7.7 bringt eine Vertrauensprüfung für eingehende Netzwerknachrichten und umgeht Dutzende TOR-Fehler aus einer vollständigen Code-Prüfung."
  },
  install: {
    en: "<ol><li>Install <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> into your Among Us BepInEx setup.</li><li>Download the latest <code>UsefulTORStuff.dll</code> from the releases page.</li><li>Copy it into <code>&lt;Among Us&gt;/BepInEx/plugins/</code>.</li><li>Start the game.</li></ol><p>An in-game auto-updater checks GitHub on the main menu and offers an update button.</p>",
    de: "<ol><li>Installiere <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> in dein Among-Us-BepInEx-Setup.</li><li>Lade die neueste <code>UsefulTORStuff.dll</code> von der Releases-Seite.</li><li>Kopiere sie nach <code>&lt;Among Us&gt;/BepInEx/plugins/</code>.</li><li>Starte das Spiel.</li></ol><p>Ein In-Game-Auto-Updater prüft GitHub im Hauptmenü und bietet einen Update-Button an.</p>"
  },
  deps: {
    en: "<ul><li><strong>The Other Roles 4.8.0</strong> (hard dependency)</li><li><strong>BepInEx IL2CPP</strong> 6.0.0-be.697</li></ul>",
    de: "<ul><li><strong>The Other Roles 4.8.0</strong> (harte Abhängigkeit)</li><li><strong>BepInEx IL2CPP</strong> 6.0.0-be.697</li></ul>"
  },
  sections: [
    {
      id: "bugfixes",
      title: { en: "Bugfixes (automatic — no option needed)", de: "Bugfixes (automatisch — keine Option nötig)" },
      intro: {
        en: "These apply on their own as soon as the mod is loaded.",
        de: "Diese greifen von selbst, sobald der Mod geladen ist."
      },
      entries: [
        {
          id: "bloody-throttle",
          title: { en: "Bloody lag throttle", de: "Bloody Lag-Drosselung" },
          summary: {
            en: "Cuts the object count (and lag) on long Bloody trails by spacing out blood drops.",
            de: "Senkt die Objektzahl (und den Lag) langer Bloody-Spuren, indem Blutstropfen weiter auseinander liegen."
          },
          body: {
            en: "<p><strong>Problem:</strong> TOR spawns a new <code>Bloodytrail</code> GameObject on every FixedUpdate (~50/s) — up to ~500 at once per bloody player.</p><p><strong>Fix:</strong> a new drop only spawns once the player has moved at least <code>MinDropDistance</code> (default 0.35 units) since the last drop. Configurable in the BepInEx config under <code>[Bloody] MinDropDistance</code> (<code>0</code> disables throttling). The per-player last-drop map is cleared each round.</p>",
            de: "<p><strong>Problem:</strong> TOR spawnt bei jedem FixedUpdate (~50/s) ein neues <code>Bloodytrail</code>-GameObject — bis zu ~500 gleichzeitig pro blutigem Spieler.</p><p><strong>Fix:</strong> Ein neuer Tropfen erscheint erst, wenn der Spieler seit dem letzten Tropfen mindestens <code>MinDropDistance</code> (Standard 0,35 Einheiten) zurückgelegt hat. Einstellbar in der BepInEx-Config unter <code>[Bloody] MinDropDistance</code> (<code>0</code> deaktiviert die Drosselung). Die Per-Spieler-Map des letzten Tropfens wird jede Runde geleert.</p>"
          }
        },
        {
          id: "bloody-killer-map",
          title: { en: "Bloody killer-map fix", de: "Bloody Killer-Map-Fix" },
          summary: {
            en: "A Bloody trail now tracks the latest victim instead of pinning to the first one.",
            de: "Eine Bloody-Spur folgt jetzt dem neuesten Opfer statt am ersten zu kleben."
          },
          body: {
            en: "<p><strong>Problem:</strong> <code>Bloody.bloodyKillerMap[killer]</code> stayed permanently pinned to the first victim — trails after the second kill had the wrong color.</p><p><strong>Fix:</strong> <code>RPCProcedure.bloody</code> is overridden so the map entry is set via indexer (overwrite) instead of <code>Add</code>.</p>",
            de: "<p><strong>Problem:</strong> <code>Bloody.bloodyKillerMap[killer]</code> blieb dauerhaft beim ersten Opfer — Blutspuren nach dem zweiten Kill hatten die falsche Farbe.</p><p><strong>Fix:</strong> <code>RPCProcedure.bloody</code> wird überschrieben, sodass der Map-Eintrag per Indexer (Überschreiben) statt per <code>Add</code> gesetzt wird.</p>"
          }
        },
        {
          id: "snitch-logic",
          title: { en: "Snitch reveal reimplementation", de: "Snitch-Reveal-Reimplementierung" },
          badges: [{ en: "All players need the mod", de: "Alle brauchen den Mod" }],
          summary: {
            en: "A client-side Snitch reveal that survives the host's room-map reset.",
            de: "Ein client-seitiger Snitch-Reveal, der den Room-Map-Reset des Hosts übersteht."
          },
          body: {
            en: "<p><strong>Problem:</strong> TOR's Snitch reveal reads <code>playerRoomMap</code>, which gets wiped on the host by a reset.</p><p><strong>Fix:</strong> a persistent own <code>roomMap</code> records every <code>ShareRoom</code> RPC. The Snitch chat, map, and HUD are reimplemented over this own map. It only takes effect when all players have Forgotten Fixes (<code>SnitchClientFixActive</code>); otherwise TOR's original behavior applies.</p>",
            de: "<p><strong>Problem:</strong> TORs Snitch-Reveal liest <code>playerRoomMap</code>, die beim Host durch einen Reset verloren geht.</p><p><strong>Fix:</strong> Eine persistente eigene <code>roomMap</code> zeichnet jeden <code>ShareRoom</code>-RPC auf. Snitch-Chat, -Karte und -HUD werden über diese eigene Map reimplementiert. Wirkt nur, wenn alle Spieler Forgotten Fixes haben (<code>SnitchClientFixActive</code>); sonst greift TORs Original.</p>"
          }
        },
        {
          id: "armored-bomber",
          title: { en: "Armored Bomber fix", de: "Armored-Bomber-Fix" },
          summary: {
            en: "An armored Bomber no longer loses his armor (and his bomb) just by planting one.",
            de: "Ein gepanzerter Bomber verliert seine Panzerung (und seine Bombe) nicht mehr allein durchs Legen."
          },
          body: {
            en: "<p><strong>Problem:</strong> planting a bomb runs a kill self-probe against the Bomber himself; with the Armored modifier, that probe consumed the armor and locked the bomb.</p><p><strong>Fix:</strong> the self-probe skips the armor, so an armored Bomber keeps both his protection and his bomb.</p>",
            de: "<p><strong>Problem:</strong> Das Legen einer Bombe führt eine Kill-Selbstprobe gegen den Bomber selbst aus; mit dem Armored-Modifier verbrauchte diese Probe die Panzerung und sperrte die Bombe.</p><p><strong>Fix:</strong> Die Selbstprobe überspringt die Panzerung, ein gepanzerter Bomber behält Schutz und Bombe.</p>"
          }
        },
        {
          id: "sound-buttons",
          title: { en: "Dead end-screen buttons after bomb sounds", de: "Tote End-Screen-Buttons nach Bomben-Sounds" },
          summary: {
            en: "Positional sound playback no longer destroys the game's own audio sources, which used to kill the Play Again / Leave buttons.",
            de: "Positionale Sound-Wiedergabe zerstört nicht mehr die spieleigenen Audio-Quellen, was vorher die Play-Again-/Leave-Buttons lahmlegte."
          },
          body: {
            en: "<p><strong>Problem:</strong> TOR's <code>playAtPosition</code> destroyed AudioSources owned by the game's SoundManager; after bomb sounds the end screen's Play Again and Leave buttons went dead.</p><p><strong>Fix:</strong> the playback no longer tears down SoundManager-owned sources.</p>",
            de: "<p><strong>Problem:</strong> TORs <code>playAtPosition</code> zerstörte AudioSources, die dem SoundManager des Spiels gehören; nach Bomben-Sounds waren die Play-Again- und Leave-Buttons des End-Screens tot.</p><p><strong>Fix:</strong> Die Wiedergabe reißt keine SoundManager-eigenen Quellen mehr ab.</p>"
          }
        },
        {
          id: "lobby-leaks",
          title: { en: "Lobby leak guard", de: "Lobby-Leak-Guard" },
          summary: {
            en: "Phantom Mini / Armored / Tiebreaker holders no longer leak from your last game into a foreign lobby.",
            de: "Phantom-Mini-/Armored-/Tiebreaker-Träger leaken nicht mehr aus deinem letzten Spiel in eine fremde Lobby."
          },
          body: {
            en: "<p><strong>Problem:</strong> per-round player lists were only cleared by TOR's round reset. Joining a different lobby without playing a round first left stale player IDs behind, so random players in the new lobby appeared as Mini, Armored or Tiebreaker holders.</p><p><strong>Fix:</strong> a lobby-leak guard additionally clears all such lists when joining a game, so state can never travel between lobbies.</p>",
            de: "<p><strong>Problem:</strong> Per-Runden-Spielerlisten wurden nur von TORs Runden-Reset geleert. Wer ohne gespielte Runde in eine andere Lobby wechselte, nahm alte PlayerIds mit, und zufällige Spieler der neuen Lobby galten plötzlich als Mini-, Armored- oder Tiebreaker-Träger.</p><p><strong>Fix:</strong> Ein Lobby-Leak-Guard leert alle solchen Listen zusätzlich beim Lobby-Beitritt, sodass Zustand nie zwischen Lobbys wandern kann.</p>"
          }
        },
        {
          id: "medic-shift-shield",
          title: { en: "Medic shield survives the Shifter", de: "Medic-Schild überlebt den Shifter" },
          summary: {
            en: "A medic who dies with a shield still queued no longer takes the charge with them.",
            de: "Ein Medic, der mit vorgemerktem Schild stirbt, nimmt die Ladung nicht mehr mit."
          },
          body: {
            en: "<p><strong>Problem:</strong> with <em>Set Shield After Meeting</em> on, pressing the shield button spends the charge immediately but places the shield only at the exile screen, and only while the medic is alive. A medic killed in between therefore never delivers it — and <code>usedShield</code> is a static that belongs to the ROLE, reset only at round start. The Shifter moves the medic pointer and nothing else, so whoever is shifted into the role inherits a used-up shield for a shield nobody ever received. Quieter second half: the queued target stayed set, so at the NEXT exile the medic pointer is a living player again and TOR places that stale shield — one the new medic never chose.</p><p><strong>Fix:</strong> both are cleared. Only the undelivered charge is refunded; a shield that was really placed stays spent, so a successor does not get a second one.</p>",
            de: "<p><strong>Problem:</strong> Mit <em>Set Shield After Meeting</em> verbraucht der Knopfdruck die Ladung sofort, legt das Schild aber erst beim Exile — und nur, solange der Medic lebt. Stirbt er dazwischen, wird es nie gelegt, und <code>usedShield</code> ist ein Statik-Flag der ROLLE, das nur beim Rundenstart zurückgesetzt wird. Der Shifter verschiebt nur den Medic-Zeiger, also erbt der Nachrücker ein verbrauchtes Schild für ein Schild, das nie jemand bekommen hat. Leisere zweite Hälfte: das vorgemerkte Ziel blieb stehen, sodass beim NÄCHSTEN Exile wieder ein lebender Medic da ist und TOR dieses alte Schild legt — eines, das der neue Medic nie gewählt hat.</p><p><strong>Fix:</strong> Beides wird geräumt. Zurückgegeben wird nur die nie gelieferte Ladung; ein wirklich gelegtes Schild bleibt verbraucht, der Nachfolger bekommt also kein zweites.</p>"
          }
        },
        {
          id: "settings-popup-name",
          title: { en: "Settings changes name the setting", de: "Settings-Änderungen nennen die Einstellung" },
          summary: {
            en: "Changing a modded option showed only the value, never which setting it belonged to. Since 1.5.3 a small silent card names the setting with old and new value.",
            de: "Beim Ändern einer Mod-Option stand nur der Wert da, nie die zugehörige Einstellung. Seit 1.5.3 nennt eine kleine, stille Karte die Einstellung mit altem und neuem Wert."
          },
          body: {
            en: "<p><strong>Problem:</strong> the notification in the lobby\'s bottom-left corner read just <code>3</code> or <code>On</code>. TOR passes <code>(StringNames)(id + 6000)</code> as the name key, and the vanilla method builds its line as <em>name: value</em>. That key is not a real <code>StringNames</code> (the offset exists precisely so it collides with nothing) so the lookup finds nothing and only the value survives.</p><p><strong>Fix:</strong> the name was never lost, it was never asked for. Since 1.5.3 that popup is replaced by a small card in the Forgotten Fixes look, top left under the mod check:</p><ul><li>It reads like <code>Sheriff · Cooldown: 25 -&gt; 30</code>: old value, new value, and the role in front of an option whose name does not say it.</li><li>Clicking the same option several times merges into one line (20 -&gt; 22.5 -&gt; 25 shows \"20 -&gt; 25\"); going back to where it started removes the line.</li><li>At most five lines plus \"+N more\", each line fades 8 s after its last change.</li><li>No sound at all. Vanilla settings keep the game\'s own popup.</li></ul>",
            de: "<p><strong>Problem:</strong> Die Meldung unten links in der Lobby zeigte nur <code>3</code> oder <code>On</code>. TOR übergibt <code>(StringNames)(id + 6000)</code> als Namensschlüssel, und die Vanilla-Methode baut ihre Zeile als <em>Name: Wert</em>. Dieser Schlüssel ist kein echter <code>StringNames</code> (der Versatz existiert gerade, damit er mit nichts kollidiert) also findet die Suche nichts und nur der Wert bleibt übrig.</p><p><strong>Fix:</strong> Der Name war nie verloren, er wurde nie erfragt. Seit 1.5.3 ersetzt eine kleine Karte im Look von Forgotten Fixes dieses Popup, oben links unter dem Mod-Check:</p><ul><li>Sie liest sich so: <code>Sheriff · Cooldown: 25 -&gt; 30</code>, also alter Wert, neuer Wert und die Rolle vor einer Option, deren Name sie nicht nennt.</li><li>Mehrfaches Klicken auf dieselbe Option wird zu einer Zeile (20 -&gt; 22.5 -&gt; 25 zeigt \"20 -&gt; 25\"); wer zum Ausgangswert zurückkehrt, lässt die Zeile verschwinden.</li><li>Höchstens fünf Zeilen plus \"+N more\", jede Zeile verblasst 8 s nach ihrer letzten Änderung.</li><li>Ganz ohne Ton. Vanilla-Einstellungen behalten das eigene Popup des Spiels.</li></ul>"
          }
        },
        {
          id: "sealed-vents",
          title: { en: "Sealed vents stay sealed", de: "Versiegelte Vents bleiben versiegelt" },
          summary: {
            en: "A sealed vent can no longer be used as an exit from inside the vent network.",
            de: "Ein versiegelter Vent lässt sich nicht mehr als Ausgang aus dem Vent-Netz benutzen."
          },
          body: {
            en: "<p><strong>Problem:</strong> TOR blocks entering a sealed vent from outside, but not moving to it while already inside the vent network. Once there, a fix of this mod for players trapped by a seal let them climb out, so every sealed vent still worked as an exit.</p><p><strong>Fix:</strong> the arrows to sealed vents are hidden and a move into one is refused. As in TOR, a vent counts as sealed for everybody only after the next meeting; until then only the Security Guard sees it as sealed.</p>",
            de: "<p><strong>Problem:</strong> TOR sperrt das Betreten eines versiegelten Vents von außen, aber nicht den Wechsel dorthin, solange man schon im Vent-Netz ist. Dort ließ ein Fix dieses Mods für Spieler, die von einem Siegel eingeschlossen wurden, einen wieder hinaus, sodass jeder versiegelte Vent weiter als Ausgang funktionierte.</p><p><strong>Fix:</strong> Die Pfeile zu versiegelten Vents sind ausgeblendet, und ein Wechsel in einen solchen Vent wird abgelehnt. Wie in TOR gilt ein Vent erst nach dem nächsten Meeting für alle als versiegelt; bis dahin sieht nur der Security Guard ihn als versiegelt.</p>"
          }
        },
        {
          id: "mini-kill-protection",
          title: { en: "Kill protection for additional Minis", de: "Kill-Schutz für zusätzliche Minis" },
          summary: {
            en: "With Mini Quantity above 1, a young additional Mini can no longer be killed.",
            de: "Bei Mini Quantity über 1 lässt sich ein junger zusätzlicher Mini nicht mehr töten."
          },
          body: {
            en: "<p><strong>Problem:</strong> with Mini Quantity above 1, a young additional Mini could be killed (seen in a real game, the victim was in a vent).</p><p><strong>Fix:</strong> the kill button now refuses such a target reliably.</p>",
            de: "<p><strong>Problem:</strong> Bei Mini Quantity über 1 konnte ein junger zusätzlicher Mini getötet werden (in einem echten Spiel beobachtet, das Opfer saß in einem Vent).</p><p><strong>Fix:</strong> Der Kill-Button lehnt ein solches Ziel jetzt zuverlässig ab.</p>"
          }
        },
        {
          id: "swap-refund",
          title: { en: "A refused swap gives the charge back", de: "Ein abgelehnter Tausch gibt die Ladung zurück" },
          summary: {
            en: "A swap refused because of a protected newcomer no longer costs the Swapper a charge.",
            de: "Ein Tausch, der wegen eines geschützten Newcomers abgelehnt wird, kostet den Swapper keine Ladung mehr."
          },
          body: {
            en: "<p><strong>Problem:</strong> when a swap was refused because it involved a newcomer whose vote is protected, TOR still took a charge from the Swapper.</p><p><strong>Fix:</strong> the charge is given back.</p>",
            de: "<p><strong>Problem:</strong> Wurde ein Tausch abgelehnt, weil er einen Newcomer mit geschützter Stimme betraf, nahm TOR dem Swapper trotzdem eine Ladung.</p><p><strong>Fix:</strong> Die Ladung wird zurückgegeben.</p>"
          }
        },
        {
          id: "trapper-freeze",
          title: { en: "Trapper log meeting freeze", de: "Trapper-Log-Meeting-Freeze" },
          summary: {
            en: "The Trapper's trap log no longer freezes the meeting for every ghost.",
            de: "Das Fallen-Log des Trappers friert das Meeting für Geister nicht mehr ein."
          },
          body: {
            en: "<p><strong>Problem:</strong> rendering the Trapper's trap information at meeting start could throw for dead players and freeze their meeting UI.</p><p><strong>Fix:</strong> the log is built defensively, so ghosts get their meeting like everyone else.</p>",
            de: "<p><strong>Problem:</strong> Der Aufbau der Trapper-Fallen-Info beim Meeting-Start konnte für tote Spieler eine Exception werfen und ihr Meeting-UI einfrieren.</p><p><strong>Fix:</strong> Das Log wird defensiv gebaut, Geister bekommen ihr Meeting wie alle anderen.</p>"
          }
        },
        {
          id: "modmanager-disabled",
          title: { en: "Mod Manager survives being disabled", de: "Mod Manager überlebt das Deaktivieren" },
          summary: {
            en: "Disabling Forgotten Fixes in the Mod Manager no longer takes the Mod Manager down with it.",
            de: "Forgotten Fixes im Mod Manager zu deaktivieren nimmt den Mod Manager nicht mehr mit."
          },
          body: {
            en: "<p><strong>Problem:</strong> disabling the mod also disabled the Mod Manager UI it provides, and with it the only switch to turn the mod back on.</p><p><strong>Fix:</strong> the Mod Manager keeps running while the rest of the mod is disabled. Unknown's Collection got the same treatment for its own entry.</p>",
            de: "<p><strong>Problem:</strong> Das Deaktivieren des Mods deaktivierte auch die von ihm gestellte Mod-Manager-UI, und damit den einzigen Schalter, um den Mod wieder einzuschalten.</p><p><strong>Fix:</strong> Der Mod Manager läuft weiter, während der Rest des Mods deaktiviert ist. Unknown's Collection bekam dieselbe Behandlung für seinen eigenen Eintrag.</p>"
          }
        }
      ]
    },
    {
      id: "crewmate",
      title: { en: "New options — Crewmate", de: "Neue Optionen — Crewmate" },
      entries: [
        {
          id: "trapper-extras",
          title: { en: "Trapper: find your traps, keep the log", de: "Trapper: Fallen finden, Log behalten" },
          badges: [{ en: "Crewmate → Trapper", de: "Crewmate → Trapper" }],
          summary: {
            en: "The traps are numbered on the map, and the trap log stays reachable in the chat after the meeting.",
            de: "Die Fallen sind auf der Karte nummeriert, und das Fallen-Log bleibt nach dem Meeting im Chat erreichbar."
          },
          body: {
            en: "<p>Two gaps, both about information the trapper already owns but cannot reach. Each is a host option, default on.</p><p><strong>The traps are numbered on the map.</strong> TOR\'s log says <em>Trap 3:</em> using a counter that already runs 1..X, and never says where trap 3 is: the traps are drawn in the world but only on the screen the trapper is standing on, so on Airship or Polus the number answers a question they cannot ask. The markers use TOR\'s own here-point and the same world-to-map transform its trapped-player markers use, so a trap marker lands where a player marker for the same spot would.</p><p><strong>The log survives the meeting.</strong> It is written into the meeting chat, and the traps that produced it are destroyed a few lines later, so afterwards there is no way back to it. A button of the trapper\'s own (<kbd>L</kbd>) reopens the chat and writes in whatever they have not been shown yet; reopening adds nothing, and each meeting\'s entries appear the next time. The entries carry TOR\'s own shuffle of who walked into which trap, rather than the true trigger order it shuffles precisely to hide. Two narrow concessions make that work: the in-round chat clamp gains one more exemption for as long as the view is open, and sending is refused for exactly as long — the trapper reads, and cannot start talking mid-round.</p>",
            de: "<p>Zwei Lücken, beide über Wissen, das der Trapper längst besitzt, aber nicht erreicht. Je eine Host-Option, Standard an.</p><p><strong>Die Fallen sind auf der Karte nummeriert.</strong> TORs Log sagt <em>Trap 3:</em> über einen Zähler, der ohnehin 1..X läuft, und sagt nie, wo Falle 3 ist: die Fallen sind in der Welt gezeichnet, aber nur auf dem Bildschirm, auf dem der Trapper gerade steht — auf Airship oder Polus beantwortet die Nummer also eine Frage, die er nicht stellen kann. Die Marker benutzen TORs eigenen Here-Point und dieselbe Welt-zu-Karte-Umrechnung wie seine Marker für gefangene Spieler, damit ein Fallen-Marker dort landet, wo ein Spielermarker für denselben Punkt läge.</p><p><strong>Das Log überlebt das Meeting.</strong> Es wird in den Meeting-Chat geschrieben, und die Fallen, die es erzeugt haben, werden wenige Zeilen später zerstört — danach führt kein Weg mehr dorthin zurück. Ein eigener Knopf (<kbd>L</kbd>) öffnet den Chat wieder und schreibt nach, was der Trapper noch nicht gesehen hat; erneutes Öffnen fügt nichts hinzu, und die Einträge jedes Meetings erscheinen beim nächsten Mal. Die Einträge tragen TORs eigene Mischung, wer in welche Falle gelaufen ist, statt der echten Reihenfolge, die TOR gerade deshalb mischt. Zwei enge Zugeständnisse machen das möglich: die Chat-Sperre der laufenden Runde bekommt eine Ausnahme mehr, solange die Ansicht offen ist, und Senden ist genauso lange gesperrt — der Trapper liest, und kann nicht mitten in der Runde zu reden anfangen.</p>"
          }
        },
        {
          id: "sheriff-parity",
          title: { en: "Sheriff prevents killer parity win", de: "Sheriff verhindert Killer-Parity-Win" },
          badges: [{ en: "Crewmate → Sheriff", de: "Crewmate → Sheriff" }, { en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Stops impostors/Jackal from winning on parity while a Sheriff is alive.",
            de: "Verhindert, dass Impostoren/Jackal bei Gleichstand gewinnen, solange ein Sheriff lebt."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Sheriff Prevents Killer Parity Win", "Off / On", "Suppresses the impostor/Jackal parity win while the Sheriff is alive."],
              ["Parity Win Block Mode", "At Exact Parity Only / Always While Sheriff Alive", "“Exact”: only suppress at a tie. “Always”: suppress for as long as the Sheriff lives."]
            ]) + "<p class='note'>Host-authoritative — applies to everyone when on; the host is warned in the lobby if not everyone has the mod.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Sheriff Prevents Killer Parity Win", "Off / On", "Unterdrückt den Impostor/Jackal-Parity-Win, solange der Sheriff lebt."],
              ["Parity Win Block Mode", "At Exact Parity Only / Always While Sheriff Alive", "„Exact“: nur bei Gleichstand unterdrücken. „Always“: immer, solange der Sheriff lebt."]
            ]) + "<p class='note'>Host-autoritativ — wirkt für alle, wenn aktiv; der Host wird in der Lobby gewarnt, falls nicht alle den Mod haben.</p>"
          }
        },
        {
          id: "swapper-fix",
          title: { en: "Swapper can fix Lights / Comms", de: "Swapper kann Licht / Komms reparieren" },
          badges: [{ en: "Crewmate → Swapper", de: "Crewmate → Swapper" }],
          summary: {
            en: "Lets the Swapper use the Lights and/or Comms panels, which TOR normally blocks.",
            de: "Erlaubt dem Swapper, das Licht- und/oder Komms-Panel zu nutzen, was TOR normalerweise sperrt."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Swapper Can Fix Lights", "Off / On", "Allows the Swapper to use the lights panel."],
              ["Swapper Can Fix Comms", "Off / On", "Allows the Swapper to use the comms panel."]
            ]) + "<p class='note'>TOR explicitly blocks both; these options lift that locally.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Swapper Can Fix Lights", "Off / On", "Erlaubt dem Swapper, das Licht-Panel zu benutzen."],
              ["Swapper Can Fix Comms", "Off / On", "Erlaubt dem Swapper, das Komms-Panel zu benutzen."]
            ]) + "<p class='note'>TOR sperrt beides explizit; diese Optionen heben das lokal auf.</p>"
          }
        },
        {
          id: "medic-reshield",
          title: { en: "Medic can reshield", de: "Medic kann neu schilden" },
          badges: [{ en: "Crewmate → Medic", de: "Crewmate → Medic" }],
          summary: {
            en: "Once-per-meeting unshield button to remove and re-assign the shield, plus a limited pool of shield charges.",
            de: "Unshield-Button (einmal pro Meeting) zum Abnehmen und Neuvergeben des Schilds, plus ein begrenzter Vorrat an Schild-Ladungen."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Medic Can Reshield", "Off / On", "Medic gets an Unshield button (G) once per meeting to remove the shield and re-assign it."],
              ["Shield Charges", "∞ / 1–10", "Total shield placements per game, shown as <code>X/Y</code>. A charge is spent only on placement (∞ = unlimited)."]
            ]) + "<p class='note'>The shield-reset RPC (ID 249) is sent to all clients, so kill suppression stays consistent everywhere.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Medic Can Reshield", "Off / On", "Medic erhält einmal pro Meeting einen Unshield-Button (G), um das Schild abzunehmen und neu zu vergeben."],
              ["Shield Charges", "∞ / 1–10", "Schild-Platzierungen pro Spiel insgesamt, angezeigt als <code>X/Y</code>. Eine Ladung wird nur beim Platzieren verbraucht (∞ = unbegrenzt)."]
            ]) + "<p class='note'>Das Schild-Reset-RPC (ID 249) wird an alle Clients gesendet, sodass die Kill-Unterdrückung überall konsistent bleibt.</p>"
          }
        },
        {
          id: "timemaster",
          title: { en: "Time Master unguessable after shield saved a kill", de: "Time Master unratbar, nachdem das Schild einen Kill verhinderte" },
          badges: [{ en: "Crewmate → Time Master", de: "Crewmate → Time Master" }],
          summary: {
            en: "Once the Time Master's shield blocks a kill, he can no longer be guessed.",
            de: "Sobald das Schild des Time Master einen Kill verhindert, kann er nicht mehr erraten werden."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Time Master Unguessable After Shield Saved A Kill", "Off / On", "Time Master can't be guessed in Guesser mode once his shield has prevented a kill."]
            ]) + "<p class='note'>He disappears from the guess list and a correct guess is blocked (no death, no shot consumed). Since 1.6.2 a second protection layer works directly on the game\'s own methods, in case the first one is lost: it notices the rewind, turns a guess on a protected player into no target and hides that player\'s button in the guess list. For this layer everybody in the lobby needs this version.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Time Master Unguessable After Shield Saved A Kill", "Off / On", "Time Master ist im Guesser-Modus nicht ratbar, sobald sein Schild einen Kill verhindert hat."]
            ]) + "<p class='note'>Er verschwindet aus der Guess-Liste, und ein korrekter Guess wird blockiert (kein Tod, kein Schuss-Verbrauch). Seit 1.6.2 arbeitet eine zweite Schutzschicht direkt an den eigenen Methoden des Spiels, falls die erste verloren geht: Sie bemerkt das Zurückspulen, macht aus einem Guess auf einen geschützten Spieler ein Nicht-Ziel und blendet dessen Knopf in der Guess-Liste aus. Für diese Schicht braucht jeder in der Lobby diese Version.</p>"
          }
        },
        {
          id: "mayor-split",
          title: { en: "Mayor can split votes", de: "Mayor kann Stimmen aufteilen" },
          badges: [{ en: "Crewmate → Mayor", de: "Crewmate → Mayor" }],
          summary: {
            en: "The living Mayor can send his second vote to another player.",
            de: "Der lebende Mayor kann seine zweite Stimme an einen anderen Spieler schicken."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Mayor Can Split Votes (1285)", "Off / On", "The living Mayor ticks a \"2\" on a player's plate to send his second vote there. His normal vote stays the first one."]
            ]) + "<p class='note'>Click the same plate again to take the mark back. It works with the Swapper's swap and shows both vote icons in the results and in the meeting summary. Without a mark, or with TOR's own Double Vote switched off, everything is TOR's. Needs everybody to have this mod.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Mayor Can Split Votes (1285)", "Off / On", "Der lebende Mayor setzt auf der Plakette eines Spielers ein \"2\", um seine zweite Stimme dorthin zu schicken. Seine normale Stimme bleibt die erste."]
            ]) + "<p class='note'>Ein erneuter Klick auf dieselbe Plakette nimmt die Markierung zurück. Es funktioniert mit dem Tausch des Swappers und zeigt beide Stimmen-Symbole in den Ergebnissen und in der Meeting-Zusammenfassung. Ohne Markierung oder mit ausgeschaltetem Double Vote von TOR bleibt alles TOR. Jeder muss diesen Mod haben.</p>"
          }
        },
        {
          id: "trapper-limp",
          title: { en: "Trapped players limp / Trapper self-limp", de: "Gefangene Spieler hinken / Trapper-Selbst-Hinken" },
          badges: [{ en: "Crewmate → Trapper", de: "Crewmate → Trapper" }],
          summary: {
            en: "Players who step in a trap keep limping after the freeze; the Trapper can also slow himself.",
            de: "Spieler, die in eine Falle treten, hinken nach dem Freeze weiter; der Trapper kann sich auch selbst verlangsamen."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Trapped Players Limp", "Off / On", "Players who stepped in a trap limp for <code>Limp Duration</code> seconds after the freeze."],
              ["Trapper Can Self-Limp", "Off / On", "Trapper gets a toggle button (H) to slow himself down."],
              ["Limp Speed Multiplier", "0.25–0.9×", "Speed while limping."],
              ["Limp Duration After Freeze", "1–20 s", "How long the limp lasts after the freeze ends."]
            ]),
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Trapped Players Limp", "Off / On", "Spieler, die in eine Falle getreten sind, hinken nach dem Freeze noch <code>Limp Duration</code> Sekunden."],
              ["Trapper Can Self-Limp", "Off / On", "Trapper erhält einen Toggle-Button (H), um sich selbst zu verlangsamen."],
              ["Limp Speed Multiplier", "0,25–0,9×", "Geschwindigkeit während des Hinkens."],
              ["Limp Duration After Freeze", "1–20 s", "Wie lange das Hinken nach dem Freeze anhält."]
            ])
          }
        },
        {
          id: "spy-vent",
          title: { en: "Spy can fully vent", de: "Spy kann voll venten" },
          badges: [{ en: "Crewmate → Spy", de: "Crewmate → Spy" }],
          summary: {
            en: "Lets the Spy travel through vents like an Engineer, not just enter/exit.",
            de: "Erlaubt dem Spy, wie ein Engineer durch Vents zu reisen, nicht nur betreten/verlassen."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Spy Can Fully Vent", "Off / On", "Spy can not only enter/exit vents but travel inside them like an Engineer."]
            ]) + "<p class='note'>TOR only allows enter/exit; this option unlocks the directional arrows.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Spy Can Fully Vent", "Off / On", "Spy kann Vents nicht nur betreten/verlassen, sondern wie ein Engineer darin reisen."]
            ]) + "<p class='note'>TOR erlaubt nur Betreten/Verlassen; diese Option schaltet die Richtungspfeile frei.</p>"
          }
        },
        {
          id: "spy-evil-flash",
          title: { en: "Spy evil flash on death", de: "Spy Evil-Flash beim Tod" },
          badges: [{ en: "Crewmate → Spy", de: "Crewmate → Spy" }],
          summary: {
            en: "When a Spy who also has the VIP modifier dies, everyone sees a red impostor-coloured flash — except, optionally, the Seer.",
            de: "Stirbt ein Spy, der auch den VIP-Modifier hat, sehen alle einen roten Impostor-Flash — außer optional dem Seher."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Evil Flash on Death", "Off / On", "When a Spy who also has the VIP modifier is killed, all living players see a red (impostor-coloured) flash."],
              ["Seer Sees True Flash", "Off / On", "The Seer instead sees the true crewmate-white flash, revealing the Spy's real alignment."]
            ]) + "<p class='note'>Only applies when the Spy also has VIP. \"Seer Sees True Flash\" only differs while VIP colours are on; otherwise the Seer sees the same red flash as everyone.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Evil Flash on Death", "Off / On", "Wird ein Spy mit VIP-Modifier getötet, sehen alle lebenden Spieler einen roten (Impostor-farbigen) Flash."],
              ["Seer Sees True Flash", "Off / On", "Der Seher sieht stattdessen den echten crewmate-weißen Flash und erkennt so die wahre Gesinnung des Spy."]
            ]) + "<p class='note'>Greift nur, wenn der Spy auch VIP ist. „Seer Sees True Flash\" unterscheidet sich nur bei aktiven VIP-Farben; sonst sieht der Seher denselben roten Flash wie alle.</p>"
          }
        },
        {
          id: "spy-shifter",
          title: { en: "Shifter interaction with the Spy", de: "Shifter-Interaktion mit dem Spy" },
          badges: [{ en: "Crewmate → Spy", de: "Crewmate → Spy" }],
          summary: {
            en: "Controls what happens when the Shifter targets the Spy.",
            de: "Steuert, was passiert, wenn der Shifter den Spy als Ziel wählt."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Shifter Interaction", "Shift Succeeds / Shifter Dies / Shift Cancelled", "<em>Shift Succeeds</em>: vanilla. <em>Shifter Dies</em>: the Shifter is exiled and the shift is cancelled. <em>Shift Cancelled</em>: the shift silently fails, nobody dies."],
              ["Shifter Gets Shift Back", "Off / On", "In <em>Shift Cancelled</em> mode: keep the player as the Shifter and return the shift button instead of consuming the shift."]
            ]),
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Shifter Interaction", "Shift Succeeds / Shifter Dies / Shift Cancelled", "<em>Shift Succeeds</em>: Vanilla. <em>Shifter Dies</em>: Der Shifter wird exiliert, der Shift abgebrochen. <em>Shift Cancelled</em>: Der Shift schlägt still fehl, niemand stirbt."],
              ["Shifter Gets Shift Back", "Off / On", "Im Modus <em>Shift Cancelled</em>: Spieler bleibt Shifter und bekommt den Shift-Button zurück, statt den Shift zu verbrauchen."]
            ])
          }
        }
      ]
    },
    {
      id: "neutral",
      title: { en: "New options — Neutral", de: "Neue Optionen — Neutral" },
      entries: [
        {
          id: "vulture-eat",
          title: { en: "Vulture counts guessed players as eaten", de: "Vulture zählt erratene Spieler als gefressen" },
          badges: [{ en: "Neutral → Vulture", de: "Neutral → Vulture" }, { en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "A Vulture in Guesser mode gets +1 body when he correctly guesses a player.",
            de: "Ein Vulture im Guesser-Modus erhält +1 Körper, wenn er einen Spieler korrekt errät."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Vulture Counts Guessed Players As Eaten", "Off / On", "Vulture gets +1 body when he guesses a player in Guesser mode."],
              ["Play Eat Sound On Counted Guess", "Off / On", "Plays the eat sound on a counted guess (audible to everyone)."]
            ]) + "<p class='note'>Only the directly guessed player counts; a lover partner who dies alongside does not.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Vulture Counts Guessed Players As Eaten", "Off / On", "Vulture erhält +1 Körper, wenn er im Guesser-Modus einen Spieler errät."],
              ["Play Eat Sound On Counted Guess", "Off / On", "Spielt den Fress-Sound bei einem gewerteten Guess ab (hörbar für alle)."]
            ]) + "<p class='note'>Nur der direkt erratene Spieler zählt; ein mitsterbender Lover-Partner nicht.</p>"
          }
        },
        {
          id: "sidekick-kill",
          title: { en: "Sidekick can kill Jackal", de: "Sidekick kann Jackal töten" },
          badges: [{ en: "Neutral → Jackal → Sidekick", de: "Neutral → Jackal → Sidekick" }],
          summary: {
            en: "Lets the Sidekick target the Jackal for a kill (betrayal).",
            de: "Erlaubt dem Sidekick, den Jackal als Kill-Ziel zu wählen (Verrat)."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Sidekick Can Kill Jackal", "Off / On", "Sidekick can select the Jackal as a kill target."]
            ]) + "<p class='note'>Whether the Sidekick is then promoted to Jackal is governed by TOR's own option.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Sidekick Can Kill Jackal", "Off / On", "Sidekick kann den Jackal als Kill-Ziel auswählen."]
            ]) + "<p class='note'>Ob der Sidekick danach zum Jackal befördert wird, steuert TORs eigene Option.</p>"
          }
        },
        {
          id: "draft-lawyer-prosecutor",
          title: { en: "Lawyer or Prosecutor already picked", de: "Lawyer oder Prosecutor schon gewählt" },
          badges: [{ en: "Neutral → Lawyer", de: "Neutral → Lawyer" }],
          summary: {
            en: "Keeps the Role Draft from taking a player's Lawyer away when somebody else picks the Prosecutor.",
            de: "Verhindert, dass der Role Draft einem Spieler den Lawyer wegnimmt, wenn ein anderer den Prosecutor wählt."
          },
          body: {
            en: "<p>In TOR the Prosecutor is not a role of its own but the Lawyer with a flag, so both picks land in the same slot. The draft only locks a role by its own id, and Lawyer and Prosecutor have different ids: whoever picked the second one silently took the role away from the first player, who then played without a role. A host option under the Lawyer decides what happens instead.</p>" + tbl(["Value of option 1284", "What happens"], [
              ["Not Offered (default)", "Once one of the two is picked, the other one is no longer offered. This uses TOR's own draft filter, so the number of choices stays the same and no count is off."],
              ["Random Other Role", "It is still offered; whoever picks it gets one of the other roles on their buttons instead (Crewmate if there is none)."],
              ["Crewmate + Guesser", "It is still offered; whoever picks it becomes a Crewmate, and the host makes them a Guesser on top of the normal guesser count when the intro ends. Only in Guesser mode; in any other mode this works like Not Offered."]
            ]) + "<p class='note'>The option is called <em>Draft: Lawyer/Prosecutor Already Picked</em>. The swap happens on the picker's own client before the pick is sent, so everybody receives the replacement and the pick list shows it. Needs the host and the picker to have this mod; otherwise TOR's behaviour stays.</p>",
            de: "<p>In TOR ist der Prosecutor keine eigene Rolle, sondern der Lawyer mit einem Flag, beide Wahlen landen also im selben Slot. Der Draft sperrt eine Rolle nur über ihre eigene ID, und Lawyer und Prosecutor haben verschiedene IDs: Wer als Zweiter wählte, nahm dem ersten Spieler die Rolle still weg, und der spielte dann ohne Rolle. Eine Host-Option unter dem Lawyer entscheidet jetzt, was stattdessen passiert.</p>" + tbl(["Wert der Option 1284", "Was passiert"], [
              ["Not Offered (Standard)", "Sobald einer der beiden gewählt ist, wird der andere nicht mehr angeboten. Das nutzt TORs eigenen Draft-Filter, die Zahl der Auswahlmöglichkeiten bleibt also gleich und keine Zählung gerät durcheinander."],
              ["Random Other Role", "Er wird weiter angeboten; wer ihn wählt, bekommt stattdessen eine der anderen Rollen auf seinen Knöpfen (Crewmate, wenn es keine gibt)."],
              ["Crewmate + Guesser", "Er wird weiter angeboten; wer ihn wählt, wird Crewmate, und der Host macht ihn am Ende des Intros zusätzlich zur normalen Guesser-Anzahl zum Guesser. Nur im Guesser-Modus; in jedem anderen Modus wirkt es wie Not Offered."]
            ]) + "<p class='note'>Die Option heißt <em>Draft: Lawyer/Prosecutor Already Picked</em>. Der Tausch passiert auf dem Client des Wählenden, bevor die Wahl gesendet wird, alle erhalten also den Ersatz und die Wahlliste zeigt ihn. Host und Wählender brauchen diesen Mod; sonst bleibt TORs Verhalten.</p>"
          }
        },
        {
          id: "lawyer-lover-tracking",
          title: { en: "Lawyer / Lover position tracking", de: "Lawyer- / Lover-Positionsanzeige" },
          badges: [{ en: "Neutral → Lawyer · Modifier → Lover", de: "Neutral → Lawyer · Modifier → Lover" }],
          summary: {
            en: "Lets the Lawyer see their target, and a Lover see their partner, on the map.",
            de: "Lässt den Lawyer sein Ziel und einen Lover seinen Partner auf der Karte sehen."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Lawyer Knows Target Position", "Off / On", "Lawyer sees their target on the map."],
              ["…Last Position Visible In Meeting", "Off / On", "Marker stays at the last known position during meetings."],
              ["Lover Knows Partner Position", "Off / On", "Lover sees their partner on the map."],
              ["…Last Position Visible In Meeting", "Off / On", "Marker stays at the last known position during meetings."]
            ]),
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Lawyer Knows Target Position", "Off / On", "Lawyer sieht sein Ziel auf der Karte."],
              ["…Last Position Visible In Meeting", "Off / On", "Marker bleibt im Meeting auf der letzten bekannten Position."],
              ["Lover Knows Partner Position", "Off / On", "Lover sieht seinen Partner auf der Karte."],
              ["…Last Position Visible In Meeting", "Off / On", "Marker bleibt im Meeting auf der letzten bekannten Position."]
            ])
          }
        }
      ]
    },
    {
      id: "lover-revenger",
      title: { en: "Lover Revenger", de: "Lover Revenger" },
      intro: {
        en: "A new path for the surviving Lover: instead of dying instantly when the partner is killed, the Lover can be spared and become a Revenger — a vengeful role with a mission to avenge the fallen partner.",
        de: "Ein neuer Pfad für den überlebenden Lover: Statt sofort zu sterben, wenn der Partner getötet wird, kann der Lover verschont und zum Revenger werden — einer rächenden Rolle mit der Mission, den gefallenen Partner zu rächen."
      },
      entries: [
        {
          id: "delay-lover-death",
          title: { en: "Delay Lover Death", de: "Verzögerter Lover-Tod" },
          badges: [{ en: "Modifier → Lover", de: "Modifier → Lover" }],
          summary: {
            en: "Suppresses the instant Lover suicide when the partner is killed, deferring the decision to the end of the next meeting.",
            de: "Unterdrückt den sofortigen Lover-Selbstmord, wenn der Partner getötet wird, und verschiebt die Entscheidung ans Ende des nächsten Meetings."
          },
          body: {
            en: "<p>When <strong>Delay Lover Death</strong> is ON and the first Lover was <em>killed</em> (not exiled) while \"Both Lovers Die\" is ON, the surviving Lover's instant suicide is suppressed. The decision is deferred to the end of the next meeting, where a configurable %-roll decides the outcome.</p>"
            + "<p>If the first Lover was <strong>voted out</strong> (exiled), no Revenger path is possible — the surviving Lover dies at the end of the next meeting as a delayed suicide.</p>"
            + "<p>A Lover shot by a <strong>Guesser</strong> also arms the Revenger, with the Guesser becoming the target.</p>"
            + tbl(["Option", "Values", "What it does"], [
              ["Delay Lover Death", "Off / On", "Suppresses instant suicide; defers the decision to the next meeting end."],
              ["Chance Surviving Lover Becomes Revenger", "0–100%", "%-roll for the surviving Lover to become a Revenger (otherwise they die as a delayed suicide)."]
            ]),
            de: "<p>Wenn <strong>Delay Lover Death</strong> AN ist und der erste Lover <em>getötet</em> (nicht exiliert) wurde, während \"Both Lovers Die\" AN ist, wird der sofortige Selbstmord des überlebenden Lovers unterdrückt. Die Entscheidung wird ans Ende des nächsten Meetings verschoben, wo ein konfigurierbarer %-Wurf den Ausgang bestimmt.</p>"
            + "<p>Wurde der erste Lover <strong>herausgestimmt</strong> (exiliert), gibt es keinen Revenger-Pfad — der überlebende Lover stirbt am Ende des nächsten Meetings als verzögerter Selbstmord.</p>"
            + "<p>Ein durch einen <strong>Guesser</strong> erschossener Lover aktiviert ebenfalls den Revenger, wobei der Guesser zum Ziel wird.</p>"
            + tbl(["Option", "Werte", "Funktion"], [
              ["Delay Lover Death", "Off / On", "Unterdrückt den Sofort-Suizid; verschiebt die Entscheidung ans Meeting-Ende."],
              ["Chance Surviving Lover Becomes Revenger", "0–100%", "%-Chance, dass der überlebende Lover zum Revenger wird (sonst stirbt er als verzögerter Suizid)."]
            ])
          }
        },
        {
          id: "revenger-role",
          title: { en: "The Revenger role", de: "Die Revenger-Rolle" },
          badges: [{ en: "Modifier → Lover", de: "Modifier → Lover" }],
          summary: {
            en: "Shows as \"Revenger\" in name tags and the role tab, but the win counts as a Lovers win.",
            de: "Zeigt sich als \"Revenger\" in Namensschildern und dem Rollen-Tab, aber der Sieg zählt als Lovers-Sieg."
          },
          body: {
            en: "<p>The Revenger shows its own <strong>RoleInfo</strong> (keeping the Lovers color) in name tags, the role tab and the end-game summary. The <strong>win</strong> counts as a Lovers win for exactly the two Lovers (the fallen one + the Revenger) — the end screen reads \"Lovers Win\".</p>"
            + "<p>A <strong>non-killer</strong> Revenger (crew) gets a Sheriff-like kill button. A Revenger that already has its own kill button (Impostor, Jackal/Sidekick/Thief, Sheriff) gets no second button — their normal kill on the Lover's killer triggers the win.</p>",
            de: "<p>Der Revenger zeigt eine eigene <strong>RoleInfo</strong> (mit der Lovers-Farbe) in Namensschildern, dem Rollen-Tab und der Endzusammenfassung. Der <strong>Sieg</strong> zählt als Lovers-Sieg für genau die zwei Lover (der gefallene + der Revenger) — der Endscreen zeigt \"Lovers Win\".</p>"
            + "<p>Ein <strong>Nicht-Killer</strong>-Revenger (Crew) bekommt einen Sheriff-ähnlichen Kill-Button. Ein Revenger, der bereits einen eigenen Kill-Button hat (Impostor, Jackal/Sidekick/Thief, Sheriff), bekommt keinen zweiten Button — ihr normaler Kill am Lover-Killer löst den Sieg aus.</p>"
          }
        },
        {
          id: "revenger-modes",
          title: { en: "Revenger modes: Targeted Justice vs Blind Rage", de: "Revenger-Modi: Targeted Justice vs Blind Rage" },
          badges: [{ en: "Modifier → Lover", de: "Modifier → Lover" }],
          summary: {
            en: "Targeted Justice: may only kill the Lover's killer. Blind Rage: may kill anyone.",
            de: "Targeted Justice: darf nur den Lover-Killer töten. Blind Rage: darf jeden töten."
          },
          body: {
            en: "<p>A host option picks the behaviour for crew Revengers:</p>"
            + tbl(["Mode", "Behaviour"], [
              ["Targeted Justice", "May only kill the Lover's killer. A correct kill ends the game instantly as a Lovers win. A wrong target is a fatal misfire — the Revenger dies."],
              ["Blind Rage", "May kill anyone. Hitting the real killer wins as above. Otherwise the Revenger dies at the end of the next meeting with a random rage chat message."]
            ])
            + "<p class='note'>Killer Revengers (Impostor, neutral killers, Sheriff) always act in Targeted Justice mode — only their correct kill triggers the win.</p>",
            de: "<p>Eine Host-Option bestimmt das Verhalten für Crew-Revenger:</p>"
            + tbl(["Modus", "Verhalten"], [
              ["Targeted Justice", "Darf nur den Lover-Killer töten. Ein korrekter Kill beendet das Spiel sofort als Lovers-Sieg. Ein falsches Ziel ist ein tödlicher Fehlschuss — der Revenger stirbt."],
              ["Blind Rage", "Darf jeden töten. Trifft er den echten Killer, gewinnt er wie oben. Sonst stirbt der Revenger am Ende des nächsten Meetings mit einer zufälligen Zorn-Chat-Nachricht."]
            ])
            + "<p class='note'>Killer-Revenger (Impostor, neutrale Killer, Sheriff) handeln immer im Targeted-Justice-Modus — nur ihr korrekter Kill löst den Sieg aus.</p>"
          }
        },
        {
          id: "revenger-options",
          title: { en: "Options (Modifier → Lover)", de: "Optionen (Modifier → Lover)" },
          summary: {
            en: "Master toggle, Revenger chance, mode selection and kill cooldown.",
            de: "Master-Toggle, Revenger-Chance, Modus-Auswahl und Kill-Cooldown."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Delay Lover Death", "Off", "Master toggle for the delayed death + Revenger path."],
              ["Chance Surviving Lover Becomes Revenger", "50%", "%-chance to become a Revenger instead of dying."],
              ["Revenger Mode", "Targeted Justice / Blind Rage", "Behaviour mode for crew Revengers."],
              ["Revenger Kill Cooldown", "10 s", "Kill cooldown for the Revenger's button."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Delay Lover Death", "Off", "Master-Toggle für den verzögerten Tod + Revenger-Pfad."],
              ["Chance Surviving Lover Becomes Revenger", "50%", "%-Chance, Revenger zu werden statt zu sterben."],
              ["Revenger Mode", "Targeted Justice / Blind Rage", "Verhaltensmodus für Crew-Revenger."],
              ["Revenger Kill Cooldown", "10 s", "Kill-Cooldown für den Revenger-Button."]
            ])
          }
        },
        {
          id: "revenger-win",
          title: { en: "Win condition & parity blocking", de: "Sieg-Bedingung & Parity-Block" },
          badges: [{ en: "Modifier → Lover", de: "Modifier → Lover" }, { en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Revenger wins count as Lovers win. While a Revenger is alive, Impostors/Jackal cannot claim a parity win.",
            de: "Revenger-Siege zählen als Lovers-Sieg. Solange ein Revenger lebt, können Impostoren/Jackal keinen Parity-Win beanspruchen."
          },
          body: {
            en: "<p>The Revenger win uses a <strong>separate CustomGameOverReason (17)</strong> with a dedicated end screen. The win is flagged <em>before</em> the killing blow so a kill that removes the last evil player can't race a Crew \"No Evil Killers Left\" end.</p>"
            + "<p>If the <strong>target dies first</strong> (voted out or killed by someone else), the revenge is denied and the Revenger dies at the next meeting end with a flavour line. The Revenger is <strong>guessable</strong> in Guesser mode — its RoleInfo is listed in all role infos.</p>"
            + "<p>While a Revenger is <strong>alive</strong>, the Impostors/Jackal cannot claim a numerical parity win — they must deal with the Revenger first.</p>"
            + "<p class='note'>Gated: all players need the mod. State syncs over a small custom RPC (247). Kills reuse TOR's UncheckedMurderPlayer.</p>",
            de: "<p>Der Revenger-Sieg nutzt einen <strong>separaten CustomGameOverReason (17)</strong> mit einem eigenen Endscreen. Der Sieg wird <em>vor</em> dem tödlichen Schlag gesetzt, sodass ein Kill, der den letzten bösen Spieler entfernt, nicht mit einem Crew-\"No Evil Killers Left\"-Ende konkurrieren kann.</p>"
            + "<p>Wenn das <strong>Ziel zuerst stirbt</strong> (herausgestimmt oder von jemand anderem getötet), wird die Rache verweigert und der Revenger stirbt am Ende des nächsten Meetings mit einer Textzeile. Der Revenger ist im Guesser-Modus <strong>ratbar</strong> — seine RoleInfo ist in allen Rollen-Infos gelistet.</p>"
            + "<p>Solange ein Revenger <strong>lebt</strong>, können die Impostoren/Jackal keinen numerischen Parity-Win beanspruchen — sie müssen sich zuerst um den Revenger kümmern.</p>"
            + "<p class='note'>Gated: alle Spieler brauchen den Mod. State-Sync über ein kleines Custom-RPC (247). Kills nutzen TORs UncheckedMurderPlayer.</p>"
          }
        }
      ]
    },
    {
      id: "impostor",
      title: { en: "New options — Impostor", de: "Neue Optionen — Impostor" },
      entries: [
        {
          id: "bomber-cancel",
          title: { en: "Bomber can cancel bomb", de: "Bomber kann Bombe abbrechen" },
          badges: [{ en: "Impostor → Bomber", de: "Impostor → Bomber" }],
          summary: {
            en: "Gives the Bomber a cancel button to remove a placed bomb at any time.",
            de: "Gibt dem Bomber einen Abbrechen-Button, um eine gelegte Bombe jederzeit zu entfernen."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Bomber Can Cancel Bomb", "Off / On", "Bomber gets a cancel button (G) that removes the bomb at any time. Only when every player has the mod: for anyone else a cancelled bomb would still explode."]
            ]) + "<p class='note'>Broadcast via RPC 252 to all clients.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Bomber Can Cancel Bomb", "Off / On", "Bomber erhält einen Abbrechen-Button (G), der die Bombe jederzeit entfernt. Nur wenn alle Spieler den Mod haben: bei allen anderen würde eine abgebrochene Bombe trotzdem explodieren."]
            ]) + "<p class='note'>Broadcast via RPC 252 an alle Clients.</p>"
          }
        },
        {
          id: "trickster-mixup",
          title: { en: "Trickster avatar mixup sabotage", de: "Trickster Avatar-Verwechslungs-Sabotage" },
          badges: [{ en: "Impostor → Trickster", de: "Impostor → Trickster" }],
          summary: {
            en: "A new button swaps every living player's skin for a configured duration.",
            de: "Ein neuer Button tauscht die Skins aller lebenden Spieler für eine konfigurierte Zeit."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Trickster Avatar Mixup Sabotage", "Off / On", "New button (C): all living players swap skins for a configured time."],
              ["Avatar Mixup Sabotage Cooldown", "10–60 s", "Cooldown of the button."],
              ["Avatar Mixup Sabotage Duration", "3–30 s", "How long the mixup lasts."]
            ]) + "<p class='note'>Shares its cooldown with Lights-Out. Works on all maps (no Fungle dependency). While everyone wears someone else's look, the button counts down in green like the Bomber's, until everyone is back to their own look; the normal cooldown starts after that. A meeting ends the mixup and the green phase with it.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Trickster Avatar Mixup Sabotage", "Off / On", "Neuer Button (C): Alle lebenden Spieler tauschen ihre Skins für eine konfigurierte Zeit."],
              ["Avatar Mixup Sabotage Cooldown", "10–60 s", "Cooldown des Buttons."],
              ["Avatar Mixup Sabotage Duration", "3–30 s", "Wie lange die Verwechslung dauert."]
            ]) + "<p class='note'>Teilt sich den Cooldown mit Lights-Out. Funktioniert auf allen Maps (keine Fungle-Abhängigkeit). Solange alle das Aussehen eines anderen tragen, zählt der Button grün herunter wie der des Bombers, bis alle wieder ihr eigenes Aussehen haben; danach beginnt der normale Cooldown. Ein Meeting beendet die Verwechslung und damit die grüne Phase.</p>"
          }
        }
      ]
    },
    {
      id: "settings",
      title: { en: "New options — TOR Settings & Modifier", de: "Neue Optionen — TOR Settings & Modifier" },
      entries: [
        {
          id: "meeting-duration",
          title: { en: "Override meeting duration", de: "Meeting-Dauer überschreiben" },
          badges: [{ en: "TOR Settings", de: "TOR Settings" }, { en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Dynamically scales discussion and voting time from the alive/dead counts at meeting start.",
            de: "Skaliert Diskussions- und Abstimmungszeit dynamisch aus den Lebend/Tot-Zahlen bei Meeting-Start."
          },
          body: {
            en: tbl(["Option", "Range", "What it does"], [
              ["Override Meeting Duration", "Off / On", "Master toggle for dynamic discussion/voting time."],
              ["Discussion Base Time", "0–120 s", "Base time for discussion."],
              ["Discussion Per Alive Player", "0–30 s", "+X seconds per living player."],
              ["Discussion Reduction Per Dead Player", "0–30 s", "−X seconds per dead player."],
              ["Voting Base Time", "0–120 s", "Base time for voting."],
              ["Voting Per Alive Player", "0–30 s", "+X seconds per living player."],
              ["Voting Reduction Per Dead Player", "0–30 s", "−X seconds per dead player."]
            ]) + "<p class='note'>Host-authoritative (SyncOptions to all). Formula: <code>Base + (alive × PerAlive) − (dead × PerDead)</code>, min 0. The host's configured times are restored when the game ends.</p>",
            de: tbl(["Option", "Bereich", "Funktion"], [
              ["Override Meeting Duration", "Off / On", "Master-Toggle für dynamische Diskussions-/Abstimmungszeit."],
              ["Discussion Base Time", "0–120 s", "Basiszeit für die Diskussion."],
              ["Discussion Per Alive Player", "0–30 s", "+X Sekunden pro lebendem Spieler."],
              ["Discussion Reduction Per Dead Player", "0–30 s", "−X Sekunden pro totem Spieler."],
              ["Voting Base Time", "0–120 s", "Basiszeit für die Abstimmung."],
              ["Voting Per Alive Player", "0–30 s", "+X Sekunden pro lebendem Spieler."],
              ["Voting Reduction Per Dead Player", "0–30 s", "−X Sekunden pro totem Spieler."]
            ]) + "<p class='note'>Host-autoritativ (SyncOptions an alle). Formel: <code>Base + (alive × PerAlive) − (dead × PerDead)</code>, min. 0. Die konfigurierten Zeiten des Hosts werden am Spielende wiederhergestellt.</p>"
          }
        },
        {
          id: "sabotage-tuning",
          title: { en: "Sabotage Tuning", de: "Sabotage-Tuning" },
          badges: [{ en: "TOR Settings", de: "TOR Settings" }, { en: "All impostors need the mod", de: "Alle Impostoren brauchen den Mod" }, { en: "Host-authoritative (durations)", de: "Host-autoritativ (Dauern)" }],
          summary: {
            en: "Independent per-sabotage cooldowns (with per-use reduction) and custom durations for the deadly sabotages.",
            de: "Unabhängige Cooldowns pro Sabotage (mit Reduktion je Nutzung) und eigene Dauern für die tödlichen Sabotagen."
          },
          body: {
            en: "<p>Replaces Among Us's single shared sabotage cooldown with an <strong>independent timer per sabotage type</strong>. While no sabotage is active each timer ticks down on its own; when any sabotage ends, all timers reset to their maximum. The master toggle defaults off, so everything stays vanilla until you enable it.</p>"
              + tbl(["Option", "Range", "What it does"], [
                ["Sabotage Tuning", "Off / On", "Master toggle. While off, all of the below behaves like vanilla."],
                ["Minimum Cooldown (Reduction Floor)", "0–30 s", "Global lower bound the per-use reduction can never push a cooldown below."],
                ["Reactor/Meltdown · Oxygen · Communications · Lights · Airship Crash · Mushroom Mixup (Fungle) — Cooldown", "10–60 s", "Independent cooldown for each sabotage type."],
                ["… Cooldown Reduction per Use", "0–15 s", "Each use of a type lowers <em>that</em> type's cooldown by X seconds (floored at the minimum, reset every meeting)."]
              ])
              + "<p>Only the <strong>deadly</strong> sabotages additionally get a configurable duration — the others run until they are fixed:</p>"
              + tbl(["Option", "Range", "What it does"], [
                ["Reactor/Meltdown Duration", "10–90 s", "Reactor fix time (also the Polus laboratory)."],
                ["Oxygen Duration", "10–90 s", "Oxygen depletion time (Skeld)."],
                ["Airship Crash Duration", "10–120 s", "Crash-course countdown on the Airship."],
                ["Duration Overrides", "Off / On", "Own switch for the three durations above; off = vanilla durations."]
              ])
              + "<p class='note'>Map-aware: each option only applies where that sabotage exists (Reactor and the Polus laboratory are one type). The per-use reduction is counted globally for all impostors, not just whoever triggered it. Cooldowns are enforced client-side, so they require every impostor to run the mod; durations are host-authoritative and apply to all clients. Mutually exclusive with the Chance modifier's sabotage-cooldown override — while Sabotage Tuning is on, the Chance override stands down (Sabotage Tuning takes precedence).</p>",
            de: "<p>Ersetzt den einzelnen, geteilten Sabotage-Cooldown von Among Us durch einen <strong>unabhängigen Timer pro Sabotage-Typ</strong>. Solange keine Sabotage aktiv ist, zählt jeder Timer für sich herunter; endet eine Sabotage, werden alle Timer wieder auf ihr Maximum gesetzt. Der Master-Toggle ist standardmäßig aus, sodass alles vanilla bleibt, bis du ihn aktivierst.</p>"
              + tbl(["Option", "Bereich", "Funktion"], [
                ["Sabotage Tuning", "Off / On", "Master-Toggle. Solange aus, verhält sich alles Folgende wie Vanilla."],
                ["Minimum Cooldown (Reduction Floor)", "0–30 s", "Globale Untergrenze, unter die die Reduktion einen Cooldown nie drücken kann."],
                ["Reactor/Meltdown · Oxygen · Communications · Lights · Airship Crash · Mushroom Mixup (Fungle) — Cooldown", "10–60 s", "Unabhängiger Cooldown für jeden Sabotage-Typ."],
                ["… Cooldown Reduction per Use", "0–15 s", "Jede Nutzung eines Typs senkt <em>dessen</em> Cooldown um X Sekunden (begrenzt durch das Minimum, Reset in jedem Meeting)."]
              ])
              + "<p>Nur die <strong>tödlichen</strong> Sabotagen bekommen zusätzlich eine einstellbare Dauer — die übrigen laufen, bis sie repariert werden:</p>"
              + tbl(["Option", "Bereich", "Funktion"], [
                ["Reactor/Meltdown Duration", "10–90 s", "Reaktor-Fixzeit (auch das Polus-Labor)."],
                ["Oxygen Duration", "10–90 s", "Sauerstoff-Auslaufzeit (Skeld)."],
                ["Airship Crash Duration", "10–120 s", "Absturz-Countdown auf der Airship."],
                ["Duration Overrides", "Off / On", "Eigener Schalter für die drei Dauern oben; aus = Vanilla-Dauern."]
              ])
              + "<p class='note'>Map-bewusst: Jede Option greift nur dort, wo es die Sabotage gibt (Reaktor und Polus-Labor sind ein Typ). Die Reduktion je Nutzung wird global für alle Impostoren gezählt, nicht nur für den Auslöser. Cooldowns wirken client-seitig und setzen daher voraus, dass jeder Impostor den Mod hat; Dauern sind host-autoritativ und gelten für alle Clients. Schließt sich mit dem Sabotage-Cooldown-Override des Chance-Modifiers gegenseitig aus — solange Sabotage Tuning an ist, tritt der Chance-Override zurück (Sabotage Tuning hat Vorrang).</p>"
          }
        },
        {
          id: "inverted-vision",
          title: { en: "Inverted vision", de: "Invertierte Sicht" },
          badges: [{ en: "Modifier → Invert", de: "Modifier → Invert" }],
          summary: {
            en: "Inverts the screen colors (a true negative) while the Invert modifier is active.",
            de: "Invertiert die Bildschirmfarben (echtes Negativ), solange der Invert-Modifier aktiv ist."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Inverted Vision", "Off / On", "Inverts screen colors (a true color negative) during the Invert modifier."]
            ]) + "<p class='note'>No external shader file needed — uses Unity's built-in <code>Hidden/Internal-Colored</code> shader.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Inverted Vision", "Off / On", "Invertiert die Bildschirmfarben (echtes Farb-Negativ) während des Invert-Modifiers."]
            ]) + "<p class='note'>Kein externes Shader-File nötig — nutzt Unitys eingebauten <code>Hidden/Internal-Colored</code>-Shader.</p>"
          }
        },
        {
          id: "drunk-rename",
          title: { en: "Rename Invert to \"Drunk\"", de: "Invert in „Drunk\" umbenennen" },
          badges: [{ en: "Modifier → Invert", de: "Modifier → Invert" }],
          summary: {
            en: "Renames the Invert modifier (and its intro / end-screen text) to \"Drunk\", live and without a restart.",
            de: "Benennt den Invert-Modifier (samt Intro-/End-Screen-Text) live und ohne Neustart in „Drunk\" um."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Rename to Drunk", "Off / On", "Renames the Invert modifier and its description to \"Drunk\"."]
            ]) + "<p class='note'>Pure cosmetic re-theme — only changes the modifier's name and text strings, not its behaviour. Toggling it in the lobby applies instantly.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Rename to Drunk", "Off / On", "Benennt den Invert-Modifier und seine Beschreibung in „Drunk\" um."]
            ]) + "<p class='note'>Rein kosmetisches Re-Theme — ändert nur Name und Texte des Modifiers, nicht sein Verhalten. Das Umschalten in der Lobby greift sofort.</p>"
          }
        },
        {
          id: "tiebreaker",
          title: { en: "Tiebreaker quantity", de: "Tiebreaker-Anzahl" },
          badges: [{ en: "Modifier → Tiebreaker", de: "Modifier → Tiebreaker" }],
          summary: {
            en: "Allows up to 3 Tiebreakers at once.",
            de: "Erlaubt bis zu 3 Tiebreaker gleichzeitig."
          },
          body: {
            en: tbl(["Option", "Values", "What it does"], [
              ["Tiebreaker Quantity (max 3)", "1 / 2 / 3", "Allows up to 3 Tiebreakers at once."]
            ]) + "<p class='note'>On a tie, the candidate with the most Tiebreaker votes wins. If those Tiebreakers are also tied, it stays a tie.</p>",
            de: tbl(["Option", "Werte", "Funktion"], [
              ["Tiebreaker Quantity (max 3)", "1 / 2 / 3", "Erlaubt bis zu 3 Tiebreaker gleichzeitig."]
            ]) + "<p class='note'>Bei einem Unentschieden gewinnt der Kandidat mit den meisten Tiebreaker-Stimmen. Sind auch diese Tiebreaker im Gleichstand, bleibt es ein Tie.</p>"
          }
        }
      ]
    },
    {
      id: "assignment",
      title: { en: "Role assignment", de: "Rollenzuweisung" },
      intro: {
        en: "Three host-side features that change how roles and modifiers are handed out: a secret random Impostor count, up to three solo Jesters, and modifier chances that finally mean what they say.",
        de: "Drei host-seitige Features, die verändern, wie Rollen und Modifier vergeben werden: eine geheime zufällige Impostor-Anzahl, bis zu drei Solo-Jester und Modifier-Chancen, die endlich bedeuten, was sie sagen."
      },
      entries: [
        {
          id: "impostor-count-range",
          title: { en: "Random Impostor count (Min/Max)", de: "Zufällige Impostor-Anzahl (Min/Max)" },
          badges: [{ en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "The host rolls the Impostor count once per game between Min and Max; every visible surface shows the maximum, so the real number stays secret.",
            de: "Der Host würfelt die Impostor-Anzahl einmal pro Spiel zwischen Min und Max; jede sichtbare Fläche zeigt das Maximum, die echte Zahl bleibt geheim."
          },
          body: {
            en: "<p>With <em>Random Impostor Count</em> on, the host rolls the actual Impostor count once per game between the configured minimum and maximum (each 1–5; above 3 only makes sense in lobbies above 15 players), right before roles are assigned. Secrecy is the point: lobby and intro always display the <strong>maximum</strong>, and the intro team view is additionally obscured when a single Impostor plus a possible Spy would give the number away. Because TOR normally enables the Spy only with 2+ Impostors (which itself would leak the roll), the Spy stays in the pool whenever the configured maximum is at least 2. Two mutually exclusive Sidekick modes hook in when TOR's \"Jackal Can Create A Sidekick\" is on: <em>Sidekick Only Fills A Missing Impostor</em> guarantees the Jackal the button exactly when fewer Impostors spawned than the maximum, and <em>Chance That The Jackal Can Create A Sidekick</em> rolls a per-game percentage instead.</p>" + tbl(["Option", "Default", "What it does"], [
              ["Random Impostor Count", "Off", "Enables the random roll."],
              ["Minimum Impostors", "1", "Lower bound of the roll (1–5)."],
              ["Maximum Impostors", "2", "Upper bound of the roll and the number everyone sees (1–5)."],
              ["Allow More Impostors Than Vanilla", "Off", "Off: the roll stays inside the vanilla table for the lobby size (up to 6 players 1, up to 8 players 2, up to 15 players 3, up to 20 players 4, above 5), because the count is secret and the crew cannot price in more."],
              ["Sidekick Only Fills A Missing Impostor", "Off", "Jackal gets the Sidekick button exactly when Impostors < Max."],
              ["Chance That The Jackal Can Create A Sidekick", "100%", "Per-game rolled chance (0–100); 100% = pure TOR behaviour."]
            ]),
            de: "<p>Mit <em>Random Impostor Count</em> würfelt der Host die tatsächliche Impostor-Anzahl einmal pro Spiel zwischen konfiguriertem Minimum und Maximum (je 1–5; über 3 nur in Lobbys über 15 Spielern sinnvoll), direkt bevor die Rollen vergeben werden. Die Geheimhaltung ist der Kern: Lobby und Intro zeigen immer das <strong>Maximum</strong>, und die Intro-Team-Anzeige wird zusätzlich verschleiert, wenn ein einzelner Impostor plus möglicher Spy die Zahl verraten würde. Weil TOR den Spy normalerweise nur bei 2+ Impostoren aktiviert (was selbst schon den Wurf leaken würde), bleibt der Spy im Pool, sobald das konfigurierte Maximum mindestens 2 ist. Zwei sich ausschließende Sidekick-Modi greifen, wenn TORs \"Jackal Can Create A Sidekick\" an ist: <em>Sidekick Only Fills A Missing Impostor</em> garantiert dem Jackal den Button genau dann, wenn weniger Impostoren gespawnt sind als das Maximum, und <em>Chance That The Jackal Can Create A Sidekick</em> würfelt stattdessen eine Pro-Spiel-Prozentchance.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["Random Impostor Count", "Off", "Aktiviert den Zufalls-Wurf."],
              ["Minimum Impostors", "1", "Untergrenze des Wurfs (1–5)."],
              ["Maximum Impostors", "2", "Obergrenze des Wurfs und die Zahl, die alle sehen (1–5)."],
              ["Allow More Impostors Than Vanilla", "Off", "Aus: der Wurf bleibt im Vanilla-Rahmen der Lobbygröße (bis 6 Spieler 1, bis 8 Spieler 2, bis 15 Spieler 3, bis 20 Spieler 4, darüber 5), weil die Zahl geheim ist und die Crew mehr nicht einplanen kann."],
              ["Sidekick Only Fills A Missing Impostor", "Off", "Jackal bekommt den Sidekick-Button genau dann, wenn Impostoren < Max."],
              ["Chance That The Jackal Can Create A Sidekick", "100%", "Pro Spiel gewürfelte Chance (0–100); 100% = pures TOR-Verhalten."]
            ])
          }
        },
        {
          id: "multi-jester",
          title: { en: "Multi-Jester", de: "Multi-Jester" },
          summary: {
            en: "Up to three Jesters per round, each winning alone. Extra Jesters are drawn from the leftover plain crewmates.",
            de: "Bis zu drei Jester pro Runde, jeder gewinnt allein. Zusätzliche Jester kommen aus den übrigen reinen Crewmates."
          },
          body: {
            en: "<p><em>Jester Quantity</em> (1–3, default 1) allows extra Jesters, drawn randomly from the remaining plain crewmates after TOR's role assignment (only when TOR spawned a Jester at all; in Role Draft rounds extra Jester picks are enabled through a placeholder-role trick). Every Jester wins <strong>alone</strong>: whoever gets voted out is the sole winner, and every other Jester is removed from the winner list at any other game end. The mod patches every spot where TOR asks \"is this the Jester?\" (role display, fake tasks, Impostor vision, killer status, ejection text, win trigger), so extra Jesters behave exactly like the original. The feature automatically falls back to a single Jester when not all players have the mod.</p>",
            de: "<p><em>Jester Quantity</em> (1–3, Default 1) erlaubt zusätzliche Jester, zufällig aus den verbleibenden reinen Crewmates nach TORs Rollenzuweisung gezogen (nur wenn TOR überhaupt einen Jester gespawnt hat; in Role-Draft-Runden werden weitere Jester-Picks über einen Platzhalter-Rollen-Trick ermöglicht). Jeder Jester gewinnt <strong>allein</strong>: Wer rausgewählt wird, ist alleiniger Sieger, und jeder andere Jester wird bei jedem anderen Spielende aus der Siegerliste entfernt. Der Mod flickt jede Stelle, an der TOR \"ist das der Jester?\" fragt (Rollenanzeige, Fake-Tasks, Impostor-Sicht, Killer-Status, Verbannungstext, Sieg-Auslösung), sodass sich zusätzliche Jester exakt wie das Original verhalten. Das Feature fällt automatisch auf einen einzelnen Jester zurück, wenn nicht alle Spieler den Mod haben.</p>"
          }
        },
        {
          id: "true-modifier-chances",
          title: { en: "True modifier chances", de: "Echte Modifier-Chancen" },
          badges: [{ en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "10% finally means 10%: every modifier is rolled once per round against its real percentage instead of TOR's relative ticket lottery.",
            de: "10% heißt endlich 10%: Jeder Modifier wird einmal pro Runde echt gegen seinen Prozentsatz gewürfelt, statt TORs relativer Ticket-Lotterie."
          },
          body: {
            en: "<p><strong>Problem:</strong> TOR treats modifier percentages as relative lottery tickets, not probabilities. With enough free modifier slots even a 10% modifier spawns almost every round, and with few slots a 90% modifier is often missing.</p><p><strong>Fix:</strong> with <em>True Modifier Chances</em> on, every modifier (and every copy of quantity modifiers) is rolled once per round against its actual configured percentage before TOR assigns. Winners go through TOR's own assignment machinery as guaranteed, losers are dropped for the round; the Min/Max modifier limit then acts as a pure upper cap with random trimming. The Lover is untouched (TOR already rolls it correctly). Host-side only and compatible with plain TOR clients.</p>",
            de: "<p><strong>Problem:</strong> TOR behandelt Modifier-Prozente als relative Lose, nicht als Wahrscheinlichkeiten. Mit genug freien Modifier-Slots spawnt selbst ein 10%-Modifier fast jede Runde, mit wenigen Slots fehlt oft sogar ein 90%-Modifier.</p><p><strong>Fix:</strong> Mit <em>True Modifier Chances</em> wird jeder Modifier (und jede Kopie von Mengen-Modifiern) einmal pro Runde echt gegen seinen konfigurierten Prozentsatz gewürfelt, bevor TOR zuweist. Gewinner laufen als garantiert durch TORs eigene Zuweisungsmaschinerie, Verlierer setzen die Runde aus; das Min/Max-Modifier-Limit wirkt dann als reine Obergrenze mit zufälligem Kürzen. Der Lover bleibt unangetastet (TOR würfelt ihn bereits korrekt). Rein host-seitig und kompatibel mit reinen TOR-Clients.</p>"
          }
        }
      ]
    },
    {
      id: "newcomer-shield",
      title: { en: "Kill shields", de: "Kill-Schilde" },
      intro: {
        en: "Two shields of our own — a free first round for newcomers, and a safe spawn zone — plus the full table of which shield stops which interaction.",
        de: "Zwei eigene Schilde — eine freie erste Runde für Neulinge und eine sichere Spawnzone — plus die vollständige Tabelle, welches Schild welche Interaktion aufhält."
      },
      entries: [
        {
          id: "newcomer-shield-core",
          title: { en: "How the shield works", de: "Wie das Schild funktioniert" },
          badges: [{ en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Players new to the session cannot be killed or even targeted until the first meeting, by vanilla kills and TOR role kills alike. A gold outline marks them.",
            de: "Session-Neulinge können bis zum ersten Meeting weder getötet noch überhaupt anvisiert werden, von Vanilla-Kills wie von TOR-Rollen-Kills. Eine goldene Outline markiert sie."
          },
          body: {
            en: "<p>With <em>Protect Players New To This Session</em> on, a player joining the host's session for the first time gets a shield for their very first round: they cannot be killed, neither by vanilla Impostor kills nor by TOR role kills (Sheriff, Jackal, Vampire and friends). Attackers cannot even pick them as a target, so a role that suicides on a failed kill never fires in the first place. <strong>Peaceful abilities are exempt</strong>: the Medic can still shield them, the Tracker still tracks them, the Shifter still shifts. <strong>Being recruited is not being killed</strong>, so the Jackal can still pick a shielded newcomer as his Sidekick — his kill on that same player stays refused, on the host and on his own client, and the exception closes again the moment his sidekick exists. The shield ends exactly at the first meeting, never later, so it can never decide a game. Shielded players carry a <strong>gold</strong> outline (deliberately neither the Medic cyan nor the first-kill blue), and the killer optionally learns why the kill failed. Lover cascades are deliberately not suppressed: the shield guards against being killed, not against the lover bond.</p>",
            de: "<p>Mit <em>Protect Players New To This Session</em> bekommt ein Spieler, der zum ersten Mal in der Session des Hosts mitspielt, ein Schild für seine allererste Runde: Er kann nicht getötet werden, weder von Vanilla-Impostor-Kills noch von TOR-Rollen-Kills (Sheriff, Jackal, Vampire und Co.). Angreifer können ihn nicht einmal als Ziel auswählen, eine Rolle mit Selbstmord bei Fehlkill schießt also gar nicht erst. <strong>Friedliche Fähigkeiten sind ausgenommen</strong>: Der Medic kann ihn weiterhin schilden, der Tracker ihn verfolgen, der Shifter mit ihm tauschen. <strong>Rekrutiert zu werden ist nicht getötet zu werden</strong>, deshalb kann der Jackal einen geschützten Neuling weiterhin als Sidekick anwerben — sein Kill auf denselben Spieler bleibt abgelehnt, auf dem Host wie auf seinem eigenen Client, und die Ausnahme schließt sich wieder, sobald sein Sidekick existiert. Das Schild endet exakt beim ersten Meeting, nie später, damit es nie ein Spiel entscheidet. Geschützte tragen eine <strong>goldene</strong> Outline (bewusst weder Medic-Cyan noch Erste-Kill-Blau), und der Killer erfährt optional, warum der Kill fehlschlug. Lover-Kaskaden werden bewusst nicht unterdrückt: Das Schild schützt vor dem Getötetwerden, nicht vor der Lover-Bindung.</p>"
          }
        },
        {
          id: "newcomer-shield-session",
          title: { en: "Session rules & host control", de: "Session-Regeln & Host-Kontrolle" },
          summary: {
            en: "\"New\" is tracked per account (product user ID, then friend code, then name) across the session, the very first lobby counts as the regular group, and the host can mark or unmark anyone by hand.",
            de: "\"Neu\" wird pro Account (Produkt-User-ID, dann Friend-Code, dann Name) über die Session verfolgt, die allererste Lobby gilt als Stammgruppe, und der Host kann jeden von Hand markieren oder demarkieren."
          },
          body: {
            en: "<p>The host tracks who has already played this session by <strong>account</strong> (product user ID first, then friend code, then name; see Player memory follows the account). The very first lobby of a session is the grace period: nobody counts as new there, that is the regular group. From the second round on, an unknown account means protection. The host can also mark players as new or revoke the shield manually in a lobby panel, and the hand mark beats the automatic in both directions. The session state survives a restart or crash for 10 minutes, after which the session genuinely starts over.</p>",
            de: "<p>Der Host verfolgt per <strong>Account</strong>, wer in dieser Session schon gespielt hat (zuerst Produkt-User-ID, dann Friend-Code, dann Name; siehe Das Spieler-Gedächtnis folgt dem Account). Die allererste Lobby einer Session ist die Gnadenfrist: Dort zählt niemand als neu, das ist die Stammgruppe. Ab der zweiten Runde bedeutet ein unbekannter Account Schutz. Der Host kann Spieler außerdem in einem Lobby-Panel von Hand als neu markieren oder das Schild entziehen, und die Handmarkierung schlägt die Automatik in beide Richtungen. Der Session-Zustand übersteht einen Neustart oder Crash für 10 Minuten, danach beginnt die Session wirklich von vorn.</p>"
          }
        },
        {
          id: "player-identity",
          title: { en: "Player memory follows the account", de: "Das Spieler-Gedächtnis folgt dem Account" },
          summary: {
            en: "Newcomer shield, early-death history and evening statistics recognise players by account, not by name.",
            de: "Newcomer-Schild, Frühtod-Historie und Abend-Statistik erkennen Spieler am Account, nicht am Namen."
          },
          body: {
            en: "<p>The newcomer shield (\"first join\"), the early-death history with the host's exceptions and the evening statistics recognise players by their account's <strong>product user ID</strong>, then by <strong>friend code</strong>, then by <strong>name</strong>. Renaming no longer resets anyone's statistics.</p><ul><li>Entries stored under a friend code move to the account automatically, duplicates are merged.</li><li>Entries stored under a name stay where they are and are never handed to someone else with the same name (another server, a common name).</li><li>The log lines <code>[PlayerIdentity] ...</code> show who was recognised by ID, by friend code only or by name only.</li></ul><p>Unknown's Collection uses the same order to decide whether it is still the same person behind a slot in its player-colour requests.</p>",
            de: "<p>Das Newcomer-Schild (\"first join\"), die Frühtod-Historie mit den Ausnahmen des Hosts und die Abend-Statistik erkennen Spieler an der <strong>Produkt-User-ID</strong> ihres Accounts, dann am <strong>Friend-Code</strong>, dann am <strong>Namen</strong>. Eine Umbenennung setzt niemandes Statistik mehr zurück.</p><ul><li>Einträge unter einem Friend-Code ziehen automatisch auf den Account um, Dubletten werden zusammengeführt.</li><li>Einträge unter einem Namen bleiben, wo sie sind, und werden nie an jemand anderen mit demselben Namen vergeben (anderer Server, häufiger Name).</li><li>Die Log-Zeilen <code>[PlayerIdentity] ...</code> zeigen, wer per ID, nur per Friend-Code oder nur per Namen erkannt wurde.</li></ul><p>Unknown's Collection nutzt dieselbe Reihenfolge, um bei seinen Farbwechsel-Anfragen zu entscheiden, ob hinter einem Platz noch dieselbe Person sitzt.</p>"
          }
        },
        {
          id: "anti-start-kill",
          title: { en: "Anti Start Kill: the spawn is a safe zone", de: "Anti Start Kill: Der Spawn ist eine Schutzzone" },
          badges: [{ en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Nobody kills (or sidekicks) until both sides have left the spawn area once. A green outline marks who is still protected.",
            de: "Niemand tötet (oder sidekickt), bis beide Seiten den Startbereich einmal verlassen haben. Eine grüne Outline zeigt, wer noch geschützt ist."
          },
          body: {
            en: "<p>The classic start kill decides a round before it begins: somebody camps the Dropship and stabs a player who is still reading their role card. With <em>Anti Start Kill</em> on, every player carries one flag — <em>has left the spawn area once</em> — and a kill needs both flags, the killer's and the victim's. The zone is the spawn <strong>room</strong> itself (Dropship, Cafeteria, Launchpad), read from the map at round start, so nothing is hard-coded per map; only a spawn that resolves to no room at all (the Fungle beach) falls back to a circle. Teleport-style jumps in the opening seconds re-record the spawn instead of counting as leaving, so an Airship spawn select or a vent hop never hands out a free kill.</p><p>Any meeting ends all remaining protection for good — the rule covers the round opening, never the mid-game. Two optional global caps answer the spawn camper: protection can also end after a time limit or after a number of fixed sabotages. As with the newcomer shield, peaceful abilities are exempt, and the whole feature is off by default.</p>",
            de: "<p>Der klassische Start-Kill entscheidet eine Runde, bevor sie beginnt: Jemand campt das Dropship und ersticht einen Spieler, der noch seine Rollenkarte liest. Mit <em>Anti Start Kill</em> trägt jeder Spieler ein Flag — <em>hat den Startbereich einmal verlassen</em> — und ein Kill braucht beide Flags, das des Killers und das des Opfers. Die Zone ist der Spawn-<strong>Raum</strong> selbst (Dropship, Cafeteria, Launchpad), beim Rundenstart aus der Map gelesen, also nichts pro Map fest verdrahtet; nur ein Spawn, der gar keinen Raum auflöst (der Fungle-Strand), fällt auf einen Kreis zurück. Teleport-Sprünge in den ersten Sekunden zeichnen den Spawn neu auf, statt als Verlassen zu zählen, damit ein Airship-Spawn-Select oder ein Vent-Hop nie einen Freikill verschenkt.</p><p>Jedes Meeting beendet allen verbliebenen Schutz endgültig — die Regel deckt die Rundeneröffnung ab, nie die Spielmitte. Zwei optionale globale Deckel beantworten den Spawn-Camper: Der Schutz kann zusätzlich nach einem Zeitlimit oder nach einer Anzahl behobener Sabotagen enden. Wie beim Newcomer-Schild sind friedliche Fähigkeiten ausgenommen, und das ganze Feature ist standardmäßig aus.</p>"
          }
        },
        {
          id: "shield-matrix",
          title: { en: "Which shield stops what", de: "Welches Schild hält was" },
          summary: {
            en: "The full matrix: every kill and every targeted ability against all seven shields in TOR, Unknown's Collection and Forgotten Fixes.",
            de: "Die vollständige Matrix: jeder Kill und jede Zielaktion gegen alle sieben Schilde aus TOR, Unknown's Collection und Forgotten Fixes."
          },
          body: {
            en: "<p>Seven shields can protect a player at once, and whether one applies comes down to a single question: does the kill go through TOR's shared kill check, or does it have a path of its own? Everything in the first table asks that check, so <strong>all seven shields hold at once</strong>. Everything in the second table has its own death path and asks no shield at all, unless it brings its own check.</p>"
              + SHIELD_LEGEND.en
              + "<p><strong>Kills through TOR's kill check</strong></p>" + shieldTbl("en", SHIELD_FUNNEL)
              + "<p><strong>Kills that bypass the check</strong></p>" + shieldTbl("en", SHIELD_BYPASS)
              + "<p><strong>Abilities that target without killing</strong> — since 2026-08-18 these announce themselves as peaceful, so both of our shields let them through. Planting the Maniac's bomb stays blocked: that one is the attack, the blast is only its delay.</p>"
              + shieldTbl("en", SHIELD_PEACEFUL)
              + "<p><strong>Notes.</strong> Armored does not cleanly abort a kill, it blanks it: the victim survives, the armor breaks, the attacker still loses their cooldown. The Guesser only knows the Medic shield (TOR option <em>Guesser Kills Through Shield</em>); our own <em>Unguessable After Shield Saved A Kill</em> additionally takes the Time Master out of the guess list once his time shield has saved him. The Maniac's <em>Pierces Shield</em> option reaches the Medic and Time Master shields only. The Poisoner is answered by the Medic's antidote, not by a shield. Roles that never offer the not-grown-up Mini as a target fail before the check even runs.</p>"
              + "<p><strong>Outside the matrix.</strong> The Werewolf survives one Sheriff bullet in wolf form (the Hunter always kills him, traps only wound); the Illusionist's clone wears a fake shield and never dies; the Hide'n'Seek prey has its own rewinding time shield; a Submerged elevator suppresses kills while you ride it; and the Deputy's handcuffs block the attacker rather than protecting the victim. Only the newcomer shield and the spawn zone are additionally enforced host-side, so they hold even against a client without the mods.</p>",
            de: "<p>Sieben Schilde können einen Spieler gleichzeitig schützen, und ob eines greift, hängt an einer einzigen Frage: Läuft die Tötung durch TORs gemeinsame Kill-Prüfung oder hat sie einen eigenen Weg? Alles in der ersten Tabelle fragt diese Prüfung, dort halten <strong>alle sieben Schilde gleichzeitig</strong>. Alles in der zweiten Tabelle hat einen eigenen Todespfad und fragt gar kein Schild, sofern es keine eigene Prüfung mitbringt.</p>"
              + SHIELD_LEGEND.de
              + "<p><strong>Tötungen durch TORs Kill-Prüfung</strong></p>" + shieldTbl("de", SHIELD_FUNNEL)
              + "<p><strong>Tötungen an der Prüfung vorbei</strong></p>" + shieldTbl("de", SHIELD_BYPASS)
              + "<p><strong>Aktionen mit Ziel, aber ohne Tötung</strong> — seit dem 18.08.2026 melden sie sich als friedlich an, beide eigenen Schilde lassen sie durch. Das Pflanzen der Maniac-Bombe bleibt gesperrt: Das ist der Angriff, die Explosion nur seine Verzögerung.</p>"
              + shieldTbl("de", SHIELD_PEACEFUL)
              + "<p><strong>Anmerkungen.</strong> Armored bricht einen Kill nicht sauber ab, sie macht ihn zur Platzpatrone: Das Opfer überlebt, die Panzerung zerbricht, der Angreifer verliert trotzdem seinen Cooldown. Der Guesser kennt nur das Medic-Schild (TOR-Option <em>Guesser Kills Through Shield</em>); unser <em>Unguessable After Shield Saved A Kill</em> nimmt den Time Master zusätzlich aus der Guesser-Liste, sobald sein Zeitschild ihn einmal gerettet hat. Die <em>Pierces Shield</em>-Option des Maniac erreicht nur das Medic- und das Time-Master-Schild. Gegen Gift hilft das Gegenmittel des Medics, kein Schild. Rollen, die ein nicht ausgewachsenes Mini gar nicht erst als Ziel anbieten, scheitern schon vor der Prüfung.</p>"
              + "<p><strong>Außerhalb der Matrix.</strong> Der Werewolf überlebt in Wolfsform eine Sheriff-Kugel (der Hunter tötet ihn immer, Fallen verwunden nur); der Klon des Illusionist trägt ein Schein-Schild und stirbt nie; der Hunted im Hide'n'Seek hat sein eigenes zurückspulendes Zeitschild; ein Submerged-Aufzug unterdrückt Kills während der Fahrt; und die Handschellen des Deputy blockieren den Angreifer, statt das Opfer zu schützen. Nur Newcomer-Schild und Spawnzone sind zusätzlich host-seitig abgesichert und halten damit auch gegen einen Client ohne die Mods.</p>"
          }
        }
      ]
    },
    {
      id: "early-death",
      title: { en: "Early-death shield", de: "Frühtod-Schild" },
      intro: { en: "A pink shield for players who get killed much earlier than the rest of the lobby, and statistics everyone can look at.", de: "Ein pinkes Schild für Spieler, die viel früher sterben als der Rest der Lobby, und eine Statistik, die jeder ansehen kann." },
      entries: [
        {
          id: "early-death-core",
          title: { en: "How the shield works", de: "So funktioniert das Schild" },
          summary: { en: "Every client records how much of each round a player survives. Players far below the lobby average cannot be killed before the first meeting.", de: "Jeder Client zeichnet auf, wie viel jeder Runde ein Spieler überlebt. Wer weit unter dem Lobby-Schnitt liegt, kann vor dem ersten Meeting nicht getötet werden." },
          body: {
            en: "<p>Per round the survived share of the playing time is recorded (meetings not counted), over the last 20 rounds per player. Only kills by someone else count: kills, guesses, bombs, arson and witch exiles; other deaths leave the round out. The host compares every player with the average of all qualified players in the lobby; whoever is below the threshold gets the pink shield for the next round, the same protection as the newcomer shield. Shielded rounds keep counting, so the shield regulates itself instead of sticking forever. The host can force the shield on or off per player; these decisions are saved.</p>" + tbl(["Option", "Default", "What it does"], [
              ["Protect Players Who Often Die Early", "Off", "Turns the shield on."],
              ["Tell The Killer Why The Kill Failed", "On", "The killer sees a short explanation."],
              ["Shield During The First Meeting", "Ends Before The Meeting", "Or it also blocks votes, guesses or both."],
              ["Shield Below % Of The Lobby Average", "60%", "40% to 80%."],
              ["Minimum Recorded Rounds", "5", "Fewer rounds and a player is not compared yet."],
              ["Maximum Shielded Players", "1", "Up to 3 per round."]
            ]),
            de: "<p>Pro Runde wird der überlebte Anteil der Spielzeit aufgezeichnet (Meetings nicht mitgezählt), über die letzten 20 Runden je Spieler. Es zählen nur Tode durch andere: Kills, Guesses, Bomben, Brandstiftung und Witch-Exiles; andere Tode lassen die Runde aus. Der Host vergleicht jeden Spieler mit dem Schnitt aller qualifizierten Spieler der Lobby; wer unter der Schwelle liegt, bekommt für die nächste Runde das pinke Schild, derselbe Schutz wie beim Neulings-Schild. Geschützte Runden zählen weiter mit, das Schild regelt sich also selbst, statt ewig zu bleiben. Der Host kann das Schild pro Spieler erzwingen oder ausschließen; diese Entscheidungen werden gespeichert.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["Protect Players Who Often Die Early", "Off", "Schaltet das Schild ein."],
              ["Tell The Killer Why The Kill Failed", "On", "Der Killer sieht eine kurze Erklärung."],
              ["Shield During The First Meeting", "Ends Before The Meeting", "Oder es sperrt auch Stimmen, Guesses oder beides."],
              ["Shield Below % Of The Lobby Average", "60%", "40% bis 80%."],
              ["Minimum Recorded Rounds", "5", "Mit weniger Runden wird ein Spieler noch nicht verglichen."],
              ["Maximum Shielded Players", "1", "Bis zu 3 pro Runde."]
            ])
          }
        },
        {
          id: "early-death-stats",
          title: { en: "Statistics for everyone", de: "Statistik für alle" },
          summary: { en: "In the lobby every player can see everyone's numbers, their own and the lobby average included, plus how each compares.", de: "In der Lobby kann jeder die Zahlen aller sehen, seine eigenen und den Lobby-Schnitt eingeschlossen, samt Vergleich." },
          body: {
            en: "<p>Players who are not the host get an <strong>Early-death stats</strong> button in the lower left. It lists every player with recorded rounds, survived share and percentage of the lobby average, the average and the threshold, and one sentence just for you (\"You survive 62% of a round, that is 125% of the lobby average\"); your own row is highlighted. The numbers are the host's, because only the host's records decide the shield: the host sends them whenever they change and when someone opens the view. Host decisions are shown openly as <em>forced by host</em> or <em>excluded by host</em>, the same as in the host's own panel, which now also shows the percentage of the average.</p>",
            de: "<p>Wer nicht Host ist, bekommt unten links einen Knopf <strong>Frühtod-Statistik</strong>. Er listet jeden Spieler mit aufgezeichneten Runden, überlebtem Anteil und Prozent vom Lobby-Schnitt, dazu Schnitt und Schwelle und einen Satz nur für dich (\"Du überlebst 62% einer Runde, das sind 125% vom Lobby-Schnitt\"); deine Zeile ist hervorgehoben. Es sind die Zahlen des Hosts, weil nur seine Aufzeichnung über das Schild entscheidet: Der Host schickt sie, sobald sie sich ändern und wenn jemand die Ansicht öffnet. Host-Entscheidungen stehen offen als <em>forced by host</em> bzw. <em>excluded by host</em> da, genau wie im Host-Panel, das jetzt ebenfalls das Verhältnis zum Schnitt zeigt.</p>"
          }
        }
      ]
    },
    {
      id: "evening",
      title: { en: "Game evening: statistics, kill feed, replay", de: "Spieleabend: Statistik, Kill-Feed, Rückblick" },
      intro: { en: "Numbers and titles for the whole evening, a kill feed for ghosts and a replay of the last round, for the host also through every player's eyes.", de: "Zahlen und Titel für den ganzen Abend, ein Kill-Feed für Geister und ein Rückblick auf die letzte Runde, für den Host auch mit den Augen jedes Spielers." },
      entries: [
        {
          id: "session-stats",
          title: { en: "Session statistics", de: "Session-Statistik" },
          summary: { en: "A lobby panel for everyone with the host's numbers of this evening: rounds, wins, meetings survived, kills and three pie charts per player.", de: "Ein Lobby-Panel für alle mit den Zahlen des Hosts für diesen Abend: Runden, Siege, überlebte Meetings, Kills und drei Kreisdiagramme pro Spieler." },
          body: {
            en: "<p>In the lobby every player gets a <strong>Session stats</strong> button. On the left: every player with rounds, win rate, average meetings survived, average share of a round survived and kills. On the right: the clicked player (yourself by default) with wins per team, most played roles and three pie charts in player colours: <strong>How rounds ended</strong>, <strong>Killed by</strong> and <strong>Killed</strong>.</p><p>Like the early-death statistics it is host-authoritative: every client records, but only what the host sends is shown, so everybody sees the same numbers. A session ends after 120 minutes without a round (at most 24 hours). While this or any other Forgotten Fixes lobby panel is open, the host's Start button does nothing.</p>" + tbl(["Option", "Default", "What it does"], [
              ["Session Statistics In The Lobby", "On", "Shows the button for everyone."]
            ]),
            de: "<p>In der Lobby bekommt jeder Spieler einen Knopf <strong>Session stats</strong>. Links: jeder Spieler mit Runden, Siegquote, Ø überlebten Meetings, Ø überlebtem Anteil einer Runde und Kills. Rechts: der angeklickte Spieler (standardmäßig du selbst) mit Siegen je Team, meistgespielten Rollen und drei Kreisdiagrammen in Spielerfarben: <strong>How rounds ended</strong>, <strong>Killed by</strong> und <strong>Killed</strong>.</p><p>Wie die Frühtod-Statistik ist sie host-autoritativ: jeder Client zeichnet auf, angezeigt wird nur, was der Host schickt, also sehen alle dieselben Zahlen. Eine Session endet nach 120 Minuten ohne Runde (höchstens 24 Stunden). Solange dieses oder ein anderes Lobby-Panel von Forgotten Fixes offen ist, tut der Start-Knopf des Hosts nichts.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["Session Statistics In The Lobby", "On", "Zeigt den Knopf für alle."]
            ])
          }
        },
        {
          id: "session-titles",
          title: { en: "Titles of the evening", de: "Titel des Abends" },
          summary: { en: "Nine titles, available after every round, and a host button that shows them to everyone at the end of the evening.", de: "Neun Titel, nach jeder Runde abrufbar, und ein Host-Knopf, der sie am Ende des Abends allen zeigt." },
          body: {
            en: "<p>The second tab of the statistics hands out titles: <strong>Serial Killer</strong>, <strong>Survivor</strong>, <strong>Lucky Charm</strong>, <strong>Unlucky</strong>, <strong>Chatterbox</strong>, <strong>Most Wanted</strong>, <strong>Nemesis</strong> (a killer and victim pair), <strong>Allrounder</strong> and <strong>Mastermind</strong>. A tie shares the title (at most three holders).</p><p><strong>End of the evening:</strong> in the titles tab the host has the button <strong>Show titles to everyone</strong>. It opens the titles panel with the heading 'End of the evening' for everybody in the lobby.</p>",
            de: "<p>Der zweite Reiter der Statistik vergibt Titel: <strong>Serial Killer</strong>, <strong>Survivor</strong>, <strong>Lucky Charm</strong>, <strong>Unlucky</strong>, <strong>Chatterbox</strong>, <strong>Most Wanted</strong>, <strong>Nemesis</strong> (ein Killer-Opfer-Paar), <strong>Allrounder</strong> und <strong>Mastermind</strong>. Ein Gleichstand teilt den Titel (höchstens drei Halter).</p><p><strong>Ende des Abends:</strong> im Titel-Reiter hat der Host den Knopf <strong>Show titles to everyone</strong>. Er öffnet bei allen in der Lobby das Titel-Panel mit der Überschrift 'End of the evening'.</p>"
          }
        },
        {
          id: "end-screen-history",
          title: { en: "Role history and wrong guesses on the end screen", de: "Rollenverlauf und Fehlschüsse auf dem Endbildschirm" },
          summary: {
            en: "Whoever changed roles shows every role they held; a guesser who shot themselves gets a note. Only at the end, never during the round.",
            de: "Wer die Rolle gewechselt hat, zeigt jede gehaltene Rolle; ein Guesser, der sich selbst erschossen hat, bekommt einen Vermerk. Nur am Ende, nie während der Runde."
          },
          body: {
            en: "<p><strong>Role history:</strong> whoever changed roles during the round shows every role they held, joined by an arrow: <code>Deputy → Sheriff</code>, <code>Sidekick → Jackal</code>, <code>Thief → Sheriff</code>, promotions of Unknown's Collection, the Mixer swap, changes made with a host tool. If the end screen's font has no arrow glyph, it shows <code>-&gt;</code> instead. Nothing is shown during the round.</p><p><strong>Wrong guesses:</strong> a guesser who shot themselves gets a red note on their line, for example \"wrong guess: Red as Sheriff\". Only at the end, never during the round, because it would tell everyone what the target is not.</p><p>Both are kept per player. If two players share a name at the end of a game, nothing is added for them instead of mixing their histories.</p>",
            de: "<p><strong>Rollenverlauf:</strong> Wer während der Runde die Rolle gewechselt hat, zeigt jede gehaltene Rolle, durch einen Pfeil verbunden: <code>Deputy → Sheriff</code>, <code>Sidekick → Jackal</code>, <code>Thief → Sheriff</code>, Beförderungen aus Unknown's Collection, der Tausch des Mixers, Änderungen mit einem Host-Werkzeug. Hat die Schrift des Endbildschirms kein Pfeil-Zeichen, steht stattdessen <code>-&gt;</code>. Während der Runde wird nichts angezeigt.</p><p><strong>Fehlschüsse:</strong> Ein Guesser, der sich selbst erschossen hat, bekommt eine rote Notiz auf seiner Zeile, zum Beispiel \"wrong guess: Red as Sheriff\". Nur am Ende, nie während der Runde, denn sie würde allen verraten, was das Ziel nicht ist.</p><p>Beides wird pro Spieler geführt. Teilen sich am Spielende zwei Spieler einen Namen, wird für sie nichts ergänzt, statt ihre Verläufe zu vermischen.</p>"
          }
        },
        {
          id: "ghost-killfeed",
          title: { en: "Kill feed for ghosts", de: "Kill-Feed für Geister" },
          summary: { en: "Dead players see every death of the round with killer, victim and, if TOR allows it, roles. Off by default.", de: "Tote sehen jeden Tod der Runde mit Killer, Opfer und, wenn TOR es erlaubt, Rollen. Standardmäßig aus." },
          body: {
            en: "<p>Dead players see <strong>Deaths this round</strong> on the right: killer and victim for every kind of death TOR records (kill, exile, guess, bomb, arson, witch curse, lover or lawyer, misfire, failed shift, disconnect). Newest on top, at most eight lines, hidden during meetings. Roles are only shown when TOR's 'Ghosts See Roles' is on: the feed never shows ghosts more than TOR itself does. Living players see nothing. When another mod kills through TOR's murder path with the victim as killer (a trap, a ritual), the feed says for example \"Red died (trap)\" instead of showing a self-kill, and the end screen does not count it as the victim's kill.</p>" + tbl(["Option", "Default", "What it does"], [
              ["Kill Feed For Ghosts", "Off", "Turns the feed on."]
            ]),
            de: "<p>Tote sehen rechts <strong>Deaths this round</strong>: Killer und Opfer für jede Todesart, die TOR aufzeichnet (Kill, Rauswurf, Guess, Bombe, Brand, Hexenfluch, Lover oder Lawyer, Fehlschuss, missglückter Shift, Disconnect). Neueste oben, höchstens acht Zeilen, im Meeting ausgeblendet. Rollen erscheinen nur, wenn TORs 'Ghosts See Roles' an ist: der Feed zeigt Geistern nie mehr als TOR selbst. Lebende sehen nichts. Tötet eine andere Mod über TORs Mord-Weg mit dem Opfer als Killer (eine Falle, ein Ritual), steht im Feed zum Beispiel \"Red died (trap)\" statt eines Selbstkills, und der Endbildschirm zählt es nicht als Kill des Opfers.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["Kill Feed For Ghosts", "Off", "Schaltet den Feed ein."]
            ])
          }
        },
        {
          id: "round-replay",
          title: { en: "Replay of the last round", de: "Rückblick auf die letzte Runde" },
          summary: { en: "After a round the lobby can play it back on the minimap: paths, vents, bodies, deaths and meetings.", de: "Nach einer Runde lässt sie sich in der Lobby auf der Minimap abspielen: Laufwege, Vents, Leichen, Tode und Meetings." },
          body: {
            en: "<p>After a round the lobby has the button <strong>Replay last round</strong>. It shows the minimap with every player's path (4 samples per second, meetings cut out), vent use, a red X at every body and a banner for every death with roles; meetings and deaths are marked on the timeline. Play, pause, 1x to 8x speed, click on the timeline to jump. Only the last round, recorded on your own client. Unknown's Atlas maps show their own floor plan.</p><p><strong>Player perspective (host only):</strong> below the map the host picks a player and sees the round through his eyes on the <strong>real map</strong>: the camera follows him, his real light radius at every moment (lights sabotage, vision options), walls and closed doors blocking the view, the light fading to the edge as in the round. Players and bodies he could not see are hidden; the others wear the look he saw (Morphling, Camouflage) and walk with the game's animation. A line names who he can see, and every event says whether he could see it, or, without a chosen player, who could. Mouse wheel zooms, a button switches back to the minimap. Vanilla maps are loaded from the game files, Atlas maps and Submerged are copied from the ship at the round end.</p><p>The host also records more events: vents, look changes, sabotages with the player who started them, closed doors, reports and the emergency button, completed tasks, TOR abilities with their targets, and in the meeting the Swapper's swap and every Guesser shot. Since 1.4.14 every player's client also reports its own ability buttons (with the targeted player) and its use of admin, cameras, door log and vitals to the host, so even abilities that never reach the network (Warlock curse, Arsonist, Seer, Hacker, Medium) and the details of Unknown's Collection abilities are in the replay. Players on an older version report nothing.</p><p>The figures in the replay carry each player's pet, which trots behind them like in the game with walk and idle animation; a Morphling shows their target's pet, Camouflage shows none, and an invisible player's pet fades with them. Other mods can show fixed points on the replay map with one value per player (a small diamond with a bar per player in their colour); pick a player in the chip row to see only their bar with a percentage. A death that another mod causes through TOR's murder path with the victim as killer (a trap, a ritual) is shown with its cause, and the victim is not marked as the killer.</p>" + tbl(["Option", "Default", "What it does"], [
              ["Round Replay In The Lobby", "On", "Records the round and shows the button."]
            ]),
            de: "<p>Nach einer Runde gibt es in der Lobby den Knopf <strong>Replay last round</strong>. Er zeigt die Minimap mit den Laufwegen aller Spieler (4 Messpunkte pro Sekunde, Meetings herausgeschnitten), Vent-Nutzung, einem roten X an jeder Leiche und einem Banner zu jedem Tod mit Rollen; Meetings und Tode sind auf der Zeitleiste markiert. Abspielen, Pause, 1x bis 8x, Klick auf die Zeitleiste springt. Nur die letzte Runde, aufgezeichnet auf deinem eigenen Client. Karten von Unknown's Atlas zeigen ihren eigenen Grundriss.</p><p><strong>Spieler-Perspektive (nur Host):</strong> unter der Karte wählt der Host einen Spieler und sieht die Runde mit dessen Augen auf der <strong>echten Karte</strong>: die Kamera folgt ihm, sein echter Lichtradius zu jedem Zeitpunkt (Licht-Sabotage, Sichtoptionen), Wände und geschlossene Türen verdecken die Sicht, das Licht fällt zum Rand ab wie in der Runde. Spieler und Leichen, die er nicht sehen konnte, sind ausgeblendet; die anderen tragen das Aussehen, das er sah (Morphling, Camouflage), und laufen mit der Animation des Spiels. Eine Zeile nennt, wen er sieht, und jedes Ereignis sagt, ob er es sehen konnte, oder ohne gewählten Spieler, wer es konnte. Mausrad zoomt, ein Knopf schaltet zur Minimap zurück. Vanilla-Karten kommen aus den Spieldateien, Atlas-Karten und Submerged werden am Rundenende vom Schiff kopiert.</p><p>Der Host zeichnet außerdem mehr Ereignisse auf: Vents, Aussehensänderungen, Sabotagen mit dem Verursacher, geschlossene Türen, Meldungen und Notfallknopf, erledigte Tasks, TOR-Fähigkeiten mit Ziel und im Meeting den Swapper-Tausch und jeden Guesser-Tipp. Seit 1.4.14 meldet zusätzlich jeder Client seine eigenen Fähigkeitsknöpfe (mit dem anvisierten Spieler) und seine Nutzung von Admin, Kameras, Türprotokoll und Vitals an den Host; so landen auch Fähigkeiten im Rückblick, die nie übers Netz gehen (Warlock-Fluch, Arsonist, Seer, Hacker, Medium), und die Details der Fähigkeiten aus Unknown's Collection. Spieler mit älterer Version melden nichts.</p><p>Die Figuren im Rückblick tragen das Haustier des jeweiligen Spielers, das wie im Spiel mit Geh- und Idle-Animation hinterhertrottet; ein Morphling zeigt das Haustier seines Ziels, Camouflage zeigt keines, und das Haustier eines unsichtbaren Spielers verblasst mit ihm. Andere Mods können feste Punkte auf der Rückblick-Karte mit je einem Wert pro Spieler zeigen (eine kleine Raute mit einem Balken pro Spieler in seiner Farbe); wer in der Chip-Reihe einen Spieler wählt, sieht nur dessen Balken mit einer Prozentzahl. Ein Tod, den eine andere Mod über TORs Mord-Weg mit dem Opfer als Killer auslöst (eine Falle, ein Ritual), wird mit seiner Ursache gezeigt, und das Opfer wird nicht als Killer markiert.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["Round Replay In The Lobby", "On", "Zeichnet die Runde auf und zeigt den Knopf."]
            ])
          }
        }
      ]
    },
    {
      id: "submerged",
      title: { en: "Submerged", de: "Submerged" },
      intro: { en: "The Submerged map (its own mod, v2025.1.30) runs with TOR and the mod family. A full test on the map found three problems, fixed here.", de: "Die Karte Submerged (eigener Mod, v2025.1.30) läuft mit TOR und der Mod-Familie. Ein Gesamttest auf der Karte hat drei Fehler gefunden, die hier behoben sind." },
      entries: [
        {
          id: "submerged-fixes",
          title: { en: "Fixes on Submerged", de: "Fixes auf Submerged" },
          summary: { en: "Oxygen sabotage works with Sabotage Tuning, the Engineer's remote O2 repair no longer throws, and Mod Sync knows Submerged.", de: "Die Sauerstoff-Sabotage funktioniert mit Sabotage Tuning, die Engineer-Fernreparatur bei O2 wirft keinen Fehler mehr, und Mod-Sync kennt Submerged." },
          body: {
            en: "<ul><li><strong>Oxygen did nothing:</strong> Sabotage Tuning recognised the sabotage buttons by their room number, and Submerged uses its own. The button looked ready during its cooldown and the click was dropped silently. Buttons are now recognised by what they do, on every modded map, and Submerged's own oxygen system counts as an active sabotage with the set Oxygen Duration.</li><li><strong>Engineer:</strong> TOR's remote oxygen repair on Submerged threw an error on every use and on every client; it is replaced by the same logic with the right data type.</li><li><strong>Mod Sync</strong> can install Submerged, pinned to v2025.1.30, the version that works with TOR.</li><li>A self test (<code>[Diagnostics] Submerged Self Test</code>, off by default) checks all of this on the map.</li></ul>",
            de: "<ul><li><strong>O2 tat nichts:</strong> Sabotage Tuning erkannte die Sabotage-Knöpfe an ihrer Raumnummer, und Submerged nutzt eigene. Der Knopf sah während seines Cooldowns bereit aus, der Klick wurde still verworfen. Knöpfe werden jetzt an ihrer Funktion erkannt, auf jeder Modkarte, und das eigene Sauerstoff-System von Submerged zählt als aktive Sabotage mit der eingestellten Oxygen Duration.</li><li><strong>Engineer:</strong> TORs Fernreparatur bei O2 auf Submerged warf bei jedem Einsatz und auf jedem Client einen Fehler; sie ist durch denselben Ablauf mit dem richtigen Datentyp ersetzt.</li><li><strong>Mod-Sync</strong> kann Submerged installieren, festgelegt auf v2025.1.30, die Version, die mit TOR läuft.</li><li>Ein Selbsttest (<code>[Diagnostics] Submerged Self Test</code>, standardmäßig aus) prüft das alles auf der Karte.</li></ul>"
          }
        }
      ]
    },
    {
      id: "stability",
      title: { en: "Memory and crash diagnostics", de: "Speicher und Absturz-Diagnose" },
      intro: { en: "Less memory in the lobby, and tools to track down rare hard crashes.", de: "Weniger Speicher in der Lobby und Werkzeuge, um seltene harte Abstürze aufzuspüren." },
      entries: [
        {
          id: "hat-textures",
          title: { en: "Lighter hat textures", de: "Leichtere Hut-Texturen" },
          summary: { en: "TOR's 1032 hats used about 600 MB per player; compressed they need 27 MB.", de: "TORs 1032 Hüte belegten etwa 600 MB pro Spieler; komprimiert brauchen sie 27 MB." },
          body: {
            en: "<p>TOR loads every custom hat uncompressed and keeps a CPU copy of each. Forgotten Fixes compresses them when they are loaded and drops the copy: measured in the lobby, the game went from 1251 to 646 MB. Among Us is a 32-bit process, so this leaves much more room before it runs out of memory.</p><p>Since 1.6.0 the compressed images are read from a cache (<code>BepInEx\\cache\\uts-hats</code>, about 157 MB) on every start, not only after Restart now, and the hats are registered step by step instead of all at once. A normal start used to freeze for 6 to 9 seconds; now the game takes input after about 31 instead of 47 to 53 seconds, with no stall over 150 ms.</p>",
            de: "<p>TOR lädt jeden eigenen Hut unkomprimiert und behält von jedem eine CPU-Kopie. Forgotten Fixes komprimiert sie beim Laden und wirft die Kopie weg: In der Lobby gemessen sank das Spiel von 1251 auf 646 MB. Among Us ist ein 32-Bit-Prozess, das lässt also deutlich mehr Luft, bevor der Speicher ausgeht.</p><p>Seit 1.6.0 werden die komprimierten Bilder bei jedem Start aus einem Cache gelesen (<code>BepInEx\\cache\\uts-hats</code>, etwa 157 MB), nicht nur nach Restart now, und die Hüte werden Schritt für Schritt registriert statt alle auf einmal. Ein normaler Start fror früher 6 bis 9 Sekunden ein; jetzt nimmt das Spiel nach etwa 31 statt 47 bis 53 Sekunden Eingaben an, ohne einen Hänger über 150 ms.</p>"
          }
        },
        {
          id: "end-screen-crash",
          title: { en: "Hard crash when the end screen loads", de: "Harter Absturz beim Laden des Endbildschirms" },
          summary: {
            en: "TOR's hat code no longer lets the garbage collector release a hat on the wrong thread.",
            de: "TORs Hut-Code lässt den Garbage Collector keinen Hut mehr im falschen Thread freigeben."
          },
          body: {
            en: "<p><strong>Problem:</strong> TOR's hat code dropped the already loaded vanilla hat without releasing it whenever a player switched back to a TOR hat. When the game changed to the end screen, the garbage collector released that hat on the wrong thread and the game crashed without any error message. It happened whenever your own player went from a vanilla hat back to a TOR hat right before or at the end of a round, for example when TOR resets all looks after a Morphling morph or a Camouflager camouflage.</p><p><strong>Fix:</strong> the hat is released properly on the main thread, the same way the game does it itself. In freeplay the crash was reproducible before and gone in 7 runs after the fix.</p>",
            de: "<p><strong>Problem:</strong> TORs Hut-Code ließ den bereits geladenen Vanilla-Hut fallen, ohne ihn freizugeben, sobald ein Spieler zu einem TOR-Hut zurückwechselte. Wechselte das Spiel zum Endbildschirm, gab der Garbage Collector diesen Hut im falschen Thread frei, und das Spiel stürzte ohne Fehlermeldung ab. Das passierte, wenn der eigene Spieler kurz vor oder am Ende einer Runde von einem Vanilla-Hut zurück zu einem TOR-Hut ging, etwa wenn TOR nach einem Morphling-Morph oder einer Camouflager-Tarnung alle Aussehen zurücksetzt.</p><p><strong>Fix:</strong> Der Hut wird sauber im Hauptthread freigegeben, so wie das Spiel es selbst tut. Im Freeplay war der Absturz vorher reproduzierbar und ist nach dem Fix in 7 Läufen nicht mehr aufgetreten.</p>"
          }
        },
        {
          id: "network-pacing",
          title: { en: "Calmer network at the busiest moments", de: "Ruhigeres Netz in den hektischsten Momenten" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "The host sends the options once per wave of joins and spreads out the end of the Role Draft, so nobody is dropped by the server.",
            de: "Der Host sendet die Optionen einmal pro Beitrittswelle und streckt das Ende des Role Drafts, damit niemand vom Server geworfen wird."
          },
          body: {
            en: "<p>A player kept getting dropped by the server, always at the two moments with the most network traffic: returning to the lobby after a round and the step from the Role Draft into the round. Both are now spread out:</p><ul><li><strong>Options once per wave of joins.</strong> TOR sends <em>all</em> options (about 780 with the mods) again every time a player appears in the lobby. When a finished round brings 13 players back, that was 13 full sends within seconds. Now the host waits until no one has appeared for 1 second (4 seconds at most), sends the options once and spreads the packets 0.15 s apart. Pressing Start sends anything still waiting first, so nobody starts with old settings. Config: <code>[Network] PacedOptionSync</code> (on).</li><li><strong>The end of the Role Draft is spread out.</strong> The role targets, the Guesser game mode and the modifiers used to be assigned in the same frame right after the last pick, each sending its own messages. They now follow 0.3 s apart, still inside the 3-second fade TOR plays before the round. The normal role assignment without a draft is untouched. Config: <code>[Network] PacedDraftEnd</code> (on).</li></ul>",
            de: "<p>Ein Spieler wurde immer wieder vom Server geworfen, stets in den beiden Momenten mit dem meisten Netzwerkverkehr: bei der Rückkehr in die Lobby nach einer Runde und beim Übergang vom Role Draft in die Runde. Beides wird jetzt gestreckt:</p><ul><li><strong>Optionen einmal pro Beitrittswelle.</strong> TOR sendet <em>alle</em> Optionen (mit den Mods etwa 780) erneut, sobald ein Spieler in der Lobby erscheint. Bringt eine beendete Runde 13 Spieler zurück, waren das 13 volle Sendungen innerhalb von Sekunden. Jetzt wartet der Host, bis 1 Sekunde lang niemand erschienen ist (höchstens 4 Sekunden), sendet die Optionen einmal und verteilt die Pakete im Abstand von 0,15 s. Start sendet zuvor alles Wartende, damit niemand mit alten Einstellungen startet. Config: <code>[Network] PacedOptionSync</code> (an).</li><li><strong>Das Ende des Role Drafts wird gestreckt.</strong> Rollenziele, der Guesser-Spielmodus und die Modifier wurden früher im selben Frame nach der letzten Wahl vergeben, jedes mit eigenen Nachrichten. Sie folgen jetzt im Abstand von 0,3 s, noch innerhalb der 3 Sekunden Überblendung, die TOR vor der Runde spielt. Die normale Rollenvergabe ohne Draft bleibt unberührt. Config: <code>[Network] PacedDraftEnd</code> (an).</li></ul>"
          }
        },
        {
          id: "crash-diagnostics",
          title: { en: "Crash diagnostics", de: "Absturz-Diagnose" },
          summary: { en: "Crash logs survive a restart, a memory heartbeat, optional crash dumps and a Perf HUD on F10.", de: "Absturz-Logs überleben den Neustart, ein Speicher-Herzschlag, optionale Absturz-Dumps und ein Perf-HUD auf F10." },
          body: {
            en: "<ul><li>The BepInEx log is appended instead of overwritten, so the lines before a hard crash are still there after the restart.</li><li>A memory heartbeat logs Unity's counters and, at scene changes, the largest textures, clips and meshes.</li><li><code>[CrashDiagnostics] WriteCrashDumps</code> lets Windows write a crash dump; <code>FullCrashDumps</code> writes a full one (about 1.5 GB, only the newest two kept), from which a crash in generated code can be traced to its method.</li><li>The detour watchdog only reports dropped patches now and no longer repairs them while the game runs; the repairs had caused hard crashes.</li><li><strong>Perf HUD (F10):</strong> frame time tail and allocation rate, with a comparison line in the log.</li><li><strong>Startup log:</strong> after every start the log says when the main menu appeared, when the game first took input, when the login finished and every frame stall over 150 ms (<code>[Startup]</code>).</li><li><strong>Leave diagnostics:</strong> every client writes one log line per player who leaves, with the name, the reason the server gave and the phase of the game (lobby, Role Draft, intro, round, meeting), plus its own exit reason (<code>[LeaveDiag]</code>).</li><li><strong>HUD guard:</strong> if the game's own <code>HudManager.Update</code> throws, the exception is caught instead of flooding the log every frame, and one line per round names which HUD parts are missing (<code>[HudUpdateGuard]</code>).</li></ul>",
            de: "<ul><li>Das BepInEx-Log wird angehängt statt überschrieben, die Zeilen vor einem harten Absturz sind also nach dem Neustart noch da.</li><li>Ein Speicher-Herzschlag loggt Unitys Zähler und bei Szenenwechseln die größten Texturen, Clips und Meshes.</li><li><code>[CrashDiagnostics] WriteCrashDumps</code> lässt Windows einen Absturz-Dump schreiben; <code>FullCrashDumps</code> einen vollständigen (etwa 1,5 GB, nur die neuesten zwei bleiben), aus dem sich ein Absturz in erzeugtem Code seiner Methode zuordnen lässt.</li><li>Der Detour-Watchdog meldet ausgefallene Patches nur noch und repariert sie nicht mehr im laufenden Spiel; die Reparaturen hatten harte Abstürze ausgelöst.</li><li><strong>Perf-HUD (F10):</strong> Frametime-Ausreißer und Allokationsrate, mit einer Vergleichszeile im Log.</li><li><strong>Start-Log:</strong> Nach jedem Start steht im Log, wann das Hauptmenü erschien, wann das Spiel zum ersten Mal Eingaben annahm, wann der Login fertig war und jeder Frame-Hänger über 150 ms (<code>[Startup]</code>).</li><li><strong>Leave-Diagnose:</strong> Jeder Client schreibt pro Spieler, der geht, eine Log-Zeile mit Namen, dem vom Server genannten Grund und der Spielphase (Lobby, Role Draft, Intro, Runde, Meeting), dazu den eigenen Austrittsgrund (<code>[LeaveDiag]</code>).</li><li><strong>HUD-Wächter:</strong> Wirft das eigene <code>HudManager.Update</code> des Spiels einen Fehler, wird er abgefangen, statt das Log in jedem Frame zu fluten, und eine Zeile pro Runde nennt, welche HUD-Teile fehlen (<code>[HudUpdateGuard]</code>).</li></ul>"
          }
        }
      ]
    },
    {
      id: "modsync",
      title: { en: "Mod sync", de: "Mod-Abgleich" },
      intro: {
        en: "The lobby compares your mods against the host's and fetches what is missing, over a catalog of trusted IDs, never over URLs from the network.",
        de: "Die Lobby vergleicht deine Mods mit denen des Hosts und lädt Fehlendes nach, über einen Katalog vertrauenswürdiger IDs, nie über URLs aus dem Netz."
      },
      entries: [
        {
          id: "modsync-compare",
          title: { en: "Compare & fetch", de: "Vergleichen & Nachladen" },
          summary: {
            en: "A lobby button appears when the host has mods you are missing (or newer versions); one click installs everything uncritical, single clicks handle the rest.",
            de: "Ein Lobby-Button erscheint, wenn der Host Mods hat, die dir fehlen (oder neuere Versionen); ein Klick installiert alles Unkritische, Einzelklicks den Rest."
          },
          body: {
            en: "<p>Every client with the mod reports its installed companion mods (missing / active / disabled, exact version) in the lobby. Non-hosts compare their inventory against the <strong>host's</strong> and get a button in the lower left, only when there is something actionable: install what is missing, upgrade what is older, a hint when a mod is merely disabled, and an info line for things you have that the host lacks. A collect button runs all uncritical actions in one go; after downloads a restart applies them. The catalog covers the family mods (Forgotten Fixes, Chance, Unknown's Collection, TOR - Hostfix, Nightfall, Unknown's Atlas) and Submerged, pinned to v2025.1.30.</p>",
            de: "<p>Jeder Client mit dem Mod meldet in der Lobby seine installierten Begleit-Mods (fehlend / aktiv / deaktiviert, exakte Version). Nicht-Hosts vergleichen ihr Inventar mit dem des <strong>Hosts</strong> und bekommen unten links einen Button, nur wenn es etwas zu tun gibt: Fehlendes installieren, Älteres aktualisieren, ein Hinweis, wenn ein Mod nur deaktiviert ist, und eine Info-Zeile für Dinge, die du hast und der Host nicht. Ein Sammel-Button führt alle unkritischen Aktionen in einem Rutsch aus; nach Downloads übernimmt ein Neustart sie. Der Katalog deckt die Familien-Mods ab (Forgotten Fixes, Chance, Unknown's Collection, TOR - Hostfix, Nightfall, Unknown's Atlas) und Submerged, festgelegt auf v2025.1.30.</p>"
          }
        },
        {
          id: "modsync-safety",
          title: { en: "Safety rules & rejoin", de: "Sicherheitsregeln & Rejoin" },
          summary: {
            en: "Only a catalog ID ever crosses the wire, downloads are whitelisted GitHub releases only, downgrades need an explicit single click, and a main-menu button rejoins the lobby after the restart.",
            de: "Über die Leitung geht nur eine Katalog-ID, Downloads sind ausschließlich whitelisted GitHub-Releases, Downgrades brauchen einen expliziten Einzelklick, und ein Hauptmenü-Button bringt dich nach dem Neustart zurück in die Lobby."
          },
          body: {
            en: "<p>The wire format is deliberately minimal: the host only ever sends a numeric catalog ID, never a name, repo or URL. Everything security-relevant (repo owner, repo name, file name, target path) is fixed in the local catalog, downloads must match the host's exact release version, and the URL is checked against a strict GitHub-releases whitelist before a byte is fetched. Only the host's inventory produces suggestions, and the sender is taken from the transport layer, so nobody can spoof being the host. <strong>Downgrades and test builds are excluded from the collect action</strong> and need an explicit per-mod click, so an outdated host cannot drag the whole lobby backwards. After the restart, a main-menu button offers to rejoin the last lobby by its code.</p>",
            de: "<p>Das Leitungsformat ist bewusst minimal: Der Host sendet immer nur eine numerische Katalog-ID, nie Name, Repo oder URL. Alles Sicherheitsrelevante (Repo-Besitzer, Repo-Name, Dateiname, Zielpfad) steht fest im lokalen Katalog, Downloads müssen exakt der vom Host gemeldeten Release-Version entsprechen, und die URL wird vor dem ersten Byte gegen eine strikte GitHub-Releases-Whitelist geprüft. Nur das Inventar des Hosts erzeugt Vorschläge, und der Absender kommt aus der Transportschicht, niemand kann sich als Host ausgeben. <strong>Downgrades und Test-Builds sind von der Sammel-Aktion ausgeschlossen</strong> und brauchen einen expliziten Klick pro Mod, damit ein veralteter Host nicht die ganze Lobby zurückzieht. Nach dem Neustart bietet ein Hauptmenü-Button an, der letzten Lobby per Code wieder beizutreten.</p>"
          }
        }
      ]
    },
    {
      id: "localization",
      title: { en: "Languages & communication", de: "Sprachen & Kommunikation" },
      intro: {
        en: "A 25-language localization engine for the whole mod family, plus a meeting map ping that lets you literally point at the map.",
        de: "Eine 25-Sprachen-Lokalisierungs-Engine für die ganze Mod-Familie, plus ein Meeting-Map-Ping, mit dem du buchstäblich auf die Karte zeigen kannst."
      },
      entries: [
        {
          id: "localization-engine",
          title: { en: "Localization engine (25 languages)", de: "Lokalisierungs-Engine (25 Sprachen)" },
          summary: {
            en: "Translates TOR's roles and options plus all Forgotten Fixes surfaces; 15 languages follow the game language, 10 extra ones are a per-client mod setting. Role names stay English on purpose.",
            de: "Übersetzt TORs Rollen und Optionen plus alle Forgotten-Fixes-Oberflächen; 15 Sprachen folgen der Spielsprache, 10 weitere sind eine Per-Client-Mod-Einstellung. Rollennamen bleiben absichtlich englisch."
          },
          body: {
            en: "<p>The engine translates TOR's role descriptions, intros and the entire options tree, plus every Forgotten Fixes surface. The 15 languages the game itself ships follow the game language automatically; 10 extra languages (Turkish, Polish, Czech, Hungarian, Romanian, Swedish, Finnish, Ukrainian, Indonesian, Vietnamese) are selectable per client in the BepInEx config, deliberately not a host-synced option, since language is personal. For the extra languages even vanilla strings are translated via a one-time dump. Community overrides are supported: a JSON per language in the config folder wins over the built-in tables. The other family mods (Unknown's Collection, TOR - Hostfix) follow the active language over a shared contract. <strong>Role names stay English in every language</strong>, so mixed-language lobbies keep a common vocabulary. A language toggle sits on the map view; left and right click cycle through auto plus all languages.</p>",
            de: "<p>Die Engine übersetzt TORs Rollenbeschreibungen, Intros und den kompletten Options-Baum, plus jede Forgotten-Fixes-Oberfläche. Die 15 Sprachen des Spiels folgen automatisch der Spielsprache; 10 weitere (Türkisch, Polnisch, Tschechisch, Ungarisch, Rumänisch, Schwedisch, Finnisch, Ukrainisch, Indonesisch, Vietnamesisch) sind pro Client in der BepInEx-Config wählbar, bewusst keine host-gesyncte Option, denn Sprache ist persönlich. Für die Extra-Sprachen werden per einmaligem Dump sogar Vanilla-Strings übersetzt. Community-Overrides werden unterstützt: Ein JSON pro Sprache im Config-Ordner schlägt die eingebauten Tabellen. Die anderen Familien-Mods (Unknown's Collection, TOR - Hostfix) folgen der aktiven Sprache über einen geteilten Kontrakt. <strong>Rollennamen bleiben in jeder Sprache englisch</strong>, damit gemischtsprachige Lobbys ein gemeinsames Vokabular behalten. Ein Sprach-Umschalter sitzt auf der Kartenansicht; Links- und Rechtsklick zyklieren durch Auto plus alle Sprachen.</p>"
          }
        },
        {
          id: "meeting-map-ping",
          title: { en: "Meeting map ping", de: "Meeting-Map-Ping" },
          summary: {
            en: "During meetings, click the minimap to drop a marker in your player colour that everyone sees. One marker per player, 2 s cooldown, gone after 10 s.",
            de: "Klicke während Meetings auf die Minimap, um einen Marker in deiner Spielerfarbe zu setzen, den alle sehen. Ein Marker pro Spieler, 2 s Cooldown, nach 10 s weg."
          },
          body: {
            en: "<p>\"Where did you find the body?\" finally has a better answer than room names: during a meeting, every living player can left-click the minimap to drop a marker that all players (ghosts included) see, a here-point icon tinted in the sender's player colour with a red outline and a short pop-and-pulse animation. Each player has one marker at a time (a new click moves it), with a 2-second cooldown and a 10-second lifetime. Clients without the mod simply ignore the ping. Deliberately exempt from the settings gate: it is pure communication and gives nobody a rules advantage.</p>",
            de: "<p>\"Wo hast du die Leiche gefunden?\" hat endlich eine bessere Antwort als Raumnamen: Während eines Meetings kann jeder lebende Spieler per Linksklick auf die Minimap einen Marker setzen, den alle Spieler (auch Geister) sehen, ein Here-Point-Icon in der Spielerfarbe des Senders mit rotem Rand und kurzer Pop-und-Puls-Animation. Jeder Spieler hat einen Marker gleichzeitig (ein neuer Klick verschiebt ihn), mit 2 Sekunden Cooldown und 10 Sekunden Lebensdauer. Clients ohne den Mod ignorieren den Ping einfach. Bewusst vom Settings-Gate ausgenommen: reines Kommunikationsmittel, verschafft niemandem einen Regelvorteil.</p>"
          }
        }
      ]
    },
    {
      id: "settings-list",
      title: { en: "The settings list (F1)", de: "Die Einstellungsliste (F1)" },
      intro: {
        en: "The overlay behind F1 — and the settings text in the lobby — rebuilt so you can find something in it.",
        de: "Das Overlay hinter F1 — und der Einstellungstext in der Lobby — neu gebaut, damit man darin etwas findet."
      },
      entries: [
        {
          id: "settings-list-pages",
          title: { en: "Sub-pages for long pages", de: "Unterseiten für lange Seiten" },
          badges: [{ en: "Local only", de: "Nur lokal" }],
          summary: {
            en: "A page that needs more than TOR's four text columns is split into parts 6a, 6b ... and no role is lost.",
            de: "Eine Seite, die mehr als TORs vier Textspalten braucht, wird in Teile 6a, 6b ... zerlegt, und keine Rolle geht verloren."
          },
          body: {
            en: "<p>TOR's overview silently drops a fifth column (a sixth even throws an error), so with many active roles whole roles and their options were missing (seen with 53 active roles). A page that would need more than TOR's four text columns is now split into parts: 6a, 6b, ... A role is never separated from its own options.</p><ul><li>The split uses as few parts as possible and then evens them out.</li><li>The header shows \"Title (1/2)\" and \"6a/7\", the footer tells you \"TAB for part 2/2\".</li><li><strong>TAB</strong> walks through the parts first and only then moves on to TOR's next page; pressing the page number always jumps to the first part.</li></ul><p class='note'>Config, section <code>[SettingsOverlay]</code>: <code>SplitPages</code> (on by default) and <code>SplitColumns</code> (1 to 4; lower values split earlier, for small screens).</p>",
            de: "<p>TORs Übersicht wirft eine fünfte Spalte still weg (bei einer sechsten gibt es sogar einen Fehler), sodass bei vielen aktiven Rollen ganze Rollen samt Optionen fehlten (gesehen mit 53 aktiven Rollen). Eine Seite, die mehr als TORs vier Textspalten bräuchte, wird jetzt in Teile zerlegt: 6a, 6b, ... Eine Rolle wird nie von ihren eigenen Optionen getrennt.</p><ul><li>Die Aufteilung nutzt so wenige Teile wie möglich und gleicht sie dann aus.</li><li>Die Kopfzeile zeigt \"Titel (1/2)\" und \"6a/7\", die Fußzeile sagt \"TAB for part 2/2\".</li><li><strong>TAB</strong> geht zuerst durch die Teile und erst dann zu TORs nächster Seite; die Seitenzahl springt immer zum ersten Teil.</li></ul><p class='note'>Config, Abschnitt <code>[SettingsOverlay]</code>: <code>SplitPages</code> (standardmäßig an) und <code>SplitColumns</code> (1 bis 4; kleinere Werte teilen früher, für kleine Bildschirme).</p>"
          }
        },
        {
          id: "settings-list-colours",
          title: { en: "Every role in its own colour", de: "Jede Rolle in ihrer eigenen Farbe" },
          badges: [{ en: "Local only", de: "Nur lokal" }],
          summary: {
            en: "Roles and modifiers appear in their role colour, sub-options in a dimmed version of it, and roles at 0% collapse into a single line.",
            de: "Rollen und Modifier erscheinen in ihrer Rollenfarbe, Unteroptionen in einer gedimmten Variante davon, und Rollen bei 0% fallen in eine einzige Zeile zusammen."
          },
          body: {
            en: "<p>TOR prints the settings list almost entirely in white: sub-options are hard-coded to white, and a role only gets colour because TOR bakes a colour tag into the option name — something the companion mods never did, and something the localization strips the moment you leave English. So the list is rebuilt from the option data instead of being patched as text.</p><ul><li><strong>Colour by role</strong>, for the roles of every mod, with sub-options in a dimmed mix of the same colour so a block reads as one unit. Colours are read by option ID before the language layer touches the names, so they survive a translation.</li><li><strong>Values in a column</strong>: numbers neutral, <em>On</em> green, <em>Off</em> and 0% dimmed. Off is deliberately not red — that is the impostor colour.</li><li><strong>Shorter pages</strong>: the repeated role name is dropped from sub-options (\"Tesla Charge Countdown\" becomes \"Charge Countdown\"), blocks are sorted by spawn chance, and everything at 0% is gathered into one dimmed <code>Off: …</code> line.</li><li><strong>Where a role comes from</strong>: entries from a sibling mod carry a short tag, read from the assembly that owns the option.</li><li>Impostor roles all share one red in TOR's code, so they alternate between two shades of red — display only, the role colour itself is untouched.</li></ul><p class='note'>Purely local: it changes the text on your own screen and nothing else. The vanilla settings page, Hide N Seek and Prop Hunt are left exactly as TOR builds them, and any error falls back to TOR's original text. Five switches in the <code>SettingsOverlay</code> config section turn the layout, the mod tags, the red shades, the value column and the 0% handling on or off.</p>",
            de: "<p>TOR schreibt die Einstellungsliste fast vollständig in Weiß: Unteroptionen sind fest auf Weiß gesetzt, und eine Rolle bekommt nur deshalb Farbe, weil TOR ein Farb-Tag in den Optionsnamen einbackt — was die Begleitmods nie taten und was die Lokalisierung entfernt, sobald man Englisch verlässt. Die Liste wird deshalb aus den Optionsdaten neu gebaut statt als Text repariert.</p><ul><li><strong>Farbe nach Rolle</strong>, für die Rollen jedes Mods, mit Unteroptionen in einer gedimmten Mischung derselben Farbe, damit ein Block als Einheit lesbar bleibt. Die Farben werden per Options-ID gelesen, bevor die Sprachschicht die Namen anfasst, und überstehen so eine Übersetzung.</li><li><strong>Werte in einer Spalte</strong>: Zahlen neutral, <em>On</em> grün, <em>Off</em> und 0% gedimmt. Off ist bewusst nicht rot — das ist die Impostor-Farbe.</li><li><strong>Kürzere Seiten</strong>: Der wiederholte Rollenname fällt aus den Unteroptionen weg (\"Tesla Charge Countdown\" wird zu \"Charge Countdown\"), Blöcke sind nach Spawn-Chance sortiert, und alles bei 0% sammelt sich in einer gedimmten <code>Off: …</code>-Zeile.</li><li><strong>Woher eine Rolle kommt</strong>: Einträge aus einem Begleitmod tragen ein kurzes Kürzel, gelesen aus der Assembly, der die Option gehört.</li><li>Impostor-Rollen teilen sich in TORs Code alle ein Rot, deshalb wechseln sie zwischen zwei Rot-Tönen — reine Anzeige, die Rollenfarbe selbst bleibt unangetastet.</li></ul><p class='note'>Rein lokal: Es ändert den Text auf dem eigenen Bildschirm und sonst nichts. Die Vanilla-Seite, Hide N Seek und Prop Hunt bleiben genau so, wie TOR sie baut, und jeder Fehler fällt auf TORs Originaltext zurück. Fünf Schalter im Config-Abschnitt <code>SettingsOverlay</code> schalten Layout, Mod-Kürzel, Rot-Töne, Wertespalte und 0%-Behandlung einzeln ab.</p>"
          }
        }
      ]
    },
    {
      id: "webconfig",
      title: { en: "WebConfig — settings in the browser", de: "WebConfig — Einstellungen im Browser" },
      intro: {
        en: "A local, host-only browser page that edits every mod option and the curated vanilla options, with search, instead of scrolling in-game menus.",
        de: "Eine lokale, host-only Browser-Seite, die jede Mod-Option und die kuratierten Vanilla-Optionen editierbar macht, mit Suche, statt In-Game-Menü-Gescrolle."
      },
      entries: [
        {
          id: "webconfig-page",
          title: { en: "The settings page", de: "Die Einstellungs-Seite" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "http://127.0.0.1:32200 serves all TOR + mod options and the vanilla game settings, live-editable while the lobby is open. Local machine only, never reachable from the LAN.",
            de: "http://127.0.0.1:32200 liefert alle TOR- + Mod-Optionen und die Vanilla-Einstellungen, live editierbar bei offener Lobby. Nur der eigene Rechner, nie aus dem LAN erreichbar."
          },
          body: {
            en: "<p>While the game runs, a tiny local web server (default <code>http://127.0.0.1:32200</code>, bound strictly to the local machine, never to the LAN) serves a settings page with every custom option of TOR and all loaded mods plus a curated set of vanilla options (meetings and voting, roles, tasks), searchable and grouped like the in-game menus. Changes go through TOR's canonical option setter and the game's own options sync, so all clients receive them exactly as if the host had clicked in-game. Only the host can write: without host status the page is read-only and write requests are rejected. Controlled via the BepInEx config (<code>WebConfig.Enabled</code>, <code>WebConfig.Port</code>).</p><p class='note'>Since Forgotten Fixes 1.7.6 this lives in TOR - Host Tools (host only, from Host Tools 1.1.0). Existing presets keep working there.</p>",
            de: "<p>Während das Spiel läuft, liefert ein winziger lokaler Webserver (Standard <code>http://127.0.0.1:32200</code>, strikt an den eigenen Rechner gebunden, nie ans LAN) eine Einstellungs-Seite mit jeder Custom-Option von TOR und allen geladenen Mods plus einem kuratierten Satz Vanilla-Optionen (Meetings und Voting, Rollen, Tasks), durchsuchbar und gruppiert wie die In-Game-Menüs. Änderungen laufen über TORs kanonischen Options-Setter und den Options-Sync des Spiels, alle Clients erhalten sie exakt so, als hätte der Host im Spiel geklickt. Nur der Host darf schreiben: Ohne Host-Status ist die Seite eine reine Leseansicht, Schreib-Requests werden abgelehnt. Gesteuert über die BepInEx-Config (<code>WebConfig.Enabled</code>, <code>WebConfig.Port</code>).</p><p class='note'>Seit Forgotten Fixes 1.7.6 liegt das in TOR - Host Tools (nur Host, ab Host Tools 1.1.0). Bestehende Presets funktionieren dort weiter.</p>"
          }
        }
      ]
    },
    {
      id: "gate",
      title: { en: "The settings gate", de: "Das Settings-Gate" },
      intro: {
        en: "If the host does not run Forgotten Fixes, all option-based features fall back to pure TOR behaviour, so nobody plays by private rules.",
        de: "Hat der Host Forgotten Fixes nicht, fallen alle options-basierten Features auf pures TOR-Verhalten zurück, damit niemand nach privaten Regeln spielt."
      },
      entries: [
        {
          id: "gate-fallback",
          title: { en: "No host, no house rules", de: "Kein Host, keine Hausregeln" },
          summary: {
            en: "As a client under a host without the mod, every option-based feature returns its default: pure TOR. Cosmetic and communication features stay on.",
            de: "Als Client unter einem Host ohne den Mod liefert jedes options-basierte Feature seinen Default: pures TOR. Kosmetik- und Kommunikations-Features bleiben an."
          },
          body: {
            en: "<p>TOR's options sync is host-driven: the host only shares options it owns. Under a host without Forgotten Fixes, a client's own option values would silently stay active, a one-sided rule change (shorter cooldowns, extra modifiers, extra buttons) nobody else sees. The gate closes that hole: as a client under such a host, every option-based feature returns its default and behaves like pure TOR. Gated is exactly what could grant an advantage others do not share; purely cosmetic or communicative features (like the map ping) and option-less bugfixes stay active. The gate opens when you are the host or the host is confirmed to run the mod.</p>",
            de: "<p>TORs Options-Sync ist host-getrieben: Der Host teilt nur Optionen, die er besitzt. Unter einem Host ohne Forgotten Fixes blieben die eigenen Optionswerte eines Clients stillschweigend aktiv, eine einseitige Regeländerung (kürzere Cooldowns, extra Modifier, extra Buttons), die sonst niemand sieht. Das Gate schließt dieses Loch: Als Client unter so einem Host liefert jedes options-basierte Feature seinen Default und verhält sich wie pures TOR. Gegated ist genau das, was einen Vorteil verschaffen könnte, den andere nicht teilen; rein kosmetische oder kommunikative Features (wie der Map-Ping) und optionslose Bugfixes bleiben aktiv. Das Gate öffnet, wenn du selbst Host bist oder der Host den Mod nachweislich hat.</p>"
          }
        }
      ]
    },
    {
      id: "lobby-ui",
      title: { en: "Lobby menu, new look and Mod Manager", de: "Lobby-Menü, neuer Look und Mod Manager" },
      intro: {
        en: "One menu tile in the lobby, one theme for every panel, modpacks, a restart button and separate save files.",
        de: "Eine Menü-Kachel in der Lobby, ein Design für alle Panels, Modpacks, ein Neustart-Knopf und eigene Speicherdateien."
      },
      entries: [
        {
          id: "ui-look",
          title: { en: "A new look for every panel", de: "Neuer Look für alle Panels" },
          summary: {
            en: "Every screen shares one theme in the game's visual language.",
            de: "Alle Fenster teilen ein Design in der Bildsprache des Spiels."
          },
          body: {
            en: "<p>Every screen of Forgotten Fixes shares one theme that borrows the game's visual language without copying it: deep-blue cards with a thick pale outline and a hard drop shadow, slanted title tabs like the section headers of the game settings, capsule buttons, the game's own fonts and a red X to close. It applies to the lobby menu, both shields, session stats, round replay, Mod Sync, the password gate, the ghost kill feed and the Mod Manager; the browser settings editor uses the same palette. Escape closes every panel from the inside out.</p>",
            de: "<p>Alle Fenster von Forgotten Fixes teilen ein Design, das die Bildsprache des Spiels aufnimmt, ohne sie zu kopieren: tiefblaue Karten mit dickem, hellem Rand und hartem Schatten, schräge Titelreiter wie die Abschnittsköpfe der Spieleinstellungen, Kapselknöpfe, die Schriften des Spiels und ein rotes X zum Schließen. Das gilt für das Lobby-Menü, beide Schilde, die Statistik, den Rückblick, den Mod-Abgleich, das Passwort-Gate, den Kill-Feed für Geister und den Mod Manager; der Einstellungs-Editor im Browser nutzt dieselbe Palette. Escape schließt jedes Panel von innen nach außen.</p>"
          }
        },
        {
          id: "lobby-menu",
          title: { en: "The lobby menu", de: "Das Lobby-Menü" },
          summary: {
            en: "One tile in the bottom-left corner opens every lobby panel; Tab toggles it.",
            de: "Eine Kachel unten links öffnet alle Lobby-Panels; Tab schaltet sie um."
          },
          body: {
            en: "<p>The row of lobby buttons is gone. One tile in the bottom-left corner (the game's own corner tile with a menu glyph) opens a menu with every panel: Newcomer shield, Early-death shield, Session stats, Replay last round, Presets (host only), Music and, with Unknown's Collection, Change player colours. <strong>Tab</strong> opens and closes it (not while the chat is open). A counter on the tile shows the players the newcomer shield marks as new and, for the host, those who get the pink early-death shield next round. Player names in both shield panels open the session statistics for that player. The Mod Sync button for guests is a tile too, with a download arrow and a counter.</p>",
            de: "<p>Die Reihe der Lobby-Knöpfe ist weg. Eine Kachel unten links (die Eckkachel des Spiels mit Menü-Symbol) öffnet ein Menü mit allen Panels: Newcomer-Schild, Frühtod-Schild, Session-Statistik, Rückblick auf die letzte Runde, Presets (nur Host), Musik und mit Unknown's Collection die Farbvergabe. <strong>Tab</strong> öffnet und schließt es (nicht bei offenem Chat). Ein Zähler auf der Kachel zeigt die Spieler, die der Newcomer-Schild als neu markiert, und dem Host die, die nächste Runde den pinken Frühtod-Schild bekommen. Spielernamen in beiden Schild-Panels öffnen die Statistik dieses Spielers. Der Mod-Abgleich-Knopf für Gäste ist ebenfalls eine Kachel mit Download-Pfeil und Zähler.</p>"
          }
        },
        {
          id: "presets",
          title: { en: "Settings presets without limits", de: "Settings-Presets ohne Limit" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "Save as many named presets as you like and load them in small batches.",
            de: "Beliebig viele benannte Presets speichern und in kleinen Paketen laden."
          },
          body: {
            en: "<p>The lobby menu entry <strong>Presets</strong> saves, loads and manages settings presets:</p><ul><li>Save as many named presets as you like, covering all mod options and the vanilla game settings.</li><li>Load, update, rename and delete them; update and delete ask once before overwriting.</li><li>Every row shows how many options differ from the current settings.</li><li>Loading only sends the options that actually change, in small batches, so nobody gets disconnected.</li><li>Presets are files in <code>BepInEx/config/UTS-Presets/</code>, easy to back up or share.</li></ul><p class='note'>Since Forgotten Fixes 1.7.6 this lives in TOR - Host Tools (host only, from Host Tools 1.1.0). Existing presets keep working there.</p>",
            de: "<p>Der Lobby-Menü-Eintrag <strong>Presets</strong> speichert, lädt und verwaltet Settings-Presets:</p><ul><li>Speichere beliebig viele benannte Presets, die alle Mod-Optionen und die Vanilla-Spieleinstellungen umfassen.</li><li>Laden, aktualisieren, umbenennen und löschen; Aktualisieren und Löschen fragen vor dem Überschreiben einmal nach.</li><li>Jede Zeile zeigt, wie viele Optionen vom aktuellen Stand abweichen.</li><li>Beim Laden werden nur die Optionen gesendet, die sich wirklich ändern, in kleinen Paketen, damit niemand getrennt wird.</li><li>Presets sind Dateien in <code>BepInEx/config/UTS-Presets/</code>, leicht zu sichern oder zu teilen.</li></ul><p class='note'>Seit Forgotten Fixes 1.7.6 liegt das in TOR - Host Tools (nur Host, ab Host Tools 1.1.0). Bestehende Presets funktionieren dort weiter.</p>"
          }
        },
        {
          id: "end-screen-waiting",
          title: { en: "The host sees who is still on the end screen", de: "Der Host sieht, wer noch auf dem Endbildschirm ist" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "A card top left lists every player who is connected but has not loaded the lobby yet.",
            de: "Eine Karte oben links listet jeden Spieler, der verbunden ist, die Lobby aber noch nicht geladen hat."
          },
          body: {
            en: "<p>After a round the host is back in the lobby long before everyone else and used to see only the player count, not who was missing. A card for the host, top left in the lobby, now lists every player who is still connected but has not loaded the lobby yet, with how long they have been missing.</p><ul><li>A player only appears after 2 seconds, so a quick join that is just loading does not flash in and out.</li><li>Whoever comes back or leaves drops off the list; the card goes away with the last one.</li><li>At most eight lines plus \"+N more\", no sound. The card for settings changes moves below it when both are shown.</li></ul>",
            de: "<p>Nach einer Runde ist der Host lange vor allen anderen wieder in der Lobby und sah bisher nur die Spielerzahl, nicht wer fehlte. Eine Karte für den Host, oben links in der Lobby, listet jetzt jeden Spieler, der noch verbunden ist, die Lobby aber noch nicht geladen hat, samt der Zeit, die er fehlt.</p><ul><li>Ein Spieler erscheint erst nach 2 Sekunden, ein schneller Beitritt, der nur lädt, blitzt also nicht kurz auf.</li><li>Wer zurückkommt oder geht, fällt aus der Liste; mit dem letzten verschwindet die Karte.</li><li>Höchstens acht Zeilen plus \"+N more\", kein Ton. Die Karte für Settings-Änderungen rutscht darunter, wenn beide zu sehen sind.</li></ul>"
          }
        },
        {
          id: "modpacks",
          title: { en: "Mod Manager: all mods, modpacks, restart", de: "Mod Manager: alle Mods, Modpacks, Neustart" },
          summary: {
            en: "See every mod of the family, share your set-up as one line of text and restart straight from the game.",
            de: "Alle Mods der Familie sehen, die eigene Zusammenstellung als eine Textzeile teilen und direkt aus dem Spiel neu starten."
          },
          body: {
            en: "<p><strong>All mods</strong> lists every mod of this family with its state (running, switched off, not installed) and a download button for the newest release, or the newest prerelease with test versions on. <strong>Modpacks</strong> saves the current set-up as a pack, applies a pack (downloads the newest release of every mod in it, switches those on and the other family mods off) and copies a pack as a code such as <code>UTSPACK1:Modpack%201:1,3*,4</code>; a star marks the newest prerelease. Only catalog ids travel in a code, never URLs or file names. Packs live in <code>BepInEx/config/UTSModpacks.txt</code>; Mod Sync can save the host's set-up as a pack.</p><p><strong>Restart now</strong> appears in the Mod Manager and Mod Sync as soon as something waits for the next start. It remembers the lobby, closes the game and starts it again with all mods and the same launch settings. The MOD MANAGER button in the main menu shows a counter of available updates.</p><p>Restart now got faster in 1.5.1, but only for a game started by that button: the new game starts the moment the old one has ended instead of after a fixed two seconds, hats come from a cache instead of being compressed again, TOR's MD5 check of every hat file is skipped (the game before the restart just did it) and the login no longer waits for the cloud copy of the player settings. Measured from the click, the game takes input after 30 to 32 s instead of 43 s.</p><p>The <strong>Music</strong> tab holds the built-in music (see Music and sounds) and the intro film with its size. The <strong>Disable</strong> button is yellow; the red <strong>Delete</strong> button removes a mod completely: the DLL, its settings and every folder it downloaded files to. The dialog shows how many MB that frees and which other mods need it and will stop loading. The mod keeps running until the next restart; anything Windows still holds is removed at the next start.</p>",
            de: "<p><strong>All mods</strong> listet jede Mod der Familie mit ihrem Zustand (läuft, abgeschaltet, nicht installiert) und einem Download-Knopf für den neuesten Release, mit eingeschalteten Testversionen für den neuesten Prerelease. <strong>Modpacks</strong> speichert die aktuelle Zusammenstellung als Pack, wendet ein Pack an (lädt den neuesten Release jeder enthaltenen Mod, schaltet sie an und die übrigen Familien-Mods ab) und kopiert ein Pack als Code wie <code>UTSPACK1:Modpack%201:1,3*,4</code>; ein Stern steht für den neuesten Prerelease. In einem Code reisen nur Katalog-IDs, nie URLs oder Dateinamen. Packs liegen in <code>BepInEx/config/UTSModpacks.txt</code>; der Mod-Abgleich kann die Zusammenstellung des Hosts als Pack speichern.</p><p><strong>Restart now</strong> erscheint im Mod Manager und im Mod-Abgleich, sobald etwas auf den nächsten Start wartet. Es merkt sich die Lobby, schließt das Spiel und startet es mit allen Mods und denselben Starteinstellungen neu. Der MOD-MANAGER-Knopf im Hauptmenü zeigt einen Zähler verfügbarer Updates.</p><p>Restart now wurde in 1.5.1 schneller, aber nur für ein Spiel, das mit diesem Knopf gestartet wurde: Das neue Spiel startet, sobald das alte beendet ist, statt nach festen zwei Sekunden, die Hüte kommen aus einem Cache statt neu komprimiert zu werden, TORs MD5-Prüfung jeder Hut-Datei entfällt (das Spiel vor dem Neustart hat sie gerade gemacht), und der Login wartet nicht mehr auf die Cloud-Kopie der Spielereinstellungen. Gemessen ab dem Klick nimmt das Spiel nach 30 bis 32 s Eingaben an statt nach 43 s.</p><p>Der Reiter <strong>Music</strong> enthält die eingebaute Musik (siehe Musik und Sounds) und den Intro-Film mit seiner Größe. Der <strong>Disable</strong>-Knopf ist gelb; der rote <strong>Delete</strong>-Knopf entfernt eine Mod komplett: die DLL, ihre Einstellungen und jeden Ordner, in den sie Dateien geladen hat. Der Dialog zeigt, wie viele MB das freigibt und welche anderen Mods sie brauchen und nicht mehr laden werden. Die Mod läuft bis zum nächsten Neustart weiter; was Windows noch festhält, wird beim nächsten Start entfernt.</p>"
          }
        },
        {
          id: "intro-film",
          title: { en: "Intro film in the main menu", de: "Intro-Film im Hauptmenü" },
          summary: {
            en: "A short film about the mods, downloaded only when you press the button.",
            de: "Ein kurzer Film über die Mods, der erst geladen wird, wenn du den Knopf drückst."
          },
          body: {
            en: "<p>An <strong>Intro film</strong> button under the Mod Manager button plays a short film about the mods (English or German audio track by game language, with subtitles). Space, Enter or Right Arrow skip to the next chapter, Esc ends the film; the menu is locked and the menu music pauses meanwhile.</p><ul><li><strong>Nothing happens by itself.</strong> The film is not inside the DLL. It downloads only when you press the button the first time (progress shown on the button), then plays. Every later click checks for a new version (at most 5 seconds per source; without internet the film you have simply plays), so new film versions reach players who already have it. The current 2D version is about 200 MB.</li><li><strong>Chapters:</strong> chapters that need a mod you do not have are skipped; other mods can add chapters of their own. Once you have reached the last chapter, the button first shows a list: start from the beginning or jump straight to any chapter that plays with your mods. Esc or a click beside the list closes it.</li><li><strong>Deleting it:</strong> Mod Manager, tab <em>Music</em>, top row <em>Intro film</em> shows its size and a <strong>Delete film</strong> button. After deleting, nothing comes back by itself; the main-menu button downloads it again on demand.</li></ul>",
            de: "<p>Ein Knopf <strong>Intro film</strong> unter dem Mod-Manager-Knopf spielt einen kurzen Film über die Mods ab (englische oder deutsche Tonspur je nach Spielsprache, mit Untertiteln). Leertaste, Enter oder Pfeil rechts springen zum nächsten Kapitel, Esc beendet den Film; währenddessen ist das Menü gesperrt und die Menümusik pausiert.</p><ul><li><strong>Nichts passiert von selbst.</strong> Der Film steckt nicht in der DLL. Er wird erst geladen, wenn du den Knopf zum ersten Mal drückst (der Fortschritt steht auf dem Knopf), und läuft dann. Jeder spätere Klick prüft auf eine neue Version (höchstens 5 Sekunden pro Quelle; ohne Internet läuft einfach der vorhandene Film), neue Filmversionen erreichen also auch Spieler, die ihn schon haben. Die aktuelle 2D-Version hat etwa 200 MB.</li><li><strong>Kapitel:</strong> Kapitel, die eine Mod brauchen, die du nicht hast, werden übersprungen; andere Mods können eigene Kapitel ergänzen. Hast du das letzte Kapitel einmal erreicht, zeigt der Knopf zuerst eine Liste: von vorn beginnen oder direkt zu einem Kapitel springen, das mit deinen Mods läuft. Esc oder ein Klick neben die Liste schließt sie.</li><li><strong>Löschen:</strong> Mod Manager, Reiter <em>Music</em>, oberste Zeile <em>Intro film</em> zeigt seine Größe und einen Knopf <strong>Delete film</strong>. Nach dem Löschen kommt nichts von selbst zurück; der Knopf im Hauptmenü lädt ihn auf Wunsch neu.</li></ul>"
          }
        },
        {
          id: "savefiles",
          title: { en: "Own save files for the modded game", de: "Eigene Speicherdateien für das gemoddete Spiel" },
          summary: {
            en: "settings.amogus_TOR and player.amogus_TOR keep the modded game's settings apart from a plain Among Us.",
            de: "settings.amogus_TOR und player.amogus_TOR halten die Einstellungen des gemoddeten Spiels getrennt vom normalen Among Us."
          },
          body: {
            en: "<p>A modded and a plain Among Us on the same computer used to share <code>settings.amogus</code> and <code>player.amogus</code>, so each picked up the other's host settings. With Forgotten Fixes the modded game uses its own <code>settings.amogus_TOR</code> and <code>player.amogus_TOR</code>, copied once from the plain files on the first start so name, cosmetics and settings carry over. The statistics file stays shared. Config option <em>SaveFiles / Separate</em> (on); switching it off goes back to the plain files.</p>",
            de: "<p>Ein gemoddetes und ein normales Among Us auf demselben Rechner teilten sich <code>settings.amogus</code> und <code>player.amogus</code>, jedes übernahm die Host-Einstellungen des anderen. Mit Forgotten Fixes nutzt das gemoddete Spiel eigene Dateien <code>settings.amogus_TOR</code> und <code>player.amogus_TOR</code>, beim ersten Start einmal aus den normalen kopiert, damit Name, Kosmetik und Einstellungen mitkommen. Die Statistikdatei bleibt gemeinsam. Config-Option <em>SaveFiles / Separate</em> (an); abgeschaltet gelten wieder die normalen Dateien.</p>"
          }
        },
        {
          id: "colorblind-names",
          title: { en: "Colour names for colourblind players", de: "Farbnamen für Farbenblinde" },
          summary: {
            en: "With the game's Colorblind Mode on, map dots and the Hacker's admin table carry colour names.",
            de: "Mit dem Farbenblind-Modus des Spiels tragen Kartenpunkte und der Admin-Tisch des Hackers Farbnamen."
          },
          body: {
            en: "<p>With the game's own Colorblind Mode switched on, the dots TOR shows on the map (ghosts see everyone, the Trapper's trapped players, the Snitch's evil players) carry the colour name underneath, and every tinted icon on the Hacker's admin table does too (\"Light\"/\"Dark\" in the light/dark mode). The Trapper's anonymous map stays anonymous. Only players who switched the mode on see a change.</p>",
            de: "<p>Mit eingeschaltetem Farbenblind-Modus des Spiels tragen die Punkte, die TOR auf der Karte zeigt (Geister sehen alle, die gefangenen Spieler des Trappers, die bösen Spieler des Snitch), den Farbnamen darunter, ebenso jedes eingefärbte Symbol am Admin-Tisch des Hackers (\"Light\"/\"Dark\" im Hell/Dunkel-Modus). Die anonyme Karte des Trappers bleibt anonym. Nur wer den Modus selbst eingeschaltet hat, sieht eine Änderung.</p>"
          }
        }
      ]
    },
    {
      id: "big-lobbies",
      title: { en: "Big lobbies", de: "Große Lobbys" },
      intro: {
        en: "More than 15 players: lobby size, meeting layout and Impostor count.",
        de: "Mehr als 15 Spieler: Lobbygröße, Meeting-Raster und Impostor-Anzahl."
      },
      entries: [
        {
          id: "lobby-size",
          title: { en: "Lobby size above 15 (experimental)", de: "Lobbygröße über 15 (experimentell)" },
          summary: {
            en: "Up to 25 players with /size; only the host needs the mod.",
            de: "Bis 25 Spieler mit /size; nur der Host braucht den Mod."
          },
          body: {
            en: "<p><em>Maximum Lobby Size (/size)</em> (option 1378, General tab, 15 to 25, default 15) raises the limit; then type <code>/size 20</code> in the chat. TOR still answers with its 15, our line \"Lobby size set to N (limit M)\" follows. Only the host needs this; the operators of the modded servers called 20 to 25 players unproblematic. If the game sets a smaller value again, it is restored at most every 10 s.</p><p>From 16 players on the <strong>meeting</strong> repacks its cards into as many columns as needed for five rows (4 columns up to 20 players, 5 up to 25), scaled to fit the panel; the vote tiles are ordered by their current position in the game (top to bottom, left to right) and laid out on the meeting's own grid; up to 15 nothing changes and nobody else needs the mod for it. Minimum and Maximum Impostors go up to 5 for such lobbies.</p><p class='note'>Since Forgotten Fixes 1.7.6 this lives in TOR - Host Tools (host only, from Host Tools 1.1.0). Existing presets keep working there.</p>",
            de: "<p><em>Maximum Lobby Size (/size)</em> (Option 1378, Reiter General, 15 bis 25, Standard 15) hebt das Limit; danach im Chat <code>/size 20</code> tippen. TOR antwortet weiter mit seinen 15, danach folgt unsere Zeile \"Lobby size set to N (limit M)\". Nur der Host braucht das; die Betreiber der Mod-Server nannten 20 bis 25 Spieler unproblematisch. Setzt das Spiel einen kleineren Wert zurück, wird er höchstens alle 10 s wiederhergestellt.</p><p>Ab 16 Spielern ordnet das <strong>Meeting</strong> die Karten in so viele Spalten um, wie für fünf Zeilen nötig sind (4 Spalten bis 20 Spieler, 5 bis 25), passend skaliert; die Wahlkacheln folgen ihrer aktuellen Position im Spiel (von oben nach unten, von links nach rechts) und liegen auf dem eigenen Raster des Meetings; bis 15 ändert sich nichts, und niemand sonst braucht dafür den Mod. Minimum und Maximum Impostors gehen für solche Lobbys bis 5.</p><p class='note'>Seit Forgotten Fixes 1.7.6 liegt das in TOR - Host Tools (nur Host, ab Host Tools 1.1.0). Bestehende Presets funktionieren dort weiter.</p>"
          }
        }
      ]
    },
    {
      id: "music",
      title: { en: "Music and sounds", de: "Musik und Sounds" },
      intro: {
        en: "Every player picks their own music for the Role Draft, the menus, the lobby, meetings and the reactor meltdown. Everything here is local.",
        de: "Jeder Spieler wählt seine eigene Musik für den Role Draft, die Menüs, die Lobby, Meetings und die Reaktor-Kernschmelze. Alles hier ist lokal."
      },
      entries: [
        {
          id: "music-panel",
          title: { en: "The music panel", de: "Das Musik-Panel" },
          badges: [{ en: "Local only", de: "Nur lokal" }],
          summary: {
            en: "Five tabs with their own choice and playlist: Role Draft, Menu music, Lobby music, Meetings and Reactor.",
            de: "Fünf Reiter mit eigener Auswahl und Playlist: Role Draft, Menu music, Lobby music, Meetings und Reactor."
          },
          body: {
            en: "<p>Open the music panel from the lobby menu, or outside a lobby through TOR's <em>Mod Options...</em> and then <em>Music</em>. It has five tabs, each with its own choice and its own playlist:</p><ul><li><strong>Role Draft</strong> replaces TOR's draft track.</li><li><strong>Menu music</strong> and <strong>Lobby music</strong>.</li><li><strong>Meetings</strong>: off by default, plays at 60% of the music volume because people talk.</li><li><strong>Reactor</strong> replaces the meltdown score of Unknown's Collection (needs Unknown's Collection 1.3.1 or newer). A track picked here loops from the alarm until the sabotage ends and then fades out, with no intro, no finale on the blast and no all-clear. Its volume is set in the same tab.</li></ul><p>Each tab offers the original, a random track (never the same one twice in a row), your playlist, one kind of built-in music, or up to twelve of your own <code>.ogg</code>, <code>.mp3</code> or <code>.wav</code> files from <code>BepInEx\\draft-music</code>. Every entry can be previewed. Nobody else hears your choice and nothing goes over the network.</p><p>The game's own <em>Music</em> slider controls all of it, including the music of Unknown's Collection, which moved onto the same channel; the effects slider no longer changes it. While the panel is open, the game's buttons behind it are switched off, so clicks do not go through it.</p>",
            de: "<p>Das Musik-Panel öffnest du im Lobby-Menü oder außerhalb einer Lobby über TORs <em>Mod Options...</em> und dann <em>Music</em>. Es hat fünf Reiter, jeder mit eigener Auswahl und eigener Playlist:</p><ul><li><strong>Role Draft</strong> ersetzt TORs Draft-Musik.</li><li><strong>Menu music</strong> und <strong>Lobby music</strong>.</li><li><strong>Meetings</strong>: standardmäßig aus, spielt mit 60% der Musiklautstärke, weil geredet wird.</li><li><strong>Reactor</strong> ersetzt die Kernschmelze-Musik von Unknown's Collection (braucht Unknown's Collection ab 1.3.1). Ein hier gewählter Titel läuft ab dem Alarm in Schleife, bis die Sabotage endet, und blendet dann aus, ohne Intro, ohne Finale beim Knall und ohne Entwarnung. Die Lautstärke stellst du im selben Reiter ein.</li></ul><p>Jeder Reiter bietet das Original, einen Zufallstitel (nie zweimal derselbe hintereinander), deine Playlist, eine Art eingebauter Musik oder bis zu zwölf eigene <code>.ogg</code>-, <code>.mp3</code>- oder <code>.wav</code>-Dateien aus <code>BepInEx\\draft-music</code>. Jeder Eintrag lässt sich probehören. Niemand sonst hört deine Wahl, und es geht nichts übers Netz.</p><p>Der <em>Music</em>-Regler des Spiels steuert alles davon, auch die Musik von Unknown's Collection, die auf denselben Kanal umgezogen ist; der Effekt-Regler ändert sie nicht mehr. Solange das Panel offen ist, sind die Knöpfe des Spiels dahinter abgeschaltet, Klicks gehen also nicht hindurch.</p>"
          }
        },
        {
          id: "music-library",
          title: { en: "Built-in music on request", de: "Eingebaute Musik auf Wunsch" },
          summary: {
            en: "84 versions in 33 kinds of music, about 48 MB, downloaded only when you click Load music.",
            de: "84 Versionen in 33 Musikarten, etwa 48 MB, erst geladen, wenn du auf Load music klickst."
          },
          body: {
            en: "<p>The built-in music is not inside the DLL. Nothing is downloaded until you click <strong>Load music</strong> (in the Mod Manager's <strong>Music</strong> tab or in the music panel), and the Mod Manager asks first. It is 84 versions in 33 kinds of music, about 48 MB. Click a kind to see its versions: switch one or several on (several means a random one each time), preview them, delete the ones you dislike and download them again later. <em>Load music</em> leaves deleted versions out.</p><p>Every file is checked by size and SHA-256 and comes only from <code>raw.githubusercontent.com</code> (repository DaUnknown-0/UTS-Music, no API calls).</p>",
            de: "<p>Die eingebaute Musik steckt nicht in der DLL. Es wird nichts geladen, bis du auf <strong>Load music</strong> klickst (im Reiter <strong>Music</strong> des Mod Managers oder im Musik-Panel), und der Mod Manager fragt vorher nach. Es sind 84 Versionen in 33 Musikarten, etwa 48 MB. Ein Klick auf eine Art zeigt ihre Versionen: eine oder mehrere einschalten (mehrere heißt jedes Mal eine zufällige), probehören, ungeliebte löschen und später wieder laden. <em>Load music</em> lässt gelöschte Versionen aus.</p><p>Jede Datei wird auf Größe und SHA-256 geprüft und kommt nur von <code>raw.githubusercontent.com</code> (Repository DaUnknown-0/UTS-Music, keine API-Aufrufe).</p>"
          }
        },
        {
          id: "fail-sound",
          title: { en: "Own fail sound", de: "Eigener Fail-Sound" },
          summary: {
            en: "TOR's Twitch-recording fail clip is replaced by a sound generated by the mod. Host option 1398 plus a switch for every player.",
            de: "TORs Fail-Clip aus einer Twitch-Aufnahme wird durch einen vom Mod erzeugten Klang ersetzt. Host-Option 1398 plus ein Schalter für jeden Spieler."
          },
          body: {
            en: "<p>TOR plays its \"fail\" clip whenever something is refused: a kill attempt on the Medic's shield, a Guesser shot the options do not allow, a refused option change. That clip is a Twitch recording shipped in TOR's sound bundle. Forgotten Fixes replaces it with its own sound, generated from scratch and shaped after the original (a short nasal hum, a sharp burst, a low puff of breath, a creaky tail), with no recording involved.</p>" + tbl(["Option", "Default", "What it does"], [
              ["Own Fail Sound (1398)", "On", "Host option (General tab), synced like every TOR option: the host decides whether the lobby uses it at all."],
              ["[Sounds] OwnFailSound", "On", "Config entry and a switch for every player, also on the Unknown's Collection page of TOR's Mod Options next to the VIP scream. Off brings TOR's clip back for you alone."]
            ]) + "<p class='note'>Purely cosmetic: nothing is sent, and a player without the mod simply hears TOR's clip. The VIP death scream has its own switch on that page too (needs Unknown's Collection 1.3.2 or newer).</p>",
            de: "<p>TOR spielt seinen \"Fail\"-Clip, sobald etwas abgelehnt wird: ein Kill-Versuch auf das Schild des Medics, ein Guesser-Schuss, den die Optionen nicht erlauben, eine abgelehnte Optionsänderung. Dieser Clip ist eine Twitch-Aufnahme aus TORs Sound-Bundle. Forgotten Fixes ersetzt ihn durch einen eigenen Klang, von Grund auf erzeugt und dem Original nachempfunden (ein kurzes nasales Brummen, ein scharfer Stoß, ein tiefer Atemhauch, ein knarrender Ausklang), ganz ohne Aufnahme.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["Own Fail Sound (1398)", "On", "Host-Option (Reiter General), wie jede TOR-Option synchronisiert: Der Host entscheidet, ob die Lobby ihn überhaupt nutzt."],
              ["[Sounds] OwnFailSound", "On", "Config-Eintrag und ein Schalter für jeden Spieler, auch auf der Unknown's-Collection-Seite von TORs Mod Options neben dem VIP-Schrei. Aus bringt TORs Clip nur für dich zurück."]
            ]) + "<p class='note'>Rein kosmetisch: Es wird nichts gesendet, und ein Spieler ohne den Mod hört einfach TORs Clip. Auch der VIP-Todesschrei hat dort einen eigenen Schalter (braucht Unknown's Collection ab 1.3.2).</p>"
          }
        }
      ]
    },
    {
      id: "cosmetics",
      title: { en: "Pets and wardrobe", de: "Haustiere und Garderobe" },
      intro: {
        en: "Custom pets, the pet button, a search box in the wardrobe and a fixed order of the hat packs.",
        de: "Eigene Haustiere, der Haustier-Knopf, ein Suchfeld in der Garderobe und eine feste Reihenfolge der Hut-Packs."
      },
      entries: [
        {
          id: "custom-pets",
          title: { en: "Custom pets", de: "Eigene Haustiere" },
          summary: {
            en: "The mod's own pets appear next to the game's pets, in your player colour, and new ones can arrive without a mod update. Petting is the game's normal petting again.",
            de: "Eigene Haustiere des Mods erscheinen neben denen des Spiels, in deiner Spielerfarbe, und neue können ohne Mod-Update dazukommen. Streicheln ist wieder das normale Streicheln des Spiels."
          },
          body: {
            en: "<p>Forgotten Fixes adds its own pets next to the game's pets, the same way The Other Roles adds its hats. For everyone there is the <strong>Lil' Aluka</strong>: it stands as a mini crewmate dressed as a bat and flies after you as a bat. Pets stand and walk with their own animation and follow you like any pet.</p><p><strong>Petting:</strong> petting is the normal petting of the game again. Online pets still play their own reaction while you pet them.</p><p><strong>Reactions (1.7.4):</strong> an online pet can bring its own animation for being petted. The Lil' Aluka has one.</p><p><strong>Player colour (1.7.1):</strong> a pet can carry a colour mask that is tinted in its owner's colour, the same way costumes do it. The Lil' Aluka uses it: the mini crewmate and the flying bat take your colour, cape and ears stay violet. The colour follows what you show right now (Morphling, Camouflage).</p><p><strong>New pets without a mod update:</strong> the pet list is read online at start, on every lobby join (at most once a minute) and when the mod's author types <code>/loadpets</code> (that also makes everyone in the lobby reload). A pet can be locked to certain players; a locked pet does not show up in anybody else's pet tab, and a saved choice falls back to no pet.</p><p><strong>Pets from other mods (1.7.1):</strong> another mod can hand its own pets to the pet tab (AppDomain key <code>UTSPets.External</code>, same layout as the online pet list). Players without that mod see the game pet the pet is built on, usually a mini crewmate.</p>",
            de: "<p>Forgotten Fixes ergänzt eigene Haustiere neben denen des Spiels, so wie The Other Roles seine Hüte ergänzt. Für alle gibt es die <strong>Lil' Aluka</strong>: Sie steht als Mini-Crewmate in Fledermaus-Verkleidung da und fliegt dir als Fledermaus hinterher. Haustiere stehen und laufen mit eigener Animation und folgen dir wie jedes Haustier.</p><p><strong>Streicheln:</strong> Streicheln ist wieder das normale Streicheln des Spiels. Online-Haustiere spielen dabei weiter ihre eigene Reaktion.</p><p><strong>Reaktionen (1.7.4):</strong> Ein Online-Haustier kann eine eigene Animation fürs Gestreicheltwerden mitbringen. Die Lil' Aluka hat eine.</p><p><strong>Spielerfarbe (1.7.1):</strong> Ein Haustier kann eine Farbmaske tragen, die in der Farbe seines Besitzers eingefärbt wird, so wie bei den Kostümen. Die Lil' Aluka nutzt sie: Mini-Crewmate und fliegende Fledermaus haben deine Farbe, Umhang und Ohren bleiben violett. Die Farbe folgt dem, was du gerade zeigst (Morphling, Camouflage).</p><p><strong>Neue Haustiere ohne Mod-Update:</strong> Die Haustier-Liste wird beim Start online gelesen, bei jedem Lobby-Beitritt (höchstens einmal pro Minute) und wenn der Autor des Mods <code>/loadpets</code> tippt (das lässt auch alle in der Lobby neu laden). Ein Haustier kann an bestimmte Spieler gebunden sein; ein gesperrtes Haustier erscheint im Haustier-Reiter aller anderen nicht, und eine gespeicherte Wahl fällt auf kein Haustier zurück.</p><p><strong>Haustiere aus anderen Mods (1.7.1):</strong> Eine andere Mod kann eigene Haustiere an den Haustier-Reiter übergeben (AppDomain-Schlüssel <code>UTSPets.External</code>, gleiches Format wie die Online-Liste). Spieler ohne diese Mod sehen das Spiel-Haustier, auf dem es aufbaut, meist einen Mini-Crewmate.</p>"
          }
        },
        {
          id: "pet-button",
          title: { en: "Pet button in its own slot", de: "Haustier-Knopf in einem eigenen Platz" },
          summary: {
            en: "The pet button sits above the Use/Kill column and the Use button keeps its place.",
            de: "Der Haustier-Knopf sitzt über der Use/Kill-Spalte, und der Use-Knopf behält seinen Platz."
          },
          body: {
            en: "<p>The pet button now sits in the third row above the Use/Kill column and stays visible while you are alive and have a pet. The Use button keeps its place instead of being swapped out, and both are clickable right from the round start without petting first.</p>",
            de: "<p>Der Haustier-Knopf sitzt jetzt in der dritten Reihe über der Use/Kill-Spalte und bleibt sichtbar, solange du lebst und ein Haustier hast. Der Use-Knopf behält seinen Platz, statt verdrängt zu werden, und beide sind vom Rundenstart an klickbar, ohne vorher das Tier zu streicheln.</p>"
          }
        },
        {
          id: "wardrobe-search",
          title: { en: "Search box and fixed order in the wardrobe", de: "Suchfeld und feste Reihenfolge in der Garderobe" },
          summary: {
            en: "Type to filter hats by name, author or pack; the packs always come in the same order.",
            de: "Tippen filtert Hüte nach Name, Autor oder Pack; die Packs stehen immer in derselben Reihenfolge."
          },
          body: {
            en: "<p>Above the hat list there is a search box: click and type to keep only hats whose name, author or pack contains the text. The grid closes up and the pack headers hide while searching. Backspace deletes, Esc or Enter leaves the field.</p><p><strong>Hat variants (1.7.10).</strong> Hats that are variants of one design share a single chip with a small \"+N\" mark. A click opens a small window with every variant (picture and name); picking one equips it. Esc or a click beside the window closes it. The search still finds every variant on its own. Unknown's Halloween uses this for its dragon and owl costumes.</p><p>Hat packs come in a fixed order: TOR's packs, then Unknown's Collection, then other \"Unknown's\" packs, Unknown's Collective last. The order used to change between starts.</p><p>Hats that arrive later, for example through the online hat list of Unknown's Collection, show up in an open hat tab by themselves: the tab rebuilds as soon as new hats arrive (when loading is done, or at most every two seconds while it is still running). A rebuild clears the search field.</p>",
            de: "<p>Über der Hutliste steht ein Suchfeld: anklicken und tippen, dann bleiben nur Hüte, deren Name, Autor oder Pack den Text enthält. Das Raster rückt zusammen und die Pack-Überschriften verschwinden während der Suche. Backspace löscht, Esc oder Enter verlässt das Feld.</p><p><strong>Hut-Varianten (1.7.10).</strong> Hüte, die Varianten eines Designs sind, teilen sich einen Chip mit einer kleinen \"+N\"-Marke. Ein Klick öffnet ein kleines Fenster mit allen Varianten (Bild und Name); eine Wahl legt sie an. Esc oder ein Klick neben das Fenster schließt es. Die Suche findet weiterhin jede Variante einzeln. Unknown's Halloween nutzt das für seine Drachen- und Eulen-Kostüme.</p><p>Die Hut-Packs stehen in fester Reihenfolge: TORs Packs, dann Unknown's Collection, dann andere \"Unknown's\"-Packs, Unknown's Collective zuletzt. Früher wechselte die Reihenfolge zwischen Starts.</p><p>Später eintreffende Hüte, etwa über die Online-Hutliste von Unknown's Collection, erscheinen in einem offenen Hut-Reiter von selbst: Der Reiter baut sich neu auf, sobald neue Hüte eintreffen (wenn das Laden fertig ist, oder höchstens alle zwei Sekunden, solange es noch läuft). Ein Neuaufbau leert das Suchfeld.</p>"
          }
        },
        {
          id: "feeling-cute",
          title: { en: "Feeling Cute outfits (1.7.7)", de: "Feeling-Cute-Outfits (1.7.7)" },
          summary: {
            en: "Personal outfits in the Hats and Skins tabs: Blue Cat, Pawprint Cat, and the Overalls with their cat. Everybody with the mod sees them.",
            de: "Persönliche Outfits in den Reitern Hüte und Skins: Blue Cat, Pawprint Cat und die Overalls mit ihrer Katze. Alle mit der Mod sehen sie."
          },
          body: {
            en: "<p>Personal outfits made for a friend; only they and the mod author can equip them. Everybody else does not find them in the wardrobe and cannot wear them, but everyone with Forgotten Fixes sees them on the players who wear them, through the normal hat sync.</p><ul><li><strong>Feeling Cute Blue Cat</strong>: a fluffy pastel cat onesie with a winking visor and a stitched-on toy knife.</li><li><strong>Feeling Cute Pawprint Cat</strong>: based on the Blue Cat, with a cream paw bib and a raised toy knife.</li><li><strong>Feeling Cute Overalls</strong>: since 1.7.7 two items. The overalls are a real <strong>skin</strong> in the skin slot (pastel-blue overalls over the normal crewmate, player colour and visor stay visible), so they move with the body when walking and climbing. The cats are a <strong>hat</strong>, \"Feeling Cute Overalls Cat\": one on the head with a little red heart, one peeking out of the paw pocket and one clinging to the right strap.</li></ul><p>Each has its own idle pose, a twelve-frame run cycle matched to the game animation and a climbing pose. The pictures are downloaded once and cached; a package is only used when its size and SHA-256 match the values built into the mod. Switching from a full-body costume to another hat restores the hidden body layers correctly.</p>",
            de: "<p>Persönliche Outfits, gemacht für eine befreundete Person; nur sie und der Autor der Mod können sie anlegen. Alle anderen finden sie nicht in der Garderobe und können sie nicht tragen, aber alle mit Forgotten Fixes sehen sie über den normalen Hut-Abgleich an den Spielern, die sie tragen.</p><ul><li><strong>Feeling Cute Blue Cat</strong>: ein flauschiger Pastell-Katzenstrampler mit zwinkerndem Visier und aufgenähtem Spielzeugmesser.</li><li><strong>Feeling Cute Pawprint Cat</strong>: nach der Blue Cat, mit cremefarbenem Pfoten-Lätzchen und erhobenem Spielzeugmesser.</li><li><strong>Feeling Cute Overalls</strong>: seit 1.7.7 zwei Teile. Die Latzhose ist ein echter <strong>Skin</strong> im Skin-Platz (pastellblaue Latzhose über dem normalen Crewmate, Spielerfarbe und Visier bleiben sichtbar) und bewegt sich beim Laufen und Klettern mit dem Körper. Die Katzen sind ein <strong>Hut</strong>, \"Feeling Cute Overalls Cat\": eine auf dem Kopf mit kleinem roten Herz, eine, die aus der Pfotentasche lugt, und eine, die am rechten Träger hängt.</li></ul><p>Jedes Teil hat eine eigene Stehpose, einen Laufzyklus aus zwölf Bildern passend zur Spielanimation und eine Kletterpose. Die Bilder werden einmal geladen und zwischengespeichert; ein Paket wird nur benutzt, wenn Größe und SHA-256 zu den in der Mod hinterlegten Werten passen. Der Wechsel von einem Ganzkörper-Kostüm zu einem anderen Hut stellt die versteckten Körperebenen richtig wieder her.</p>"
          }
        }
      ]
    },
    {
      id: "feedback",
      title: { en: "Feedback notes", de: "Feedback-Notizen" },
      intro: {
        en: "Notes for the host, written in the game and pinned to the map. They used to be a separate mod.",
        de: "Notizen für den Host, im Spiel geschrieben und an die Karte geheftet. Früher eine eigene Mod."
      },
      entries: [
        {
          id: "feedback-notes",
          title: { en: "Feedback notes, built in", de: "Feedback-Notizen, eingebaut" },
          summary: {
            en: "A bug button under the map button (or F4) opens a window for a note with a spot on the map. Only the host receives it.",
            de: "Ein Bug-Knopf unter dem Karten-Knopf (oder F4) öffnet ein Fenster für eine Notiz mit einer Stelle auf der Karte. Nur der Host bekommt sie."
          },
          body: {
            en: "<p>The former standalone feedback mod lives here. If the old one is still installed, this mod switches it off and takes over, so there are never two windows or doubled notes.</p><ul><li>A small bug button sits right under the map button, in the lobby and during a round, also as a ghost (not in meetings). <strong>F4</strong> opens the same window.</li><li>Type a note (or dictate it), pick the spot or area on the map, save. The host sees all notes live on the map.</li><li>Dictation starts with a <strong>double-click</strong> on its button (the first click shows \"Click again\"); one click stops it. This prevents starting the microphone by accident.</li><li>Notes go only to the host. Players are matched by a SHA-256 value of their account id, never in plain text.</li><li>While the text field is open, neither the game nor other mods see your keys: no walking, no abilities while typing. The lock only lasts as long as the window is open.</li></ul><p class='note'>Settings in the <code>[Feedback]</code> section of the config: <code>Enabled</code>, <code>Hotkey</code> (default F4), <code>ShowButton</code>, <code>HardInputLock</code>.</p>",
            de: "<p>Die frühere eigenständige Feedback-Mod lebt jetzt hier. Ist die alte noch installiert, schaltet dieser Mod sie ab und übernimmt, es gibt also nie zwei Fenster oder doppelte Notizen.</p><ul><li>Ein kleiner Bug-Knopf sitzt direkt unter dem Karten-Knopf, in der Lobby und während einer Runde, auch als Geist (nicht in Meetings). <strong>F4</strong> öffnet dasselbe Fenster.</li><li>Notiz tippen (oder diktieren), Stelle oder Bereich auf der Karte wählen, speichern. Der Host sieht alle Notizen live auf der Karte.</li><li>Das Diktat startet mit einem <strong>Doppelklick</strong> auf seinen Knopf (der erste Klick zeigt \"Click again\"); ein Klick beendet es. So startet das Mikrofon nicht versehentlich.</li><li>Notizen gehen nur an den Host. Spieler werden über einen SHA-256-Wert ihrer Account-ID zugeordnet, nie im Klartext.</li><li>Solange das Textfeld offen ist, sehen weder das Spiel noch andere Mods deine Tasten: kein Laufen, keine Fähigkeiten beim Tippen. Die Sperre gilt nur, solange das Fenster offen ist.</li></ul><p class='note'>Einstellungen im Abschnitt <code>[Feedback]</code> der Config: <code>Enabled</code>, <code>Hotkey</code> (Standard F4), <code>ShowButton</code>, <code>HardInputLock</code>.</p>"
          }
        },
        {
          id: "feedback-done",
          title: { en: "\"Done\" replies", de: "\"Done\"-Rückmeldungen" },
          summary: {
            en: "When a note of yours made it into the game, you get a short message in the lobby.",
            de: "Wenn eine Notiz von dir ins Spiel eingebaut wurde, bekommst du eine kurze Nachricht in der Lobby."
          },
          body: {
            en: "<p>When a note you wrote with the feedback editor made it into the game, you get a short message in the lobby, for example \"Mo put your note into the game (Forgotten Fixes 1.7.0)\". Many at once become one line, and the full list is behind the <strong>Done</strong> button in the feedback editor. Only real changes are reported, never a \"no\".</p>",
            de: "<p>Wenn eine Notiz, die du mit dem Feedback-Editor geschrieben hast, ins Spiel eingebaut wurde, bekommst du eine kurze Nachricht in der Lobby, zum Beispiel \"Mo put your note into the game (Forgotten Fixes 1.7.0)\". Viele auf einmal werden zu einer Zeile, und die vollständige Liste steht hinter dem Knopf <strong>Done</strong> im Feedback-Editor. Gemeldet werden nur echte Änderungen, nie ein \"Nein\".</p>"
          }
        },
        {
          id: "feedback-skins",
          title: { en: "Skin wishes and skin votes", de: "Skin-Wünsche und Skin-Abstimmungen" },
          summary: {
            en: "A note category for skin wishes, and a 40-second vote in the lobby on which wish gets built next.",
            de: "Eine Notiz-Kategorie für Skin-Wünsche und eine 40-Sekunden-Abstimmung in der Lobby, welcher Wunsch als Nächstes gebaut wird."
          },
          body: {
            en: "<p>The feedback editor has a note category <strong>Skin wish</strong>. The mod's author can start a 40-second vote in the lobby on which wish gets built next. Every player with Forgotten Fixes sees a small panel, can change their vote until the time is up, and everyone sees the result.</p>",
            de: "<p>Der Feedback-Editor hat die Notiz-Kategorie <strong>Skin wish</strong>. Der Autor des Mods kann in der Lobby eine 40-Sekunden-Abstimmung starten, welcher Wunsch als Nächstes gebaut wird. Jeder Spieler mit Forgotten Fixes sieht ein kleines Panel, kann seine Stimme bis zum Ablauf der Zeit ändern, und alle sehen das Ergebnis.</p>"
          }
        },
        {
          id: "feedback-hitbox",
          title: { en: "Hitbox view for testers", de: "Hitbox-Ansicht für Tester" },
          summary: {
            en: "A switch in the feedback editor draws the solid colliders around you as thin outlines.",
            de: "Ein Schalter im Feedback-Editor zeichnet die festen Kollisionsflächen um dich als dünne Umrisse."
          },
          body: {
            en: "<p>A switch in the feedback editor draws the solid colliders around you as thin outlines, so you can see what really blocks before writing \"hitbox too big\". Triggers (vents, consoles, kill ranges) and players are left out, so nothing hidden shows. The view is hidden during meetings.</p>",
            de: "<p>Ein Schalter im Feedback-Editor zeichnet die festen Kollisionsflächen um dich als dünne Umrisse, damit du siehst, was wirklich blockiert, bevor du \"Hitbox zu groß\" schreibst. Trigger (Vents, Konsolen, Kill-Reichweiten) und Spieler bleiben außen vor, es wird also nichts Verstecktes sichtbar. In Meetings ist die Ansicht ausgeblendet.</p>"
          }
        }
      ]
    },
    {
      id: "manager",
      title: { en: "Mod Manager & version handshake", de: "Mod Manager & Versions-Handshake" },
      entries: [
        {
          id: "mod-manager",
          title: { en: "Mod Manager", de: "Mod Manager" },
          badges: [{ en: "F2", de: "F2" }],
          summary: {
            en: "An in-game UI listing companion mods, versions, update status and per-mod toggles.",
            de: "Eine In-Game-UI mit Begleit-Mods, Versionen, Update-Status und Per-Mod-Toggles."
          },
          body: {
            en: "<p>An in-game UI listing the installed companion mods, their versions, update status, and per-mod enable/disable toggles. Asset-cached, so repeatedly opening it or toggling no longer leaks textures, sprites, or materials.</p><p>Since 1.1.0 it also has an <strong>Update All</strong> header button (sequential, with a summary line) and shows each updatable mod's <strong>release notes</strong> in its entry — both from the already-fetched GitHub JSON (no extra API calls), and both degrade gracefully for older installed updaters that lack the new hooks.</p>",
            de: "<p>Eine In-Game-UI, die die installierten Begleit-Mods, ihre Versionen, den Update-Status und Per-Mod-Enable/Disable-Toggles auflistet. Asset-gecacht, sodass wiederholtes Öffnen oder Umschalten keine Texturen, Sprites oder Materialien mehr leakt.</p><p>Seit 1.1.0 gibt es zudem einen <strong>Update-All</strong>-Header-Button (sequentiell, mit Zusammenfassungs-Zeile) und die Anzeige der <strong>Release Notes</strong> jedes aktualisierbaren Mods in seinem Eintrag — beides aus dem bereits geladenen GitHub-JSON (keine zusätzlichen API-Calls) und beides degradiert sauber für ältere installierte Updater ohne die neuen Hooks.</p>"
          }
        },
        {
          id: "mod-check",
          title: { en: "Combined lobby Mod-Check", de: "Kombinierter Lobby-Mod-Check" },
          badges: [{ en: "F1", de: "F1" }],
          summary: {
            en: "One combined per-player version overview when both mods are installed.",
            de: "Eine kombinierte Per-Spieler-Versionsübersicht, wenn beide Mods installiert sind."
          },
          body: {
            en: "<p>When the Chance mod is also installed, the lobby shows a single per-player version overview (green ok / red mismatch / gray missing) that Forgotten Fixes renders, instead of two separate warning lists. Each mod publishes its snapshot over the documented <code>TORMods.Handshake.*</code> AppDomain keys; Chance suppresses its own block while Forgotten Fixes is present. TOR - Hostfix is excluded by design (host-only). Host-side by default; the RPC wire format is unchanged.</p>",
            de: "<p>Wenn der Chance-Mod ebenfalls installiert ist, zeigt die Lobby eine einzige Per-Spieler-Versionsübersicht (grün ok / rot Abweichung / grau fehlt), die Forgotten Fixes rendert, statt zweier getrennter Warnlisten. Jeder Mod veröffentlicht seinen Snapshot über die dokumentierten <code>TORMods.Handshake.*</code>-AppDomain-Keys; Chance unterdrückt seinen eigenen Block, solange Forgotten Fixes präsent ist. TOR - Hostfix ist bewusst ausgeschlossen (host-only). Standardmäßig host-seitig; das RPC-Wire-Format ist unverändert.</p>"
          }
        },
        {
          id: "handshake",
          title: { en: "Mod version handshake (RPC 253)", de: "Mod-Versions-Handshake (RPC 253)" },
          summary: {
            en: "Each client broadcasts its version + GUID at lobby time so everyone knows if builds match.",
            de: "Jeder Client sendet bei Lobby-Eintritt Version + GUID, damit alle wissen, ob die Builds zusammenpassen."
          },
          body: {
            en: "<p>Each client broadcasts its version and assembly GUID at lobby time so every client can tell whether all players share the same build (the precondition for the client-side Snitch fix). The handshake cache is cleared on joining a lobby so it only reflects the current lobby. The wire format is unchanged across 1.0.x, so mixed lobbies keep working.</p>",
            de: "<p>Jeder Client sendet bei Lobby-Eintritt seine Version und Assembly-GUID, damit jeder Client erkennt, ob alle Spieler denselben Build haben (die Voraussetzung für den client-seitigen Snitch-Fix). Der Handshake-Cache wird beim Beitritt zu einer Lobby geleert, sodass er nur die aktuelle Lobby widerspiegelt. Das Wire-Format ist über 1.0.x hinweg unverändert, sodass gemischte Lobbys weiter funktionieren.</p>"
          }
        }
      ]
    },
    {
      id: "comfort-176",
      title: { en: "Comfort (1.7.6)", de: "Komfort (1.7.6)" },
      intro: {
        en: "Search, vote history, change marks, error and news cards, and a faster start.",
        de: "Suche, Abstimmungsverlauf, Änderungsmarken, Fehler- und Neuigkeiten-Karte und ein schnellerer Start."
      },
      entries: [
        {
          id: "settings-search",
          title: { en: "Settings search", de: "Einstellungssuche" },
          summary: {
            en: "A Search tab in the settings menus; Ctrl+F in the lobby.",
            de: "Ein Reiter Search in den Einstellungsmenüs; Ctrl+F in der Lobby."
          },
          body: {
            en: "<ul><li>The host gets a <strong>Search</strong> tab in the EDIT menu. Hits are real settings rows with minus and plus, and the values go to everyone just like on TOR's own tabs.</li><li>All players get a <strong>Search</strong> tab in the VIEW screen.</li><li>Searching for a role brings the whole section with all its sub-options.</li><li>Options whose parent is switched off are dimmed instead of hidden.</li><li>Open it with Ctrl+F in the lobby or with <em>Search settings</em> in the lobby menu. Esc clears the search, a second Esc closes it.</li></ul>",
            de: "<ul><li>Der Host bekommt im EDIT-Menü einen Reiter <strong>Search</strong>. Treffer sind echte Einstellungszeilen mit Minus und Plus, und die Werte gehen an alle, genau wie bei TORs eigenen Reitern.</li><li>Alle Spieler bekommen in der VIEW-Ansicht einen Reiter <strong>Search</strong>.</li><li>Die Suche nach einer Rolle bringt den ganzen Abschnitt mit allen Unteroptionen.</li><li>Optionen, deren Elternteil ausgeschaltet ist, werden gedimmt statt versteckt.</li><li>Öffnen mit Strg+F in der Lobby oder mit <em>Search settings</em> im Lobby-Menü. Esc leert die Suche, ein zweites Esc schließt sie.</li></ul>"
          }
        },
        {
          id: "vote-history",
          title: { en: "Vote history", de: "Abstimmungsverlauf" },
          summary: {
            en: "The earlier meetings of the round, with names only where you could see them.",
            de: "Die früheren Meetings der Runde, mit Namen nur dort, wo man sie sehen konnte."
          },
          body: {
            en: "<p>The option <em>Vote History</em> (on by default) adds a button below the task bar that shows the earlier meetings of the round.</p><p>Names are shown only if you could see them while voting: Anonymous Votes is off, you are dead and have Ghosts See Votes, or you are the Mayor with colour vision, from the meeting in which he has it. Otherwise you only see the number of votes per player.</p>",
            de: "<p>Die Option <em>Vote History</em> (standardmäßig an) fügt unter der Aufgabenleiste einen Knopf hinzu, der die früheren Meetings der Runde zeigt.</p><p>Namen stehen nur da, wenn man sie beim Abstimmen sehen konnte: Anonymous Votes ist aus, du bist tot und hast Ghosts See Votes, oder du bist Mayor mit Farbsicht, ab dem Meeting, in dem er sie hat. Sonst siehst du nur die Stimmenzahl je Spieler.</p>"
          }
        },
        {
          id: "change-marks",
          title: { en: "Change marks", de: "Änderungsmarken" },
          summary: {
            en: "Settings changed since the last round are marked in the overview.",
            de: "Seit der letzten Runde geänderte Einstellungen sind in der Übersicht markiert."
          },
          body: {
            en: "<p>In the settings overview, every setting changed since the last round carries a mark. The mark disappears when you set the value back.</p>",
            de: "<p>In der Einstellungsübersicht trägt jede seit der letzten Runde geänderte Einstellung eine Marke. Die Marke verschwindet, wenn du den Wert zurückstellst.</p>"
          }
        },
        {
          id: "error-card",
          title: { en: "Error card", de: "Fehlerkarte" },
          summary: {
            en: "A card in the bottom-right corner when one of the mods logs an error.",
            de: "Eine Karte unten rechts, wenn eine der Mods einen Fehler loggt."
          },
          body: {
            en: "<p>When one of the mods logs an error, a card in the bottom-right corner tells you. A report is saved in <code>BepInEx/ErrorReports</code>.</p>",
            de: "<p>Loggt eine der Mods einen Fehler, sagt dir das eine Karte unten rechts. Ein Bericht liegt in <code>BepInEx/ErrorReports</code>.</p>"
          }
        },
        {
          id: "whats-new-card",
          title: { en: "What's new card", de: "Was-ist-neu-Karte" },
          summary: {
            en: "A card with the news after an update; long notes are split into pages (1.7.7).",
            de: "Eine Karte mit den Neuerungen nach einem Update; lange Notizen werden auf Seiten verteilt (1.7.7)."
          },
          body: {
            en: "<p>After an update a card shows what is new. Since 1.7.7 long release notes no longer run out of the panel and are no longer cut after about 40 lines: the notes box sits below the \"New in ...\" title inside the panel and splits the full notes into pages that fit. Turn pages with the ‹ › buttons under the text, the mouse wheel, the left and right arrow keys or Page Up and Page Down. Notes that fit on one page look exactly as before; the green button and Esc still move on to the next mod.</p>",
            de: "<p>Nach einem Update zeigt eine Karte, was neu ist. Seit 1.7.7 laufen lange Patchnotes nicht mehr aus dem Fenster und werden nicht mehr nach etwa 40 Zeilen abgeschnitten: Das Textfeld sitzt unter dem Titel \"New in ...\" im Fenster und verteilt die vollständigen Notizen auf Seiten, die hineinpassen. Geblättert wird mit den Knöpfen ‹ › unter dem Text, dem Mausrad, den Pfeiltasten links und rechts oder Bild auf und Bild ab. Notizen, die auf eine Seite passen, sehen aus wie vorher; der grüne Knopf und Esc gehen weiter zur nächsten Mod.</p>"
          }
        },
        {
          id: "shield-hint",
          title: { en: "Shield hint", de: "Schild-Hinweis" },
          summary: {
            en: "A player protected by the early-death shield learns why and until which meeting.",
            de: "Ein vom Frühtod-Schild geschützter Spieler erfährt, warum und bis zu welchem Meeting."
          },
          body: {
            en: "<p>A player who is protected by the early-death shield is told why and until which meeting the protection lasts.</p>",
            de: "<p>Ein Spieler, der vom Frühtod-Schild geschützt wird, erfährt, warum und bis zu welchem Meeting der Schutz gilt.</p>"
          }
        },
        {
          id: "game-look",
          title: { en: "Game look", de: "Spiel-Look" },
          summary: {
            en: "All menus use the game's own graphics.",
            de: "Alle Menüs nutzen die Grafiken des Spiels."
          },
          body: {
            en: "<p>All menus use the graphics of the game: the window image, titles in the game font with a divider line, flat tabs without gloss, black value boxes, a white X and neutral greys. The main menu keeps the drawn look.</p>",
            de: "<p>Alle Menüs nutzen die Grafiken des Spiels: das Fensterbild, Titel in der Spielschrift mit Trennlinie, flache Reiter ohne Glanz, schwarze Wertkästen, ein weißes X und neutrale Grautöne. Im Hauptmenü bleibt der gezeichnete Look.</p>"
          }
        },
        {
          id: "menu-lock",
          title: { en: "Menu lock", de: "Menü-Sperre" },
          summary: {
            en: "While a menu is open, the game behind it does nothing.",
            de: "Solange ein Menü offen ist, tut das Spiel dahinter nichts."
          },
          body: {
            en: "<p>While a menu is open, the gear, chat, map, Use, Report, Kill, START and TOR's ability buttons do nothing, the hotkeys are off and your character stands still. All mods share one list of open menus.</p>",
            de: "<p>Solange ein Menü offen ist, tun Zahnrad, Chat, Karte, Benutzen, Melden, Kill, START und TORs Fähigkeitsknöpfe nichts, die Hotkeys sind aus und die Figur steht. Alle Mods teilen sich eine Liste offener Menüs.</p>"
          }
        },
        {
          id: "faster-start",
          title: { en: "Faster start", de: "Schnellerer Start" },
          summary: {
            en: "Start plus login drops from about 42 s to about 20.5 s.",
            de: "Start plus Login von etwa 42 s auf etwa 20,5 s."
          },
          body: {
            en: "<p>Start plus login takes about 20.5 seconds instead of about 42:</p><ul><li>patches are applied once per mod instead of once per patch</li><li>patches on game classes are applied after the login</li><li>the cloud save is skipped at login</li><li>pets and hats load after the login</li></ul><p>It uses the normal exe, no launch parameters.</p>",
            de: "<p>Start plus Login dauern etwa 20,5 Sekunden statt etwa 42:</p><ul><li>Patches werden einmal je Mod statt je Patch angewendet</li><li>Patches auf Spielklassen folgen nach dem Login</li><li>der Cloud-Speicherstand wird beim Login übersprungen</li><li>Haustiere und Hüte laden nach dem Login</li></ul><p>Es läuft mit der normalen exe, ohne Startparameter.</p>"
          }
        }
      ]
    },
    {
      id: "trust-177",
      title: { en: "Trust check and TOR fixes (1.7.7)", de: "Vertrauensprüfung und TOR-Fixes (1.7.7)" },
      intro: {
        en: "1.7.7 is the result of a complete code audit of The Other Roles and Forgotten Fixes (104 findings, 95 fixed) and multiplayer tests. TOR itself stays untouched: every TOR bug is worked around from Forgotten Fixes.",
        de: "1.7.7 ist das Ergebnis einer vollständigen Code-Prüfung von The Other Roles und Forgotten Fixes (104 Funde, 95 behoben) und von Mehrspielertests. TOR selbst bleibt unangetastet: Jeder TOR-Fehler wird aus Forgotten Fixes heraus umgangen."
      },
      entries: [
        {
          id: "rpc-trust",
          title: { en: "Trust check for network messages", de: "Vertrauensprüfung für Netzwerknachrichten" },
          badges: [{ en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Only the host may assign roles, reset the round, share options or trigger deaths; ability messages from guests must match their real role, target and game phase.",
            de: "Nur der Host darf Rollen verteilen, die Runde zurücksetzen, Optionen teilen oder Tode auslösen; Fähigkeitsnachrichten von Gästen müssen zu echter Rolle, Ziel und Spielphase passen."
          },
          body: {
            en: "<p>Incoming TOR, Unknown's Collection and Forgotten Fixes messages are checked before they run. Short or tampered packets no longer slip through TOR's dispatcher. Before, a modified guest could hand out roles, kill players or overwrite the lobby settings. Legitimate special cases still work: TOR's own kill animation flag, the Morphling on a sample that died meanwhile, Deputy charges, Stalker, Hunter, Pelican and Mixer attacks, and Guesser hits on Unknown's Collection roles. Other mods can register their own attacking roles (<code>UTSAttackRules</code>) without a compile-time dependency, so their kills pass the check.</p><p class='note'>Guests with plain TOR still accept tampered broadcasts from a modified client: their own TOR has no check, and the host cannot patch their game. The host and all guests with Forgotten Fixes are protected.</p><p>Since 1.7.10 plain Crewmate and plain Impostor may be picked more than once in the role draft. When nothing else was left, TOR hands out plain Impostor a second time, and the check used to reject that pick, so the draft hung.</p>",
            de: "<p>Eingehende Nachrichten von TOR, Unknown's Collection und Forgotten Fixes werden geprüft, bevor sie laufen. Kurze oder manipulierte Pakete rutschen nicht mehr durch TORs Verteiler. Vorher konnte ein veränderter Gast Rollen verteilen, Spieler töten oder die Lobby-Einstellungen überschreiben. Berechtigte Sonderfälle gehen weiter: TORs eigenes Kill-Animations-Flag, der Morphling mit einer inzwischen gestorbenen Probe, Deputy-Ladungen, Angriffe von Stalker, Hunter, Pelican und Mixer sowie Guesser-Treffer auf Rollen aus Unknown's Collection. Andere Mods können eigene Angriffsrollen anmelden (<code>UTSAttackRules</code>), ohne Abhängigkeit beim Kompilieren, damit ihre Kills durch die Prüfung kommen.</p><p class='note'>Gäste mit reinem TOR nehmen manipulierte Rundsendungen eines veränderten Clients weiter an: Ihr eigenes TOR prüft nichts, und der Host kann ihr Spiel nicht patchen. Der Host und alle Gäste mit Forgotten Fixes sind geschützt.</p><p>Seit 1.7.10 dürfen einfacher Crewmate und einfacher Impostor im Role Draft mehrfach gewählt werden. War nichts anderes mehr übrig, vergibt TOR einfachen Impostor ein zweites Mal, und die Prüfung lehnte diese Wahl ab, sodass der Draft hing.</p>"
          }
        },
        {
          id: "sync-177",
          title: { en: "Option sync and host change", de: "Optionsabgleich und Host-Wechsel" },
          summary: {
            en: "Guests with plain TOR receive all TOR options again, and a new host keeps everyone on the real settings.",
            de: "Gäste mit reinem TOR bekommen wieder alle TOR-Optionen, und ein neuer Host hält alle auf den echten Einstellungen."
          },
          body: {
            en: "<ul><li><strong>Guests with plain TOR</strong> receive all TOR options again (337 in testing) instead of losing some, because the global option list is no longer mistaken for TOR's own. An older Forgotten Fixes host only unlocks options it actually synchronises.</li><li><strong>Host change:</strong> when the host left, every other player fell back to default values for all Forgotten Fixes rule options while the new host kept the real ones. Settings now stay in sync, and the new host sends all options again once back in the lobby.</li><li>Guests get the \"setting changed\" notification again, and an open lobby settings view updates right away when the host changes an option.</li><li><strong>Airship round end:</strong> TOR's wrap-up runs exactly once and only after the spawn selection, not early while players are still choosing where to spawn.</li></ul>",
            de: "<ul><li><strong>Gäste mit reinem TOR</strong> bekommen wieder alle TOR-Optionen (337 im Test), statt einige zu verlieren, weil die globale Optionsliste nicht mehr für TORs eigene gehalten wird. Ein Host mit älterem Forgotten Fixes schaltet nur Optionen frei, die er wirklich abgleicht.</li><li><strong>Host-Wechsel:</strong> Ging der Host, fielen alle anderen Spieler bei allen Regel-Optionen von Forgotten Fixes auf die Standardwerte zurück, während der neue Host die echten behielt. Die Einstellungen bleiben jetzt gleich, und der neue Host schickt alle Optionen erneut, sobald er wieder in der Lobby ist.</li><li>Gäste bekommen wieder die Meldung \"Einstellung geändert\", und eine offene Einstellungsansicht in der Lobby aktualisiert sich sofort, wenn der Host eine Option ändert.</li><li><strong>Rundenende auf Airship:</strong> TORs Abschluss läuft genau einmal und erst nach der Spawn-Auswahl, nicht schon, während die Spieler noch ihren Startplatz wählen.</li></ul>"
          }
        },
        {
          id: "tor-fixes-177",
          title: { en: "TOR bugs worked around", de: "Umgangene TOR-Fehler" },
          summary: {
            en: "Random Map presets, Yoyo after a reset, Bomber timers, Rewind in meetings, Sheriff against an armored Spy and more.",
            de: "Random-Map-Presets, Yoyo nach einem Reset, Bomber-Timer, Rewind im Meeting, Sheriff gegen einen gepanzerten Spy und mehr."
          },
          body: {
            en: "<ul><li><strong>Settings:</strong> Random Map loaded the wrong preset for Fungle and Submerged; switching presets without the TOR menu open; clipboard import and export of large or invalid values; an unknown option aborted the rest of a sync block; an invalid <code>/size</code> set the lobby limit to zero; <code>/gm</code> shared the old mode.</li><li><strong>Roles:</strong> Yoyo kept its role and abilities after reset or erase; cancelled swaps multiplied the charges; unbound hotkeys aborted the reset before role assignment; Bomber blank and bomb timers, bombs on protected players; Rewind kept moving players during meetings; a Trapper log of an absent player blocked the meeting; Bounty Hunter without a valid target; Sheriff against an armored Spy; Witch and Arsonist casts finishing before their target check; a Long kill distance cut to Medium; end reasons of other mods rewritten to Impostor kill; several PropHunt, button and vent issues. Solo wins of add-on roles (Pelican, Stalker, Revenger) end the game as before.</li><li><strong>Forgotten Fixes itself:</strong> the Revenger could claim the Lovers win without a revenge kill; Medic unshield left the old shield on clients without the mod; Extra Jester removed rightful Lovers winners; a host change restarted the early-death shield mid round; Draft compensation and the Sidekick limit; Thief armor; the replay showed bodies for Guesser deaths; statistics counters moved into the next session.</li><li><strong>Updater and Mod Sync:</strong> rollback files of two downloaders, the delete queue after a reinstall, a renamed running DLL creating a second copy, modpacks with Submerged in a subfolder. If replacing a loaded DLL in place fails, the updater moves the old file aside instead of reporting a failure.</li></ul>",
            de: "<ul><li><strong>Einstellungen:</strong> Random Map lud für Fungle und Submerged das falsche Preset; Preset-Wechsel ohne offenes TOR-Menü; Import und Export über die Zwischenablage bei großen oder ungültigen Werten; eine unbekannte Option brach den Rest eines Abgleichblocks ab; ein ungültiges <code>/size</code> setzte das Lobby-Limit auf null; <code>/gm</code> teilte den alten Modus.</li><li><strong>Rollen:</strong> Yoyo behielt Rolle und Fähigkeiten nach Reset oder Erase; abgebrochene Tausche vervielfachten die Ladungen; unbelegte Tasten brachen den Reset vor der Rollenvergabe ab; Bomber-Leer- und Bombentimer, Bomben auf geschützten Spielern; Rewind bewegte Spieler im Meeting weiter; ein Trapper-Log eines abwesenden Spielers blockierte das Meeting; Bounty Hunter ohne gültiges Ziel; Sheriff gegen einen gepanzerten Spy; Zauber von Witch und Arsonist endeten vor ihrer Zielprüfung; eine lange Kill-Distanz wurde auf Medium gekürzt; Sieggründe anderer Mods wurden zu Impostor-Kill umgeschrieben; mehrere Fehler bei PropHunt, Knöpfen und Vents. Solo-Siege von Zusatzrollen (Pelican, Stalker, Revenger) beenden das Spiel wie zuvor.</li><li><strong>Forgotten Fixes selbst:</strong> Der Revenger konnte den Lovers-Sieg ohne Rache-Kill holen; Medic-Unshield ließ bei Clients ohne die Mod das alte Schild stehen; Extra Jester entfernte berechtigte Lovers-Sieger; ein Host-Wechsel startete das Frühtod-Schild mitten in der Runde neu; Draft-Ausgleich und Sidekick-Limit; Thief-Rüstung; der Rückblick zeigte Leichen bei Guesser-Toden; Statistikzähler rutschten in die nächste Session.</li><li><strong>Updater und Mod-Abgleich:</strong> Rücksicherungsdateien zweier Downloader, die Löschliste nach einer Neuinstallation, eine umbenannte laufende DLL, die eine zweite Kopie erzeugte, Modpacks mit Submerged in einem Unterordner. Schlägt das Ersetzen einer geladenen DLL fehl, schiebt der Updater die alte Datei beiseite, statt einen Fehler zu melden.</li></ul>"
          }
        },
        {
          id: "perf-177",
          title: { en: "Less garbage per frame", de: "Weniger Speichermüll pro Frame" },
          summary: {
            en: "TOR's ~110 ability buttons, its empty player loop and the round replay cost far less; fewer garbage-collection hitches over a long evening.",
            de: "TORs rund 110 Fähigkeitsknöpfe, seine leere Spielerschleife und der Rundenrückblick kosten viel weniger; weniger Hänger durch die Speicherbereinigung über einen langen Abend."
          },
          body: {
            en: "<ul><li><strong>TOR buttons without per-frame garbage:</strong> TOR asks each of its ~110 ability buttons every frame whether it should be shown and can be used, and every player comparison in there left a small object on the game's heap. Forgotten Fixes runs copies of these checks with the same test minus the garbage; behaviour stays TOR's own.</li><li>TOR's per-player physics loop with an empty body (225 useless steps per tick with 15 players) is skipped.</li><li><strong>Round replay:</strong> recolouring the map picture went through the game's interop layer for every pixel. Before about 230 ms and 20 to 37 MB of heap growth at every round end, now about 80 ms once per map.</li><li>About 45 % less garbage for the Unknown hat while walking, about 30 % less for custom pets, the Trapper limp hooks return at once while nobody limps, and feedback notes search for a missing recipient once per second instead of every frame.</li></ul>",
            de: "<ul><li><strong>TOR-Knöpfe ohne Müll pro Frame:</strong> TOR fragt jeden seiner rund 110 Fähigkeitsknöpfe in jedem Frame, ob er sichtbar und benutzbar ist, und jeder Spielervergleich darin hinterließ ein kleines Objekt auf dem Heap des Spiels. Forgotten Fixes lässt Kopien dieser Prüfungen laufen, mit demselben Test ohne den Müll; das Verhalten bleibt TORs eigenes.</li><li>TORs Physikschleife je Spieler mit leerem Inhalt (bei 15 Spielern 225 nutzlose Schritte pro Tick) wird übersprungen.</li><li><strong>Rundenrückblick:</strong> Das Umfärben des Kartenbilds ging für jedes Pixel durch die Interop-Schicht des Spiels. Vorher etwa 230 ms und 20 bis 37 MB Heap-Zuwachs an jedem Rundenende, jetzt etwa 80 ms einmal pro Karte.</li><li>Etwa 45 % weniger Müll für den Unknown-Hut beim Laufen, etwa 30 % weniger für eigene Haustiere, die Hinken-Hooks des Trappers kehren sofort zurück, solange niemand hinkt, und Feedback-Notizen suchen einen fehlenden Empfänger einmal pro Sekunde statt in jedem Frame.</li></ul>"
          }
        },
        {
          id: "smokescreen-catalog",
          title: { en: "Unknown's Smokescreen in the Mod Manager", de: "Unknown's Smokescreen im Mod Manager" },
          summary: {
            en: "The Mod Manager installs and updates the stream protection, but the Mod-Check and Mod Sync ignore it.",
            de: "Der Mod Manager installiert und aktualisiert den Stream-Schutz, aber Mod-Check und Mod-Abgleich ignorieren ihn."
          },
          body: {
            en: "<p><a href='smokescreen.html'>Unknown's Smokescreen</a> is a personal, purely local streaming tool. It is in the mod catalog, so the Mod Manager installs and updates it, but it is marked as local-only: the host's Mod-Check, Mod Sync and host modpacks ignore it, so nobody is flagged as \"Smokescreen missing\" and each player decides for themselves.</p>",
            de: "<p><a href='smokescreen.html'>Unknown's Smokescreen</a> ist ein persönliches, rein lokales Streaming-Werkzeug. Es steht im Mod-Katalog, der Mod Manager installiert und aktualisiert es also, aber es ist als nur lokal markiert: Mod-Check, Mod-Abgleich und Modpacks des Hosts ignorieren es, niemand wird als \"Smokescreen fehlt\" markiert, und jeder Spieler entscheidet selbst.</p>"
          }
        }
      ]
    }
  ]
};

/* ============================================================================
 * UNKNOWN'S COLLECTION
 * ==========================================================================*/
const UNKNOWNS = {
  key: "unknowns",
  name: "Unknown's Collection",
  fullName: { en: "Unknown's Collection — custom roles for TOR", de: "Unknown's Collection — eigene Rollen für TOR" },
  version: "1.5.3",
  allClients: true,
  repo: "https://github.com/DaUnknown-0/UnknownsCollection",
  download: "https://github.com/DaUnknown-0/UnknownsCollection/releases/latest",
  tagline: {
    en: "Brand-new custom roles for The Other Roles, layered on without touching TOR's source. Impostor: The Tesla, The Saboteur, The Silencer, The Poisoner, The Illusionist, The Maniac, The Shade, The Manipulator, The Werewolf, The Auditor, The Hypnotist & The Skinwalker. Crewmate: The Siphoner, The Witness, The Scout, The Beacon, The Hunter, The King, The Paramedic, The Surveyor & The Mixer. Neutral: The Bug, The Follower, The Copycat, The Collector, The Pelican, The Necromancer & The Stalker. Ghost: The Poltergeist. Modifiers: The Gambler, Void, Sleepwalker, Last Words, Sixth Sense, Colorblind & The Giant. Plus kill cutscenes, custom hats (new ones can arrive online without a mod update) and a 26-language role guide.",
    de: "Brandneue eigene Rollen für The Other Roles, aufgesetzt ohne Änderung an TORs Quellcode. Impostor: The Tesla, The Saboteur, The Silencer, The Poisoner, The Illusionist, The Maniac, The Shade, The Manipulator, The Werewolf, The Auditor, The Hypnotist & The Skinwalker. Crewmate: The Siphoner, The Witness, The Scout, The Beacon, The Hunter, The King, The Paramedic, The Surveyor & The Mixer. Neutral: The Bug, The Follower, The Copycat, The Collector, The Pelican, The Necromancer & The Stalker. Geist: The Poltergeist. Modifier: The Gambler, Void, Sleepwalker, Last Words, Sixth Sense, Colorblind & The Giant. Dazu Kill-Cutscenes, eigene Hüte (neue können online ohne Mod-Update dazukommen) und ein Rollen-Guide in 26 Sprachen."
  },
  intro: {
    en: "Unknown's Collection is a separate plugin that adds <strong>new roles</strong> to TOR 4.8.0 purely through Harmony patches: TOR's source is never modified, and the only hard dependency is The Other Roles. The roles are client-side, so the lobby can only be started when every player runs the same Unknown's Collection version. Current roles: Impostor: <strong>The Tesla</strong>, <strong>The Saboteur</strong>, <strong>The Silencer</strong>, <strong>The Poisoner</strong>, <strong>The Illusionist</strong>, <strong>The Maniac</strong>, <strong>The Shade</strong>, <strong>The Manipulator</strong>, <strong>The Werewolf</strong>, <strong>The Auditor</strong>, <strong>The Hypnotist</strong>, <strong>The Skinwalker</strong> and <strong>The Faker</strong>; Crewmate: <strong>The Siphoner</strong>, <strong>The Witness</strong>, <strong>The Scout</strong>, <strong>The Beacon</strong>, <strong>The Hunter</strong> (a mid-round promotion in Werewolf rounds), <strong>The King</strong>, <strong>The Paramedic</strong>, <strong>The Surveyor</strong> and <strong>The Mixer</strong>; Neutral: <strong>The Bug</strong>, <strong>The Follower</strong>, <strong>The Copycat</strong>, <strong>The Collector</strong>, <strong>The Pelican</strong>, <strong>The Necromancer</strong> and <strong>The Stalker</strong>; plus <strong>The Poltergeist</strong> (a ghost role the first dead player rises into) and seven modifiers: <strong>The Gambler</strong>, <strong>Void</strong>, <strong>Sleepwalker</strong>, <strong>Last Words</strong>, <strong>Sixth Sense</strong>, <strong>Colorblind</strong> and <strong>The Giant</strong>. All Impostor roles, the Collector, the Pelican, the Werewolf, the Paramedic, the Surveyor and the Mixer are pickable in TOR's Role Draft. Beyond roles, 1.2.0 adds custom kill cutscenes, three custom hats and a searchable role guide in 26 languages; since 1.0.1.60 every ability comes with dedicated particle effects and positional stereo sound. Since 1.3.3 the download is much smaller because animations, hats and music load in the background, and since 1.5.0 new hats can arrive online. Since 1.5.2 the role guide plays a small 3D demo for every role and modifier.",
    de: "Unknown's Collection ist ein eigenständiges Plugin, das TOR 4.8.0 <strong>neue Rollen</strong> rein über Harmony-Patches hinzufügt: TORs Quellcode wird nie verändert, einzige harte Abhängigkeit ist The Other Roles. Die Rollen sind client-seitig, daher kann die Lobby nur gestartet werden, wenn alle Spieler dieselbe Unknown's-Collection-Version haben. Aktuelle Rollen: Impostor: <strong>The Tesla</strong>, <strong>The Saboteur</strong>, <strong>The Silencer</strong>, <strong>The Poisoner</strong>, <strong>The Illusionist</strong>, <strong>The Maniac</strong>, <strong>The Shade</strong>, <strong>The Manipulator</strong>, <strong>The Werewolf</strong>, <strong>The Auditor</strong>, <strong>The Hypnotist</strong>, <strong>The Skinwalker</strong> und <strong>The Faker</strong>; Crewmate: <strong>The Siphoner</strong>, <strong>The Witness</strong>, <strong>The Scout</strong>, <strong>The Beacon</strong>, <strong>The Hunter</strong> (eine Beförderung mitten in Werewolf-Runden), <strong>The King</strong>, <strong>The Paramedic</strong>, <strong>The Surveyor</strong> und <strong>The Mixer</strong>; Neutral: <strong>The Bug</strong>, <strong>The Follower</strong>, <strong>The Copycat</strong>, <strong>The Collector</strong>, <strong>The Pelican</strong>, <strong>The Necromancer</strong> und <strong>The Stalker</strong>; dazu <strong>The Poltergeist</strong> (eine Geist-Rolle, in die der erste Tote aufsteigt) und sieben Modifier: <strong>The Gambler</strong>, <strong>Void</strong>, <strong>Sleepwalker</strong>, <strong>Last Words</strong>, <strong>Sixth Sense</strong>, <strong>Colorblind</strong> und <strong>The Giant</strong>. Alle Impostor-Rollen, der Collector, der Pelican, der Werewolf, der Paramedic, der Surveyor und der Mixer sind im Role Draft von TOR wählbar. Über Rollen hinaus bringt 1.2.0 eigene Kill-Cutscenes, drei eigene Hüte und einen durchsuchbaren Rollen-Guide in 26 Sprachen; seit 1.0.1.60 hat jede Fähigkeit eigene Partikeleffekte und positionalen Stereo-Sound. Seit 1.3.3 ist der Download deutlich kleiner, weil Animationen, Hüte und Musik im Hintergrund nachgeladen werden, und seit 1.5.0 können neue Hüte online dazukommen. Seit 1.5.2 spielt der Rollen-Guide für jede Rolle und jeden Modifier eine kleine 3D-Demo."
  },
  install: {
    en: "<ol><li>Install <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> into your Among Us BepInEx setup.</li><li>Download the latest <code>UnknownsCollection.dll</code> from the releases page.</li><li>Copy it into <code>&lt;Among Us&gt;/BepInEx/plugins/</code> (next to <code>TheOtherRoles.dll</code>).</li><li>Start the game. Every player who should see the role needs the mod — same version.</li></ol><p>A channel-aware in-game auto-updater checks GitHub and integrates with the Mod Manager (from Forgotten Fixes).</p>",
    de: "<ol><li>Installiere <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> in dein Among-Us-BepInEx-Setup.</li><li>Lade die neueste <code>UnknownsCollection.dll</code> von der Releases-Seite.</li><li>Kopiere sie nach <code>&lt;Among Us&gt;/BepInEx/plugins/</code> (neben <code>TheOtherRoles.dll</code>).</li><li>Starte das Spiel. Jeder Spieler, der die Rolle sehen soll, braucht den Mod — gleiche Version.</li></ol><p>Ein kanal-bewusster In-Game-Auto-Updater prüft GitHub und integriert sich in den Mod Manager (aus Forgotten Fixes).</p>"
  },
  deps: {
    en: "<ul><li><strong>The Other Roles 4.8.0</strong> (hard dependency)</li><li><strong>BepInEx IL2CPP</strong></li><li><strong>Forgotten Fixes</strong> (optional — provides the Mod Manager the updater plugs into)</li></ul>",
    de: "<ul><li><strong>The Other Roles 4.8.0</strong> (harte Abhängigkeit)</li><li><strong>BepInEx IL2CPP</strong></li><li><strong>Forgotten Fixes</strong> (optional — stellt den Mod Manager bereit, in den sich der Updater einklinkt)</li></ul>"
  },
  sections: [
    {
      id: "tesla",
      title: { en: "The Tesla (Impostor)", de: "The Tesla (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Tesla at game start. Instead of (or alongside) sneaking kills, the Tesla charges two players and lethally pulls them together.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zur Tesla befördert. Statt (oder zusätzlich zu) heimlichen Kills lädt die Tesla zwei Spieler und zieht sie tödlich zusammen."
      },
      entries: [
        {
          id: "tesla-charging",
          title: { en: "Charging the pair", de: "Das Paar laden" },
          summary: {
            en: "In a meeting, charge exactly two players: one +, one −. Never the same person twice, never more than two at once.",
            de: "Im Meeting genau zwei Spieler laden: einen +, einen −. Nie dieselbe Person zweimal, nie mehr als zwei gleichzeitig."
          },
          body: {
            en: "<p>During a <strong>meeting</strong>, the Tesla opens a Swapper-style selection and charges exactly two players: one <strong>positive (+)</strong> and one <strong>negative (−)</strong>. The two poles must be different players, and at most two players are charged at any time.</p>",
            de: "<p>Während eines <strong>Meetings</strong> öffnet die Tesla eine Swapper-artige Auswahl und lädt genau zwei Spieler: einen <strong>positiven (+)</strong> und einen <strong>negativen (−)</strong>. Die beiden Pole müssen verschiedene Spieler sein, und es sind nie mehr als zwei Spieler gleichzeitig geladen.</p>"
          }
        },
        {
          id: "tesla-countdown",
          title: { en: "Proximity countdown", de: "Nähe-Countdown" },
          summary: {
            en: "Too close → a hidden countdown drains. Apart pauses it (no refill). Resets only in meetings. At zero, both die.",
            de: "Zu nah → ein versteckter Countdown läuft runter. Abstand pausiert ihn (kein Auffüllen). Reset nur im Meeting. Bei null sterben beide."
          },
          body: {
            en: "<p>While the charged pair stays <strong>too close together</strong>, a hidden <strong>countdown</strong> drains. Moving apart <strong>pauses</strong> it — it does not refill — and it only resets to full <strong>in a meeting</strong>. If the countdown reaches <strong>zero</strong>, <strong>both charged players die</strong>.</p>",
            de: "<p>Solange das geladene Paar <strong>zu nah beieinander</strong> bleibt, läuft ein versteckter <strong>Countdown</strong> runter. Abstand <strong>pausiert</strong> ihn — er füllt sich nicht auf — und er setzt sich nur <strong>im Meeting</strong> wieder auf voll zurück. Erreicht der Countdown <strong>null</strong>, <strong>sterben beide geladenen Spieler</strong>.</p>"
          }
        },
        {
          id: "tesla-warning",
          title: { en: "What the victims see", de: "Was die Opfer sehen" },
          summary: {
            en: "A persistent ⚡ charged indicator; near the partner a pulsing red ⚡ danger warning + spark particles + sound — but no exact timer.",
            de: "Ein dauerhafter ⚡-Lade-Hinweis; nahe am Partner ein pulsierender roter ⚡-Gefahr-Warner + Funken-Partikel + Sound — aber keine genaue Restzeit."
          },
          body: {
            en: "<p>Charged players see a persistent <strong>⚡ charged</strong> indicator. When they get within trigger distance of their partner, it switches to a pulsing red <strong>⚡ danger</strong> warning with electric spark particles and a warning sound — but the exact remaining seconds are never shown.</p>",
            de: "<p>Geladene Spieler sehen einen dauerhaften <strong>⚡-geladen</strong>-Hinweis. Kommen sie in Auslöse-Reichweite ihres Partners, wechselt er zu einer pulsierend roten <strong>⚡-Gefahr</strong>-Warnung mit elektrischen Funken-Partikeln und einem Warn-Sound — die genaue Restzeit wird aber nie angezeigt.</p>"
          }
        },
        {
          id: "tesla-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, min players, trigger distance, countdown, min alive, self-charge.",
            de: "Spawnrate, Min-Spieler, Auslöse-Distanz, Countdown, Min-Lebende, Selbst-Laden."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Tesla", "Off", "Spawn chance for the role."],
              ["Tesla Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Tesla Charge Trigger Distance", "1.5", "How close (world units) the pair must be to drain the countdown."],
              ["Tesla Charge Countdown (sec)", "5", "Time the pair can stay close before they die."],
              ["Tesla Minimum Alive Players For Charges", "4", "Below this many alive players, charges become harmless."],
              ["Tesla Can Charge Itself", "Off", "Allow the Tesla to pick its own row as one pole."],
              ["Self-Charge Also Kills The Tesla", "On", "If self-charged and triggered, whether the Tesla dies too."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Tesla", "Off", "Spawn-Chance der Rolle."],
              ["Tesla Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Tesla Charge Trigger Distance", "1,5", "Wie nah (Welteinheiten) das Paar sein muss, damit der Countdown läuft."],
              ["Tesla Charge Countdown (sec)", "5", "Wie lange das Paar nah sein darf, bevor es stirbt."],
              ["Tesla Minimum Alive Players For Charges", "4", "Unter so vielen Lebenden werden Ladungen harmlos."],
              ["Tesla Can Charge Itself", "Off", "Erlaubt der Tesla, die eigene Zeile als einen Pol zu wählen."],
              ["Self-Charge Also Kills The Tesla", "On", "Ob die Tesla bei Selbst-Ladung und Auslösung mitstirbt."]
            ])
          }
        },
        {
          id: "tesla-gating",
          title: { en: "Client-side gating", de: "Client-seitiges Gating" },
          badges: [{ en: "All players need the mod", de: "Alle brauchen den Mod" }],
          summary: {
            en: "The lobby can only be started when all players run the same Unknown's Collection version.",
            de: "Die Lobby kann nur gestartet werden, wenn alle Spieler dieselbe Unknown's-Collection-Version haben."
          },
          body: {
            en: "<p>The Tesla is a client-side role (meeting UI, charge indicators, warnings). A version handshake gates it: the lobby start is <strong>blocked</strong> until every connected player runs the same Unknown's Collection version, and the host gets a lobby warning otherwise.</p>",
            de: "<p>Die Tesla ist eine client-seitige Rolle (Meeting-UI, Lade-Hinweise, Warnungen). Ein Versions-Handshake gated sie: Der Lobby-Start ist <strong>blockiert</strong>, bis jeder verbundene Spieler dieselbe Unknown's-Collection-Version hat; sonst bekommt der Host eine Lobby-Warnung.</p>"
          }
        }
      ]
    },
    {
      id: "saboteur",
      title: { en: "The Saboteur (Impostor)", de: "The Saboteur (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Saboteur at game start. Once per round he spends a token to either sabotage a task console (lethal on completion) or lay an invisible stun trap — and the crew can fight back by searching consoles.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zum Saboteur befördert. Einmal pro Runde gibt er einen Token aus, um entweder eine Task-Konsole zu sabotieren (tödlich beim Abschließen) oder eine unsichtbare Stun-Falle zu legen — und die Crew kann mit dem Durchsuchen von Konsolen kontern."
      },
      entries: [
        {
          id: "saboteur-sabotage",
          title: { en: "Sabotage a task", de: "Eine Task sabotieren" },
          summary: {
            en: "Mark a console at its spot. The first non-Impostor who finishes it dies in an electric kill — max one such kill per round.",
            de: "Eine Konsole an Ort und Stelle markieren. Der erste Nicht-Impostor, der sie abschließt, stirbt durch einen Stromschlag — max. ein solcher Kill pro Runde."
          },
          body: {
            en: "<p>Standing at a task console, the Saboteur presses <strong>SABOTAGE</strong> to mark that exact console. The first <strong>non-Impostor</strong> who finishes it dies instantly with a generic <strong>electric kill effect</strong>. It counts as the Saboteur's kill (and can catch a Bait), is limited to <strong>one kill per round</strong>, only works above a minimum alive-player count, and raises the Saboteur's next kill cooldown.</p>",
            de: "<p>An einer Task-Konsole drückt der Saboteur <strong>SABOTAGE</strong>, um genau diese Konsole zu markieren. Der erste <strong>Nicht-Impostor</strong>, der sie abschließt, stirbt sofort mit einem generischen <strong>Stromschlag-Effekt</strong>. Es zählt als Kill des Saboteurs (und kann ein Bait treffen), ist auf <strong>einen Kill pro Runde</strong> begrenzt, greift nur über einer Mindest-Lebendenzahl und erhöht den nächsten Kill-Cooldown des Saboteurs.</p>"
          }
        },
        {
          id: "saboteur-traps",
          title: { en: "Invisible traps", de: "Unsichtbare Fallen" },
          summary: {
            en: "Lay a ground trap, invisible to everyone but the Saboteur. Walking into it stuns (and optionally limps) the victim. Not near the emergency button, reactor or O2.",
            de: "Eine Bodenfalle legen, unsichtbar für alle außer dem Saboteur. Reinlaufen stunnt (und hinkt optional) das Opfer. Nicht beim Notfallknopf, Reaktor oder O2."
          },
          body: {
            en: "<p>The <strong>TRAP</strong> button drops an invisible trap (Trapper-style) at the Saboteur's feet — visible only to him (and other Impostors if enabled). Any non-Impostor who walks into it is <strong>stunned</strong> for the configured time, optionally <strong>limping</strong> afterwards; the Saboteur is always immune. Traps cannot be placed in the same room as the emergency button, the reactor or the O2 system, and are cleared each meeting.</p>",
            de: "<p>Der <strong>TRAP</strong>-Button legt eine unsichtbare Falle (Trapper-Stil) zu Füßen des Saboteurs ab — nur für ihn sichtbar (und andere Impostor, falls aktiviert). Jeder Nicht-Impostor, der hineinläuft, wird für die eingestellte Zeit <strong>gestunnt</strong> und hinkt optional danach; der Saboteur ist immer immun. Fallen lassen sich nicht im selben Raum wie Notfallknopf, Reaktor oder O2-System legen und werden jedes Meeting gelöscht.</p>"
          }
        },
        {
          id: "saboteur-counterplay",
          title: { en: "Crew counterplay: search & defuse", de: "Crew-Konter: Suchen & Entschärfen" },
          summary: {
            en: "Any non-Impostor can SEARCH a console (Scan-Sweep) to reveal sabotage, then DEFUSE it (Wire-Cut). Being Drunk makes the search harder and unreliable.",
            de: "Jeder Nicht-Impostor kann eine Konsole DURCHSUCHEN (Scan-Sweep), um Sabotage aufzudecken, und sie dann ENTSCHÄRFEN (Wire-Cut). Drunk macht die Suche schwerer und unzuverlässig."
          },
          body: {
            en: "<p>A <strong>SEARCH</strong> button appears for every non-Impostor whenever the role could spawn (so it never leaks whether a Saboteur is actually present). It opens a <strong>Scan-Sweep</strong> minigame — hit the action inside the green window to reveal <em>SAFE</em> or <em>SABOTAGED</em>. A sabotaged console can then be <strong>DEFUSED</strong> via a <strong>Wire-Cut</strong> minigame (cut the wires in order). A searcher who is <strong>Drunk</strong> (the renamed Invert modifier) gets a narrower, faster, jittery scan whose result may lie. The action is Left-Click / E / Space / Enter.</p>",
            de: "<p>Ein <strong>SEARCH</strong>-Button erscheint für jeden Nicht-Impostor, sobald die Rolle spawnen könnte (so wird nie verraten, ob wirklich ein Saboteur dabei ist). Er öffnet ein <strong>Scan-Sweep</strong>-Minispiel — die Aktion im grünen Feld treffen, um <em>SAFE</em> oder <em>SABOTAGED</em> aufzudecken. Eine sabotierte Konsole lässt sich dann per <strong>Wire-Cut</strong>-Minispiel <strong>ENTSCHÄRFEN</strong> (Drähte der Reihe nach durchtrennen). Ein <strong>Drunk</strong>-Sucher (der zu „Drunk“ umbenannte Invert-Modifier) bekommt eine engere, schnellere, zitternde Suche, deren Ergebnis lügen kann. Aktion: Linksklick / E / Leertaste / Enter.</p>"
          }
        },
        {
          id: "saboteur-tokens",
          title: { en: "Tokens per round", de: "Tokens pro Runde" },
          summary: {
            en: "Tokens refill every meeting. By default 1 token, and sabotage or trap costs 1 — i.e. one action per round. Raise the budget to allow more.",
            de: "Tokens füllen sich jedes Meeting auf. Standard: 1 Token, Sabotage oder Falle kostet 1 — also eine Aktion pro Runde. Budget hochstellen für mehr."
          },
          body: {
            en: "<p>The Saboteur gets <strong>tokens</strong> that reset to the configured amount each meeting (and at game start). Sabotaging a task and placing a trap each cost a configurable number of tokens — so the default (1 token, cost 1 each) means <strong>one action per round</strong>, while a larger budget allows, for example, a sabotage plus a couple of traps.</p>",
            de: "<p>Der Saboteur erhält <strong>Tokens</strong>, die sich jedes Meeting (und zu Spielbeginn) auf den eingestellten Wert zurücksetzen. Eine Task zu sabotieren und eine Falle zu legen kosten je eine einstellbare Tokenzahl — der Standard (1 Token, je Kosten 1) bedeutet also <strong>eine Aktion pro Runde</strong>, während ein größeres Budget z. B. eine Sabotage plus ein paar Fallen erlaubt.</p>"
          }
        },
        {
          id: "saboteur-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, tokens & costs, kill gating, trap stun/limp, crew search & defuse.",
            de: "Spawnrate, Tokens & Kosten, Kill-Gating, Fallen-Stun/Hinken, Crew-Suche & Entschärfen."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Saboteur", "Off", "Spawn chance for the role."],
              ["Saboteur Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Minimum Alive Players For Sabotage Kill", "4", "Below this many alive players, the sabotage kill is disabled."],
              ["Saboteur Tokens Per Round", "1", "Tokens granted each meeting."],
              ["Sabotage-Task / Trap Token Cost", "1 / 1", "Token cost of each action."],
              ["Extra Kill Cooldown After Sabotage Kill", "10", "Seconds added to the Saboteur's next kill cooldown."],
              ["Saboteur Max Active Traps", "1", "Traps that can be live at once."],
              ["Saboteur Trap Stun Duration", "5", "Stun seconds when a victim steps in a trap."],
              ["Traps Also Affect Other Impostors", "Off", "Whether other Impostors can be trapped."],
              ["Other Impostors Can See Traps", "Off", "Whether other Impostors see the traps."],
              ["Trapped Players Limp After Stun", "Off", "Adds a limp after the freeze (+ self-limp toggle)."],
              ["Crew Can Search / Defuse", "On / On", "The search and defuse counterplay."],
              ["Minimum Alive Players For Traps", "3", "Below this many alive players, traps are inert."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Saboteur", "Off", "Spawn-Chance der Rolle."],
              ["Saboteur Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Minimum Alive Players For Sabotage Kill", "4", "Unter so vielen Lebenden ist der Sabotage-Kill deaktiviert."],
              ["Saboteur Tokens Per Round", "1", "Tokens pro Meeting."],
              ["Sabotage-Task / Trap Token Cost", "1 / 1", "Token-Kosten je Aktion."],
              ["Extra Kill Cooldown After Sabotage Kill", "10", "Sekunden auf den nächsten Kill-Cooldown des Saboteurs."],
              ["Saboteur Max Active Traps", "1", "Gleichzeitig aktive Fallen."],
              ["Saboteur Trap Stun Duration", "5", "Stun-Sekunden beim Reinlaufen in eine Falle."],
              ["Traps Also Affect Other Impostors", "Off", "Ob andere Impostor gefangen werden können."],
              ["Other Impostors Can See Traps", "Off", "Ob andere Impostor die Fallen sehen."],
              ["Trapped Players Limp After Stun", "Off", "Hinken nach dem Freeze (+ Selbst-Hinken-Schalter)."],
              ["Crew Can Search / Defuse", "On / On", "Das Such- und Entschärfungs-Konterspiel."],
              ["Minimum Alive Players For Traps", "3", "Unter so vielen Lebenden sind Fallen wirkungslos."]
            ])
          }
        },
        {
          id: "saboteur-gating",
          title: { en: "Client-side gating", de: "Client-seitiges Gating" },
          badges: [{ en: "All players need the mod", de: "Alle brauchen den Mod" }],
          summary: {
            en: "Like the Tesla, the Saboteur is client-side, so the lobby start is blocked unless every player runs the same Unknown's Collection version.",
            de: "Wie die Tesla ist der Saboteur client-seitig, daher ist der Lobby-Start blockiert, solange nicht alle dieselbe Unknown's-Collection-Version haben."
          },
          body: {
            en: "<p>The Saboteur's kill effect, invisible traps and the search/defuse minigames are all client-side, so the same version handshake applies: the lobby start is <strong>blocked</strong> until every connected player runs the same Unknown's Collection version.</p>",
            de: "<p>Der Kill-Effekt, die unsichtbaren Fallen und die Such-/Entschärf-Minispiele des Saboteurs sind alle client-seitig, daher greift derselbe Versions-Handshake: Der Lobby-Start ist <strong>blockiert</strong>, bis jeder verbundene Spieler dieselbe Unknown's-Collection-Version hat.</p>"
          }
        }
      ]
    },
    {
      id: "silencer",
      title: { en: "The Silencer (Impostor)", de: "The Silencer (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Silencer at game start. During a round the Silencer marks a victim; a marked player is muted in the next meeting — they cannot vote and cannot chat, with a red [MUTED] marker visible to everyone.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zum Silencer befördert. Während einer Runde markiert der Silencer ein Opfer; ein markierter Spieler wird im nächsten Meeting stummgeschaltet — er kann nicht abstimmen und nicht chatten, mit einem roten [MUTED]-Marker, der für alle sichtbar ist."
      },
      entries: [
        {
          id: "silencer-mark",
          title: { en: "Marking a victim", de: "Ein Opfer markieren" },
          summary: {
            en: "Press the SILENCE button to mark a player. They will be muted in the next meeting — vote and chat blocked.",
            de: "Drücke den SILENCE-Button, um einen Spieler zu markieren. Er wird im nächsten Meeting stummgeschaltet — Vote und Chat blockiert."
          },
          body: {
            en: "<p>The Silencer presses <strong>SILENCE</strong> (a CustomButton with a cooldown) to mark a nearby player. A marked player has their vote area click and <strong>SendChat</strong> blocked in the <strong>next meeting</strong>; their Skip vote is additionally blocked unless <strong>Silencer Can Still Skip</strong> is enabled. They are excluded from the meeting entirely rather than having a vote cast on their behalf, so voting can still end early without waiting on them. A red <strong>[MUTED]</strong> marker is shown next to their name both in-game and on their meeting vote area — obvious to everyone so the victim knows to mute their voice client too. The mute lasts exactly one meeting and is cleared when it ends.</p>",
            de: "<p>Der Silencer drückt <strong>SILENCE</strong> (ein CustomButton mit Cooldown), um einen nahen Spieler zu markieren. Ein markierter Spieler hat im <strong>nächsten Meeting</strong> seinen Vote-Bereich und <strong>SendChat</strong> blockiert; sein Skip-Vote ist zusätzlich blockiert, außer <strong>Silencer Can Still Skip</strong> ist aktiviert. Er wird komplett von der Abstimmung ausgeschlossen, statt dass eine Stimme für ihn abgegeben wird — die Abstimmung kann also trotzdem vorzeitig enden, ohne auf ihn zu warten. Ein roter <strong>[MUTED]</strong>-Marker wird neben seinem Namen angezeigt, sowohl im Spiel als auch im Vote-Bereich — offensichtlich für alle, damit das Opfer weiß, auch seinen Voice-Client stummzuschalten. Das Mute dauert genau ein Meeting und wird danach aufgehoben.</p>"
          }
        },
        {
          id: "silencer-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, mark cooldown, targets per round, skip allowance, in-game marker.",
            de: "Spawnrate, Mark-Cooldown, Ziele pro Runde, Skip-Erlaubnis, In-Game-Marker."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Silencer", "Off", "Spawn chance for the role."],
              ["Silencer Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Silencer Mark Cooldown", "25 s", "Cooldown of the SILENCE button."],
              ["Silencer Targets Per Round", "1", "How many players can be silenced per round."],
              ["Silencer Can Still Skip", "Off", "A muted player may still press Skip during voting."],
              ["Silencer Show In-Game Marker", "On", "Also show the red [MUTED] marker next to the player's in-game name."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Silencer", "Off", "Spawn-Chance der Rolle."],
              ["Silencer Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Silencer Mark Cooldown", "25 s", "Cooldown des SILENCE-Buttons."],
              ["Silencer Targets Per Round", "1", "Wie viele Spieler pro Runde stummgeschaltet werden können."],
              ["Silencer Can Still Skip", "Off", "Ein stummgeschalteter Spieler darf während der Abstimmung noch Skip drücken."],
              ["Silencer Show In-Game Marker", "On", "Zeigt den roten [MUTED]-Marker auch neben dem In-Game-Namen des Spielers an."]
            ])
          }
        }
      ]
    },
    {
      id: "siphoner",
      title: { en: "The Siphoner (Crewmate)", de: "The Siphoner (Crewmate)" },
      intro: {
        en: "A normal Crewmate is secretly promoted to The Siphoner at game start. While the Siphoner stands close to an Impostor, it passively drains the Impostor's kill cooldown — pushing it back every tick. Host-authoritative: the host runs the proximity check and broadcasts drain pulses.",
        de: "Ein normaler Crewmate wird beim Spielstart heimlich zum Siphoner befördert. Während der Siphoner in der Nähe eines Impostors steht, zieht er passiv dessen Kill-Cooldown — er wird bei jedem Tick zurückgesetzt. Host-autoritativ: Der Host führt den Nähe-Check durch und sendet Drain-Impulse."
      },
      entries: [
        {
          id: "siphoner-drain",
          title: { en: "Passive drain mechanic", de: "Passive Drain-Mechanik" },
          summary: {
            en: "Staying close to an Impostor pushes their kill cooldown back every tick. Closer = stronger drain.",
            de: "In der Nähe eines Impostors wird dessen Kill-Cooldown bei jedem Tick zurückgesetzt. Näher = stärkerer Drain."
          },
          body: {
            en: "<p>While the Siphoner is within range of an Impostor, every tick (configurable interval) the Impostor's kill cooldown is pushed back by a configurable penalty. The drain can optionally scale with distance — closer means more cooldown added. The affected Impostor can optionally see a warning flash.</p>"
            + "<p>This is <strong>host-authoritative</strong>: a Crewmate client doesn't know who the Impostors are, so the host runs the proximity detection and broadcasts a drain pulse via RPC 196. The targeted Impostor's own client applies <code>SetKillTimer</code> to itself.</p>"
            + "<p>Additionally, the Siphoner can also drain the sabotage cooldown, holding it while in range.</p>",
            de: "<p>Solange der Siphoner in Reichweite eines Impostors ist, wird bei jedem Tick (konfigurierbares Intervall) der Kill-Cooldown des Impostors um eine konfigurierbare Strafe erhöht. Der Drain kann optional mit der Distanz skalieren — näher bedeutet mehr Cooldown. Der betroffene Impostor kann optional einen Warnblitz sehen.</p>"
            + "<p>Dies ist <strong>host-autoritativ</strong>: Ein Crewmate-Client weiß nicht, wer die Impostoren sind, daher führt der Host die Nähe-Erkennung durch und sendet einen Drain-Impuls via RPC 196. Der betroffene Impostor-Client wendet <code>SetKillTimer</code> auf sich selbst an.</p>"
            + "<p>Zusätzlich kann der Siphoner auch den Sabotage-Cooldown ziehen und ihn in Reichweite halten.</p>"
          }
        },
        {
          id: "siphoner-options",
          title: { en: "Options (Crewmate tab)", de: "Optionen (Crewmate-Tab)" },
          summary: {
            en: "Spawn rate, drain range, penalty per tick, interval, distance scaling, warnings.",
            de: "Spawnrate, Drain-Reichweite, Strafe pro Tick, Intervall, Distanz-Skalierung, Warnungen."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Siphoner", "Off", "Spawn chance for the role."],
              ["Siphoner Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Siphoner Drain Range", "3.0", "Proximity range in world units."],
              ["Siphoner Penalty Per Tick", "2 s", "Kill cooldown seconds added per tick."],
              ["Siphoner Tick Interval", "1.5 s", "Seconds between drain ticks."],
              ["Siphoner Scale With Distance", "On", "Closer = stronger drain."],
              ["Siphoner Warn Impostor", "On", "Drained Impostor sees a warning flash."],
              ["Siphoner Affect Sabotage", "Off", "Also drain the Impostor's sabotage cooldown."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Siphoner", "Off", "Spawn-Chance der Rolle."],
              ["Siphoner Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Siphoner Drain Range", "3,0", "Nähe-Reichweite in Welteinheiten."],
              ["Siphoner Penalty Per Tick", "2 s", "Kill-Cooldown-Sekunden, die pro Tick hinzugefügt werden."],
              ["Siphoner Tick Interval", "1,5 s", "Sekunden zwischen Drain-Ticks."],
              ["Siphoner Scale With Distance", "On", "Näher = stärkerer Drain."],
              ["Siphoner Warn Impostor", "On", "Gedrainter Impostor sieht einen Warnblitz."],
              ["Siphoner Affect Sabotage", "Off", "Zieht auch den Sabotage-Cooldown des Impostors."]
            ])
          }
        }
      ]
    },
    {
      id: "witness",
      title: { en: "The Witness (Crewmate)", de: "The Witness (Crewmate)" },
      intro: {
        en: "A normal Crewmate is secretly promoted to The Witness at game start. If the Witness is the sole living crewmate who sees a kill happen, the killer's identity is noted — revealed either publicly or anonymously depending on circumstances.",
        de: "Ein normaler Crewmate wird beim Spielstart heimlich zum Witness befördert. Wenn der Witness der einzige lebende Crewmate ist, der einen Kill sieht, wird die Identität des Killers notiert — je nach Umständen öffentlich oder anonym enthüllt."
      },
      entries: [
        {
          id: "witness-sighting",
          title: { en: "Sole-witness sighting", de: "Witness allein am Tatort" },
          summary: {
            en: "If the Witness is the only crewmate who saw the kill, the killer's name glows red for the Witness.",
            de: "Wenn der Witness der einzige Crewmate ist, der den Kill gesehen hat, leuchtet der Name des Killers rot für den Witness."
          },
          body: {
            en: "<p>If the Witness is the <strong>sole living crewmate</strong> who <strong>sees</strong> a kill happen (within sight range AND with a clear line of sight — no wall between), the killer's identity is \"noted on a piece of paper\":</p><ul><li>The killer's name glows <strong>red</strong> for the Witness (permanently, or until the next meeting ends).</li></ul>"
            + "<p>This is <strong>host-authoritative</strong>: deciding \"sole crewmate to see it\" needs every player's position + role + line of sight, which only the host has.</p>",
            de: "<p>Wenn der Witness der <strong>einzige lebende Crewmate</strong> ist, der einen Kill <strong>sieht</strong> (in Sichtweite UND mit freier Sichtlinie — keine Wand dazwischen), wird die Identität des Killers \"auf einem Stück Papier notiert\":</p><ul><li>Der Name des Killers leuchtet <strong>rot</strong> für den Witness (dauerhaft oder bis zum Ende des nächsten Meetings).</li></ul>"
            + "<p>Dies ist <strong>host-autoritativ</strong>: Die Entscheidung \"einziger Crewmate, der es sieht\" benötigt die Position + Rolle + Sichtlinie jedes Spielers, was nur der Host hat.</p>"
          }
        },
        {
          id: "witness-reveal",
          title: { en: "Public reveal & anonymous notes", de: "Öffentliche Enthüllung & anonyme Notizen" },
          summary: {
            en: "If the killer later dies and their body is reported, everyone sees a public note. If the killer survives, anonymous notes are slipped to random players.",
            de: "Stirbt der Killer später und seine Leiche wird gemeldet, sehen alle eine öffentliche Notiz. Überlebt der Killer, werden anonyme Notizen an zufällige Spieler verteilt."
          },
          body: {
            en: "<p>Two outcomes after a sighting:</p><ul><li>If the killer later <strong>dies</strong> and their body is <strong>reported</strong>, everyone sees a public note in the meeting: <em>\"I saw {killer} killing {victim}. I need to report this.\"</em></li><li>If the killer <strong>survives</strong> (still alive at first meeting after sighting), the Witness slips an <strong>anonymous note</strong> to a few random players: <em>\"I saw {killer} killing {victim}. Please do something.\"</em> The recipients do <strong>not</strong> learn who the Witness is.</li></ul>",
            de: "<p>Zwei Ergebnisse nach einer Sichtung:</p><ul><li>Stirbt der Killer später und seine <strong>Leiche wird gemeldet</strong>, sehen alle eine öffentliche Notiz im Meeting: <em>\"Ich sah {killer}, wie er {victim} tötete. Ich muss das melden.\"</em></li><li>Überlebt der Killer (noch am Leben beim ersten Meeting nach der Sichtung), schiebt der Witness ein paar zufälligen Spielern eine <strong>anonyme Notiz</strong> zu: <em>\"Ich sah {killer}, wie er {victim} tötete. Bitte tut etwas.\"</em> Die Empfänger erfahren <strong>nicht</strong>, wer der Witness ist.</li></ul>"
          }
        },
        {
          id: "witness-options",
          title: { en: "Options (Crewmate tab)", de: "Optionen (Crewmate-Tab)" },
          summary: {
            en: "Spawn rate, sight range, red name persistence, note recipients.",
            de: "Spawnrate, Sichtweite, Rot-Name-Persistenz, Notiz-Empfänger."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Witness", "Off", "Spawn chance for the role."],
              ["Witness Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Witness Sight Factor", "1.0", "Sight range factor (× base 5 world units)."],
              ["Witness Red Name Permanent", "Off", "Red name stays after the first meeting."],
              ["Witness Note Recipients", "2", "How many random players get the survive-note."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Witness", "Off", "Spawn-Chance der Rolle."],
              ["Witness Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Witness Sight Factor", "1,0", "Sichtweiten-Faktor (× Basis 5 Welteinheiten)."],
              ["Witness Red Name Permanent", "Off", "Roter Name bleibt nach dem ersten Meeting bestehen."],
              ["Witness Note Recipients", "2", "Wie viele zufällige Spieler die Überlebens-Notiz erhalten."]
            ])
          }
        }
      ]
    },
    {
      id: "poisoner",
      title: { en: "The Poisoner (Impostor)", de: "The Poisoner (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Poisoner at game start. Every kill leaves the victim's body poisoned; the first player who reports that body catches the poison too and dies after a set number of meetings — unless the Medic heals them with their antidote ability.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zum Poisoner befördert. Jeder Kill hinterlässt eine vergiftete Leiche des Opfers; der erste Spieler, der diese Leiche meldet, fängt sich die Vergiftung ebenfalls ein und stirbt nach einer festgelegten Anzahl an Meetings — es sei denn, der Medic heilt ihn mit seiner Antidot-Fähigkeit."
      },
      entries: [
        {
          id: "poisoner-poison",
          title: { en: "Poisoned bodies", de: "Vergiftete Leichen" },
          summary: {
            en: "A Poisoner kill leaves the body poisoned rather than just dead — the poison itself does nothing until someone reports it.",
            de: "Ein Poisoner-Kill hinterlässt statt eines normalen Toten eine vergiftete Leiche — das Gift selbst wirkt erst, wenn jemand sie meldet."
          },
          body: {
            en: "<p>Whenever the Poisoner kills, the victim's body is marked as <strong>poisoned</strong> instead of a normal corpse. The poison itself is inert until the body gets reported — up to <strong>Max Poisoned Bodies Per Round</strong> bodies can carry this mark at once.</p>",
            de: "<p>Immer wenn der Poisoner tötet, wird die Leiche des Opfers als <strong>vergiftet</strong> markiert statt als normaler Toter. Das Gift selbst ist wirkungslos, bis die Leiche gemeldet wird — bis zu <strong>Max Poisoned Bodies Per Round</strong> Leichen können diese Markierung gleichzeitig tragen.</p>"
          }
        },
        {
          id: "poisoner-report",
          title: { en: "Reporting the body spreads the poison", de: "Melden verbreitet das Gift" },
          summary: {
            en: "The first player to report a poisoned body is infected themselves and will die after a set number of meetings.",
            de: "Der erste Spieler, der eine vergiftete Leiche meldet, infiziert sich selbst und stirbt nach einer festgelegten Anzahl an Meetings."
          },
          body: {
            en: "<p>The first player who <strong>reports</strong> a poisoned body is themselves infected. Unless cured, they die after <strong>Poison Death After Meetings</strong> meetings have ended — a slow-burning ticking clock rather than an instant kill, so the poisoned player has time to be found out or saved.</p>",
            de: "<p>Der erste Spieler, der eine vergiftete Leiche <strong>meldet</strong>, infiziert sich selbst. Ohne Heilung stirbt er, nachdem <strong>Poison Death After Meetings</strong> Meetings beendet wurden — eine langsam tickende Uhr statt eines sofortigen Kills, sodass genug Zeit bleibt, den Vergifteten zu entdecken oder zu retten.</p>"
          }
        },
        {
          id: "poisoner-warning",
          title: { en: "\"You don't feel so good\"", de: "\"Dir ist nicht gut\"" },
          summary: {
            en: "The poisoned player gets a private warning message in the meeting where they were infected.",
            de: "Der vergiftete Spieler bekommt im Meeting, in dem er infiziert wurde, eine private Warn-Nachricht."
          },
          body: {
            en: "<p>In the meeting where the infection happens, the poisoned player privately sees a warning message — <em>\"you don't feel so good\"</em> — so they know something is wrong even though no one else is told.</p>",
            de: "<p>Im Meeting, in dem die Infektion passiert, sieht der vergiftete Spieler privat eine Warn-Nachricht — <em>\"Dir ist nicht gut\"</em> —, damit er weiß, dass etwas nicht stimmt, auch wenn niemand sonst davon erfährt.</p>"
          }
        },
        {
          id: "poisoner-antidote",
          title: { en: "The Medic's antidote", de: "Das Antidot des Medic" },
          summary: {
            en: "The Medic can spend a limited number of antidote uses per round to cure a poisoned player before the countdown runs out.",
            de: "Der Medic kann eine begrenzte Anzahl Antidot-Anwendungen pro Runde einsetzen, um einen Vergifteten zu heilen, bevor der Countdown abläuft."
          },
          body: {
            en: "<p>The Medic can cure a poisoned player with their <strong>antidote</strong> ability, clearing the infection before the poison countdown reaches zero. Antidote uses are limited per round via <strong>Medic Antidote Uses Per Round</strong>, so the Medic must choose carefully who to save.</p>",
            de: "<p>Der Medic kann einen vergifteten Spieler mit seiner <strong>Antidot</strong>-Fähigkeit heilen und die Infektion beseitigen, bevor der Gift-Countdown null erreicht. Antidot-Anwendungen sind pro Runde über <strong>Medic Antidote Uses Per Round</strong> begrenzt, der Medic muss also sorgfältig wählen, wen er rettet.</p>"
          }
        },
        {
          id: "poisoner-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, min players, death delay, Medic antidote uses, max poisoned bodies.",
            de: "Spawnrate, Min-Spieler, Todes-Verzögerung, Medic-Antidot-Anwendungen, max. vergiftete Leichen."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Poisoner", "Off", "Spawn chance for the role."],
              ["Poisoner Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Poison Death After Meetings", "3", "Meetings after infection before the poisoned player dies (range 2–5)."],
              ["Medic Antidote Uses Per Round", "1", "How many times the Medic can cure a poisoned player per round."],
              ["Max Poisoned Bodies Per Round", "2", "How many bodies can carry the poison mark at once per round."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Poisoner", "Off", "Spawn-Chance der Rolle."],
              ["Poisoner Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Poison Death After Meetings", "3", "Meetings nach der Infektion, bevor der Vergiftete stirbt (Bereich 2–5)."],
              ["Medic Antidote Uses Per Round", "1", "Wie oft der Medic pro Runde einen Vergifteten heilen kann."],
              ["Max Poisoned Bodies Per Round", "2", "Wie viele Leichen pro Runde gleichzeitig die Gift-Markierung tragen können."]
            ])
          }
        }
      ]
    },
    {
      id: "illusionist",
      title: { en: "The Illusionist (Impostor)", de: "The Illusionist (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Illusionist at game start. The Illusionist records its walking path, then plays it back as a shielded clone that looks exactly like the Illusionist — any kill attempt on the clone is blocked.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zum Illusionist befördert. Der Illusionist zeichnet seinen Laufpfad auf und spielt ihn als beschützten Clone ab, der genau wie der Illusionist aussieht — jeder Kill-Versuch am Clone wird blockiert."
      },
      entries: [
        {
          id: "illusionist-record",
          title: { en: "Record & playback", de: "Aufzeichnung & Wiedergabe" },
          summary: {
            en: "RECORD your path for a configurable length, then PLAY it back as a shielded clone.",
            de: "Zeichne deinen Pfad für eine konfigurierbare Länge auf und spiele ihn als beschützten Clone ab."
          },
          body: {
            en: "<p>The Illusionist <strong>RECORDS</strong> its own walking path (for a configurable max length). At any time (with a cooldown), it <strong>PLAYS</strong> it back: a clone that looks exactly like the Illusionist walks the recorded path. The clone wears a Medic-shield glow and is effectively a protected player — any kill attempt on it is blocked with a shield flash (it never dies).</p>"
            + "<p>The recorded path is broadcast on playback; every client builds + replays its own clone locally. A blocked kill costs the attacker a full cooldown penalty.</p>",
            de: "<p>Der Illusionist <strong>ZEICHNET</strong> seinen eigenen Laufpfad auf (für eine konfigurierbare maximale Länge). Jederzeit (mit einem Cooldown) <strong>SPIELT</strong> er ihn ab: Ein Clone, der genau wie der Illusionist aussieht, läuft den aufgezeichneten Pfad ab. Der Clone trägt einen Medic-Schild-Glow und ist praktisch ein geschützter Spieler — jeder Kill-Versuch wird mit einem Schild-Blitz blockiert (er stirbt nie).</p>"
            + "<p>Der aufgezeichnete Pfad wird bei der Wiedergabe gesendet; jeder Client baut seinen eigenen Clone lokal auf und spielt ihn ab. Ein blockierter Kill kostet dem Angreifer eine volle Cooldown-Strafe.</p>"
          }
        },
        {
          id: "illusionist-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, record length, playback cooldown, block penalty, shield visibility.",
            de: "Spawnrate, Aufzeichnungslänge, Wiedergabe-Cooldown, Block-Strafe, Schild-Sichtbarkeit."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Illusionist", "Off", "Spawn chance for the role."],
              ["Illusionist Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Illusionist Record Length", "5 s", "Max recording length in seconds."],
              ["Illusionist Playback Cooldown", "20 s", "Cooldown between playbacks."],
              ["Illusionist Block Penalty", "Full Cooldown", "A blocked kill costs the attacker a full cooldown."],
              ["Illusionist Shield Visible To All", "Off", "The shield glow is visible to everyone."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Illusionist", "Off", "Spawn-Chance der Rolle."],
              ["Illusionist Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Illusionist Record Length", "5 s", "Maximale Aufzeichnungslänge in Sekunden."],
              ["Illusionist Playback Cooldown", "20 s", "Cooldown zwischen Wiedergaben."],
              ["Illusionist Block Penalty", "Full Cooldown", "Ein blockierter Kill kostet dem Angreifer einen vollen Cooldown."],
              ["Illusionist Shield Visible To All", "Off", "Der Schild-Glow ist für alle sichtbar."]
            ])
          }
        }
      ]
    },
    {
      id: "maniac",
      title: { en: "The Maniac (Impostor)", de: "The Maniac (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Maniac at game start. Instead of a normal kill, the Maniac plants a bomb on a player; the bomb can be passed to a nearby player before it detonates, and whoever is carrying it when time runs out dies.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zum Maniac befördert. Statt eines normalen Kills pflanzt der Maniac eine Bombe auf einen Spieler; die Bombe kann vor der Detonation an einen nahen Spieler weitergegeben werden, und wer sie beim Ablaufen trägt, stirbt."
      },
      entries: [
        {
          id: "maniac-plant",
          title: { en: "Planting the bomb", de: "Die Bombe pflanzen" },
          summary: {
            en: "The Maniac plants an invisible bomb on a nearby player. The victim doesn't notice at first.",
            de: "Der Maniac pflanzt eine unsichtbare Bombe auf einen nahen Spieler. Das Opfer merkt zunächst nichts."
          },
          body: {
            en: "<p>The Maniac plants a bomb on a nearby player, subject to a cooldown. For an <strong>Unaware Delay</strong>, the carrier has no idea they are carrying it — no warning, no indicator.</p>",
            de: "<p>Der Maniac pflanzt eine Bombe auf einen nahen Spieler, mit Cooldown. Für eine als <strong>Unaware Delay</strong> eingestellte Zeitspanne merkt der Träger nichts davon — keine Warnung, kein Hinweis.</p>"
          }
        },
        {
          id: "maniac-pass",
          title: { en: "Passing the bomb on", de: "Die Bombe weitergeben" },
          summary: {
            en: "Once aware, the carrier has a window to pass the bomb to a nearby player before it goes off.",
            de: "Sobald er es merkt, hat der Träger ein Zeitfenster, die Bombe an einen nahen Spieler weiterzugeben, bevor sie hochgeht."
          },
          body: {
            en: "<p>Once the <strong>Unaware Delay</strong> ends, the carrier is warned and gets a <strong>Pass Window</strong> during which they can hand the bomb to another nearby player — passing it on and on before it detonates. Whoever is holding the bomb when the timer expires dies, along with anyone else within the <strong>Explosion Range</strong>.</p>",
            de: "<p>Nach Ablauf der <strong>Unaware Delay</strong> wird der Träger gewarnt und bekommt ein <strong>Pass Window</strong>, in dem er die Bombe an einen anderen nahen Spieler weiterreichen kann — so kann sie mehrfach wandern, bevor sie detoniert. Wer die Bombe hält, wenn der Timer abläuft, stirbt, ebenso jeder andere innerhalb der <strong>Explosion Range</strong>.</p>"
          }
        },
        {
          id: "maniac-meeting",
          title: { en: "Defusing in a meeting (1.5.1)", de: "Entschärfen im Meeting (1.5.1)" },
          summary: {
            en: "Whoever carries a bomb when a meeting starts gets a defuse minigame; failing it means death at the meeting's end.",
            de: "Wer beim Meetingbeginn eine Bombe trägt, bekommt ein Entschärf-Minispiel; wer scheitert, stirbt am Ende des Meetings."
          },
          body: {
            en: "<p>A meeting no longer simply removes the bomb. A few seconds after it starts, the carrier (even one who has not noticed the bomb yet) gets a defuse panel that only they see, while the meeting buttons take no clicks:</p><ul><li><strong>Wires:</strong> five coloured wires, a serial number and a manual with one condition and two rules. Cut the wire the manual points at; a wrong wire costs 5 seconds.</li><li><strong>Needle, twice:</strong> stop a sweeping needle in the green zone (Space, E or a click). The second time the zone is smaller and the needle faster; a miss costs 3 seconds.</li></ul><p>Defused, the bomb is gone. Out of time, or the voting ends first, and the bomb goes off when the meeting ends: the carrier dies without a body, counted as the Maniac's kill. A carrier who is voted out anyway does not die twice. The time is <em>Maniac Defuse Time</em>, shortened to what is left of the voting time; with less than 10 seconds left there is no minigame.</p>",
            de: "<p>Ein Meeting entfernt die Bombe nicht mehr einfach. Ein paar Sekunden nach Beginn bekommt der Träger (auch einer, der die Bombe noch nicht bemerkt hat) ein Entschärf-Fenster, das nur er sieht; die Meeting-Knöpfe nehmen solange keine Klicks an:</p><ul><li><strong>Drähte:</strong> fünf farbige Drähte, eine Seriennummer und eine Anleitung mit einer Bedingung und zwei Regeln. Schneide den Draht durch, auf den die Anleitung zeigt; ein falscher kostet 5 Sekunden.</li><li><strong>Zeiger, zweimal:</strong> den wandernden Zeiger im grünen Feld stoppen (Leertaste, E oder Klick). Beim zweiten Mal ist das Feld kleiner und der Zeiger schneller; daneben kostet 3 Sekunden.</li></ul><p>Entschärft ist die Bombe weg. Läuft die Zeit ab oder endet das Voting vorher, geht sie am Ende des Meetings hoch: der Träger stirbt ohne Leiche, gezählt als Kill des Maniac. Wer ohnehin rausgewählt wird, stirbt nicht doppelt. Die Zeit ist <em>Maniac Defuse Time</em>, gekürzt auf die restliche Votingzeit; bei weniger als 10 Sekunden gibt es kein Minispiel.</p>"
          }
        },
        {
          id: "maniac-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, min players, bomb cooldown, unaware delay, pass window, explosion range.",
            de: "Spawnrate, Min-Spieler, Bomben-Cooldown, Unaware-Delay, Pass-Fenster, Explosionsreichweite."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Maniac", "Off", "Spawn chance for the role."],
              ["Maniac Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Maniac Bomb Cooldown", "25 s", "Cooldown between planting bombs."],
              ["Maniac Unaware Delay", "5 s", "How long the carrier stays unaware after being planted on."],
              ["Maniac Pass Window", "4 s", "Time the aware carrier has to pass the bomb on."],
              ["Maniac Explosion Range", "2.0", "Range in world units within which the explosion kills."],
              ["Maniac Bomb Defuse In Meetings", "On", "A carried bomb turns into a defuse minigame in a meeting (1.5.1). Off: the bomb simply vanishes."],
              ["Maniac Defuse Time", "30 s", "Time for the defuse minigame (15 to 60 s), shortened to the voting time left."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Maniac", "Off", "Spawn-Chance der Rolle."],
              ["Maniac Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Maniac Bomb Cooldown", "25 s", "Cooldown zwischen dem Pflanzen von Bomben."],
              ["Maniac Unaware Delay", "5 s", "Wie lange der Träger nichts von der Bombe merkt."],
              ["Maniac Pass Window", "4 s", "Zeit, die der informierte Träger hat, um die Bombe weiterzugeben."],
              ["Maniac Explosion Range", "2,0", "Reichweite in Welteinheiten, innerhalb derer die Explosion tötet."],
              ["Maniac Bomb Defuse In Meetings", "On", "Eine getragene Bombe wird im Meeting zum Entschärf-Minispiel (1.5.1). Aus: die Bombe verschwindet einfach."],
              ["Maniac Defuse Time", "30 s", "Zeit für das Entschärf-Minispiel (15 bis 60 s), gekürzt auf die restliche Votingzeit."]
            ])
          }
        }
      ]
    },
    {
      id: "shade",
      title: { en: "The Shade (Impostor)", de: "The Shade (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Shade at game start. Kills made by the Shade make the victim's body vanish; other players only find it by walking close enough, which then reports it automatically. Bait victims stay visible so their usual self-report still works.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zum Shade befördert. Kills des Shade lassen die Leiche des Opfers verschwinden; andere Spieler finden sie nur, indem sie nah genug herangehen, was die Leiche dann automatisch meldet. Bait-Opfer bleiben sichtbar, damit ihr üblicher Selbst-Report weiterhin funktioniert."
      },
      entries: [
        {
          id: "shade-vanish",
          title: { en: "Vanishing bodies", de: "Verschwindende Leichen" },
          summary: {
            en: "A Shade kill removes the body from sight entirely — nobody can spot it from a distance.",
            de: "Ein Shade-Kill entfernt die Leiche vollständig aus dem Sichtfeld — niemand kann sie aus der Ferne entdecken."
          },
          body: {
            en: "<p>When the Shade kills, the victim's body <strong>vanishes</strong> instead of lying visibly on the ground. It cannot be spotted from a distance and does not show up until a player is close enough to it.</p>",
            de: "<p>Tötet der Shade, <strong>verschwindet</strong> die Leiche des Opfers, statt sichtbar am Boden zu liegen. Sie kann aus der Ferne nicht entdeckt werden und taucht erst auf, wenn ein Spieler nah genug herankommt.</p>"
          }
        },
        {
          id: "shade-find",
          title: { en: "Finding & auto-reporting", de: "Finden & Auto-Melden" },
          summary: {
            en: "Get within Find Distance of a hidden body and it is automatically reported for you.",
            de: "Kommt man in Find Distance an eine versteckte Leiche heran, wird sie automatisch für einen gemeldet."
          },
          body: {
            en: "<p>Any player who gets within <strong>Find Distance</strong> of a hidden body automatically triggers a report — there's no separate button to press, walking close enough is enough to find it and call the meeting.</p>",
            de: "<p>Jeder Spieler, der in <strong>Find Distance</strong> an eine versteckte Leiche herankommt, löst automatisch eine Meldung aus — es gibt keinen separaten Button dafür, nah genug herankommen reicht, um sie zu finden und das Meeting einzuberufen.</p>"
          }
        },
        {
          id: "shade-bait",
          title: { en: "Bait bodies stay visible", de: "Bait-Leichen bleiben sichtbar" },
          summary: {
            en: "Bait victims are excluded from the vanish effect so their usual self-report still works as intended.",
            de: "Bait-Opfer sind vom Verschwinden-Effekt ausgenommen, damit ihr üblicher Selbst-Report wie vorgesehen funktioniert."
          },
          body: {
            en: "<p>Bodies belonging to a <strong>Bait</strong> victim are excluded from the vanish effect and stay normally visible, so the Bait's own self-report mechanic keeps working exactly as it does against other kill roles.</p>",
            de: "<p>Leichen eines <strong>Bait</strong>-Opfers sind vom Verschwinden-Effekt ausgenommen und bleiben normal sichtbar, damit der Selbst-Report-Mechanismus des Bait genauso funktioniert wie gegen andere Kill-Rollen.</p>"
          }
        },
        {
          id: "shade-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, min players, find distance.",
            de: "Spawnrate, Min-Spieler, Find-Distanz."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Shade", "Off", "Spawn chance for the role."],
              ["Shade Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Shade Find Distance", "1.5", "How close a player must get to a hidden body to find and auto-report it."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Shade", "Off", "Spawn-Chance der Rolle."],
              ["Shade Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Shade Find Distance", "1,5", "Wie nah ein Spieler einer versteckten Leiche kommen muss, um sie zu finden und automatisch zu melden."]
            ])
          }
        }
      ]
    },
    {
      id: "manipulator",
      title: { en: "The Manipulator (Impostor)", de: "The Manipulator (Impostor)" },
      intro: {
        en: "A normal Impostor is secretly promoted to The Manipulator at game start. On demand, the ship's security devices lie to everyone: the Admin table shows fake positions and Vitals shows dead players as alive.",
        de: "Ein normaler Impostor wird beim Spielstart heimlich zum Manipulator befördert. Auf Abruf lügen die Sicherheitsgeräte des Schiffs für alle: Der Admin-Tisch zeigt gefälschte Positionen und Vitals zeigt Tote als lebendig."
      },
      entries: [
        {
          id: "manipulator-fake",
          title: { en: "Faking Admin & Vitals", de: "Admin & Vitals fälschen" },
          summary: {
            en: "One button (cooldown + duration): while active, Admin shows a believable lie and Vitals hides deaths — identically on every client.",
            de: "Ein Button (Cooldown + Dauer): solange aktiv, zeigt Admin eine glaubwürdige Lüge und Vitals verbirgt Tode — auf jedem Client identisch."
          },
          body: {
            en: "<p>The Manipulator's button starts a timed manipulation window. While it runs, the <strong>Admin table</strong> distributes the <em>real</em> number of living players pseudo-randomly across rooms — every client sees the <strong>same</strong> lie, and it re-rolls every few seconds so it looks alive. <strong>Vitals</strong> keeps showing dead players as alive (disconnects stay marked). A comms sabotage overrides the fake with the vanilla \"signal lost\" screen, so the lie never gives itself away there.</p>",
            de: "<p>Der Button des Manipulators startet ein zeitlich begrenztes Manipulations-Fenster. Solange es läuft, verteilt der <strong>Admin-Tisch</strong> die <em>echte</em> Anzahl lebender Spieler pseudozufällig auf die Räume — jeder Client sieht die <strong>gleiche</strong> Lüge, und sie würfelt sich alle paar Sekunden neu, damit sie lebendig wirkt. <strong>Vitals</strong> zeigt Tote weiterhin als lebendig (Disconnects bleiben markiert). Eine Komms-Sabotage übersteuert den Fake mit dem Vanilla-„signal lost\"-Bildschirm, sodass die Lüge sich dort nie selbst verrät.</p>"
          }
        },
        {
          id: "manipulator-maps",
          title: { en: "Map coverage", de: "Map-Abdeckung" },
          summary: {
            en: "Skeld/Mira: Admin only. Fungle: Vitals only. Polus/Airship: both. Cameras are deliberately not faked.",
            de: "Skeld/Mira: nur Admin. Fungle: nur Vitals. Polus/Airship: beides. Kameras werden bewusst nicht gefälscht."
          },
          body: {
            en: "<p>What the manipulation covers depends on what the map has: <strong>Skeld and Mira HQ</strong> only have Admin, <strong>Fungle</strong> only has Vitals, <strong>Polus and Airship</strong> have both. Security cameras are <strong>deliberately not faked</strong> — a camera showing an empty hallway where someone visibly stands would instantly expose the role.</p>",
            de: "<p>Was die Manipulation abdeckt, hängt von der Map ab: <strong>Skeld und Mira HQ</strong> haben nur Admin, <strong>Fungle</strong> nur Vitals, <strong>Polus und Airship</strong> beides. Überwachungskameras werden <strong>bewusst nicht gefälscht</strong> — eine Kamera, die einen leeren Flur zeigt, in dem sichtbar jemand steht, würde die Rolle sofort entlarven.</p>"
          }
        },
        {
          id: "manipulator-feedback",
          title: { en: "What the Manipulator sees", de: "Was der Manipulator sieht" },
          summary: {
            en: "A private glitch swirl + warp sound on activation and a closing cue when the window ends — invisible and silent to everyone else.",
            de: "Ein privater Glitch-Wirbel + Warp-Sound bei Aktivierung und ein Abschluss-Cue am Fenster-Ende — für alle anderen unsichtbar und lautlos."
          },
          body: {
            en: "<p>On activation the Manipulator gets a short red/violet <strong>glitch swirl</strong> around themselves plus a warp sound, and a distinct closing cue when the fake window runs out. Both are strictly <strong>self-only</strong> — the whole point of the role is that nobody can tell the devices are lying.</p>",
            de: "<p>Bei Aktivierung bekommt der Manipulator einen kurzen rot-violetten <strong>Glitch-Wirbel</strong> um sich selbst plus einen Warp-Sound, und einen eigenen Abschluss-Cue, wenn das Fake-Fenster ausläuft. Beides ist strikt <strong>self-only</strong> — der Kern der Rolle ist ja gerade, dass niemand merkt, dass die Geräte lügen.</p>"
          }
        },
        {
          id: "manipulator-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, min players, cooldown, duration, per-device toggles.",
            de: "Spawnrate, Min-Spieler, Cooldown, Dauer, Per-Gerät-Toggles."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Manipulator", "Off", "Spawn chance for the role."],
              ["Manipulator Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Manipulation Cooldown", "30", "Seconds between manipulation windows."],
              ["Manipulation Duration", "12", "How long the devices lie per activation."],
              ["Admin Table Shows Fake Positions", "On", "Whether the Admin table is faked."],
              ["Vitals Shows Dead Players As Alive", "On", "Whether Vitals is faked."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Manipulator", "Off", "Spawn-Chance der Rolle."],
              ["Manipulator Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Manipulation Cooldown", "30", "Sekunden zwischen zwei Manipulations-Fenstern."],
              ["Manipulation Duration", "12", "Wie lange die Geräte pro Aktivierung lügen."],
              ["Admin Table Shows Fake Positions", "On", "Ob der Admin-Tisch gefälscht wird."],
              ["Vitals Shows Dead Players As Alive", "On", "Ob Vitals gefälscht wird."]
            ])
          }
        }
      ]
    },
    {
      id: "scout",
      title: { en: "The Scout (Crewmate)", de: "The Scout (Crewmate)" },
      intro: {
        en: "A normal Crewmate is secretly promoted to The Scout at game start. On demand, the Scout can activate a short ability that makes them transparent and fast — and while it's active, lights or sabotage never cut their vision.",
        de: "Ein normaler Crewmate wird beim Spielstart heimlich zum Scout befördert. Auf Abruf kann der Scout eine kurze Fähigkeit aktivieren, die ihn transparent und schnell macht — und solange sie aktiv ist, schneiden Lichter oder Sabotage seine Sicht nie."
      },
      entries: [
        {
          id: "scout-ability",
          title: { en: "Activatable ability", de: "Aktivierbare Fähigkeit" },
          summary: {
            en: "Press the ability button to turn transparent and gain a speed boost for a limited time.",
            de: "Den Fähigkeits-Button drücken, um für begrenzte Zeit transparent zu werden und einen Geschwindigkeitsschub zu erhalten."
          },
          body: {
            en: "<p>The Scout presses an ability button, subject to a cooldown, to become <strong>transparent</strong> and gain a <strong>speed multiplier</strong> for <strong>Ability Duration</strong> seconds, then the effect ends and the cooldown starts again.</p>",
            de: "<p>Der Scout drückt einen Fähigkeits-Button (mit Cooldown), um für <strong>Ability Duration</strong> Sekunden <strong>transparent</strong> zu werden und einen <strong>Geschwindigkeits-Multiplikator</strong> zu erhalten; danach endet der Effekt und der Cooldown beginnt erneut.</p>"
          }
        },
        {
          id: "scout-vision",
          title: { en: "Vision immune to lights & sabotage", de: "Sicht immun gegen Lichter & Sabotage" },
          summary: {
            en: "While the ability is active, the usual vision penalty from a lights sabotage simply doesn't apply.",
            de: "Solange die Fähigkeit aktiv ist, greift die übliche Sichteinschränkung durch eine Licht-Sabotage einfach nicht."
          },
          body: {
            en: "<p>While the ability is active, the normal vision reduction from a lights sabotage (or any other darkness effect) is bypassed — the Scout keeps their full <strong>Transparency</strong>-adjusted vision regardless.</p>",
            de: "<p>Solange die Fähigkeit aktiv ist, wird die normale Sichtreduzierung durch eine Licht-Sabotage (oder jeden anderen Dunkelheits-Effekt) umgangen — der Scout behält trotzdem seine volle, per <strong>Transparency</strong> angepasste Sicht.</p>"
          }
        },
        {
          id: "scout-options",
          title: { en: "Options (Crewmate tab)", de: "Optionen (Crewmate-Tab)" },
          summary: {
            en: "Spawn rate, min players, ability duration, cooldown, speed multiplier, transparency.",
            de: "Spawnrate, Min-Spieler, Fähigkeitsdauer, Cooldown, Geschwindigkeits-Multiplikator, Transparenz."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Scout", "Off", "Spawn chance for the role."],
              ["Scout Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Scout Ability Duration", "5 s", "How long the transparent + fast state lasts."],
              ["Scout Ability Cooldown", "30 s", "Cooldown between activations."],
              ["Scout Speed Multiplier", "1.5", "Speed multiplier while the ability is active."],
              ["Scout Transparency", "0.5", "Transparency level while the ability is active."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Scout", "Off", "Spawn-Chance der Rolle."],
              ["Scout Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Scout Ability Duration", "5 s", "Wie lange der transparent-schnelle Zustand anhält."],
              ["Scout Ability Cooldown", "30 s", "Cooldown zwischen Aktivierungen."],
              ["Scout Speed Multiplier", "1,5", "Geschwindigkeits-Multiplikator, während die Fähigkeit aktiv ist."],
              ["Scout Transparency", "0,5", "Transparenzgrad, während die Fähigkeit aktiv ist."]
            ])
          }
        }
      ]
    },
    {
      id: "beacon",
      title: { en: "The Beacon (Crewmate)", de: "The Beacon (Crewmate)" },
      intro: {
        en: "A normal Crewmate is secretly promoted to The Beacon at game start. A lights sabotage never reduces the Beacon's own vision, and nearby crewmates share the Beacon's full vision too.",
        de: "Ein normaler Crewmate wird beim Spielstart heimlich zum Beacon befördert. Eine Licht-Sabotage verringert die Sicht des Beacon selbst nie, und nahe Crewmitglieder teilen sich die volle Sicht des Beacon."
      },
      entries: [
        {
          id: "beacon-vision",
          title: { en: "Immune to lights", de: "Immun gegen Lichter" },
          summary: {
            en: "The Beacon's own vision is never reduced by a lights sabotage.",
            de: "Die eigene Sicht des Beacon wird durch eine Licht-Sabotage nie verringert."
          },
          body: {
            en: "<p>Whenever lights are sabotaged, the Beacon is simply unaffected — their vision radius always stays at its normal, non-sabotaged value.</p>",
            de: "<p>Wird das Licht sabotiert, ist der Beacon davon einfach nicht betroffen — sein Sichtradius bleibt immer auf dem normalen, nicht sabotierten Wert.</p>"
          }
        },
        {
          id: "beacon-share",
          title: { en: "Sharing vision with nearby crew", de: "Sicht mit naher Crew teilen" },
          summary: {
            en: "Crewmates within Share Radius of the Beacon see with the Beacon's full, unreduced vision too.",
            de: "Crewmitglieder innerhalb der Share Radius um den Beacon sehen ebenfalls mit dessen voller, ungekürzter Sicht."
          },
          body: {
            en: "<p>Any crewmate within the <strong>Share Radius</strong> of the Beacon has their own vision boosted to match the Beacon's — including during a lights sabotage, since the Beacon itself is unaffected.</p>",
            de: "<p>Jedes Crewmitglied innerhalb der <strong>Share Radius</strong> um den Beacon bekommt seine eigene Sicht auf das Niveau des Beacon angehoben — auch während einer Licht-Sabotage, da der Beacon selbst davon nicht betroffen ist.</p>"
          }
        },
        {
          id: "beacon-options",
          title: { en: "Options (Crewmate tab)", de: "Optionen (Crewmate-Tab)" },
          summary: {
            en: "Spawn rate, min players, share radius, guesser exemption.",
            de: "Spawnrate, Min-Spieler, Teil-Radius, Rate-Ausnahme."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Beacon", "Off", "Spawn chance for the role."],
              ["Beacon Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Beacon Share Radius", "5.0", "Range in world units within which nearby crew share the Beacon's vision."],
              ["Beacon Not Guessable", "Off", "Excludes the Beacon from guessing (if the Guesser role is enabled)."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Beacon", "Off", "Spawn-Chance der Rolle."],
              ["Beacon Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Beacon Share Radius", "5,0", "Reichweite in Welteinheiten, innerhalb derer nahe Crew die Sicht des Beacon teilt."],
              ["Beacon Not Guessable", "Off", "Schließt den Beacon vom Raten aus (falls die Guesser-Rolle aktiviert ist)."]
            ])
          }
        }
      ]
    },
    {
      id: "bug",
      title: { en: "The Bug (Neutral)", de: "The Bug (Neutral)" },
      intro: {
        en: "A normal player is secretly turned into The Bug at game start. The Bug's only goal is to survive to the end of the game and win alone. The moment a team (Crewmate, Impostor or Jackal) would normally win while the Bug is still alive, the Bug steals the victory for itself instead.",
        de: "Ein normaler Spieler wird beim Spielstart heimlich zum Bug. Das einzige Ziel des Bug ist es, bis zum Spielende zu überleben und ALLEIN zu gewinnen. Sobald ein Team (Crewmate, Impostor oder Jackal) eigentlich gewinnen würde und der Bug noch lebt, stiehlt der Bug stattdessen den Sieg für sich selbst."
      },
      entries: [
        {
          id: "bug-win",
          title: { en: "Stealing the win", de: "Den Sieg stehlen" },
          summary: {
            en: "Whichever team would otherwise win, a still-living Bug hijacks the outcome into a solo win.",
            de: "Egal welches Team eigentlich gewinnen würde — ein noch lebender Bug kappert das Ergebnis zu einem Solo-Sieg."
          },
          body: {
            en: "<p>The Bug has no faction of its own. It simply needs to be <strong>alive</strong> at the moment a <strong>team win</strong> triggers — Crewmate (tasks/votes), Impostor (kills/sabotage) or the Jackal team. That win is rewritten so the <strong>Bug wins alone</strong> instead. Neutral solo wins (Jester, Arsonist, Vulture, Lovers, Prosecutor, …) are <strong>not</strong> stolen — they resolve normally.</p>",
            de: "<p>Der Bug gehört keiner Fraktion an. Er muss lediglich in dem Moment, in dem ein <strong>Team-Sieg</strong> eintritt, noch <strong>am Leben</strong> sein — Crewmate (Tasks/Votes), Impostor (Kills/Sabotage) oder das Jackal-Team. Dieser Sieg wird umgeschrieben, sodass stattdessen <strong>der Bug allein gewinnt</strong>. Neutrale Solo-Siege (Jester, Arsonist, Vulture, Lovers, Prosecutor, …) werden <strong>nicht</strong> gestohlen — sie werden normal gewertet.</p>"
          }
        },
        {
          id: "bug-glitch",
          title: { en: "Glitchy victory screen", de: "Glitchiger Sieg-Bildschirm" },
          summary: {
            en: "Optional visual glitch effects sell the \"error in the system\" theme on the Bug's win screen.",
            de: "Optionale visuelle Glitch-Effekte unterstreichen das „Fehler im System\"-Thema auf dem Sieg-Bildschirm des Bug."
          },
          body: {
            en: "<p>When the Bug steals the win, an optional glitch effect (screen tearing, static, corrupted text) can be layered onto the victory screen to sell the idea that the Bug is a glitch in the game itself rather than a proper role.</p>",
            de: "<p>Stiehlt der Bug den Sieg, kann optional ein Glitch-Effekt (Bildstörung, Rauschen, verzerrter Text) über den Sieg-Bildschirm gelegt werden, um die Idee zu unterstreichen, dass der Bug ein Fehler im Spiel selbst ist statt einer richtigen Rolle.</p>"
          }
        },
        {
          id: "bug-crash",
          title: { en: "System Crash (1.5.1)", de: "Systemabsturz (1.5.1)" },
          summary: {
            en: "Once per game the Bug can crash the next meeting: glitch, blue screen, reboot code. Who fails votes Skip.",
            de: "Einmal pro Spiel kann der Bug das nächste Meeting abstürzen lassen: Glitch, Bluescreen, Neustart-Code. Wer scheitert, stimmt Skip."
          },
          body: {
            en: "<p>The Bug gets a <strong>CRASH</strong> button, usable once per game. It arms the next meeting; nobody learns who did it. A few seconds into that meeting the screen of every living player tears apart, a blue screen follows for three seconds, and then a BIOS asks for a six character recovery code that flickers and briefly swaps characters. Type it before the time runs out (letters and digits, Backspace deletes, a wrong code starts over).</p><p>Whoever does not make it votes <strong>Skip</strong> in that meeting as soon as the voting opens (unless they have voted already); talking is still allowed. If too little voting time is left for the whole show, the crash waits for the next meeting.</p><p><strong>Since 1.5.2</strong> the crash looks like a real one: instead of sliding strips the meeting screen corrupts pixel by pixel (rows slip, pixels smear into long streaks, blocks of broken pixels appear) and sinks into blue until the blue screen takes over. The meeting music and any other music go quiet during the glitch and the blue screen and come back with the reboot screen. If a Maniac bomb defuse and the crash would hit the same meeting, the defuse runs first and the crash moves to the next meeting. The crash has its own icon, and it no longer leaves memory behind.</p><p><strong>Watching instead of typing (1.5.3).</strong> The living Bug no longer types the reboot code. Its screen stays blocked exactly as long as everyone else's, but shows a live list of every crashed player (typing, rebooted, failed) and the running reboot timer. After the result, every screen stays up for a random 0 to 8 extra seconds, a different value for each player, so the order in which players come back does not hint at the Bug. Clicks, votes and chat stay blocked during the result display too.</p>",
            de: "<p>Der Bug bekommt einen Knopf <strong>CRASH</strong>, einmal pro Spiel. Er legt den Absturz für das nächste Meeting; niemand erfährt, wer es war. Ein paar Sekunden nach Beginn dieses Meetings zerreißt bei allen Lebenden der Bildschirm, drei Sekunden lang folgt ein Bluescreen, dann verlangt ein BIOS einen sechsstelligen Wiederherstellungscode, der flackert und kurz Zeichen vertauscht. Er muss rechtzeitig abgetippt werden (Buchstaben und Ziffern, Rücktaste löscht, ein falscher Code fängt von vorn an).</p><p>Wer es nicht schafft, stimmt in diesem Meeting <strong>Skip</strong>, sobald das Voting offen ist (außer er hat schon gestimmt); reden darf er weiter. Reicht die restliche Votingzeit nicht für den ganzen Ablauf, wartet der Absturz auf das nächste Meeting.</p><p><strong>Seit 1.5.2</strong> sieht der Absturz echt aus: Statt gleitender Streifen zerfällt der Meeting-Bildschirm Pixel für Pixel (Zeilen verrutschen, Pixel verschmieren zu langen Schlieren, Blöcke kaputter Pixel tauchen auf) und versinkt in Blau, bis der Bluescreen übernimmt. Die Meeting-Musik und jede andere Musik verstummen während Glitch und Bluescreen und kommen mit dem Neustart-Bildschirm zurück. Würden eine Entschärfung der Maniac-Bombe und der Absturz dasselbe Meeting treffen, läuft zuerst die Entschärfung, und der Absturz wandert ins nächste Meeting. Der Absturz hat ein eigenes Symbol und hinterlässt keinen Speicher mehr.</p><p><strong>Zuschauen statt tippen (1.5.3).</strong> Der lebende Bug tippt den Reboot-Code nicht mehr. Sein Bildschirm bleibt genauso lange gesperrt wie bei allen anderen, zeigt aber eine Live-Liste aller abgestürzten Spieler (tippt, neu gestartet, gescheitert) und den laufenden Reboot-Timer. Nach dem Ergebnis bleibt jeder Bildschirm zufällige 0 bis 8 Sekunden länger stehen, je Spieler ein eigener Wert. Aus der Reihenfolge der Rückkehr lässt sich so nicht auf den Bug schließen. Klicks, Votes und Chat bleiben auch während der Ergebnis-Anzeige gesperrt.</p>"
          }
        },
        {
          id: "bug-options",
          title: { en: "Options (Neutral tab)", de: "Optionen (Neutral-Tab)" },
          summary: {
            en: "Spawn rate, min players, System Crash.",
            de: "Spawnrate, Min-Spieler, Systemabsturz."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Bug", "Off", "Spawn chance for the role."],
              ["Bug Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Bug System Crash", "On", "The Bug's CRASH button, once per game (1.5.1)."],
              ["Bug Reboot Time", "10 s", "Time to type the reboot code (6 to 20 s)."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Bug", "Off", "Spawn-Chance der Rolle."],
              ["Bug Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Bug System Crash", "On", "Der Knopf CRASH des Bug, einmal pro Spiel (1.5.1)."],
              ["Bug Reboot Time", "10 s", "Zeit zum Abtippen des Neustart-Codes (6 bis 20 s)."]
            ])
          }
        }
      ]
    },
    {
      id: "follower",
      title: { en: "The Follower (Neutral)", de: "The Follower (Neutral)" },
      intro: {
        en: "A normal player is secretly turned into The Follower at game start. The moment the first other player dies, the Follower fully inherits that player's role — team, ability and win condition included, whether that role was Impostor, Crewmate or Neutral.",
        de: "Ein normaler Spieler wird beim Spielstart heimlich zum Follower. Sobald der erste andere Spieler stirbt, übernimmt der Follower dessen Rolle vollständig — inklusive Team, Fähigkeit und Siegbedingung, egal ob diese Rolle Impostor, Crewmate oder Neutral war."
      },
      entries: [
        {
          id: "follower-inherit",
          title: { en: "Inheriting the first death's role", de: "Die Rolle des ersten Toten übernehmen" },
          summary: {
            en: "Whoever dies first in the game, the Follower becomes them — same team, same ability, same win condition.",
            de: "Wer im Spiel auch zuerst stirbt — der Follower wird zu ihm: gleiches Team, gleiche Fähigkeit, gleiche Siegbedingung."
          },
          body: {
            en: "<p>The Follower waits for the <strong>first player to die</strong>, by any cause. At that moment, the Follower fully <strong>becomes</strong> that role: same faction, same abilities and buttons, same win condition — including becoming an Impostor with kill access, or another Neutral role with its own goal. Only the very first death counts; later deaths change nothing.</p>",
            de: "<p>Der Follower wartet auf den <strong>ersten sterbenden Spieler</strong>, gleich aus welchem Grund. In diesem Moment <strong>wird</strong> der Follower vollständig zu dieser Rolle: gleiche Fraktion, gleiche Fähigkeiten und Buttons, gleiche Siegbedingung — bis hin dazu, selbst Impostor mit Kill-Zugriff zu werden, oder eine andere Neutrale Rolle mit eigenem Ziel. Nur der allererste Tod zählt; spätere Tode ändern nichts mehr.</p>"
          }
        },
        {
          id: "follower-options",
          title: { en: "Options (Neutral tab)", de: "Optionen (Neutral-Tab)" },
          summary: {
            en: "Spawn rate, min players.",
            de: "Spawnrate, Min-Spieler."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Follower", "Off", "Spawn chance for the role."],
              ["Follower Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Follower", "Off", "Spawn-Chance der Rolle."],
              ["Follower Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."]
            ])
          }
        }
      ]
    },
    {
      id: "copycat",
      title: { en: "The Copycat (Neutral)", de: "The Copycat (Neutral)" },
      intro: {
        en: "A normal player is secretly turned into The Copycat at game start. The Copycat learns abilities by witnessing them in use — Camouflage, Morph, Shield, Shoot and Vent — and each learned ability becomes its own button. It wins together with whichever side wins the game, as long as it's alive and has used enough of its learned abilities.",
        de: "Ein normaler Spieler wird beim Spielstart heimlich zum Copycat. Der Copycat lernt Fähigkeiten, indem er sie mitbekommt — Camouflage, Morph, Shield, Shoot und Vent —, und jede gelernte Fähigkeit wird zu einem eigenen Button. Er gewinnt mit der siegreichen Seite, solange er am Leben ist und genug seiner gelernten Fähigkeiten benutzt hat."
      },
      entries: [
        {
          id: "copycat-learn",
          title: { en: "Learning by witnessing", de: "Lernen durch Mitbekommen" },
          summary: {
            en: "See another player use Camouflage, Morph, Shield, Shoot or Vent, and the Copycat learns it — up to a stored maximum.",
            de: "Sieht der Copycat, wie ein anderer Spieler Camouflage, Morph, Shield, Shoot oder Vent benutzt, lernt er es — bis zu einem gespeicherten Maximum."
          },
          body: {
            en: "<p>Whenever the Copycat witnesses another player use one of the tracked abilities — <strong>Camouflage</strong>, <strong>Morph</strong>, <strong>Shield</strong> (unkillable), <strong>Shoot</strong> (Sheriff-style, with the usual backfire against Crewmates) or <strong>Vent</strong> (vent access) — the Copycat learns it and gains a button for it, up to <strong>Max Stored Abilities</strong> at once.</p>",
            de: "<p>Immer wenn der Copycat mitbekommt, dass ein anderer Spieler eine der beobachteten Fähigkeiten benutzt — <strong>Camouflage</strong>, <strong>Morph</strong>, <strong>Shield</strong> (unkillbar), <strong>Shoot</strong> (Sheriff-artig, mit dem üblichen Backfire gegen Crewmates) oder <strong>Vent</strong> (Lüftungszugriff) —, lernt der Copycat sie und erhält dafür einen Button, bis zu <strong>Max Stored Abilities</strong> gleichzeitig.</p>"
          }
        },
        {
          id: "copycat-win",
          title: { en: "Winning with the winning team", de: "Gewinnen mit dem siegreichen Team" },
          summary: {
            en: "The Copycat has no team of its own — it wins alongside whoever wins, provided it's alive and has used enough learned abilities.",
            de: "Der Copycat hat kein eigenes Team — er gewinnt zusammen mit den Siegern, sofern er lebt und genug gelernte Fähigkeiten benutzt hat."
          },
          body: {
            en: "<p>The Copycat doesn't belong to the Impostors, the Crewmates or any other Neutral faction. At game end, if the Copycat is still <strong>alive</strong> and has actually <strong>used</strong> at least <strong>Abilities Needed To Win</strong> of its learned abilities during the game, it wins together with whichever side the game declares victorious.</p>",
            de: "<p>Der Copycat gehört weder den Impostoren noch der Crew noch einer anderen Neutralen Fraktion an. Ist der Copycat am Spielende noch <strong>am Leben</strong> und hat im Spielverlauf tatsächlich mindestens <strong>Abilities Needed To Win</strong> seiner gelernten Fähigkeiten <strong>benutzt</strong>, gewinnt er zusammen mit der Seite, die das Spiel für sich entscheidet.</p>"
          }
        },
        {
          id: "copycat-options",
          title: { en: "Options (Neutral tab)", de: "Optionen (Neutral-Tab)" },
          summary: {
            en: "Spawn rate, min players, max stored abilities, tasks, abilities needed to win.",
            de: "Spawnrate, Min-Spieler, max. gespeicherte Fähigkeiten, Tasks, benötigte Fähigkeiten zum Sieg."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Copycat", "Off", "Spawn chance for the role."],
              ["Copycat Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Copycat Max Stored Abilities", "3", "How many learned abilities the Copycat can hold at once."],
              ["Copycat Has Tasks", "On", "Whether the Copycat is given tasks like a Crewmate."],
              ["Copycat Abilities Needed To Win", "1", "How many learned abilities must be used before the Copycat can win with the winning team."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Copycat", "Off", "Spawn-Chance der Rolle."],
              ["Copycat Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Copycat Max Stored Abilities", "3", "Wie viele gelernte Fähigkeiten der Copycat gleichzeitig speichern kann."],
              ["Copycat Has Tasks", "On", "Ob der Copycat wie ein Crewmate Tasks bekommt."],
              ["Copycat Abilities Needed To Win", "1", "Wie viele gelernte Fähigkeiten benutzt sein müssen, damit der Copycat mit dem siegreichen Team gewinnen kann."]
            ])
          }
        }
      ]
    },
    {
      id: "collector",
      title: { en: "The Collector (Neutral)", de: "The Collector (Neutral)" },
      intro: {
        en: "A neutral relic hunter. Hidden relics are scattered across the map — only the Collector can see them clearly. Collect enough and the Collector wins alone.",
        de: "Ein Neutraler auf Reliktjagd. Versteckte Relikte sind über die Map verteilt — nur der Collector sieht sie klar. Wer genug sammelt, gewinnt allein."
      },
      entries: [
        {
          id: "collector-relics",
          title: { en: "Relics on the map", de: "Relikte auf der Map" },
          summary: {
            en: "The host scatters relics at task-console anchors (map-agnostic, never at critical consoles). Collector sees them fully, the dead almost fully, Impostors optionally sense a faint shimmer — plain crew sees nothing.",
            de: "Der Host streut Relikte an Task-Konsolen-Ankern (map-agnostisch, nie an kritischen Konsolen). Der Collector sieht sie voll, Tote fast voll, Impostoren spüren optional einen schwachen Schimmer — normale Crew sieht nichts."
          },
          body: {
            en: "<p>At round start the host scatters golden crystal relics anchored to task consoles — works on every map (Skeld, Mira HQ, Polus, Airship, Fungle, Submerged), always excluding critical sabotage consoles and the emergency button, with a relaxing minimum spread so they don't clump. Visibility follows the role: the <strong>Collector</strong> sees relics fully, <strong>dead players</strong> see them slightly dimmed, and <strong>Impostors</strong> can optionally sense a faint shimmer within a radius. Regular crew never sees them. Extra relics can spawn as the crew finishes tasks (option), optionally raising the needed count with each one.</p>",
            de: "<p>Beim Rundenstart streut der Host goldene Kristall-Relikte an Task-Konsolen-Ankern — funktioniert auf jeder Map (Skeld, Mira HQ, Polus, Airship, Fungle, Submerged), immer unter Ausschluss kritischer Sabotage-Konsolen und des Notfallknopfs, mit sich lockerndem Mindestabstand gegen Klumpenbildung. Die Sichtbarkeit folgt der Rolle: Der <strong>Collector</strong> sieht Relikte voll, <strong>Tote</strong> leicht gedimmt, und <strong>Impostoren</strong> können optional einen schwachen Schimmer im Radius spüren. Normale Crew sieht sie nie. Zusätzliche Relikte können spawnen, während die Crew Tasks erledigt (Option), wobei optional jedes das Sammelziel erhöht.</p>"
          }
        },
        {
          id: "collector-collecting",
          title: { en: "Collecting is a channel", de: "Sammeln ist eine Kanalisierung" },
          summary: {
            en: "Standing at a relic and channeling for a few seconds collects it — moving breaks the channel. The pickup sparkle + sound is visible to everyone nearby, on purpose.",
            de: "Am Relikt stehen und ein paar Sekunden kanalisieren sammelt es ein — Bewegung bricht ab. Das Einsammel-Glitzern + der Sound sind für alle in der Nähe wahrnehmbar, mit Absicht."
          },
          body: {
            en: "<p>Collecting takes a <strong>channel</strong> (configurable duration) during which the crystal pulses — moving away breaks it, and a cooldown gates back-to-back grabs. The moment a relic is collected, a golden <strong>pickup burst</strong> and a distance-attenuated chime play for everyone near that spot: that tell is deliberate counterplay, because plain crew otherwise has no way to interact with the relic hunt.</p>",
            de: "<p>Das Einsammeln braucht eine <strong>Kanalisierung</strong> (konfigurierbare Dauer), während der der Kristall pulsiert — Weggehen bricht ab, und ein Cooldown verhindert Kette-Sammeln. Im Moment des Einsammelns spielen ein goldener <strong>Pickup-Burst</strong> und ein distanzbasierter Chime für alle in der Nähe: Dieser Tell ist bewusstes Counterplay, weil normale Crew sonst keinerlei Berührungspunkt mit der Relikt-Jagd hätte.</p>"
          }
        },
        {
          id: "collector-win",
          title: { en: "Winning", de: "Gewinnen" },
          summary: {
            en: "Instant win on the last relic, or Survive-To-End mode where the Collector hijacks the end screen if still alive — with its own \"Collector Wins\" banner and gold fanfare.",
            de: "Sofort-Sieg beim letzten Relikt, oder Survive-To-End-Modus, in dem der Collector das Spielende kapert, wenn er noch lebt — mit eigenem „Collector Wins\"-Banner und Gold-Fanfare."
          },
          body: {
            en: "<p>Two win modes: <strong>Instantly</strong> ends the game the moment the last needed relic is collected. <strong>Survive To The End</strong> arms the Collector instead — if they are still alive when any team would win, the Collector steals that win (the same hijack mechanic the Bug uses). Either way the end screen shows a dedicated <strong>Collector Wins</strong> banner with a gold fanfare. In Survive mode the Collector gets a private golden aura as a reminder that they are now a live win condition.</p>",
            de: "<p>Zwei Sieg-Modi: <strong>Instantly</strong> beendet das Spiel im Moment des letzten benötigten Relikts. <strong>Survive To The End</strong> schärft den Collector stattdessen scharf — lebt er noch, wenn ein Team gewinnen würde, stiehlt der Collector diesen Sieg (dieselbe Hijack-Mechanik wie beim Bug). In beiden Fällen zeigt der Endscreen ein eigenes <strong>Collector Wins</strong>-Banner mit Gold-Fanfare. Im Survive-Modus bekommt der Collector eine private goldene Aura als Erinnerung, dass er jetzt eine scharfe Sieg-Bedingung ist.</p>"
          }
        },
        {
          id: "collector-options",
          title: { en: "Options (Neutral tab)", de: "Optionen (Neutral-Tab)" },
          summary: {
            en: "Spawn rate, relic counts, channel duration, win mode, impostor sense, tasks, cooldown, extra relics.",
            de: "Spawnrate, Relikt-Zahlen, Kanalisierungs-Dauer, Sieg-Modus, Impostor-Gespür, Tasks, Cooldown, Extra-Relikte."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Collector", "Off", "Spawn chance for the role."],
              ["Collector Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Relics Spawned On The Map", "6", "How many relics are scattered at round start."],
              ["Relics Needed To Win", "4", "How many the Collector must collect."],
              ["Collecting Duration", "3", "Channel time per relic (seconds)."],
              ["Collector Win", "Instantly", "Instantly / Survive To The End."],
              ["Impostors Sense Nearby Relics", "Off", "Whether Impostors see a faint shimmer near relics."],
              ["Relic Sense Radius", "5", "Radius of the Impostor shimmer."],
              ["Collector Has Tasks", "Off", "Whether the Collector is given (non-counting) tasks as cover."],
              ["Collect Cooldown", "15", "Seconds between two collects."],
              ["New Relic Every X Crew Tasks (0 = Off)", "0", "Spawns an extra relic per X completed crew tasks."],
              ["Extra Relics Raise The Needed Count", "On", "Each extra relic also raises the win requirement by one."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Collector", "Off", "Spawn-Chance der Rolle."],
              ["Collector Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Relics Spawned On The Map", "6", "Wie viele Relikte beim Rundenstart verteilt werden."],
              ["Relics Needed To Win", "4", "Wie viele der Collector sammeln muss."],
              ["Collecting Duration", "3", "Kanalisierungs-Zeit pro Relikt (Sekunden)."],
              ["Collector Win", "Instantly", "Instantly / Survive To The End."],
              ["Impostors Sense Nearby Relics", "Off", "Ob Impostoren nahe Relikte als schwachen Schimmer sehen."],
              ["Relic Sense Radius", "5", "Radius des Impostor-Schimmers."],
              ["Collector Has Tasks", "Off", "Ob der Collector (nicht zählende) Tasks als Tarnung bekommt."],
              ["Collect Cooldown", "15", "Sekunden zwischen zwei Sammel-Vorgängen."],
              ["New Relic Every X Crew Tasks (0 = Off)", "0", "Spawnt ein Extra-Relikt je X erledigter Crew-Tasks."],
              ["Extra Relics Raise The Needed Count", "On", "Jedes Extra-Relikt erhöht auch das Sammelziel um eins."]
            ])
          }
        }
      ]
    },
    {
      id: "poltergeist",
      title: { en: "The Poltergeist (Ghost)", de: "The Poltergeist (Geist)" },
      intro: {
        en: "Not a starting role: the first player to die rises as The Poltergeist and keeps haunting for their original team. Abilities run on an energy pool instead of cooldowns.",
        de: "Keine Startrolle: Der erste Tote steigt als Poltergeist auf und spukt für sein ursprüngliches Team weiter. Die Fähigkeiten laufen über einen Energie-Pool statt über Cooldowns."
      },
      entries: [
        {
          id: "poltergeist-rise",
          title: { en: "Rising as the Poltergeist", de: "Als Poltergeist aufsteigen" },
          summary: {
            en: "The first death (kills; exile optional) becomes the Poltergeist, keeps their team and win condition, and gets a private rise flash + ghost aura.",
            de: "Der erste Tod (Kills; Exil optional) wird zum Poltergeist, behält Team und Sieg-Bedingung und bekommt einen privaten Aufstiegs-Flash + Geist-Aura."
          },
          body: {
            en: "<p>The first player to die rises as the Poltergeist — a dead crewmate haunts for the crew, a dead Impostor for the Impostors; the original win condition stays. Whether an exile counts as the first death is an option, as is whether a crew-side Poltergeist keeps its tasks. Only the Poltergeist sees its own faint violet ghost aura; nobody else learns the role exists until it acts. Energy regenerates over time (never in meetings) and every ability costs energy instead of running on a cooldown.</p>",
            de: "<p>Der erste Tote steigt als Poltergeist auf — ein toter Crewmate spukt für die Crew, ein toter Impostor für die Impostoren; die ursprüngliche Sieg-Bedingung bleibt. Ob Exil als erster Tod zählt, ist eine Option, ebenso ob ein Crew-Poltergeist seine Tasks behält. Nur der Poltergeist sieht seine eigene schwach-violette Geist-Aura; niemand sonst erfährt von der Rolle, bis sie handelt. Energie regeneriert über Zeit (nie in Meetings), und jede Fähigkeit kostet Energie statt über einen Cooldown zu laufen.</p>"
          }
        },
        {
          id: "poltergeist-manifest",
          title: { en: "Manifestation", de: "Manifestation" },
          summary: {
            en: "Appear as a copy of a living player (template pickable via K) — a framing tool. Killing the manifest just pops it: a reveal burst, no body.",
            de: "Als Kopie eines lebenden Spielers erscheinen (Vorlage per K wählbar) — ein Framing-Werkzeug. Ein Kill auf den Manifest lässt ihn nur zerplatzen: Reveal-Burst, keine Leiche."
          },
          body: {
            en: "<p>The expensive ability: the Poltergeist materializes as a <strong>copy of a living player</strong> (nearest by default, template selectable with <strong>K</strong>) — walking around as someone else is a pure framing tool. The manifest cannot kill, report or call meetings; venting is an option. If an Impostor \"kills\" the manifest, it bursts in a sharp reveal effect with <strong>no body</strong> — and the killer's cooldown refund (none / half / full) is an option. A meeting ends the manifestation instantly and silently.</p>",
            de: "<p>Die teure Fähigkeit: Der Poltergeist materialisiert sich als <strong>Kopie eines lebenden Spielers</strong> (standardmäßig der nächste, Vorlage per <strong>K</strong> wählbar) — als jemand anderes herumzulaufen ist ein reines Framing-Werkzeug. Der Manifest kann nicht killen, melden oder Meetings einberufen; Venten ist eine Option. „Killt\" ein Impostor den Manifest, zerplatzt er in einem scharfen Reveal-Effekt <strong>ohne Leiche</strong> — die Cooldown-Erstattung des Killers (keine / halb / voll) ist eine Option. Ein Meeting beendet die Manifestation sofort und lautlos.</p>"
          }
        },
        {
          id: "poltergeist-door",
          title: { en: "Door Haunt", de: "Tür-Spuk" },
          summary: {
            en: "Cheaply slams the nearest single door shut for a few seconds — with an audible, position-based slam. Mira HQ has no doors, so the button grays out there.",
            de: "Schließt günstig die nächste einzelne Tür für ein paar Sekunden — mit hörbarem, positionsbasiertem Zuschlagen. Mira HQ hat keine Türen, dort ist der Button ausgegraut."
          },
          body: {
            en: "<p>The cheap bread-and-butter ability: the nearest <strong>single door</strong> slams shut for a configurable duration, with an in-rushing wisp burst and a distance-attenuated slam everyone nearby can hear — spooky, but locally verifiable. On Mira HQ (no doors) the button is grayed out.</p>",
            de: "<p>Die günstige Brot-und-Butter-Fähigkeit: Die nächste <strong>einzelne Tür</strong> knallt für eine konfigurierbare Dauer zu, mit einem einwärts strömenden Wisp-Burst und einem distanzbasierten Zuschlagen, das jeder in der Nähe hört — gruselig, aber lokal nachprüfbar. Auf Mira HQ (keine Türen) ist der Button ausgegraut.</p>"
          }
        },
        {
          id: "poltergeist-hand",
          title: { en: "Ghost Hand", de: "Geisterhand" },
          summary: {
            en: "Channel at reactor/seismic to count as one hand — draining energy per second, with a visible channel ring as counterplay.",
            de: "An Reaktor/Seismic kanalisieren und als eine Hand zählen — kostet Energie pro Sekunde, mit sichtbarem Channel-Ring als Counterplay."
          },
          body: {
            en: "<p>During a reactor/seismic sabotage the Poltergeist can hold a console and count as <strong>one</strong> of the two required hands (never both). It drains energy per second, and a pulsing cyan <strong>channel ring</strong> is visible at the spot for everyone nearby — the crew can see that \"something\" is helping (or, for an Impostor-side Poltergeist, blocking a slot).</p>",
            de: "<p>Während einer Reaktor-/Seismic-Sabotage kann der Poltergeist eine Konsole halten und als <strong>eine</strong> der zwei benötigten Hände zählen (nie beide). Das kostet Energie pro Sekunde, und ein pulsierender cyaner <strong>Channel-Ring</strong> ist an der Stelle für alle in der Nähe sichtbar — die Crew sieht, dass „etwas\" mithilft (bzw. bei einem Impostor-Poltergeist einen Slot blockiert).</p>"
          }
        },
        {
          id: "poltergeist-hex",
          title: { en: "Hex", de: "Hex" },
          summary: {
            en: "Curses the nearest living player with a cyclable effect: speed boost, blindness or night vision — with a cast burst, a vignette for the victim and a quiet expiry chime.",
            de: "Verflucht den nächsten Lebenden mit einem durchschaltbaren Effekt: Speed-Boost, Blindheit oder Nachtsicht — mit Cast-Burst, Vignette für das Opfer und leisem Auslauf-Chime."
          },
          body: {
            en: "<p>The Hex curses the nearest living player with one of three cyclable effects (each individually allowed via options): <strong>speed boost</strong>, <strong>blindness</strong> or <strong>night vision</strong>. The cast shows a sparkle burst at the target with a position-based sound. A blinded/night-vision victim gets a subtle violet screen vignette so the curse is distinguishable from a lights sabotage; while the hex runs, a quiet orbiting halo marks the target — visible only to the victim, the Poltergeist and the dead. It dissolves with a small burst and chime when the hex expires.</p>",
            de: "<p>Der Hex verflucht den nächsten Lebenden mit einem von drei durchschaltbaren Effekten (jeder einzeln per Option erlaubt): <strong>Speed-Boost</strong>, <strong>Blindheit</strong> oder <strong>Nachtsicht</strong>. Der Cast zeigt einen Funkel-Burst am Ziel mit positionsbasiertem Sound. Ein geblendetes/nachtsichtiges Opfer bekommt eine dezente violette Bildschirm-Vignette, damit der Fluch von einer Licht-Sabotage unterscheidbar ist; solange der Hex läuft, markiert ein leiser orbitierender Halo das Ziel — sichtbar nur für das Opfer, den Poltergeist und Tote. Beim Auslaufen löst er sich mit kleinem Burst und Chime auf.</p>"
          }
        },
        {
          id: "poltergeist-options",
          title: { en: "Options (Neutral tab)", de: "Optionen (Neutral-Tab)" },
          summary: {
            en: "Spawn rate, energy pool, per-ability costs and durations, hex toggles, tasks.",
            de: "Spawnrate, Energie-Pool, Kosten und Dauern pro Fähigkeit, Hex-Toggles, Tasks."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Poltergeist", "Off", "Spawn chance for the role."],
              ["Poltergeist Minimum Players To Spawn", "6", "The role isn't assigned below this lobby size."],
              ["Exile Counts As First Death", "Off", "Whether a voted-out player can rise as the Poltergeist."],
              ["Poltergeist Energy Maximum", "100", "Size of the energy pool."],
              ["Energy Regeneration Per Second", "3", "Regen rate (never regenerates during meetings)."],
              ["Starting Energy (%)", "50", "Energy on rising."],
              ["Manifest Energy Cost", "60", "Cost of a manifestation."],
              ["Manifest Duration", "12", "Seconds the manifest lasts."],
              ["Manifested Poltergeist Can Vent", "On", "Whether the manifest can use vents."],
              ["Killing A Manifest Refunds Kill Cooldown", "No Refund", "No / Half / Full refund for the fooled killer."],
              ["Door Haunt Energy Cost", "20", "Cost per door slam."],
              ["Door Haunt Duration", "8", "Seconds the door stays shut."],
              ["Ghost Hand Energy Drain Per Second", "5", "Channel cost at reactor/seismic."],
              ["Hex Energy Cost", "35", "Cost per hex."],
              ["Hex Duration", "10", "Seconds a hex lasts."],
              ["Hex: Speed Boost / Blindness / Night Vision Allowed", "On / On / On", "Which hex effects are in the rotation."],
              ["Poltergeist Keeps Its Tasks", "Off", "Whether a crew-side Poltergeist still counts for taskwin."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Poltergeist", "Off", "Spawn-Chance der Rolle."],
              ["Poltergeist Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Exile Counts As First Death", "Off", "Ob ein rausgewählter Spieler als Poltergeist aufsteigen kann."],
              ["Poltergeist Energy Maximum", "100", "Größe des Energie-Pools."],
              ["Energy Regeneration Per Second", "3", "Regenerationsrate (nie während Meetings)."],
              ["Starting Energy (%)", "50", "Energie beim Aufstieg."],
              ["Manifest Energy Cost", "60", "Kosten einer Manifestation."],
              ["Manifest Duration", "12", "Sekunden, die der Manifest hält."],
              ["Manifested Poltergeist Can Vent", "On", "Ob der Manifest Vents nutzen kann."],
              ["Killing A Manifest Refunds Kill Cooldown", "No Refund", "Keine / halbe / volle Erstattung für den getäuschten Killer."],
              ["Door Haunt Energy Cost", "20", "Kosten pro Tür-Spuk."],
              ["Door Haunt Duration", "8", "Sekunden, die die Tür zu bleibt."],
              ["Ghost Hand Energy Drain Per Second", "5", "Kanalisierungs-Kosten an Reaktor/Seismic."],
              ["Hex Energy Cost", "35", "Kosten pro Hex."],
              ["Hex Duration", "10", "Sekunden, die ein Hex wirkt."],
              ["Hex: Speed Boost / Blindness / Night Vision Allowed", "On / On / On", "Welche Hex-Effekte in der Rotation sind."],
              ["Poltergeist Keeps Its Tasks", "Off", "Ob ein Crew-Poltergeist weiter für den Taskwin zählt."]
            ])
          }
        }
      ]
    },
    {
      id: "werewolf",
      title: { en: "The Werewolf (Impostor)", de: "The Werewolf (Impostor)" },
      intro: {
        en: "An Impostor with a second shape. While the lights are sabotaged, an alpha charge builds; as the last living Impostor the Werewolf can then transform and plunge the whole map into wolf darkness, where everyone else is down to a flashlight beam.",
        de: "Ein Impostor mit einer zweiten Gestalt. Während die Lichter sabotiert sind, baut sich eine Alpha-Ladung auf; als letzter lebender Impostor kann sich der Werewolf dann verwandeln und die ganze Map in Wolfsdunkelheit stürzen, in der alle anderen nur noch einen Taschenlampen-Kegel haben."
      },
      entries: [
        {
          id: "werewolf-alpha",
          title: { en: "The alpha charge", de: "Die Alpha-Ladung" },
          summary: {
            en: "The charge only builds while the lights are sabotaged; transforming requires a full charge, lights out, and (by default) being the last living Impostor.",
            de: "Die Ladung wächst nur, während die Lichter sabotiert sind; die Verwandlung braucht volle Ladung, Licht aus und (standardmäßig) den Status als letzter lebender Impostor."
          },
          body: {
            en: "<p>The alpha charge (default 8 s) builds exclusively while the lights sabotage is active. Fixing the lights pauses the charge by default; an option resets it instead. Transforming is only possible when the charge is full, the lights are still out, no meeting is running and, with <em>Only As Last Impostor</em> on (default), every other Impostor is dead (the Spy optionally counts as one). The wolf form lasts a configured duration (default 12 s), ends early at meeting start or on the Werewolf's death, and afterwards the charge starts over from zero. In wolf form the Werewolf is faster (default 140%) and kills with a reduced cooldown (default 30% less); an optional howl announces the transformation and an optional exhaustion slow punishes the reversion. The button label shows the remaining form time.</p>",
            de: "<p>Die Alpha-Ladung (Default 8 s) wächst ausschließlich, während die Licht-Sabotage aktiv ist. Ein Licht-Fix pausiert die Ladung standardmäßig; eine Option setzt sie stattdessen zurück. Verwandeln geht nur mit voller Ladung, weiterhin ausgeschaltetem Licht, außerhalb von Meetings und, mit <em>Only As Last Impostor</em> an (Default), wenn jeder andere Impostor tot ist (der Spy zählt optional als Impostor). Die Wolfsform hält eine konfigurierte Dauer (Default 12 s), endet vorzeitig beim Meeting-Start oder mit dem Tod des Werewolfs, und danach beginnt die Ladung wieder bei null. In Wolfsform ist der Werewolf schneller (Default 140%) und tötet mit reduziertem Cooldown (Default 30% weniger); ein optionales Heulen kündigt die Verwandlung an, und ein optionaler Erschöpfungs-Slow bestraft die Rückverwandlung. Der Button zeigt die verbleibende Formdauer.</p>"
          }
        },
        {
          id: "werewolf-darkness",
          title: { en: "Wolf darkness & flashlights", de: "Wolfsdunkelheit & Taschenlampen" },
          summary: {
            en: "During the wolf form everyone is reduced to a real flashlight cone and a tiny vision radius; the lights cannot be fixed until the form ends. The wolf, the Lighter and the Hunter see more.",
            de: "Während der Wolfsform haben alle nur einen echten Taschenlampen-Kegel und einen winzigen Sichtradius; die Lichter sind bis zum Ende der Form nicht reparierbar. Wolf, Lighter und Hunter sehen mehr."
          },
          body: {
            en: "<p>For the duration of the wolf form the darkness is unfixable and every player gets a Lighter-style flashlight cone plus a configurable vision radius (default 0.5x of normal crew vision, up to <em>Infinite</em>). Three exceptions: the <strong>Werewolf</strong> keeps full Impostor vision, the <strong>Lighter</strong> keeps their own light (the Giant bonus and the Blind hex still apply on top), and the <strong>Hunter</strong> gets a scaled crew radius instead of the fixed value (see the Hunter section). <em>Wolf Form Restrictions</em> optionally locks other actions during the darkness.</p>",
            de: "<p>Für die Dauer der Wolfsform ist die Dunkelheit nicht reparierbar, und jeder Spieler bekommt einen Lighter-artigen Taschenlampen-Kegel plus einen konfigurierbaren Sichtradius (Default 0.5x der normalen Crew-Sicht, bis hin zu <em>Infinite</em>). Drei Ausnahmen: Der <strong>Werewolf</strong> behält volle Impostor-Sicht, der <strong>Lighter</strong> behält sein eigenes Licht (der Giant-Bonus und der Blind-Hex gelten obendrauf weiter), und der <strong>Hunter</strong> bekommt einen skalierten Crew-Radius statt des Fixwerts (siehe Hunter-Sektion). <em>Wolf Form Restrictions</em> sperrt optional weitere Aktionen während der Dunkelheit.</p>"
          }
        },
        {
          id: "werewolf-silver",
          title: { en: "The silver rules", de: "Die Silber-Regeln" },
          summary: {
            en: "The Hunter always kills the wolf. The Sheriff's shot is survivable once per game against the wolf form. Traps wound but never kill. Deputy handcuffs force the wolf back into human shape.",
            de: "Der Hunter tötet den Wolf immer. Der Sheriff-Schuss gegen die Wolfsform ist einmal pro Spiel überlebbar. Fallen verwunden, töten aber nie. Deputy-Handschellen zwingen den Wolf zurück in Menschengestalt."
          },
          body: {
            en: "<p>A fixed interaction matrix governs who can hurt the beast:</p>" + tbl(["Source", "Effect on the wolf form"], [
              ["<strong>Hunter</strong>", "Always lethal, in every form and every silver mode."],
              ["<strong>Sheriff</strong>", "Kills the human form. Against the wolf form (silver mode <em>Wounds The Wolf</em>, default) the first shot is survivable once per game: forced reversion, 0.8x slow for 10 s, kill cooldown set to maximum, charge restarts. The next hit kills. Mode <em>Kills The Wolf</em> removes the exception, <em>No Silver Effect</em> disables it."],
              ["<strong>Traps</strong> (Trapper / UC Saboteur)", "Always wound, never kill, and do not consume the once-per-game toughness (a trap is iron, not silver). Each toggleable."],
              ["<strong>Deputy handcuffs</strong>", "Force the reversion regardless of the silver mode; they do not count as silver damage."]
            ]) + "<p class='note'>In Wounds mode the host decides on a Sheriff shot at the wolf. Every other game waits for that verdict and, as a fallback for a host whose game lost the check, kills the wolf itself after a few seconds of silence (10 s on the wolf's own game). A \"wound\" verdict that arrives later brings the wolf back on every game where he already died, the same way the Paramedic revives (role, body, task count, death records). A second shot does not move the deadline.</p>",
            de: "<p>Eine feste Interaktions-Matrix regelt, wer dem Biest etwas anhaben kann:</p>" + tbl(["Quelle", "Wirkung auf die Wolfsform"], [
              ["<strong>Hunter</strong>", "Immer tödlich, in jeder Form und jedem Silber-Modus."],
              ["<strong>Sheriff</strong>", "Tötet die Menschenform. Gegen die Wolfsform (Silber-Modus <em>Wounds The Wolf</em>, Default) ist der erste Schuss einmal pro Spiel überlebbar: Zwangs-Rückverwandlung, 0.8x Slow für 10 s, Kill-Cooldown auf Maximum, Ladung startet neu. Der nächste Treffer tötet. Modus <em>Kills The Wolf</em> entfernt die Ausnahme, <em>No Silver Effect</em> deaktiviert sie."],
              ["<strong>Fallen</strong> (Trapper / UC-Saboteur)", "Verwunden immer, töten nie und verbrauchen die Einmal-pro-Spiel-Zähigkeit nicht (eine Falle ist Eisen, kein Silber). Jeweils abschaltbar."],
              ["<strong>Deputy-Handschellen</strong>", "Erzwingen die Rückverwandlung unabhängig vom Silber-Modus; sie zählen nicht als Silberschaden."]
            ]) + "<p class='note'>Im Wounds-Modus entscheidet der Host über einen Sheriff-Schuss auf den Wolf. Jedes andere Spiel wartet auf dieses Urteil und tötet den Wolf als Rückfall für einen Host, dessen Spiel die Prüfung verloren hat, nach einigen Sekunden Stille selbst (10 s auf dem Spiel des Wolfs). Ein später eintreffendes \"Wound\"-Urteil holt den Wolf auf jedem Spiel zurück, auf dem er schon gestorben war, so wie der Paramedic wiederbelebt (Rolle, Leiche, Aufgabenzähler, Todesvermerke). Ein zweiter Schuss verschiebt die Frist nicht.</p>"
          }
        },
        {
          id: "werewolf-look",
          title: { en: "The look of the beast", de: "Der Look des Biests" },
          summary: {
            en: "A short camo-black beat, then a full-body werewolf costume at 1.5x player size with glowing eyes. With Nightfall installed, the transformation even switches the wolf into first person.",
            de: "Ein kurzer Kamo-schwarzer Beat, dann ein Ganzkörper-Werewolf-Kostüm bei 1.5x Spielergröße mit glühenden Augen. Mit installiertem Nightfall wechselt die Verwandlung den Wolf sogar in die Ich-Perspektive."
          },
          body: {
            en: "<p>The transformation plays a short camo-black beat (like TOR's Camouflager) and then dresses the wolf in the full-body <em>Werewolf</em> hat (visor, skin and pet hidden) at <strong>1.5x player size</strong>, with animated glowing eyes. While the Werewolf role is enabled, the Werewolf hat is locked in the wardrobe so nobody can impersonate the beast; a previously worn hat is restored afterwards. With the separate <a href='nightfall.html'>Nightfall</a> plugin installed, the transformation additionally switches the Werewolf into a real first-person view.</p>",
            de: "<p>Die Verwandlung spielt einen kurzen Kamo-schwarzen Beat (wie TORs Camouflager) und steckt den Wolf dann in den Ganzkörper-Hut <em>Werewolf</em> (Visor, Skin und Pet ausgeblendet) bei <strong>1.5x Spielergröße</strong>, mit animiert glühenden Augen. Solange die Werewolf-Rolle aktiviert ist, ist der Werewolf-Hut in der Garderobe gesperrt, damit niemand das Biest imitieren kann; ein zuvor getragener Hut wird danach wiederhergestellt. Mit dem separaten Plugin <a href='nightfall.html'>Nightfall</a> wechselt die Verwandlung den Werewolf zusätzlich in eine echte Ich-Perspektive.</p>"
          }
        },
        {
          id: "werewolf-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Spawn rate, charge and form timing, silver mode, flashlight radius and the trap/handcuff toggles.",
            de: "Spawnrate, Lade- und Form-Timing, Silber-Modus, Taschenlampen-Radius und die Fallen-/Handschellen-Toggles."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Werewolf", "Off", "Spawn chance of the role."],
              ["Werewolf Minimum Players To Spawn", "6", "The role is not assigned below this lobby size."],
              ["Wolf Kill Cooldown Reduction (%)", "30%", "Kill cooldown reduction in wolf form (0–75)."],
              ["Wolf Speed Multiplier (%)", "140%", "Movement speed in wolf form (100–200)."],
              ["Alpha Charge Time In Darkness (s)", "8", "Lights-out time needed for a full charge (3–30)."],
              ["Wolf Form Duration (s)", "12", "How long the wolf form and the darkness last (5–30)."],
              ["Silver Interaction", "Wounds The Wolf", "Wounds The Wolf / Kills The Wolf / No Silver Effect."],
              ["Howl On Transform", "On", "Audible howl when the wolf transforms."],
              ["Charge Reset On Lights Fix", "Off", "Whether a lights fix resets the charge instead of pausing it."],
              ["Only As Last Impostor", "On", "Transformation only as the last living Impostor."],
              ["Spy Counts As Impostor", "Off", "Whether a living Spy blocks the last-Impostor check."],
              ["Flashlight Radius For Everyone", "0.5x", "Vision radius during wolf darkness (Infinite, 2.0x–0.5x)."],
              ["Wolf Form Restrictions", "On", "Extra action locks during the wolf form."],
              ["Exhaustion Slow After Revert", "On", "Slow after reverting to human shape."],
              ["Trapper Trap Wounds The Wolf", "On", "Whether Trapper traps wound the wolf."],
              ["Saboteur Trap Wounds The Wolf", "On", "Whether UC Saboteur traps wound the wolf."],
              ["Deputy Handcuffs Force Revert", "On", "Whether handcuffs force the wolf back into human shape."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Werewolf", "Off", "Spawn-Chance der Rolle."],
              ["Werewolf Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Wolf Kill Cooldown Reduction (%)", "30%", "Kill-Cooldown-Reduktion in Wolfsform (0–75)."],
              ["Wolf Speed Multiplier (%)", "140%", "Bewegungstempo in Wolfsform (100–200)."],
              ["Alpha Charge Time In Darkness (s)", "8", "Benötigte Licht-aus-Zeit für volle Ladung (3–30)."],
              ["Wolf Form Duration (s)", "12", "Dauer der Wolfsform und der Dunkelheit (5–30)."],
              ["Silver Interaction", "Wounds The Wolf", "Wounds The Wolf / Kills The Wolf / No Silver Effect."],
              ["Howl On Transform", "On", "Hörbares Heulen bei der Verwandlung."],
              ["Charge Reset On Lights Fix", "Off", "Ob ein Licht-Fix die Ladung zurücksetzt statt pausiert."],
              ["Only As Last Impostor", "On", "Verwandlung nur als letzter lebender Impostor."],
              ["Spy Counts As Impostor", "Off", "Ob ein lebender Spy den Letzter-Impostor-Check blockiert."],
              ["Flashlight Radius For Everyone", "0.5x", "Sichtradius während der Wolfsdunkelheit (Infinite, 2.0x–0.5x)."],
              ["Wolf Form Restrictions", "On", "Zusätzliche Aktions-Sperren während der Wolfsform."],
              ["Exhaustion Slow After Revert", "On", "Slow nach der Rückverwandlung."],
              ["Trapper Trap Wounds The Wolf", "On", "Ob Trapper-Fallen den Wolf verwunden."],
              ["Saboteur Trap Wounds The Wolf", "On", "Ob UC-Saboteur-Fallen den Wolf verwunden."],
              ["Deputy Handcuffs Force Revert", "On", "Ob Handschellen den Wolf in die Menschenform zwingen."]
            ])
          }
        }
      ]
    },
    {
      id: "hunter",
      title: { en: "The Hunter (Crewmate)", de: "The Hunter (Crewmate)" },
      intro: {
        en: "Not a rolled role but an event inside a Werewolf round: once every non-Werewolf Impostor is dead, the living original Sheriff rises to become the Hunter, the one crewmate the beast should fear.",
        de: "Keine ausgeloste Rolle, sondern ein Ereignis in einer Werewolf-Runde: Sobald jeder Nicht-Werewolf-Impostor tot ist, steigt der lebende Original-Sheriff zum Hunter auf, dem einen Crewmate, den das Biest fürchten muss."
      },
      entries: [
        {
          id: "hunter-promotion",
          title: { en: "The promotion", de: "Die Beförderung" },
          summary: {
            en: "When all non-Werewolf Impostors are dead, the living original Sheriff becomes the Hunter, exactly once per round. A living Deputy can be promoted to Sheriff to fill the gap.",
            de: "Sind alle Nicht-Werewolf-Impostor tot, wird der lebende Original-Sheriff zum Hunter, genau einmal pro Runde. Ein lebender Deputy kann zum Sheriff nachrücken."
          },
          body: {
            en: "<p>The host checks the condition on every murder and exile plus a once-per-second poll (which also catches disconnects): as soon as every non-Werewolf Impostor is dead and the original Sheriff is still alive, the promotion fires, exactly once per round. By default only the <em>original</em> Sheriff qualifies, not a Deputy who inherited the badge. Optionally a living Deputy is promoted to the new Sheriff at the same moment, so the crew does not lose its lawman. The Hunter is deliberately <strong>not</strong> in the Role Draft: it is an event, not a starting role.</p>",
            de: "<p>Der Host prüft die Bedingung bei jedem Mord und Exile plus einem 1-Hz-Poll (der auch Disconnects abfängt): Sobald jeder Nicht-Werewolf-Impostor tot ist und der Original-Sheriff noch lebt, feuert die Beförderung, genau einmal pro Runde. Standardmäßig qualifiziert sich nur der <em>originale</em> Sheriff, kein Deputy, der den Stern geerbt hat. Optional wird im selben Moment ein lebender Deputy zum neuen Sheriff befördert, damit die Crew ihren Gesetzeshüter behält. Der Hunter ist bewusst <strong>nicht</strong> im Role Draft: Er ist ein Ereignis, keine Startrolle.</p>"
          }
        },
        {
          id: "hunter-abilities",
          title: { en: "Silver bullets & hunter's sight", de: "Silberkugeln & Hunter-Sicht" },
          summary: {
            en: "An own kill button that always kills the Werewolf (in any form) and other Impostors, optionally neutral killers too; a miss kills the Hunter. In wolf darkness the Hunter sees farther than everyone else.",
            de: "Ein eigener Kill-Button, der den Werewolf (in jeder Form) und andere Impostoren immer tötet, optional auch neutrale Killer; ein Fehlschuss tötet den Hunter. In der Wolfsdunkelheit sieht der Hunter weiter als alle anderen."
          },
          body: {
            en: "<p>The Hunter gets an own animated kill button on the Sheriff's cooldown. His shot <strong>always</strong> kills the Werewolf, in human or wolf form, regardless of the silver mode, and kills other Impostors like a Sheriff shot; optionally it also works on neutral killers. A wrong target kills the Hunter himself. During wolf darkness the Hunter is exempt from the fixed flashlight value and instead keeps a scaled crew radius (default 160%). His guessing behaviour is configurable: full guesser menu if he already was a Guesser, only the Werewolf, or no guessing. An optional public <em>Monster Hunter</em> hat makes him recognizable, which in turn removes him from everyone's guess menus (except knowledge shared by Lovers or the Jackal team).</p>",
            de: "<p>Der Hunter bekommt einen eigenen animierten Kill-Button mit dem Cooldown des Sheriffs. Sein Schuss tötet den Werewolf <strong>immer</strong>, in Menschen- wie Wolfsform, unabhängig vom Silber-Modus, und tötet andere Impostoren wie ein Sheriff-Schuss; optional wirkt er auch gegen neutrale Killer. Ein falsches Ziel tötet den Hunter selbst. Während der Wolfsdunkelheit ist der Hunter vom fixen Taschenlampen-Wert ausgenommen und behält stattdessen einen skalierten Crew-Radius (Default 160%). Sein Guess-Verhalten ist konfigurierbar: volles Guesser-Menü, falls er schon Guesser war, nur der Werewolf, oder gar kein Guessen. Ein optionaler öffentlicher <em>Monster-Hunter</em>-Hut macht ihn erkennbar, was ihn im Gegenzug aus den Guess-Menüs aller entfernt (außer bei geteiltem Wissen von Lovers oder Jackal-Team).</p>"
          }
        },
        {
          id: "hunter-options",
          title: { en: "Options (under the Werewolf)", de: "Optionen (unter dem Werewolf)" },
          summary: {
            en: "All Hunter options live under the Werewolf spawn rate, since the Hunter only exists in Werewolf rounds.",
            de: "Alle Hunter-Optionen hängen unter der Werewolf-Spawnrate, da es den Hunter nur in Werewolf-Runden gibt."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Hunter Enabled", "On", "Whether the promotion event exists at all."],
              ["Hunter Only From The Original Sheriff", "On", "Only the original Sheriff can rise, not a Deputy successor."],
              ["Hunter Flashlight Multiplier (%)", "160%", "Vision radius in wolf darkness relative to crew vision (100–250)."],
              ["Hunter Can Kill Neutral Killers", "On", "Whether the silver bullets also work on neutral killers."],
              ["Deputy Promotes To Sheriff When The Hunter Rises", "On", "A living Deputy fills the empty Sheriff seat."],
              ["Hunter Guessing", "Full Menu If Already Guesser", "Full Menu If Already Guesser / Only The Werewolf / No Hunter Guessing."],
              ["Hunter Wears The Monster Hunter Hat", "On", "Public hunter costume; removes him from guess menus of everyone who sees it."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Hunter Enabled", "On", "Ob es das Beförderungs-Ereignis überhaupt gibt."],
              ["Hunter Only From The Original Sheriff", "On", "Nur der Original-Sheriff kann aufsteigen, kein Deputy-Nachfolger."],
              ["Hunter Flashlight Multiplier (%)", "160%", "Sichtradius in der Wolfsdunkelheit relativ zur Crew-Sicht (100–250)."],
              ["Hunter Can Kill Neutral Killers", "On", "Ob die Silberkugeln auch gegen neutrale Killer wirken."],
              ["Deputy Promotes To Sheriff When The Hunter Rises", "On", "Ein lebender Deputy rückt auf den leeren Sheriff-Posten nach."],
              ["Hunter Guessing", "Full Menu If Already Guesser", "Full Menu If Already Guesser / Only The Werewolf / No Hunter Guessing."],
              ["Hunter Wears The Monster Hunter Hat", "On", "Öffentliches Hunter-Kostüm; entfernt ihn aus den Guess-Menüs aller, die es sehen."]
            ])
          }
        }
      ]
    },
    {
      id: "pelican",
      title: { en: "The Pelican (Neutral)", de: "The Pelican (Neutral)" },
      intro: {
        en: "A neutral killer that does not kill: it swallows. Victims vanish into the belly and can still come back, until the first meeting digests them. At two survivors the round turns into an open hunt with its own countdown.",
        de: "Ein neutraler Killer, der nicht tötet: Er verschluckt. Opfer verschwinden im Bauch und können noch zurückkommen, bis das erste Meeting sie verdaut. Bei zwei Überlebenden kippt die Runde in eine offene Jagd mit eigenem Countdown."
      },
      entries: [
        {
          id: "pelican-swallow",
          title: { en: "Swallowing instead of killing", de: "Verschlucken statt Töten" },
          summary: {
            en: "A swallowed player counts as dead, but the body is only hidden: no ghost info, no movement, camera locked on the Pelican. Vitals still shows them as alive.",
            de: "Ein Verschluckter zählt als tot, aber die Leiche ist nur versteckt: keine Geister-Infos, keine Bewegung, Kamera fest auf dem Pelican. Vitals zeigt ihn weiter als lebendig."
          },
          body: {
            en: "<p>The swallow runs through the full kill chain, so the victim technically dies, but the body is hidden instead of destroyed. Swallowed players cannot move, get no ghost information or roles, and their camera stays locked on the Pelican: they watch the belly that carries them around. The Vitals panel keeps showing them as alive, which quietly corrupts its information value in Pelican rounds.</p>",
            de: "<p>Der Schluck durchläuft die volle Kill-Kette, das Opfer stirbt also technisch, aber die Leiche wird versteckt statt zerstört. Verschluckte können sich nicht bewegen, bekommen keine Geister-Informationen oder Rollen, und ihre Kamera bleibt auf den Pelican gerichtet: Sie schauen dem Bauch zu, der sie herumträgt. Das Vitals-Panel zeigt sie weiterhin als lebendig, was dessen Informationswert in Pelican-Runden leise untergräbt.</p>"
          }
        },
        {
          id: "pelican-release",
          title: { en: "Digestion & release", de: "Verdauung & Befreiung" },
          summary: {
            en: "The first meeting digests everyone in the belly for good. But if the Pelican dies before a meeting, all swallowed players return alive in a ring around its corpse.",
            de: "Das erste Meeting verdaut alle im Bauch endgültig. Stirbt der Pelican aber vor einem Meeting, kehren alle Verschluckten lebendig im Ring um seine Leiche zurück."
          },
          body: {
            en: "<p>Swallowed players are in limbo until one of two things happens. If a meeting is called, the hidden bodies are destroyed and everyone in the belly is finally dead. If the Pelican dies first, and no meeting has passed since the swallow, every swallowed player comes back alive, placed in a ring around the Pelican's corpse. Killing the bird in time is therefore a real rescue mission.</p>",
            de: "<p>Verschluckte hängen in der Schwebe, bis eins von zwei Dingen passiert. Wird ein Meeting einberufen, werden die versteckten Leichen zerstört, und alle im Bauch sind endgültig tot. Stirbt der Pelican zuerst, und seit dem Schluck gab es kein Meeting, kehrt jeder Verschluckte lebendig zurück, platziert im Ring um die Leiche des Pelicans. Den Vogel rechtzeitig zu erlegen ist damit eine echte Rettungsmission.</p>"
          }
        },
        {
          id: "pelican-hunt",
          title: { en: "The hunt phase & winning", de: "Die Jagdphase & der Sieg" },
          summary: {
            en: "At two survivors including the Pelican, a public countdown starts: meetings, reports, the emergency button and venting are locked for everyone. Eat the last survivor before it ends, or lose.",
            de: "Bei zwei Überlebenden inklusive Pelican startet ein öffentlicher Countdown: Meetings, Reports, Notfallknopf und Venten sind für alle gesperrt. Friss den letzten Überlebenden, bevor er abläuft, oder verliere."
          },
          body: {
            en: "<p>As soon as exactly two players are left and one is the Pelican, the hunt phase begins with a public countdown (default 60 s). For <strong>all</strong> players, meetings, body reports, the emergency button and venting are locked; sabotage is locked too by default (toggleable), while ability buttons deliberately stay usable. If the Pelican swallows the last survivor, it wins alone (an own game-over reason). If the countdown runs out, the survivor wins with their own win condition and the Pelican loses. An endgame guard prevents the crew from winning via \"no killers left\" while the Pelican lives, and blocks other team wins during the two-player phase until the countdown resolves.</p>",
            de: "<p>Sobald genau zwei Spieler übrig sind und einer der Pelican ist, beginnt die Jagdphase mit einem öffentlichen Countdown (Default 60 s). Für <strong>alle</strong> Spieler sind Meetings, Leichen-Reports, der Notfallknopf und das Venten gesperrt; Sabotage standardmäßig ebenfalls (abschaltbar), während Fähigkeiten-Buttons bewusst nutzbar bleiben. Verschluckt der Pelican den letzten Überlebenden, gewinnt er allein (eigener Game-Over-Reason). Läuft der Countdown ab, gewinnt der Überlebende mit seiner eigenen Win-Condition, und der Pelican verliert. Ein Endspiel-Guard verhindert, dass die Crew per \"keine Killer mehr übrig\" gewinnt, solange der Pelican lebt, und blockt andere Team-Siege in der Zwei-Spieler-Phase, bis der Countdown entschieden ist.</p>"
          }
        },
        {
          id: "pelican-options",
          title: { en: "Options (Neutral tab)", de: "Optionen (Neutral-Tab)" },
          summary: {
            en: "Spawn rate, swallow cooldown, hunt countdown, tasks and the sabotage lock.",
            de: "Spawnrate, Schluck-Cooldown, Jagd-Countdown, Tasks und die Sabotage-Sperre."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Pelican", "Off", "Spawn chance of the role."],
              ["Pelican Minimum Players To Spawn", "6", "The role is not assigned below this lobby size."],
              ["Pelican Swallow Cooldown", "27.5 s", "Cooldown between swallows (10–60)."],
              ["Pelican Hunt Countdown (s)", "60", "Length of the final hunt phase (15–180)."],
              ["Pelican Has Tasks", "Off", "Whether the Pelican carries fake tasks."],
              ["Hunt Phase Also Blocks Sabotage", "On", "Whether sabotage is locked during the hunt."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Pelican", "Off", "Spawn-Chance der Rolle."],
              ["Pelican Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Pelican Swallow Cooldown", "27.5 s", "Cooldown zwischen Schlucken (10–60)."],
              ["Pelican Hunt Countdown (s)", "60", "Länge der finalen Jagdphase (15–180)."],
              ["Pelican Has Tasks", "Off", "Ob der Pelican Fake-Tasks trägt."],
              ["Hunt Phase Also Blocks Sabotage", "On", "Ob Sabotage während der Jagd gesperrt ist."]
            ])
          }
        }
      ]
    },
    {
      id: "auditor",
      title: { en: "The Auditor (Impostor)", de: "The Auditor (Impostor)" },
      intro: {
        en: "An Impostor who undoes progress: every task a living crewmate completes lands as a real, playable copy in the Auditor's own task list. Finishing that copy reverts the task at its original owner, for real, including the server-side task bar.",
        de: "Ein Impostor, der Fortschritt zurückdreht: Jede Task, die ein lebender Crewmate abschließt, landet als echte, spielbare Kopie in der eigenen Task-Liste des Auditors. Schließt er die Kopie ab, wird die Task beim ursprünglichen Besitzer real zurückgesetzt, inklusive server-seitigem Task-Balken."
      },
      entries: [
        {
          id: "auditor-steal",
          title: { en: "Stealing completed tasks", de: "Erledigte Tasks stehlen" },
          summary: {
            en: "Completed crew tasks queue up (default 3 at once) as playable tasks for the Auditor; each stolen copy has a limited lifetime that pauses in meetings and while he is working on it.",
            de: "Erledigte Crew-Tasks landen in einer Warteschlange (Default 3 gleichzeitig) als spielbare Tasks des Auditors; jede gestohlene Kopie hat eine begrenzte Lebensdauer, die in Meetings und beim aktiven Bearbeiten pausiert."
          },
          body: {
            en: "<p>Whenever a living crewmate completes a task that counts toward crew progress (never fake tasks), it is queued and appears as a genuine task in the Auditor's list. The queue holds a configured number of stolen tasks at once (default 3); when it is full, further completions simply pass by. Each entry expires after a configurable lifetime (default 90 s), paused during meetings and frozen while the Auditor is actively inside that task's minigame, so a task never expires mid-play. Entries also disappear when the original owner is recognised dead at the end of a meeting or when the Auditor dies. Normally consoles refuse Impostors entirely; for exactly the consoles of his stolen tasks the Auditor gets crew-style access so he can actually play them.</p>",
            de: "<p>Immer wenn ein lebender Crewmate eine Task abschließt, die zum Crew-Fortschritt zählt (nie Fake-Tasks), wird sie eingereiht und erscheint als echte Task in der Liste des Auditors. Die Warteschlange hält eine konfigurierte Zahl gestohlener Tasks gleichzeitig (Default 3); ist sie voll, laufen weitere Abschlüsse einfach vorbei. Jeder Eintrag verfällt nach einer konfigurierbaren Lebensdauer (Default 90 s), pausiert während Meetings und eingefroren, solange der Auditor aktiv im Minigame dieser Task steckt, damit eine Task nie mitten im Spielen abläuft. Einträge verschwinden auch, wenn der ursprüngliche Besitzer am Ende eines Meetings als tot erkannt wird oder der Auditor stirbt. Normalerweise verweigern Konsolen Impostoren komplett; genau für die Konsolen seiner gestohlenen Tasks bekommt der Auditor Crew-Zugriff, damit er sie wirklich spielen kann.</p>"
          }
        },
        {
          id: "auditor-revert",
          title: { en: "The revert is real", de: "Die Rücknahme ist echt" },
          summary: {
            en: "Completing a stolen task rebuilds the victim's task list server-side, so exactly that one task is open again and the crew task bar genuinely drops.",
            de: "Das Abschließen einer gestohlenen Task baut die Task-Liste des Opfers server-seitig neu auf, sodass genau diese eine Task wieder offen ist und der Crew-Task-Balken wirklich sinkt."
          },
          body: {
            en: "<p>When the Auditor finishes a stolen task, the host rebuilds the original owner's task list through the game's real task assignment (the only path the server also sees) and then has the victim's client automatically re-complete all its other finished tasks. Net effect: exactly the stolen task is open again, and the crew progress bar drops for real, so a crew task win moves genuinely out of reach. The victim is notified that a task was reset, never by whom; the timing is configurable (immediately, at the next meeting, or off). Optionally the Auditor sees who completed the stolen task, but that name is automatically suppressed whenever a Spy could be in the game: the Spy is the only player on the Auditor's Impostor list who completes real tasks and would be instantly exposed.</p>",
            de: "<p>Schließt der Auditor eine gestohlene Task ab, baut der Host die Task-Liste des ursprünglichen Besitzers über die echte Task-Zuweisung des Spiels neu auf (der einzige Weg, den auch der Server sieht) und lässt den Client des Opfers danach alle übrigen erledigten Tasks automatisch erneut abhaken. Nettoeffekt: Genau die gestohlene Task ist wieder offen, und der Crew-Fortschrittsbalken sinkt real, ein Crew-Task-Sieg rückt also wirklich in die Ferne. Das Opfer wird benachrichtigt, dass eine Task zurückgesetzt wurde, nie von wem; der Zeitpunkt ist konfigurierbar (sofort, beim nächsten Meeting, oder aus). Optional sieht der Auditor, wer die gestohlene Task erledigt hat, aber dieser Name wird automatisch unterdrückt, sobald ein Spy im Spiel sein könnte: Der Spy ist der einzige Spieler auf der Impostor-Liste des Auditors, der echte Tasks abschließt, und wäre sofort enttarnt.</p>"
          }
        },
        {
          id: "auditor-cooldown",
          title: { en: "Kill cooldown scales with audits", de: "Kill-Cooldown skaliert mit Rücknahmen" },
          summary: {
            en: "The Auditor starts slow (default 2.0x kill cooldown) and speeds up linearly with every successful revert, down to 0.5x at the configured target.",
            de: "Der Auditor startet langsam (Default 2.0x Kill-Cooldown) und wird mit jeder erfolgreichen Rücknahme linear schneller, bis 0.5x am konfigurierten Ziel."
          },
          body: {
            en: "<p>The Auditor's kill cooldown interpolates linearly between two multipliers based on his successful reverts this round: at zero reverts he kills at the slow end (default 2.0x), at the configured target count (default 8) he reaches the fast end (default 0.5x), after which it stays there. Paperwork first, murder later.</p>",
            de: "<p>Der Kill-Cooldown des Auditors interpoliert linear zwischen zwei Multiplikatoren, abhängig von seinen erfolgreichen Rücknahmen in dieser Runde: Bei null Rücknahmen tötet er am langsamen Ende (Default 2.0x), beim konfigurierten Zielwert (Default 8) erreicht er das schnelle Ende (Default 0.5x), danach bleibt es dort. Erst der Papierkram, dann der Mord.</p>"
          }
        },
        {
          id: "auditor-options",
          title: { en: "Options (Impostor tab)", de: "Optionen (Impostor-Tab)" },
          summary: {
            en: "Queue size, task lifetime, the cooldown curve and the information toggles.",
            de: "Queue-Größe, Task-Lebensdauer, die Cooldown-Kurve und die Informations-Toggles."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Auditor", "Off", "Spawn chance of the role."],
              ["Auditor Minimum Players To Spawn", "6", "The role is not assigned below this lobby size."],
              ["Stolen Tasks Kept At Once", "3", "Queue size for stolen tasks (1–8)."],
              ["Stolen Task Lifetime", "90 s", "How long a stolen task stays playable (30–300)."],
              ["Kill Cooldown Multiplier At 0 Reverts", "2.0x", "Cooldown at the start of the round (0.5–3.0)."],
              ["Kill Cooldown Multiplier At Full Reverts", "0.5x", "Cooldown once the target count is reached (0.25–2.0)."],
              ["Reverts For Full Effect", "8", "Successful reverts needed for the full bonus (1–20)."],
              ["Auditor Sees Who Completed The Task", "On", "Shows the completer's name (auto-suppressed while a Spy could exist)."],
              ["Auditor Cannot Guess The Snitch", "On", "Removes the Snitch from the Auditor's guess menu."],
              ["Victim Notification", "Immediately", "Immediately / At The Next Meeting / Off."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Auditor", "Off", "Spawn-Chance der Rolle."],
              ["Auditor Minimum Players To Spawn", "6", "Die Rolle wird unter dieser Lobby-Größe nicht vergeben."],
              ["Stolen Tasks Kept At Once", "3", "Queue-Größe für gestohlene Tasks (1–8)."],
              ["Stolen Task Lifetime", "90 s", "Wie lange eine gestohlene Task spielbar bleibt (30–300)."],
              ["Kill Cooldown Multiplier At 0 Reverts", "2.0x", "Cooldown zu Rundenbeginn (0.5–3.0)."],
              ["Kill Cooldown Multiplier At Full Reverts", "0.5x", "Cooldown ab Erreichen des Zielwerts (0.25–2.0)."],
              ["Reverts For Full Effect", "8", "Nötige erfolgreiche Rücknahmen für den vollen Bonus (1–20)."],
              ["Auditor Sees Who Completed The Task", "On", "Zeigt den Namen des Erledigers (automatisch unterdrückt, solange ein Spy existieren könnte)."],
              ["Auditor Cannot Guess The Snitch", "On", "Entfernt den Snitch aus dem Guess-Menü des Auditors."],
              ["Victim Notification", "Immediately", "Immediately / At The Next Meeting / Off."]
            ])
          }
        }
      ]
    },
    {
      id: "gambler",
      title: { en: "The Gambler (Modifier)", de: "The Gambler (Modifier)" },
      intro: {
        en: "A crew modifier that bets on the round itself: place wagers on kills, votes, tasks and deaths during the round, and collect (or pay) when the meeting settles them.",
        de: "Ein Crew-Modifier, der auf die Runde selbst wettet: Schließe während der Runde Wetten auf Kills, Votes, Tasks und Tode ab, und kassiere (oder zahle), wenn das Meeting sie auflöst."
      },
      entries: [
        {
          id: "gambler-bets",
          title: { en: "Placing bets", de: "Wetten platzieren" },
          summary: {
            en: "A HUD button opens a picker with 14 bet kinds in 6 tiers, some requiring a target player. Bets can only be placed outside meetings, limited by a cooldown and an open-bet cap.",
            de: "Ein HUD-Button öffnet einen Picker mit 14 Wettarten in 6 Tiers, manche mit Zielspieler. Wetten gehen nur außerhalb von Meetings, begrenzt durch Cooldown und ein Limit offener Wetten."
          },
          body: {
            en: "<p>The Gambler is assigned as a modifier on top of a regular crew role. A HUD button (default key F) opens a two-step picker: one of 14 bet kinds across 6 tiers (someone gets voted out, a kill happens within a time window, a tie vote, a chosen player dies next, a chosen player finishes N tasks, and more), then a target player where the bet needs one (never yourself). Placing bets requires being alive and outside a meeting, an elapsed cooldown (default 45 s) and a free slot under the open-bet cap (default 2). If the Gambler dies, all still-open bets are void.</p>",
            de: "<p>Der Gambler wird als Modifier auf eine reguläre Crew-Rolle aufgesetzt. Ein HUD-Button (Standard-Taste F) öffnet einen zweistufigen Picker: eine von 14 Wettarten in 6 Tiers (jemand wird rausgevotet, ein Kill passiert in einem Zeitfenster, ein Tie-Vote, ein gewählter Spieler stirbt als nächster, ein gewählter Spieler schafft N Tasks, und mehr), dann ein Zielspieler, wo die Wette einen braucht (nie man selbst). Wetten platzieren erfordert Leben, kein laufendes Meeting, abgelaufenen Cooldown (Default 45 s) und einen freien Slot unter dem Limit offener Wetten (Default 2). Stirbt der Gambler, verfallen alle noch offenen Wetten.</p>"
          }
        },
        {
          id: "gambler-settle",
          title: { en: "Meetings settle the bets", de: "Meetings lösen die Wetten auf" },
          summary: {
            en: "Bets never resolve mid-round: round facts settle at meeting start, voting facts after the vote. The Gambler's own vote is excluded from vote-count bets, and some bets can end in a push.",
            de: "Wetten lösen sich nie mitten in der Runde auf: Rundenfakten beim Meeting-Start, Abstimmungsfakten nach dem Vote. Die eigene Stimme des Gamblers zählt bei Stimmenzahl-Wetten nicht, und manche Wetten enden als Push."
          },
          body: {
            en: "<p>Deliberately, nothing settles during the round: a result popping up mid-round would be private insider knowledge, while a settlement in the meeting becomes table talk. Round facts (kills, deaths, tasks, sabotage) are evaluated when the meeting starts, voting facts (who got ejected, tie, vote counts) when voting completes. Bets that count votes exclude the Gambler's own vote so he cannot push his own bet through; bets on the plain voting result count the real outcome including his vote. Some bets can end in a push (no win, no loss), for example a kill-window bet interrupted by a meeting mid-window.</p>",
            de: "<p>Bewusst löst sich nichts während der Runde auf: Ein Ergebnis mitten in der Runde wäre privates Insiderwissen, eine Auflösung im Meeting wird dagegen Gesprächsstoff. Rundenfakten (Kills, Tode, Tasks, Sabotage) werden beim Meeting-Start ausgewertet, Abstimmungsfakten (wer rausflog, Tie, Stimmenzahlen) nach dem Vote. Wetten, die Stimmen zählen, schließen die eigene Stimme des Gamblers aus, damit er seine Wette nicht selbst durchdrückt; Wetten auf das reine Abstimmungsergebnis zählen das echte Ergebnis inklusive seiner Stimme. Manche Wetten können als Push enden (kein Gewinn, kein Verlust), etwa eine Kill-Fenster-Wette, die ein Meeting mitten im Fenster unterbricht.</p>"
          }
        },
        {
          id: "gambler-stakes",
          title: { en: "Winnings & losses", de: "Gewinne & Verluste" },
          summary: {
            en: "Stakes scale with the bet tier: speed changes, a task credited or reverted, up to a kill-cooldown change for all Impostors, who are only ever told that \"a Gambler\" did it.",
            de: "Der Einsatz skaliert mit dem Tier: Tempo-Änderungen, eine gutgeschriebene oder zurückgenommene Task, bis hin zur Kill-Cooldown-Änderung aller Impostoren, die höchstens erfahren, dass \"ein Gambler\" es war."
          },
          body: {
            en: "<p>What a bet is worth depends on its tier:</p>" + tbl(["Tier", "Win", "Loss"], [
              ["1–2", "Temporary speed boost for the Gambler (default +15% for 30 s).", "Temporary slow of the same size."],
              ["3–4", "One of his tasks is credited as completed.", "One of his completed tasks is reverted server-side (same technique as the Auditor). Without a matching task, the speed effect applies instead."],
              ["5", "The kill cooldown of <strong>all Impostors</strong> gets longer (default 5 s) until the next meeting.", "It gets shorter by the same amount: a lost bet arms the enemy."],
              ["6 (death bet)", "Both: 2 tasks plus the cooldown change.", "Both, in the Impostors' favour."]
            ]) + "<p class='note'>Optionally the Impostors are told in chat that a Gambler changed their cooldown, but never who it is.</p>",
            de: "<p>Was eine Wette wert ist, hängt vom Tier ab:</p>" + tbl(["Tier", "Gewinn", "Verlust"], [
              ["1–2", "Temporärer Speed-Boost für den Gambler (Default +15% für 30 s).", "Temporärer Slow in gleicher Höhe."],
              ["3–4", "Eine seiner Tasks wird als erledigt gutgeschrieben.", "Eine seiner erledigten Tasks wird server-seitig zurückgenommen (gleiche Technik wie beim Auditor). Ohne passende Task greift ersatzweise der Speed-Effekt."],
              ["5", "Der Kill-Cooldown <strong>aller Impostoren</strong> wird länger (Default 5 s), bis zum nächsten Meeting.", "Er wird um denselben Wert kürzer: Eine verlorene Wette rüstet den Feind."],
              ["6 (Todes-Wette)", "Beides: 2 Tasks plus die Cooldown-Änderung.", "Beides, zugunsten der Impostoren."]
            ]) + "<p class='note'>Optional erfahren die Impostoren im Chat, dass ein Gambler ihren Cooldown verändert hat, aber nie, wer es ist.</p>"
          }
        },
        {
          id: "gambler-options",
          title: { en: "Options (Modifier tab)", de: "Optionen (Modifier-Tab)" },
          summary: {
            en: "Spawn rate, cooldown, open-bet cap, bet thresholds and the effect sizes.",
            de: "Spawnrate, Cooldown, Limit offener Wetten, Wett-Schwellen und die Effektgrößen."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Gambler", "Off", "Spawn chance of the modifier."],
              ["Gambler Minimum Players To Spawn", "6", "Not assigned below this lobby size."],
              ["Gambler Bet Cooldown", "45 s", "Cooldown between placed bets (10–180)."],
              ["Gambler Open Bets At Once", "2", "Maximum simultaneous open bets (1–5)."],
              ["Gambler Kill Bet Window", "30 s", "Time window for kill-window bets (10–120)."],
              ["Gambler Task Bet Threshold", "4", "Task count for task bets (2–10)."],
              ["Gambler Vote Bet Threshold", "3", "Vote count for vote bets (2–8)."],
              ["Gambler Speed Change", "15%", "Size of the speed win/loss effect (5–50)."],
              ["Gambler Speed Effect Duration", "30 s", "How long the speed effect lasts (10–120)."],
              ["Gambler Kill Cooldown Change", "5 s", "Size of the Impostor cooldown change (1–20)."],
              ["Impostors Are Told About Cooldown Changes", "On", "Anonymous chat notice to the Impostors."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Gambler", "Off", "Spawn-Chance des Modifiers."],
              ["Gambler Minimum Players To Spawn", "6", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Gambler Bet Cooldown", "45 s", "Cooldown zwischen platzierten Wetten (10–180)."],
              ["Gambler Open Bets At Once", "2", "Maximal gleichzeitig offene Wetten (1–5)."],
              ["Gambler Kill Bet Window", "30 s", "Zeitfenster für Kill-Fenster-Wetten (10–120)."],
              ["Gambler Task Bet Threshold", "4", "Task-Anzahl für Task-Wetten (2–10)."],
              ["Gambler Vote Bet Threshold", "3", "Stimmenzahl für Vote-Wetten (2–8)."],
              ["Gambler Speed Change", "15%", "Größe des Speed-Gewinn/Verlust-Effekts (5–50)."],
              ["Gambler Speed Effect Duration", "30 s", "Dauer des Speed-Effekts (10–120)."],
              ["Gambler Kill Cooldown Change", "5 s", "Größe der Impostor-Cooldown-Änderung (1–20)."],
              ["Impostors Are Told About Cooldown Changes", "On", "Anonymer Chat-Hinweis an die Impostoren."]
            ])
          }
        }
      ]
    },
    {
      id: "stalker",
      title: { en: "The Stalker (Neutral)", de: "The Stalker (Neutral)" },
      intro: {
        en: "A neutral with one target. Watch them from a narrow torch cone without anyone being able to see you; once the clock is full, strike. Any death of the target after that wins the game for the Stalker alone.",
        de: "Ein Neutraler mit einem Ziel. Beobachte es aus einem schmalen Lichtkegel, ohne dass dich jemand sehen könnte; ist die Uhr voll, schlag zu. Jeder Tod des Ziels danach gewinnt das Spiel für den Stalker allein."
      },
      entries: [
        {
          id: "stalker-cone",
          title: { en: "The cone & the clock", de: "Der Kegel & die Uhr" },
          summary: {
            en: "Normal crew vision plus a narrow torch cone that reaches 1.5–2× crew vision. The clock runs only while the target is inside the cone and nobody alive could see the Stalker with standard crew vision.",
            de: "Normale Crew-Sicht plus ein schmaler Lichtkegel mit 1,5- bis 2-facher Crew-Reichweite. Die Uhr läuft nur, solange das Ziel im Kegel steht und niemand Lebendes den Stalker mit Standard-Crew-Sicht sehen könnte."
          },
          body: {
            en: "<p>The Stalker keeps his normal vision and carries a second light: a narrow flashlight cone aimed with the mouse (or stick), reaching a configurable multiple of crew vision. His target has to stand inside that cone with a clear line of sight. At the same time the stalking clock only advances while <strong>nobody</strong> alive, the target included, could see him: every living player is checked against the standard crew light radius plus a wall raycast. Impostors usually see further, but the rule deliberately uses the crew radius so the Stalker can reason about it, and sabotaged lights shrink that radius for everyone: a blackout is his best friend. The sweet spot is the ring between crew vision and cone reach, in line of sight.</p><p>The button label tells him what the clock is doing: <em>STALK</em> (idle), <em>WATCHING</em> (the target is in the cone and the clock runs), <em>SEEN</em> (someone could see him, the clock stands).</p>",
            de: "<p>Der Stalker behält seine normale Sicht und trägt ein zweites Licht: einen schmalen Taschenlampen-Kegel, der mit der Maus (oder dem Stick) gerichtet wird und ein einstellbares Vielfaches der Crew-Sicht erreicht. Sein Ziel muss in diesem Kegel stehen, mit freier Sichtlinie. Gleichzeitig läuft die Stalk-Uhr nur, solange <strong>niemand</strong> Lebendes, das Ziel eingeschlossen, ihn sehen könnte: Jeder lebende Spieler wird gegen den Standard-Crew-Lichtradius plus einen Wand-Raycast geprüft. Impostoren sehen meist weiter, die Regel nutzt aber bewusst den Crew-Radius, damit der Stalker damit planen kann, und sabotierte Lichter verkleinern diesen Radius für alle: Ein Blackout ist sein bester Freund. Die Komfortzone ist der Ring zwischen Crew-Sicht und Kegel-Reichweite, in Sichtlinie.</p><p>Die Button-Beschriftung verrät ihm, was die Uhr tut: <em>STALKEN</em> (Leerlauf), <em>IM BLICK</em> (Ziel im Kegel, die Uhr läuft), <em>GESEHEN</em> (jemand könnte ihn sehen, die Uhr steht).</p>"
          }
        },
        {
          id: "stalker-meter",
          title: { en: "The stalk meter", de: "Das Stalk-Meter" },
          summary: {
            en: "Every 15 seconds the target sees how much stalking time is left. An option shows it never, only from 50%, or always.",
            de: "Alle 15 Sekunden sieht das Ziel, wie viel Stalk-Zeit noch fehlt. Eine Option zeigt es nie, erst ab 50% oder immer."
          },
          body: {
            en: "<p>The Stalker's client broadcasts the remaining time every 15 seconds; only the target displays it, as a line at the bottom of the screen. Because the meter only moves while the Stalker is close and unseen, a drop since the last tick is itself a clue (\"who was near me just now?\"), which is exactly the counterplay the role is built around. The option <em>Target Sees The Stalk Meter</em> decides whether the target learns about the stalking at all, only once half the time is done, or from the first tick. When the clock is full the meter changes to a warning that the stalker is ready to strike.</p>",
            de: "<p>Der Client des Stalkers sendet alle 15 Sekunden die Restzeit; nur das Ziel zeigt sie an, als Zeile am unteren Bildschirmrand. Weil das Meter nur sinkt, solange der Stalker nah und ungesehen ist, ist ein Rückgang seit dem letzten Tick selbst ein Hinweis (\"wer war gerade in meiner Nähe?\"), und genau darauf ist das Counterplay der Rolle gebaut. Die Option <em>Target Sees The Stalk Meter</em> entscheidet, ob das Ziel überhaupt vom Stalken erfährt, erst ab der Hälfte der Zeit oder ab dem ersten Tick. Ist die Uhr voll, wechselt das Meter zur Warnung, dass der Stalker bereit zum Zuschlagen ist.</p>"
          }
        },
        {
          id: "stalker-strike",
          title: { en: "Strike, win & fallback", de: "Zuschlagen, Sieg & Fallback" },
          summary: {
            en: "At 100% the Stalker gets a kill button for his target (own cooldown). Any death of the target afterwards, by his strike, an ejection or a guess, ends the game with a Stalker win. If the target dies before 100%, he becomes the Pursuer (or gets a new target, option).",
            de: "Bei 100% bekommt der Stalker einen Kill-Button für sein Ziel (eigener Cooldown). Jeder Tod des Ziels danach, durch seinen Schlag, einen Rauswurf oder einen Guess, beendet das Spiel mit einem Stalker-Sieg. Stirbt das Ziel vor 100%, wird er zum Pursuer (oder bekommt ein neues Ziel, Option)."
          },
          body: {
            en: "<p>The strike goes through TOR's regular kill funnel, so every shield (Medic, Time Master, Armored, …) applies exactly as for a Sheriff shot. The button only ever targets the one legal victim; the cone light goes out once the clock is full. The win is checked by the host: the moment the target is dead after 100%, while the Stalker himself is still alive, the game ends with an own game-over reason and the Stalker as sole winner. A target who dies too early ends the stalking: by default the Stalker is promoted to TOR's Pursuer (the Lawyer's fallback path), optionally he is handed a fresh target and keeps his progress. A target who merely disconnects is replaced either way.</p>",
            de: "<p>Der Schlag läuft durch TORs regulären Kill-Trichter, jedes Schild (Medic, Time Master, Armored, …) greift also genau wie bei einem Sheriff-Schuss. Der Button zielt immer nur auf das eine erlaubte Opfer; der Kegel erlischt, sobald die Uhr voll ist. Den Sieg prüft der Host: Sobald das Ziel nach 100% tot ist und der Stalker selbst noch lebt, endet das Spiel mit eigenem Game-Over-Reason und dem Stalker als Alleinsieger. Stirbt das Ziel zu früh, ist das Stalken vorbei: Standardmäßig wird der Stalker zu TORs Pursuer befördert (der Fallback-Pfad des Lawyers), optional bekommt er ein frisches Ziel und behält seinen Fortschritt. Ein Ziel, das nur die Verbindung verliert, wird in jedem Fall ersetzt.</p>"
          }
        },
        {
          id: "stalker-options",
          title: { en: "Options (Neutral tab)", de: "Optionen (Neutral-Tab)" },
          summary: {
            en: "Spawn rate, stalking time, cone reach and width, meter visibility, strike cooldown, early-death fallback, tasks and vents.",
            de: "Spawnrate, Stalk-Zeit, Kegel-Reichweite und -Breite, Meter-Sichtbarkeit, Schlag-Cooldown, Fallback bei frühem Tod, Tasks und Vents."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Stalker", "Off", "Spawn chance of the role."],
              ["Stalker Minimum Players To Spawn", "7", "The role is not assigned below this lobby size."],
              ["Stalking Time Needed", "90 s", "Unseen watching time until the strike is unlocked (30–300)."],
              ["Stalk Cone Reach (x Crew Vision)", "1.75", "Cone length as a multiple of crew vision (1.5–2.0)."],
              ["Stalk Cone Width", "0.2", "Vanilla flashlight width (0.1–0.5); the clock treats it as the fraction of a full circle."],
              ["Target Sees The Stalk Meter", "Always", "Always / From 50% / Never."],
              ["Strike Cooldown", "10 s", "Cooldown of the kill button after 100% (5–60)."],
              ["If The Target Dies Before 100%", "Stalker Becomes Pursuer", "Or: New Target, Progress Kept. If TOR's Pursuer slot is already taken (a promoted Lawyer), the Stalker gets a new target instead, or the role ends."],
              ["Stalker Has Tasks", "Off", "Whether his tasks count for the crew."],
              ["Stalker Can Use Vents", "Off", "Vent access."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Stalker", "Off", "Spawn-Chance der Rolle."],
              ["Stalker Minimum Players To Spawn", "7", "Unter dieser Lobby-Größe wird die Rolle nicht vergeben."],
              ["Stalking Time Needed", "90 s", "Ungesehene Beobachtungszeit bis zum freigeschalteten Schlag (30–300)."],
              ["Stalk Cone Reach (x Crew Vision)", "1,75", "Kegellänge als Vielfaches der Crew-Sicht (1,5–2,0)."],
              ["Stalk Cone Width", "0,2", "Vanilla-Taschenlampenbreite (0,1–0,5); die Uhr wertet sie als Anteil eines Vollkreises."],
              ["Target Sees The Stalk Meter", "Always", "Always / From 50% / Never."],
              ["Strike Cooldown", "10 s", "Cooldown des Kill-Buttons nach 100% (5–60)."],
              ["If The Target Dies Before 100%", "Stalker Becomes Pursuer", "Oder: New Target, Progress Kept. Ist TORs Pursuer-Platz schon belegt (beförderter Lawyer), bekommt der Stalker stattdessen ein neues Ziel oder die Rolle endet."],
              ["Stalker Has Tasks", "Off", "Ob seine Tasks für die Crew zählen."],
              ["Stalker Can Use Vents", "Off", "Vent-Zugang."]
            ])
          }
        }
      ]
    },
    {
      id: "void",
      title: { en: "The Void (Modifier)", de: "The Void (Modifier)" },
      intro: {
        en: "A crew modifier the vote cannot reach, once: the first ejection that would hit the Void simply does not happen. In return, his own vote never counts.",
        de: "Ein Crew-Modifier, den die Abstimmung nicht erreicht, einmal: Der erste Rauswurf, der den Void treffen würde, findet schlicht nicht statt. Dafür zählt seine eigene Stimme nie."
      },
      entries: [
        {
          id: "void-immunity",
          title: { en: "One ejection passes through", de: "Ein Rauswurf geht durch ihn hindurch" },
          summary: {
            en: "Everyone votes normally and the tally is shown. If the Void would be ejected, the host swaps the verdict for \"nobody\": no death, no lover cascade, no Jester or Lawyer bookkeeping. The immunity is spent afterwards.",
            de: "Alle voten normal, das Ergebnis wird gezeigt. Würde der Void rausfliegen, tauscht der Host das Urteil gegen \"niemand\": kein Tod, keine Lover-Kaskade, keine Jester- oder Lawyer-Buchführung. Danach ist die Immunität verbraucht."
          },
          body: {
            en: "<p>The cut is made at the host's vote result: TOR's vote counting decides who is exiled, and right before that verdict leaves the host it is rewritten to a skip when the Void is the one. Nothing in TOR ever believes the Void died, so no secondary effect fires. It works exactly once per game; after that the Void is a normal, votable crewmate. The Void is crew-only, so an exposed Void is confirmed crew: that is the design's intent, the immunity is his one shield and it is public the moment it is used.</p><p>The Void is an <strong>after-death modifier</strong>, the same family as TOR's VIP, Bait and Bloody: while \"VIP, Bait & Bloody Are Hidden\" is on, the tag is hidden from everyone, its carrier included, until they die or the game ends. A player usually learns they were the Void the moment the vote fails to eject them. Its spawn option sits under its own \"After Death Modifier\" heading in the Modifier tab.</p>",
            de: "<p>Der Schnitt sitzt beim Abstimmungsergebnis des Hosts: TORs Stimmenzählung bestimmt, wer rausfliegt, und unmittelbar bevor dieses Urteil den Host verlässt, wird es zu einem Skip umgeschrieben, wenn es den Void trifft. Nichts in TOR glaubt je, der Void sei gestorben, also feuert kein Folgeeffekt. Es wirkt genau einmal pro Spiel; danach ist der Void ein normaler, rauswählbarer Crewmate. Der Void ist Crew-only, ein enttarnter Void ist also bestätigte Crew: Das ist so gewollt, die Immunität ist sein einziger Schild, und sie ist öffentlich, sobald sie benutzt wurde.</p><p>Der Void ist ein <strong>After-Death-Modifier</strong>, dieselbe Familie wie TORs VIP, Bait und Bloody: Solange \"VIP, Bait & Bloody Are Hidden\" an ist, bleibt der Tag vor allen verborgen, auch vor dem Träger selbst, bis er stirbt oder das Spiel endet. Meist erfährt ein Spieler erst in dem Moment, dass er der Void war, in dem die Abstimmung ihn nicht rauswirft. Seine Spawn-Option steht im Modifier-Tab unter einer eigenen Überschrift \"After Death Modifier\".</p>"
          }
        },
        {
          id: "void-animation",
          title: { en: "The exile scene", de: "Die Rauswurf-Szene" },
          summary: {
            en: "Since 1.2.6.1 a full scene: the Void drifts into a violet nothing, the ballots fly through them into a rift that swallows them, and the Void drifts back. With the scene off, the skip screen shows the glitching line \"The vote vanished into the void.\"",
            de: "Seit 1.2.6.1 eine ganze Szene: Der Void treibt in ein violettes Nichts, die Stimmzettel fliegen durch ihn hindurch in einen Riss, der sie verschluckt, und der Void treibt zurück. Ist die Szene aus, zeigt der Skip-Bildschirm die glitchende Zeile \"Die Stimme verschwand im Nichts.\"",
          },
          body: {
            en: "<p>The scene: the Void drifts into a violet nothing, a rift opens behind them, the ballots fly at them and straight through them (the Void glitches, half transparent, with interference stripes) into the rift, which swallows them and collapses. The Void stays, looks around and drifts back. The option <strong>Void Exile Scene</strong> chooses All Maps (default), Atlas Maps Only or Off. It uses the same scene engine as Unknown's Atlas, and Atlas keeps its own skip scene out of that ejection.</p><p>With the scene off: purely cosmetic and driven on every client from a host message that arrives right before the vote result. No figure flies by: the vanilla \"No one was ejected\" typewriter line is kept and only re-textured in the void's colours, styled after Tower Defense Simulator's void theme. Two tinted copies of the text ride slightly offset behind it like chromatic aberration; every few hundred milliseconds a short burst shoves them apart, flickers the colour towards magenta and replaces a couple of the ghost characters with ASCII noise. The meeting then ends like a skipped vote.</p>",
            de: "<p>Die Szene: Der Void treibt in ein violettes Nichts, hinter ihm öffnet sich ein Riss, die Stimmzettel fliegen auf ihn zu und glatt durch ihn hindurch (der Void glitcht, halb durchsichtig, mit Störstreifen) in den Riss, der sie verschluckt und in sich zusammenfällt. Der Void bleibt, schaut sich um und treibt zurück. Die Option <strong>Void Exile Scene</strong> wählt All Maps (Standard), Atlas Maps Only oder Off. Sie nutzt dieselbe Szenen-Engine wie Unknown's Atlas, und Atlas hält seine eigene Skip-Szene aus diesem Rauswurf heraus.</p><p>Mit ausgeschalteter Szene: rein kosmetisch und auf jedem Client durch eine Host-Nachricht ausgelöst, die direkt vor dem Abstimmungsergebnis eintrifft. Es fliegt keine Figur vorbei: Die Vanilla-Schreibmaschinenzeile \"Niemand wurde rausgeworfen\" bleibt und wird nur in den Farben des Nichts eingefärbt, angelehnt an das Void-Thema von Tower Defense Simulator. Zwei getönte Kopien des Textes liegen leicht versetzt dahinter wie eine Farbverschiebung; alle paar hundert Millisekunden schiebt ein kurzer Ruck sie auseinander, lässt die Farbe Richtung Magenta flackern und ersetzt ein paar Zeichen der Geisterkopien durch ASCII-Rauschen. Das Meeting endet danach wie ein Skip.</p>"
          }
        },
        {
          id: "void-options",
          title: { en: "Options (Modifier tab)", de: "Optionen (Modifier-Tab)" },
          summary: {
            en: "Spawn rate, minimum players and whether his own vote counts.",
            de: "Spawnrate, Mindestspieler und ob seine eigene Stimme zählt."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Void", "Off", "Spawn chance of the modifier (crew only)."],
              ["Void Minimum Players To Spawn", "5", "Not assigned below this lobby size."],
              ["Void's Own Vote Counts", "Off", "Off: his vote is accepted but weighs nothing (the icon still shows where it landed)."],
              ["Void Exile Scene", "All Maps", "All Maps, Atlas Maps Only or Off (plain skip screen with the glitch line)."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Void", "Off", "Spawn-Chance des Modifiers (nur Crew)."],
              ["Void Minimum Players To Spawn", "5", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Void's Own Vote Counts", "Off", "Off: Seine Stimme wird angenommen, wiegt aber nichts (das Icon zeigt weiter, wo sie landete)."],
              ["Void Exile Scene", "All Maps", "All Maps, Atlas Maps Only oder Off (normaler Skip-Bildschirm mit Glitch-Zeile)."]
            ])
          }
        }
      ]
    },
    {
      id: "king",
      title: { en: "The King (Crewmate)", de: "The King (Crewmate)" },
      intro: {
        en: "A crewmate with no tasks and no powers, but a court: the King knows his advisor's role from the start, and while TOR's VIP modifier is enabled, the crown is the VIP.",
        de: "Ein Crewmate ohne Tasks und ohne Fähigkeiten, aber mit Hofstaat: Der King kennt von Anfang an die Rolle seines Ratgebers, und solange TORs VIP-Modifier aktiv ist, trägt die Krone den VIP."
      },
      entries: [
        {
          id: "king-advisor",
          title: { en: "The advisor", de: "Der Ratgeber" },
          summary: {
            en: "The host appoints one other crewmate. The King sees that player's starting role under their name for the whole game, in the world and in meetings. The advisor is never told; later role changes are not tracked.",
            de: "Der Host ernennt einen anderen Crewmate. Der King sieht dessen Startrolle das ganze Spiel unter dem Namen, in der Welt und in Meetings. Der Ratgeber erfährt nichts; spätere Rollenwechsel werden nicht verfolgt."
          },
          body: {
            en: "<p>The advisor is preferably a crew player (no Impostor, no neutral). The King's client captures the role text once, shortly after the roles are final (after the draft and the random promotions), and keeps showing exactly that: a Sidekick recruitment, a shift or an erase later on is deliberately invisible to him. A King who dies loses the line to TOR's regular ghost information.</p>",
            de: "<p>Der Ratgeber ist bevorzugt ein Crew-Spieler (kein Impostor, kein Neutraler). Der Client des Kings erfasst den Rollentext einmal, kurz nachdem die Rollen final sind (nach Draft und Zufallsbeförderungen), und zeigt genau das weiter: Eine spätere Sidekick-Rekrutierung, ein Shift oder ein Erase bleiben ihm bewusst verborgen. Stirbt der King, geht die Zeile in TORs reguläre Geister-Information über.</p>"
          }
        },
        {
          id: "king-vip",
          title: { en: "The crown is the VIP", de: "Die Krone trägt den VIP" },
          summary: {
            en: "Option (on by default): the King is always a VIP, on top of the VIPs TOR rolls. His murder notifies everyone with a royal flash and a line of text. While the option is on, TOR's VIP rate cannot be parked at 0.",
            de: "Option (standardmäßig an): Der King ist immer ein VIP, zusätzlich zu den VIPs, die TOR auslost. Sein Mord benachrichtigt alle mit einem königlichen Flash und einer Textzeile. Solange die Option an ist, lässt sich TORs VIP-Rate nicht auf 0 stellen."
          },
          body: {
            en: "<p>TOR's own VIPs keep their tag (rate and quantity decide how many there are); the King simply is one more. He is not put into TOR's VIP list (that would fire TOR's yellow blink on top): the VIP tag is appended to his role info, and the flash is the mod's own, gold by default or the killer's team colour when TOR's \"Show Team Color\" is on, with the message \"The King has fallen!\". A forced VIP with the modifier switched off would contradict itself, so while the option is on and the King can spawn, the host's VIP rate is held at 10–100 %. The King carries no tasks: they are removed server-side at the assignment, so the crew's task total shrinks by his share.</p>",
            de: "<p>TORs eigene VIPs behalten ihren Tag (Rate und Anzahl bestimmen, wie viele es sind); der King ist schlicht ein weiterer. Er landet nicht in TORs VIP-Liste (das würde TORs gelbes Blinken obendrauf auslösen): Der VIP-Tag wird an seine Rolleninfo angehängt, und der Flash ist der mod-eigene, standardmäßig gold oder in der Teamfarbe des Killers, wenn TORs \"Show Team Color\" an ist, mit der Meldung \"Der King ist gefallen!\". Ein erzwungener VIP bei abgeschaltetem Modifier wäre ein Widerspruch, deshalb wird die VIP-Rate des Hosts bei aktiver Option und spawnfähigem King auf 10–100 % gehalten. Der King trägt keine Tasks: Sie werden bei der Zuweisung server-seitig entfernt, die Task-Summe der Crew schrumpft also um seinen Anteil.</p>"
          }
        },
        {
          id: "king-options",
          title: { en: "Options (Crewmate tab)", de: "Optionen (Crewmate-Tab)" },
          summary: {
            en: "Spawn rate, minimum players and the VIP coupling.",
            de: "Spawnrate, Mindestspieler und die VIP-Kopplung."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["King", "Off", "Spawn chance of the role."],
              ["King Minimum Players To Spawn", "6", "The role is not assigned below this lobby size."],
              ["King Is Always The VIP", "On", "The King is a VIP in addition to TOR's rolled VIPs; holds TOR's VIP rate at 10–100 %."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["King", "Off", "Spawn-Chance der Rolle."],
              ["King Minimum Players To Spawn", "6", "Unter dieser Lobby-Größe wird die Rolle nicht vergeben."],
              ["King Is Always The VIP", "On", "Der King ist zusätzlich zu TORs ausgelosten VIPs ein VIP; hält TORs VIP-Rate auf 10–100 %."]
            ])
          }
        }
      ]
    },
    {
      id: "necromancer",
      title: { en: "The Necromancer (Neutral)", de: "The Necromancer (Neutral)" },
      intro: {
        en: "A neutral who raises fresh corpses into thralls and wins once enough of the living belong to him.",
        de: "Ein Neutraler, der frische Leichen zu Thralls erweckt und gewinnt, sobald genug Lebende ihm gehören."
      },
      entries: [
        {
          id: "necromancer-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Raise a fresh corpse (only between a kill and the next meeting). Thralls look like anyone else, but their vote weighs nothing and they cannot guess.",
            de: "Eine frische Leiche erwecken (nur zwischen Kill und nächstem Meeting). Thralls sehen aus wie jeder andere, aber ihre Stimme wiegt nichts und sie können nicht guessen."
          },
          body: {
            en: "<p>A body only exists between a kill and the next meeting, and only a fresh one can be raised (Corpse Freshness Window). A raised player, a thrall, walks, talks and plays like anyone else, keeps their role, and nobody else can tell. Their vote weighs nothing and they cannot guess; they do not hold up the meeting either (a thrall who does not vote skips automatically). Their tasks are taken away on the server, so they never block the crew's task win. The Necromancer wins at a meeting once more than two thirds (or more than half) of the living belong to him with at least the minimum number of thralls. If he dies or leaves, every thrall dies with him.</p>",
            de: "<p>Eine Leiche gibt es nur zwischen einem Kill und dem nächsten Meeting, und nur eine frische lässt sich erwecken (Corpse Freshness Window). Ein Erweckter, ein Thrall, läuft, redet und spielt wie jeder andere, behält seine Rolle, und niemand sonst kann es erkennen. Seine Stimme wiegt nichts und er kann nicht guessen; das Meeting hält er auch nicht auf (ein Thrall, der nicht abstimmt, skippt automatisch). Seine Aufgaben werden auf dem Server entzogen, er blockiert also nie den Aufgabensieg der Crew. Der Necromancer gewinnt in einem Meeting, sobald mehr als zwei Drittel (oder mehr als die Hälfte) der Lebenden ihm gehören, mit mindestens der Mindestzahl Thralls. Stirbt er oder geht er, sterben alle Thralls mit ihm.</p>"
          }
        },
        {
          id: "necromancer-options",
          title: { en: "Options", de: "Optionen" },
          summary: {
            en: "Raising, freshness window, win threshold, minimum thralls, vents, tasks.",
            de: "Erwecken, Frische-Fenster, Siegschwelle, Mindest-Thralls, Vents, Aufgaben."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Necromancer", "Off", "Spawn chance (neutral)."],
              ["Necromancer Minimum Players To Spawn", "7", "Not assigned below this lobby size."],
              ["Raising Duration", "3 s", "How long raising takes."],
              ["Raise Cooldown", "20 s", "Time between two raises."],
              ["Corpse Freshness Window", "60 s", "Older bodies cannot be raised."],
              ["Necromancer Win Threshold", "More Than Two Thirds", "Or more than half of the living."],
              ["Minimum Thralls To Win", "2", "At least this many thralls."],
              ["Necromancer Can Use Vents", "Off", ""],
              ["Necromancer Has Tasks", "Off", "Fake tasks for cover."],
              ["Necromancer And Poltergeist Exclude Each Other", "On", "Only one of the two per game."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Necromancer", "Off", "Spawn-Chance (neutral)."],
              ["Necromancer Minimum Players To Spawn", "7", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Raising Duration", "3 s", "Wie lange das Erwecken dauert."],
              ["Raise Cooldown", "20 s", "Zeit zwischen zwei Erweckungen."],
              ["Corpse Freshness Window", "60 s", "Ältere Leichen lassen sich nicht erwecken."],
              ["Necromancer Win Threshold", "More Than Two Thirds", "Oder mehr als die Hälfte der Lebenden."],
              ["Minimum Thralls To Win", "2", "Mindestens so viele Thralls."],
              ["Necromancer Can Use Vents", "Off", ""],
              ["Necromancer Has Tasks", "Off", "Fake-Tasks zur Tarnung."],
              ["Necromancer And Poltergeist Exclude Each Other", "On", "Nur einer der beiden pro Spiel."]
            ])
          }
        }
      ]
    },
    {
      id: "sleepwalker",
      title: { en: "The Sleepwalker (Modifier)", de: "The Sleepwalker (Modifier)" },
      intro: {
        en: "Dozes off in the meeting and wakes up somewhere on the map instead of at the table.",
        de: "Nickt im Meeting ein und wacht irgendwo auf der Karte auf statt am Tisch."
      },
      entries: [
        {
          id: "sleepwalker-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "After a meeting they wake up at a random reachable spot on the map, with no cue for anyone else.",
            de: "Nach einem Meeting wacht er an einem zufälligen, erreichbaren Platz der Karte auf, ohne Hinweis für die anderen."
          },
          body: {
            en: "<p>After an ejection the host picks a random spot for the Sleepwalker: inside a room, on floor that can actually be reached, at least the set distance away from the table. Only the Sleepwalker's own screen shows that they wake up there, with a short wake-up effect; everyone else gets no cue. Since 1.2.6.2 a reach grid flooded from every living player makes sure the spot is never behind a railing or outside the map. On Submerged the Sleepwalker stays at the table (two decks joined only by elevators).</p>",
            de: "<p>Nach einem Rauswurf wählt der Host für den Sleepwalker einen zufälligen Platz: in einem Raum, auf wirklich erreichbarem Boden, mindestens den eingestellten Abstand vom Tisch entfernt. Nur beim Sleepwalker selbst erscheint, dass er dort aufwacht, mit einem kurzen Aufwach-Effekt; alle anderen bekommen keinen Hinweis. Seit 1.2.6.2 sorgt ein Erreichbarkeitsraster, das von jedem lebenden Spieler aus geflutet wird, dafür, dass der Platz nie hinter einem Geländer oder außerhalb der Karte liegt. Auf Submerged bleibt der Sleepwalker am Tisch (zwei Decks, nur per Aufzug verbunden).</p>"
          }
        },
        {
          id: "sleepwalker-options",
          title: { en: "Options", de: "Optionen" },
          summary: {
            en: "Who can get it, chance per meeting, distance from the table, at game start.",
            de: "Wer ihn bekommen kann, Chance pro Meeting, Abstand vom Tisch, zum Spielstart."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Sleepwalker", "Off", "Spawn chance of the modifier."],
              ["Sleepwalker Minimum Players To Spawn", "5", "Not assigned below this lobby size."],
              ["Sleepwalker Can Be", "Crew Only", "Crew Only, Crew & Impostor or Anyone."],
              ["Wake-Up Chance Per Meeting", "100%", "How often it happens."],
              ["Minimum Distance From The Table", "10", "How far from the meeting table."],
              ["Also Sleepwalks At Game Start", "Off", "Also at the very start."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Sleepwalker", "Off", "Spawn-Chance des Modifiers."],
              ["Sleepwalker Minimum Players To Spawn", "5", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Sleepwalker Can Be", "Crew Only", "Crew Only, Crew & Impostor oder Anyone."],
              ["Wake-Up Chance Per Meeting", "100%", "Wie oft es passiert."],
              ["Minimum Distance From The Table", "10", "Wie weit vom Meeting-Tisch."],
              ["Also Sleepwalks At Game Start", "Off", "Auch direkt zum Spielstart."]
            ])
          }
        }
      ]
    },
    {
      id: "last-words",
      title: { en: "Last Words (Modifier)", de: "Last Words (Modifier)" },
      intro: {
        en: "One sentence that survives its author.",
        de: "Ein Satz, der seinen Verfasser überlebt."
      },
      entries: [
        {
          id: "last-words-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Write one sentence with N; if you die, it shows up anonymously in the next meeting.",
            de: "Mit N einen Satz schreiben; stirbst du, erscheint er anonym im nächsten Meeting."
          },
          body: {
            en: "<p>During the round the carrier presses N and writes one sentence. If they die, it appears in the next meeting as an anonymous chat bubble named Last Words. If chat censoring is on, the receiving side censors it like normal chat.</p>",
            de: "<p>Während der Runde drückt der Träger N und schreibt einen Satz. Stirbt er, erscheint der Satz im nächsten Meeting als anonyme Chatblase mit dem Namen Last Words. Ist die Chat-Zensur an, zensiert die Empfängerseite ihn wie normalen Chat.</p>"
          }
        },
        {
          id: "last-words-options",
          title: { en: "Options", de: "Optionen" },
          summary: {
            en: "Who can get it and the maximum length.",
            de: "Wer ihn bekommen kann und die Höchstlänge."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Last Words", "Off", "Spawn chance of the modifier."],
              ["Last Words Minimum Players To Spawn", "5", "Not assigned below this lobby size."],
              ["Last Words Can Be", "Crew Only", "Or Anyone."],
              ["Last Words Maximum Length", "120", "Characters, 40 to 200."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Last Words", "Off", "Spawn-Chance des Modifiers."],
              ["Last Words Minimum Players To Spawn", "5", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Last Words Can Be", "Crew Only", "Oder Anyone."],
              ["Last Words Maximum Length", "120", "Zeichen, 40 bis 200."]
            ])
          }
        }
      ]
    },
    {
      id: "sixth-sense",
      title: { en: "The Sixth Sense (Modifier)", de: "The Sixth Sense (Modifier)" },
      intro: {
        en: "A crew modifier that feels danger without knowing where it comes from.",
        de: "Ein Crew-Modifier, der Gefahr spürt, ohne zu wissen, woher sie kommt."
      },
      entries: [
        {
          id: "sixth-sense-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "The screen edge pulses while a killer with a ready kill is near; never who or where.",
            de: "Der Bildschirmrand pulsiert, solange ein Killer mit bereitem Kill in der Nähe ist; nie wer oder wo."
          },
          body: {
            en: "<p>Whenever a killer whose kill is ready stands within range, the screen edge pulses like a heartbeat, stronger the closer they are. It never says who or where. Every killer's client reports when its own kill becomes ready, so it also works for the Jackal and the Sidekick if the option allows.</p>",
            de: "<p>Steht ein Killer mit bereitem Kill in Reichweite, pulsiert der Bildschirmrand wie ein Herzschlag, stärker, je näher er ist. Es verrät nie wer oder wo. Der Client jedes Killers meldet, wann sein eigener Kill bereit ist, deshalb funktioniert es auch für Jackal und Sidekick, wenn die Option es erlaubt.</p>"
          }
        },
        {
          id: "sixth-sense-options",
          title: { en: "Options", de: "Optionen" },
          summary: {
            en: "Range, neutral killers, pulse strength.",
            de: "Reichweite, neutrale Killer, Pulsstärke."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Sixth Sense", "Off", "Spawn chance (crew only)."],
              ["Sixth Sense Minimum Players To Spawn", "5", "Not assigned below this lobby size."],
              ["Sixth Sense Range", "3", "Distance, 1 to 8."],
              ["Sixth Sense Detects Jackal And Sidekick", "On", "Also counts neutral killers."],
              ["Pulse Grows With Proximity", "On", "Stronger the closer the killer."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Sixth Sense", "Off", "Spawn-Chance (nur Crew)."],
              ["Sixth Sense Minimum Players To Spawn", "5", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Sixth Sense Range", "3", "Abstand, 1 bis 8."],
              ["Sixth Sense Detects Jackal And Sidekick", "On", "Zählt auch neutrale Killer."],
              ["Pulse Grows With Proximity", "On", "Stärker, je näher der Killer."]
            ])
          }
        }
      ]
    },
    {
      id: "colorblind",
      title: { en: "The Colorblind (Modifier)", de: "The Colorblind (Modifier)" },
      intro: {
        en: "Plays the round in black and white, the map included, like an old television.",
        de: "Spielt die Runde in Schwarz-Weiß, die Karte eingeschlossen, wie ein alter Fernseher."
      },
      entries: [
        {
          id: "colorblind-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Black and white screen, map included; the MedBay scan cures it.",
            de: "Schwarz-weißer Bildschirm samt Karte; der MedBay-Scan heilt es."
          },
          body: {
            en: "<p>The whole picture is drawn in black and white; menus and overlays stay untouched. Task minigames can stay in colour. The MedBay scan cures it: the host adds a Submit Scan task, and the scan shows a short diagnosis. One scan length applies to everyone, so a scan's duration gives nobody away.</p>",
            de: "<p>Das ganze Bild wird in Schwarz-Weiß gezeichnet; Menüs und Overlays bleiben unberührt. Aufgaben-Minispiele können farbig bleiben. Der MedBay-Scan heilt es: Der Host fügt eine Submit-Scan-Aufgabe hinzu, und der Scan zeigt eine kurze Diagnose. Für alle gilt dieselbe Scan-Dauer, die Dauer eines Scans verrät also niemanden.</p>"
          }
        },
        {
          id: "colorblind-options",
          title: { en: "Options", de: "Optionen" },
          summary: {
            en: "Who can get it, tasks in colour, the MedBay cure.",
            de: "Wer ihn bekommen kann, farbige Aufgaben, die MedBay-Heilung."
          },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Colorblind", "Off", "Spawn chance of the modifier."],
              ["Colorblind Minimum Players To Spawn", "5", "Not assigned below this lobby size."],
              ["Colorblind Can Be", "Crew Only", "Or Anyone."],
              ["Colorblind Sees Tasks In Colour", "On", "Minigames stay in colour."],
              ["MedBay Scan Cures The Colorblind", "On", "Adds a Submit Scan task that cures it."],
              ["Neutral And Impostor Cure", "On", "Also for neutrals and impostors (as a fake task)."],
              ["Cure Scan Length", "Long", "Normal, Long or Very Long, the same for everyone."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Colorblind", "Off", "Spawn-Chance des Modifiers."],
              ["Colorblind Minimum Players To Spawn", "5", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Colorblind Can Be", "Crew Only", "Oder Anyone."],
              ["Colorblind Sees Tasks In Colour", "On", "Minispiele bleiben farbig."],
              ["MedBay Scan Cures The Colorblind", "On", "Fügt eine Submit-Scan-Aufgabe hinzu, die heilt."],
              ["Neutral And Impostor Cure", "On", "Auch für Neutrale und Impostor (als Fake-Task)."],
              ["Cure Scan Length", "Long", "Normal, Long oder Very Long, für alle gleich."]
            ])
          }
        }
      ]
    },
    {
      id: "paramedic",
      title: { en: "The Paramedic (Crewmate)", de: "The Paramedic (Crewmate)" },
      intro: {
        en: "Brings a fresh victim back, if they get there fast enough.",
        de: "Holt ein frisches Opfer zurück, wenn er schnell genug da ist."
      },
      entries: [
        {
          id: "paramedic-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Reach a body within seconds of the kill and revive the victim on the spot. The host checks every revive.",
            de: "Innerhalb weniger Sekunden nach dem Kill an der Leiche sein und das Opfer dort wiederbeleben. Der Host prüft jede Wiederbelebung."
          },
          body: {
            en: "<p>Standing at a body that is still inside the revive window (default 10 seconds after the kill), the Paramedic gets a <strong>Revive</strong> button. The victim stands up where the body lay, alive again with their tasks; the body disappears. Revives per game are limited (default 1).</p><p>Every client stamps every murder; the Paramedic only asks, and the host checks with its own stamps: window, revives left, no meeting, body still there. Only kills leave bodies, so exiled and guessed players stay dead. Optionally the killer learns that somebody came back, but never who.</p>",
            de: "<p>An einer Leiche, die noch im Wiederbelebungs-Fenster liegt (Standard 10 Sekunden nach dem Kill), bekommt der Paramedic einen Knopf <strong>Revive</strong>. Das Opfer steht dort auf, wo die Leiche lag, lebendig und mit seinen Aufgaben; die Leiche verschwindet. Die Wiederbelebungen pro Spiel sind begrenzt (Standard 1).</p><p>Jeder Client stempelt jeden Mord; der Paramedic fragt nur, der Host prüft mit seinen eigenen Stempeln: Fenster, verbleibende Wiederbelebungen, kein Meeting, Leiche noch da. Nur Kills hinterlassen Leichen, Rausgeworfene und Geguesste bleiben also tot. Auf Wunsch erfährt der Killer, dass jemand zurückgekehrt ist, aber nie wer.</p>"
          }
        },
        {
          id: "paramedic-options",
          title: { en: "Options", de: "Optionen" },
          summary: { en: "Window after the kill, revives per game, hint for the killer.", de: "Fenster nach dem Kill, Wiederbelebungen pro Spiel, Hinweis an den Killer." },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Paramedic", "Off", "Spawn chance (Crewmate)."],
              ["Paramedic Minimum Players To Spawn", "6", "Not assigned below this lobby size."],
              ["Revive Window After The Kill (s)", "10 s", "5 to 30 s."],
              ["Paramedic Revives Per Game", "1", "1 to 3."],
              ["The Killer Learns Someone Came Back", "On", "Without the name."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Paramedic", "Off", "Spawn-Chance (Crewmate)."],
              ["Paramedic Minimum Players To Spawn", "6", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Revive Window After The Kill (s)", "10 s", "5 bis 30 s."],
              ["Paramedic Revives Per Game", "1", "1 bis 3."],
              ["The Killer Learns Someone Came Back", "On", "Ohne den Namen."]
            ])
          }
        }
      ]
    },
    {
      id: "mixer",
      title: { en: "The Mixer (Crewmate)", de: "The Mixer (Crewmate)" },
      intro: {
        en: "Reshuffles a player's role after the next meeting, within that player's own team.",
        de: "Mischt die Rolle eines Spielers nach dem nächsten Meeting neu, innerhalb seines eigenen Teams."
      },
      entries: [
        {
          id: "mixer-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Mix a player: after the next meeting they get another free role of their own team. Evil players can take revenge, a hit killer gives away their old role.",
            de: "Einen Spieler mixen: nach dem nächsten Meeting bekommt er eine andere freie Rolle seines eigenen Teams. Böse können sich rächen, ein getroffener Killer verrät seine alte Rolle."
          },
          body: {
            en: "<p>The Mixer walks up to a player and presses <strong>Mix</strong>. After the next meeting that player gets another role of <strong>his own team</strong> at random: crew stays crew, an Impostor gets another Impostor role, a neutral another neutral role. Modifiers stay. The new role comes from the roles switched on in the lobby that nobody holds; roles that are set up at the round start (Lawyer, Pursuer, Sidekick, Spy, Deputy, the Guessers, the Werewolf, Pelican, Necromancer, Stalker, King, Collector, Follower and Maniac) are never handed out. If no role is free, the Mixer gets the mix back.</p><p>The mixed player is told in the next meeting. If he is evil (not crew) and not a Guesser already, he gets <strong>one revenge guess</strong> on the Mixer: click a player twice. Right, the Mixer dies; wrong, he dies himself. A Guesser simply keeps his normal shots.</p><p>If the Mixer hits a <strong>killer</strong> (every Impostor and the killing neutrals: Jackal, Sidekick, Thief, Arsonist, Pelican, Stalker), he learns that player's old role after the meeting, and his mixes are used up. At most 3 mixes per game. The name is not final yet.</p>",
            de: "<p>Der Mixer geht zu einem Spieler und drückt <strong>Mix</strong>. Nach dem nächsten Meeting bekommt dieser zufällig eine andere Rolle <strong>seines eigenen Teams</strong>: Crew bleibt Crew, ein Impostor bekommt eine andere Impostor-Rolle, ein Neutraler eine andere neutrale Rolle. Modifier bleiben. Die neue Rolle kommt aus den in der Lobby eingeschalteten Rollen, die niemand hat; Rollen, die beim Rundenstart eingerichtet werden (Lawyer, Pursuer, Sidekick, Spy, Deputy, die Guesser, Werewolf, Pelican, Necromancer, Stalker, King, Collector, Follower und Maniac), werden nie vergeben. Ist keine Rolle frei, bekommt der Mixer den Mix zurück.</p><p>Der Gemixte erfährt es im nächsten Meeting. Ist er böse (nicht Crew) und noch kein Guesser, bekommt er <strong>einen Rache-Guess</strong> auf den Mixer: zweimal auf einen Spieler klicken. Richtig: der Mixer stirbt, falsch: er selbst. Ein Guesser behält einfach seine normalen Schüsse.</p><p>Trifft der Mixer einen <strong>Killer</strong> (jeden Impostor und die tötenden Neutralen: Jackal, Sidekick, Thief, Arsonist, Pelican, Stalker), erfährt er nach dem Meeting dessen alte Rolle, und seine Mixe sind aufgebraucht. Höchstens 3 Mixe pro Spiel. Der Name ist noch nicht endgültig.</p>"
          }
        },
        {
          id: "mixer-options",
          title: { en: "Options", de: "Optionen" },
          summary: { en: "Cooldown, mixes per game, revenge guess.", de: "Abklingzeit, Mixe pro Spiel, Rache-Guess." },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Mixer", "Off", "Spawn chance (Crewmate)."],
              ["Mixer Minimum Players To Spawn", "6", "Not assigned below this lobby size."],
              ["Mix Cooldown", "30 s", "10 to 60 s."],
              ["Mixes Per Game", "3", "1 to 3."],
              ["An Evil Mixed Player Gets A Revenge Guess", "On", "One guess on the Mixer in the next meeting."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Mixer", "Off", "Spawn-Chance (Crewmate)."],
              ["Mixer Minimum Players To Spawn", "6", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Mix Cooldown", "30 s", "10 bis 60 s."],
              ["Mixes Per Game", "3", "1 bis 3."],
              ["An Evil Mixed Player Gets A Revenge Guess", "On", "Ein Guess auf den Mixer im nächsten Meeting."]
            ])
          }
        }
      ]
    },
    {
      id: "surveyor",
      title: { en: "The Surveyor (Crewmate)", de: "The Surveyor (Crewmate)" },
      intro: {
        en: "Keeps a head count of up to three rooms.",
        de: "Zählt die Köpfe in bis zu drei Räumen."
      },
      entries: [
        {
          id: "surveyor-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Mark rooms, then always see how many other living players are in each of them.",
            de: "Räume markieren und danach immer sehen, wie viele andere lebende Spieler in jedem davon sind."
          },
          body: {
            en: "<p>The Surveyor stands in a room and presses <strong>Mark</strong>. Up to three rooms can be marked; a fourth mark replaces the oldest. A line above the room name always shows how many other living players are in each marked room. During a Comms sabotage the counts show <strong>?</strong>. Only the Surveyor sees the line.</p><p>On Unknown's Atlas maps some room areas overlap; a player counts for the smallest room they stand in.</p>",
            de: "<p>Der Surveyor stellt sich in einen Raum und drückt <strong>Mark</strong>. Bis zu drei Räume lassen sich markieren; eine vierte Markierung ersetzt die älteste. Eine Zeile über dem Raumnamen zeigt ständig, wie viele andere lebende Spieler in jedem markierten Raum sind. Bei einer Comms-Sabotage steht dort <strong>?</strong>. Nur der Surveyor sieht die Zeile.</p><p>Auf den Karten von Unknown's Atlas überlappen sich manche Raumflächen; ein Spieler zählt für den kleinsten Raum, in dem er steht.</p>"
          }
        },
        {
          id: "surveyor-options",
          title: { en: "Options", de: "Optionen" },
          summary: { en: "Number of rooms, cooldown, marks after a meeting.", de: "Anzahl Räume, Abklingzeit, Markierungen nach einem Meeting." },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Surveyor", "Off", "Spawn chance (Crewmate)."],
              ["Surveyor Minimum Players To Spawn", "6", "Not assigned below this lobby size."],
              ["Surveyor Marked Rooms", "3", "1 to 3."],
              ["Surveyor Mark Cooldown", "15 s", "Time between two marks."],
              ["Marks Stay After A Meeting", "On", "Off: every meeting clears the marks."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Surveyor", "Off", "Spawn-Chance (Crewmate)."],
              ["Surveyor Minimum Players To Spawn", "6", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Surveyor Marked Rooms", "3", "1 bis 3."],
              ["Surveyor Mark Cooldown", "15 s", "Zeit zwischen zwei Markierungen."],
              ["Marks Stay After A Meeting", "On", "Aus: jedes Meeting löscht die Markierungen."]
            ])
          }
        }
      ]
    },
    {
      id: "hypnotist",
      title: { en: "The Hypnotist (Impostor)", de: "The Hypnotist (Impostor)" },
      intro: {
        en: "Decides where someone else's vote goes.",
        de: "Bestimmt, wohin die Stimme eines anderen geht."
      },
      entries: [
        {
          id: "hypnotist-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Hypnotise a player; in the next meeting their vote goes where the Hypnotist wants. The victim notices nothing.",
            de: "Einen Spieler hypnotisieren; im nächsten Meeting geht seine Stimme dorthin, wo der Hypnotist sie haben will. Das Opfer merkt nichts."
          },
          body: {
            en: "<p><strong>Hypnotize</strong> marks a player in kill range (cooldown, limited uses per game). In the next meeting the Hypnotist sees small buttons next to every player and next to Skip and picks where the victim's vote goes. That choice is independent of the Hypnotist's own vote. The victim votes normally and notices nothing.</p><p>The host rewrites the victim's vote before the votes are counted and the result screen is built, so the count and the display always match. The hypnosis ends with the meeting and breaks when the Hypnotist dies (option).</p><p><strong>Hypnotised Player Cannot Escape</strong> (on by default): a Skip is redirected as well, and a victim who does not vote at all gets the vote cast for the chosen target when the voting time runs out. Off: only real votes for players are redirected.</p><p>If the Hypnotist dies during the meeting (a wrong guess, or guessed), his buttons disappear and his pick no longer counts. As a Guesser his icons sit next to TOR's guess button, the same way TOR places the Swapper's.</p><p><strong>Hypnotist Sees Through The Victim</strong>: while the hypnosis holds, the Hypnotist can watch the victim's surroundings in a round picture in the lower left, like a security camera that follows the victim. It shows exactly what the victim can see: his own light radius (lights sabotage included), with walls and closed doors blocking the view and the light fading to the edge as in the round; players and bodies outside his sight are not shown. <strong>Peek</strong> (default) gives a PEEK button for 5 seconds (20 s cooldown), <strong>Until The Meeting</strong> keeps the picture open.</p>",
            de: "<p><strong>Hypnotize</strong> markiert einen Spieler in Kill-Reichweite (Abklingzeit, begrenzte Anwendungen pro Spiel). Im nächsten Meeting sieht der Hypnotist kleine Knöpfe neben jedem Spieler und neben Skip und wählt, wohin die Stimme des Opfers geht. Diese Wahl ist unabhängig von seiner eigenen Stimme. Das Opfer stimmt ganz normal ab und merkt nichts.</p><p>Der Host schreibt die Stimme des Opfers um, bevor die Stimmen gezählt und das Ergebnisbild gebaut werden; Zählung und Anzeige stimmen also immer überein. Die Hypnose endet mit dem Meeting und bricht, wenn der Hypnotist stirbt (Option).</p><p><strong>Hypnotised Player Cannot Escape</strong> (standardmäßig an): auch ein Skip wird umgelenkt, und wer gar nicht abstimmt, bekommt beim Ablauf der Abstimmzeit seine Stimme für das gewählte Ziel abgegeben. Aus: nur echte Stimmen für Spieler werden umgelenkt.</p><p>Stirbt der Hypnotist im Meeting (Fehlschuss oder geguesst), verschwinden seine Knöpfe und seine Wahl zählt nicht mehr. Als Guesser sitzen seine Icons neben TORs Guess-Knopf, so wie TOR es beim Swapper macht.</p><p><strong>Hypnotist Sees Through The Victim</strong>: solange die Hypnose hält, kann der Hypnotist die Umgebung des Opfers in einem runden Bild unten links sehen, wie eine Überwachungskamera, die dem Opfer folgt. Es zeigt genau, was das Opfer sehen kann: seinen eigenen Lichtradius (Licht-Sabotage eingeschlossen), Wände und geschlossene Türen verdecken die Sicht, das Licht fällt zum Rand ab wie in der Runde; Spieler und Leichen außerhalb seiner Sicht sind nicht zu sehen. <strong>Peek</strong> (Standard) gibt einen Knopf SPÄHEN für 5 Sekunden (20 s Abklingzeit), <strong>Until The Meeting</strong> lässt das Bild offen.</p>"
          }
        },
        {
          id: "hypnotist-options",
          title: { en: "Options", de: "Optionen" },
          summary: { en: "Cooldown, uses, no escape, break on death.", de: "Abklingzeit, Anwendungen, kein Entkommen, Bruch beim Tod." },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Hypnotist", "Off", "Spawn chance (Impostor)."],
              ["Hypnotist Minimum Players To Spawn", "6", "Not assigned below this lobby size."],
              ["Hypnotize Cooldown", "25 s", "10 to 60 s."],
              ["Hypnoses Per Game", "2", "1 to 5."],
              ["Hypnotised Player Cannot Escape", "On", "Skips and missing votes are redirected too."],
              ["Hypnosis Breaks When The Hypnotist Dies", "On", "Off: the vote is still redirected."],
              ["Hypnotist Sees Through The Victim", "Peek", "Off, Peek (5 s button) or Until The Meeting."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Hypnotist", "Off", "Spawn-Chance (Impostor)."],
              ["Hypnotist Minimum Players To Spawn", "6", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Hypnotize Cooldown", "25 s", "10 bis 60 s."],
              ["Hypnoses Per Game", "2", "1 bis 5."],
              ["Hypnotised Player Cannot Escape", "On", "Auch Skips und fehlende Stimmen werden umgelenkt."],
              ["Hypnosis Breaks When The Hypnotist Dies", "On", "Aus: die Stimme wird trotzdem umgelenkt."],
              ["Hypnotist Sees Through The Victim", "Peek", "Off, Peek (Knopf für 5 s) oder Until The Meeting."]
            ])
          }
        }
      ]
    },
    {
      id: "faker",
      title: { en: "The Faker (Impostor)", de: "The Faker (Impostor)" },
      intro: {
        en: "Lays a fake body of a living player and forces a meeting with it.",
        de: "Legt eine falsche Leiche eines lebenden Spielers und erzwingt damit ein Meeting."
      },
      entries: [
        {
          id: "faker-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "FAKE BODY lays the body of the chosen victim where the Faker stands; whoever reports it starts a normal meeting.",
            de: "FAKE BODY legt die Leiche des gewählten Opfers dort ab, wo der Faker steht; wer sie meldet, startet ein normales Meeting."
          },
          body: {
            en: "<p>The Faker has two buttons. <strong>FAKE BODY</strong> (F) lays a body of the chosen victim where he stands. The second button (H) picks the victim: it cycles through all living players, himself and fellow Impostors included, so the victim can be anywhere on the map and the Faker never has to walk up to anyone. The label shows the victim's name in their colour; a random victim is preselected at round start.</p><p>Whoever reports the fake body starts a normal meeting: the intro announces the victim as dead, then the meeting list shows the victim alive. The point is the forced meeting and the confusion, not a lasting lie. Only one fake body per player exists at a time. It vanishes after its lifetime, at the next meeting, or when the victim really dies. Cleaners clear it away without it counting for the Vulture.</p><p>The Faker cannot report his own fake body, unless the host allows it (in Freeplay it is always allowed, so a solo test works).</p><p>Since 1.5.2 a fake body placed right after a teleport (portal, stairs) appears for every player, and the uses counter stays in sync.</p>",
            de: "<p>Der Faker hat zwei Knöpfe. <strong>FAKE BODY</strong> (F) legt eine Leiche des gewählten Opfers dort ab, wo er steht. Der zweite Knopf (H) wählt das Opfer: er geht alle lebenden Spieler durch, ihn selbst und die anderen Impostor eingeschlossen, damit das Opfer überall auf der Karte sein kann und der Faker zu niemandem hinlaufen muss. Die Beschriftung zeigt den Namen des Opfers in seiner Farbe; zum Rundenstart ist ein zufälliges Opfer vorgewählt.</p><p>Wer die falsche Leiche meldet, startet ein normales Meeting: das Intro nennt das Opfer tot, danach zeigt die Meeting-Liste es lebend. Es geht um das erzwungene Meeting und die Verwirrung, nicht um eine dauerhafte Lüge. Pro Spieler liegt immer nur eine falsche Leiche. Sie verschwindet nach ihrer Lebensdauer, beim nächsten Meeting oder wenn das Opfer wirklich stirbt. Cleaner räumen sie weg, ohne dass sie für den Vulture zählt.</p><p>Der Faker kann seine eigene falsche Leiche nicht melden, außer der Host erlaubt es (im Freeplay immer, damit ein Solotest funktioniert).</p><p>Seit 1.5.2 erscheint eine falsche Leiche, die direkt nach einem Teleport (Portal, Treppe) gelegt wird, für alle Spieler, und der Zähler der Einsätze bleibt synchron.</p>"
          }
        },
        {
          id: "faker-options",
          title: { en: "Options", de: "Optionen" },
          summary: { en: "Cooldown, number and lifetime of the fake bodies.", de: "Cooldown, Anzahl und Lebensdauer der falschen Leichen." },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Faker", "Off", "Spawn chance (Impostor)."],
              ["Faker Minimum Players To Spawn", "6", "Not assigned below this lobby size."],
              ["Fake Body Cooldown (s)", "30 s", "10 to 90 s."],
              ["Fake Bodies Per Game", "2", "1 to 5."],
              ["Fake Body Lifetime (s)", "40 s", "10 to 120 s."],
              ["Faker Can Report His Own Fake Body", "Off", "Lifts the rule that he cannot report his own fake body."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Faker", "Off", "Spawn-Chance (Impostor)."],
              ["Faker Minimum Players To Spawn", "6", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Fake Body Cooldown (s)", "30 s", "10 bis 90 s."],
              ["Fake Bodies Per Game", "2", "1 bis 5."],
              ["Fake Body Lifetime (s)", "40 s", "10 bis 120 s."],
              ["Faker Can Report His Own Fake Body", "Off", "Hebt die Regel auf, dass er seine eigene falsche Leiche nicht melden darf."]
            ])
          }
        }
      ]
    },
    {
      id: "skinwalker",
      title: { en: "The Skinwalker (Impostor)", de: "The Skinwalker (Impostor)" },
      intro: {
        en: "Wears the victim and walks on as them.",
        de: "Trägt das Opfer und läuft als es weiter."
      },
      entries: [
        {
          id: "skinwalker-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Right after a kill, take the victim's skin: the body is gone and the Skinwalker looks like the victim for everybody.",
            de: "Direkt nach einem Kill die Haut des Opfers nehmen: die Leiche ist weg und der Skinwalker sieht für alle aus wie das Opfer."
          },
          body: {
            en: "<p>Within a few seconds of a kill (default 10) the Skinwalker can press <strong>Wear Skin</strong> at the fresh body. The body disappears and the Skinwalker looks like the victim for everybody, name included, until the next meeting or for 45 or 90 seconds (option). Nobody finds a body; the 'victim' keeps walking around.</p><p>Camouflage and the Fungle mushroom sabotage take precedence; afterwards the skin comes back. It ends when the Skinwalker dies.</p>",
            de: "<p>Wenige Sekunden nach einem Kill (Standard 10) kann der Skinwalker an der frischen Leiche <strong>Wear Skin</strong> drücken. Die Leiche verschwindet und der Skinwalker sieht für alle aus wie das Opfer, Name eingeschlossen, bis zum nächsten Meeting oder für 45 bzw. 90 Sekunden (Option). Niemand findet eine Leiche; das 'Opfer' läuft weiter herum.</p><p>Camouflage und die Pilz-Sabotage der Fungle haben Vorrang, danach kommt die Haut zurück. Sie endet, wenn der Skinwalker stirbt.</p>"
          }
        },
        {
          id: "skinwalker-options",
          title: { en: "Options", de: "Optionen" },
          summary: { en: "Time to take the skin, how long it lasts.", de: "Zeit zum Nehmen der Haut, wie lange sie hält." },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Skinwalker", "Off", "Spawn chance (Impostor)."],
              ["Skinwalker Minimum Players To Spawn", "6", "Not assigned below this lobby size."],
              ["Time To Take The Skin After A Kill (s)", "10 s", "3 to 30 s."],
              ["The Skin Lasts", "Until The Next Meeting", "Or 45 or 90 seconds."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Skinwalker", "Off", "Spawn-Chance (Impostor)."],
              ["Skinwalker Minimum Players To Spawn", "6", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Time To Take The Skin After A Kill (s)", "10 s", "3 bis 30 s."],
              ["The Skin Lasts", "Until The Next Meeting", "Oder 45 bzw. 90 Sekunden."]
            ])
          }
        }
      ]
    },
    {
      id: "giant",
      title: { en: "The Giant (Modifier)", de: "The Giant (Modifier)" },
      intro: {
        en: "The counterpart of TOR's Mini: bigger, slower, sees further.",
        de: "Das Gegenstück zu TORs Mini: größer, langsamer, sieht weiter."
      },
      entries: [
        {
          id: "giant-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "Drawn bigger, walks slower, sees further. The hitbox stays normal size.",
            de: "Wird größer gezeichnet, läuft langsamer, sieht weiter. Die Trefferfläche bleibt normal groß."
          },
          body: {
            en: "<p>The Giant is drawn bigger (default 1.3 times), walks slower (default 85 %) and sees further (default 125 %). The hitbox stays normal size, like TOR's Mini the other way round. During Camouflage and the mushroom sabotage the Giant has normal size; a Morphling or Skinwalker who looks like the Giant is drawn big.</p>",
            de: "<p>Der Giant wird größer gezeichnet (Standard 1,3-fach), läuft langsamer (Standard 85 %) und sieht weiter (Standard 125 %). Die Trefferfläche bleibt normal groß, wie bei TORs Mini andersherum. Bei Camouflage und der Pilz-Sabotage hat der Giant normale Größe; ein Morphling oder Skinwalker im Aussehen des Giant wird groß gezeichnet.</p>"
          }
        },
        {
          id: "giant-options",
          title: { en: "Options", de: "Optionen" },
          summary: { en: "Who can be it, size, speed, vision.", de: "Wer ihn bekommen kann, Größe, Tempo, Sicht." },
          body: {
            en: tbl(["Option", "Default", "What it does"], [
              ["Giant", "Off", "Spawn chance of the modifier."],
              ["Giant Minimum Players To Spawn", "4", "Not assigned below this lobby size."],
              ["Giant Can Be", "Anyone", "Crew Only, Crew & Impostor or Anyone."],
              ["Giant Size", "1.3", "1.1 to 1.6."],
              ["Giant Speed (%)", "85%", "60 to 100%."],
              ["Giant Vision (%)", "125%", "100 to 175%."]
            ]),
            de: tbl(["Option", "Standard", "Funktion"], [
              ["Giant", "Off", "Spawn-Chance des Modifiers."],
              ["Giant Minimum Players To Spawn", "4", "Wird unter dieser Lobby-Größe nicht vergeben."],
              ["Giant Can Be", "Anyone", "Crew Only, Crew & Impostor oder Anyone."],
              ["Giant Size", "1.3", "1,1 bis 1,6."],
              ["Giant Speed (%)", "85%", "60 bis 100 %."],
              ["Giant Vision (%)", "125%", "100 bis 175 %."]
            ])
          }
        }
      ]
    },
    {
      id: "uc-killcutscenes",
      title: { en: "Kill cutscenes", de: "Kill-Cutscenes" },
      intro: {
        en: "Custom full-screen kill cutscenes: every UC special kill and ten TOR special-kill roles get their own animated death scene instead of the generic knife-and-tongue animation. Audience rules stay exactly vanilla: only killer and victim see them.",
        de: "Eigene Vollbild-Kill-Cutscenes: Jeder UC-Spezialkill und zehn TOR-Spezialkill-Rollen bekommen eine eigene animierte Todesszene statt der generischen Messer-und-Zunge-Animation. Die Publikums-Regeln bleiben exakt vanilla: Nur Killer und Opfer sehen sie."
      },
      entries: [
        {
          id: "uc-killcutscenes-uc",
          title: { en: "UC role cutscenes", de: "UC-Rollen-Cutscenes" },
          summary: {
            en: "Tesla, Saboteur task kills, Poisoner, Shade and the Maniac bomb each play their own scene, built from the roles' real sprites and sounds.",
            de: "Tesla, Saboteur-Task-Kills, Poisoner, Shade und die Maniac-Bombe spielen je eine eigene Szene, gebaut aus den echten Sprites und Sounds der Rollen."
          },
          body: {
            en: "<p>Five UC kills carry their own cutscene: the Tesla's lethal pull, the Saboteur's task kill (deliberately only task kills), the Poisoner's delayed poison death, the Shade swallowing a body into the shadows, and the Maniac's bomb. Crew figures are rendered in the real player colours; the Saboteur and Poisoner scenes deliberately show <strong>no</strong> killer figure, because those kills are anonymous in-game too. The audience is identical to vanilla (killer and victim only), and scenes queue politely until meeting or exile UI is gone. The Poisoner's meeting-time poison death, which normally has no death animation at all, finally gets one.</p>",
            de: "<p>Fünf UC-Kills tragen eine eigene Cutscene: der tödliche Zug der Tesla, der Task-Kill des Saboteurs (bewusst nur Task-Kills), der verzögerte Gifttod des Poisoners, der Shade, der eine Leiche in die Schatten schluckt, und die Bombe des Maniacs. Crew-Figuren werden in den echten Spielerfarben gerendert; die Saboteur- und Poisoner-Szenen zeigen bewusst <strong>keine</strong> Killer-Figur, weil diese Kills auch im Spiel anonym sind. Das Publikum ist identisch zu vanilla (nur Killer und Opfer), und Szenen warten höflich in einer Queue, bis Meeting- oder Exile-UI verschwunden ist. Der Poisoner-Gifttod zur Meeting-Zeit, der normalerweise gar keine Todesanimation hat, bekommt endlich eine.</p>"
          }
        },
        {
          id: "uc-killcutscenes-tor",
          title: { en: "TOR role cutscenes (12 scenes)", de: "TOR-Rollen-Cutscenes (12 Szenen)" },
          summary: {
            en: "Sheriff duel & misfire, vampire bite, warlock sigil, witch spell, ninja dash, rolling bomb, guesser shot in the meeting, thief steal & fail, jackal claw and a bounty-hunter wanted poster.",
            de: "Sheriff-Duell & Fehlzündung, Vampirbiss, Warlock-Sigil, Hexenspruch, Ninja-Dash, rollende Bombe, Guesser-Schuss im Meeting, Thief-Steal & -Fail, Jackal-Kralle und ein Bounty-Hunter-Steckbrief."
          },
          body: {
            en: "<p>Ten TOR special-kill roles get twelve dedicated scenes: a western duel for the Sheriff (plus a misfire scene when the shot backfires), fangs and garlic for the Vampire, a burning sigil for the Warlock, hat and spark stream for the Witch, a katana streak with teleport for the Ninja, a bomb that audibly rolls in for the Bomber (killer stays anonymous), a target-icon shot for the Guesser that plays inside the meeting, a role card being stolen (or the fail) for the Thief, a claw strike for Jackal and Sidekick, and a wanted poster with the victim's portrait plus a rain of coins for the Bounty Hunter. Wherever possible the scenes reuse TOR's own sounds and sprites, so they feel native. For delayed kills (vampire bite, warlock curse, witch spell) the scene plays at the actual death, never at the marking moment, so a still-living marked player is never tipped off; those death scenes show the killer figure in the real player colour, since ghosts see all roles anyway.</p>",
            de: "<p>Zehn TOR-Spezialkill-Rollen bekommen zwölf eigene Szenen: ein Western-Duell für den Sheriff (plus eine Fehlzündungs-Szene, wenn der Schuss nach hinten losgeht), Fangzähne und Knoblauch für den Vampire, ein brennendes Sigil für den Warlock, Hut und Funkenstrom für die Witch, ein Katana-Streich mit Teleport für den Ninja, eine hörbar heranrollende Bombe für den Bomber (der Killer bleibt anonym), ein Zielscheiben-Schuss für den Guesser, der im Meeting spielt, eine gestohlene Rollenkarte (oder der Fehlschlag) für den Thief, ein Krallenhieb für Jackal und Sidekick und ein Steckbrief mit dem Porträt des Opfers plus Münzregen für den Bounty Hunter. Wo möglich nutzen die Szenen TORs eigene Sounds und Sprites, damit sie sich nativ anfühlen. Bei verzögerten Kills (Vampirbiss, Warlock-Fluch, Hexenspruch) spielt die Szene beim tatsächlichen Tod, nie beim Markieren, damit ein noch lebender Markierter nie vorgewarnt wird; diese Todesszenen zeigen die Killer-Figur in der echten Spielerfarbe, da Tote ohnehin alle Rollen sehen.</p>"
          }
        },
        {
          id: "uc-killcutscenes-toggles",
          title: { en: "Host options", de: "Host-Optionen" },
          summary: {
            en: "The host decides for the whole lobby: UC scenes on, TOR scenes off by default, with one switch per role.",
            de: "Der Host entscheidet für die ganze Lobby: UC-Szenen standardmäßig an, TOR-Szenen aus, mit einem Schalter je Rolle."
          },
          body: {
            en: "<p>Since 1.3.0 the kill animations are host options in the TOR settings (General, block \"Unknown's Collection\") and apply to everybody in the lobby; the old local switches are gone. A scene plays when both its family and its role are on. Every scene has the red band of the vanilla kill overlay and a stage shake on every hit.</p>" + tbl(["Option", "Default", "What it does"], [
              ["UC Role Kill Animations (1800)", "On", "Family switch for the UC scenes."],
              ["1801-1808", "On", "Tesla, Saboteur Task Kill, Poisoner, Shade, Maniac Bomb, Werewolf, Monster Hunter, Pelican."],
              ["TOR Role Kill Animations (1810)", "Off", "Family switch for the TOR scenes."],
              ["1811-1820", "On", "Sheriff, Vampire, Warlock, Witch, Ninja, Bomber, Guesser, Thief, Jackal, Bounty Hunter."]
            ]),
            de: "<p>Seit 1.3.0 sind die Kill-Animationen Host-Optionen in den TOR-Einstellungen (General, Block \"Unknown's Collection\") und gelten für alle in der Lobby; die alten lokalen Schalter sind weg. Eine Szene läuft, wenn ihre Familie und ihre Rolle an sind. Jede Szene hat das rote Band des Vanilla-Kill-Overlays und bei jedem Treffer ein Wackeln der Bühne.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["UC Role Kill Animations (1800)", "On", "Familienschalter für die UC-Szenen."],
              ["1801-1808", "On", "Tesla, Saboteur Task Kill, Poisoner, Shade, Maniac Bomb, Werewolf, Monster Hunter, Pelican."],
              ["TOR Role Kill Animations (1810)", "Off", "Familienschalter für die TOR-Szenen."],
              ["1811-1820", "On", "Sheriff, Vampire, Warlock, Witch, Ninja, Bomber, Guesser, Thief, Jackal, Bounty Hunter."]
            ])
          }
        }
      ]
    },
    {
      id: "uc-hats",
      title: { en: "Cosmetics", de: "Kosmetik" },
      intro: {
        en: "Three UC-exclusive hats appear in TOR's hat shop without touching TOR — Virus, an animated billboard and the full-body Werewolf costume — plus one more player colour.",
        de: "Drei UC-exklusive Hüte erscheinen in TORs Hut-Shop, ohne TOR anzufassen — Virus, eine animierte Werbetafel und das Ganzkörper-Werewolf-Kostüm — dazu eine weitere Spielerfarbe."
      },
      entries: [
        {
          id: "uc-colour-grant",
          title: { en: "The host can ask for a colour change", de: "Der Host kann um einen Farbwechsel bitten" },
          summary: {
            en: "A host-side list of the lobby, a colour grid, and a question the player has to say yes to.",
            de: "Eine Host-Liste der Lobby, ein Farbraster, und eine Frage, zu der der Spieler ja sagen muss."
          },
          body: {
            en: "<p>In the lobby the host gets a panel listing everyone, each as a small crewmate in their current colour. Picking a player opens the full palette (including the colours this mod adds) with every entry drawn as a crewmate rather than a square, because a bean is what anybody will actually be looking at. Choosing one sends that player a question, and the question shows their crewmate as it is now beside the one they would become.</p><p><strong>Consent is the design, not a courtesy.</strong> A colour is the one thing in a lobby that belongs to the player rather than to the round, and a host who can simply reassign it can grief with it, with no undo the player controls. So the host never sets a colour here: he asks. The request goes to the target, the target answers, and only an accepted answer is carried out: by the host, because colour assignment is host-authoritative in Among Us. A declined or unanswered request changes nothing.</p><p>Two things the list says out loud rather than leaving the host to wonder about: a player <em>without</em> this mod cannot be asked at all (the prompt is this mod), and a colour that exists only here is offered only while everybody in the room has it: an index other clients cannot resolve is exactly the problem the colour fallback exists for. Both are re-checked when the answer arrives, because the room can change while somebody is deciding.</p><p>Which player is meant is recognised by the account's product user ID first, then the friend code, then the name, so renaming yourself in the lobby does not count as a new player.</p>",
            de: "<p>In der Lobby bekommt der Host eine Liste aller Spieler, jeder als kleiner Crewmate in seiner aktuellen Farbe. Ein Klick auf einen Spieler öffnet die volle Palette (inklusive der Farben, die dieser Mod ergänzt) jeder Eintrag als Crewmate gezeichnet statt als Quadrat, denn eine Bohne ist das, was am Ende alle ansehen. Die Auswahl schickt diesem Spieler eine Frage, und die Frage zeigt seinen Crewmate wie er jetzt ist neben dem, der er würde.</p><p><strong>Die Zustimmung ist der Entwurf, keine Höflichkeit.</strong> Die Farbe ist das Einzige in einer Lobby, das dem Spieler gehört und nicht der Runde, und ein Host, der sie einfach umsetzen kann, kann damit ärgern: ohne Rückgängig, das der Spieler in der Hand hätte. Der Host setzt hier also nie eine Farbe: er fragt. Die Anfrage geht ans Ziel, das Ziel antwortet, und nur eine angenommene Antwort wird ausgeführt: vom Host, weil Farbvergabe in Among Us host-autoritativ ist. Eine abgelehnte oder unbeantwortete Anfrage ändert nichts.</p><p>Zwei Dinge sagt die Liste ausdrücklich, statt den Host rätseln zu lassen: Ein Spieler <em>ohne</em> diesen Mod kann gar nicht gefragt werden (die Rückfrage ist dieser Mod), und eine Farbe, die es nur hier gibt, wird nur angeboten, solange alle im Raum sie haben: ein Index, den andere Clients nicht auflösen können, ist genau das Problem, für das der Farb-Fallback existiert. Beides wird beim Eintreffen der Antwort erneut geprüft, weil sich der Raum ändern kann, während jemand überlegt.</p><p>Welcher Spieler gemeint ist, wird zuerst an der Produkt-User-ID des Accounts erkannt, dann am Friend-Code, dann am Namen; wer sich in der Lobby umbenennt, zählt also nicht als neuer Spieler.</p>"
          }
        },
        {
          id: "uc-colour-purpur",
          title: { en: "Purpur, and the fallback behind it", de: "Purpur, und der Fallback dahinter" },
          summary: {
            en: "One more player colour — which nobody may wear while somebody in the lobby is missing the mod.",
            de: "Eine weitere Spielerfarbe — die niemand tragen darf, solange jemand in der Lobby den Mod nicht hat."
          },
          body: {
            en: "<p><strong>Purpur</strong> (#9D00FF) is a vivid violet, added to the palette the way TOR adds its own colours. The nearest colour already in that palette is TOR's Fuchsia (#A41181), far enough away to tell the two apart on a crewmate.</p><p>It needed a guard, and the reason is worth stating plainly: a player colour is an <em>index</em> into the colour array, and that array is only as long as the mods present made it — vanilla ends at 17, TOR appends up to 41, this adds one more at 42. The index is what travels over the network, so a client whose array stops at 41 and is told <em>colour 42</em> reads past the end of it while drawing. The version handshake blocks the game from STARTING when somebody is missing the mod, but it does not stop them JOINING, and the colour is already on screen in the lobby.</p><p>So two things happen the moment such a client is in the room. <strong>Nobody keeps the colour:</strong> the host moves anyone wearing it to the nearest colour that exists without this mod, worked out at runtime rather than hard-coded, and skipping onwards if that one is taken. <strong>Nobody can pick it:</strong> the chip disappears from the colour tab, using the mechanism TOR\'s own tab builder already has — it lays out only the chips it knows about and switches off the rest. In the main menu there is no lobby to be unsafe in, so the colour is selectable there as normal.</p>",
            de: "<p><strong>Purpur</strong> (#9D00FF) ist ein kräftiges Violett, der Palette auf demselben Weg hinzugefügt, auf dem TOR seine eigenen Farben ergänzt. Die nächstgelegene Farbe, die es dort schon gibt, ist TORs Fuchsia (#A41181) — weit genug weg, um beide auf einem Crewmate zu unterscheiden.</p><p>Es brauchte eine Absicherung, und der Grund gehört klar gesagt: Eine Spielerfarbe ist ein <em>Index</em> in das Farb-Array, und das ist nur so lang, wie die vorhandenen Mods es gemacht haben — Vanilla endet bei 17, TOR hängt bis 41 an, hier kommt eine weitere bei 42 dazu. Über das Netz geht der Index, also liest ein Client, dessen Array bei 41 endet und dem <em>Farbe 42</em> gesagt wird, beim Zeichnen daneben. Der Versions-Handshake blockiert den START, wenn jemandem der Mod fehlt, aber nicht das BEITRETEN — und in der Lobby ist die Farbe längst zu sehen.</p><p>Deshalb passieren zwei Dinge, sobald so ein Client im Raum ist. <strong>Niemand behält die Farbe:</strong> Der Host schiebt jeden, der sie trägt, auf die nächstgelegene Farbe, die es auch ohne diesen Mod gibt — zur Laufzeit ermittelt statt fest verdrahtet, und weitergesucht, falls sie belegt ist. <strong>Niemand kann sie wählen:</strong> Der Farbchip verschwindet aus dem Tab, über den Mechanismus, den TORs eigener Tab-Aufbau schon mitbringt — er legt nur die Chips aus, die er kennt, und schaltet den Rest ab. Im Hauptmenü gibt es keine Lobby, in der etwas unsicher sein könnte, dort ist die Farbe also ganz normal wählbar.</p>"
          }
        },
        {
          id: "uc-hats-online",
          title: { en: "Online hats", de: "Online-Hüte" },
          summary: {
            en: "New hats arrive without a mod update and appear in the hat tab right away.",
            de: "Neue Hüte kommen ohne Mod-Update an und erscheinen sofort im Hut-Reiter."
          },
          body: {
            en: "<p>Unknown's Collection reads a hat list from its asset repository at start, on every lobby join (at most once a minute) and when the author types <code>/loadhats</code> (that also makes everyone in the lobby reload). New hats appear in the hat tab right away. A hat that changes is swapped on the spot, so whoever wears it sees the new look at once. A removed hat stays until the next start (The Other Roles cannot unregister a hat).</p><p>Every file is checked by size and SHA-256 and kept in <code>BepInEx/uc-assets/extra</code>, so the hats also work offline after the first download. Nothing here touches gameplay: no options, nothing the host decides.</p>",
            de: "<p>Unknown's Collection liest beim Start, bei jedem Lobby-Beitritt (höchstens einmal pro Minute) und wenn der Autor <code>/loadhats</code> tippt (das lässt auch alle in der Lobby neu laden) eine Hutliste aus seinem Asset-Repository. Neue Hüte erscheinen sofort im Hut-Reiter. Ein Hut, der sich ändert, wird auf der Stelle ausgetauscht, wer ihn trägt, sieht das neue Aussehen also sofort. Ein entfernter Hut bleibt bis zum nächsten Start (The Other Roles kann einen Hut nicht abmelden).</p><p>Jede Datei wird auf Größe und SHA-256 geprüft und in <code>BepInEx/uc-assets/extra</code> aufbewahrt, die Hüte funktionieren nach dem ersten Download also auch offline. Nichts davon berührt das Gameplay: keine Optionen, nichts, was der Host entscheidet.</p>"
          }
        },
        {
          id: "uc-cosmetics-host",
          title: { en: "Host tools can change hat, skin, visor and pet", de: "Host-Werkzeuge können Hut, Skin, Visor und Pet ändern" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "In the lobby and mid-round: the host sends the change over Unknown's Collection and every client applies it locally.",
            de: "In der Lobby und mitten in der Runde: Der Host schickt die Änderung über Unknown's Collection, und jeder Client wendet sie lokal an."
          },
          body: {
            en: "<p>Host tools can change a player's hat, skin, visor and pet, in the lobby and mid-round. Mid-round the game's own way is closed (the server only allows cosmetics in the lobby), so the host sends the change over Unknown's Collection and every client applies it locally.</p><ul><li>The player's default outfit is changed, so the resets after Morphling, Camouflager, Copycat, Skinwalker and the Fungle mushroom sabotage show the new look.</li><li>While any of these disguises is active on that player, the visible look stays the disguise until it ends; then the new look appears.</li><li>Only from the host and only when every player has this version. Nothing changes for players without such a tool.</li></ul>",
            de: "<p>Host-Werkzeuge können Hut, Skin, Visor und Pet eines Spielers ändern, in der Lobby und mitten in der Runde. Mitten in der Runde ist der eigene Weg des Spiels versperrt (der Server erlaubt Kosmetik nur in der Lobby), also schickt der Host die Änderung über Unknown's Collection, und jeder Client wendet sie lokal an.</p><ul><li>Das Standard-Outfit des Spielers wird geändert, die Rücksetzungen nach Morphling, Camouflager, Copycat, Skinwalker und der Pilz-Sabotage auf Fungle zeigen also das neue Aussehen.</li><li>Solange eine dieser Verkleidungen auf dem Spieler aktiv ist, bleibt das sichtbare Aussehen die Verkleidung, bis sie endet; dann erscheint das neue Aussehen.</li><li>Nur vom Host und nur, wenn jeder Spieler diese Version hat. Für Spieler ohne ein solches Werkzeug ändert sich nichts.</li></ul>"
          }
        },
        {
          id: "uc-hats-set",
          title: { en: "Virus, Werbetafel & Werewolf", de: "Virus, Werbetafel & Werewolf" },
          summary: {
            en: "A spiked virus silhouette, a six-frame blinking billboard worn on the back, and the werewolf full-body costume with glowing eyes, calibrated against the real in-game silhouette.",
            de: "Eine Stachel-Virus-Silhouette, eine sechs Frames blinkende Werbetafel auf dem Rücken und das Ganzkörper-Werewolf-Kostüm mit Glüh-Augen, kalibriert an der echten In-Game-Silhouette."
          },
          body: {
            en: "<p><strong>Virus</strong> wraps the whole crewmate in a ring of spikes and pustules; <strong>Werbetafel</strong> is an animated billboard blinking through six frames behind the player; <strong>Werewolf</strong> is the full side-profile beast with six animated eye-glow frames, including a proper climb pose. All three were calibrated against the game's real crewmate silhouette (measured from in-game screenshots), so they sit exactly on the body instead of floating around it. Technically the plugin extracts the sprites to TOR's hat folder and registers them through TOR's own custom-hat pipeline via reflection: TOR's source stays untouched, and the hats behave like any other custom hat in the shop. While the Werewolf role is enabled in the lobby, the Werewolf hat is locked in the wardrobe so the transformation stays unambiguous.</p>",
            de: "<p><strong>Virus</strong> hüllt den ganzen Crewmate in einen Ring aus Stacheln und Pusteln; die <strong>Werbetafel</strong> ist eine animierte Reklametafel, die hinter dem Spieler durch sechs Frames blinkt; <strong>Werewolf</strong> ist die volle Bestie im Seitenprofil mit sechs animierten Augen-Glüh-Frames, inklusive echter Kletter-Pose. Alle drei wurden an der echten Crewmate-Silhouette des Spiels kalibriert (aus In-Game-Screenshots vermessen), sodass sie exakt auf dem Körper sitzen statt darum zu schweben. Technisch extrahiert das Plugin die Sprites in TORs Hut-Ordner und registriert sie per Reflection über TORs eigene Custom-Hat-Pipeline: TORs Quellcode bleibt unangetastet, und die Hüte verhalten sich wie jeder andere Custom-Hut im Shop. Solange die Werewolf-Rolle in der Lobby aktiviert ist, ist der Werewolf-Hut in der Garderobe gesperrt, damit die Verwandlung eindeutig bleibt.</p>"
          }
        }
      ]
    },
    {
      id: "uc-localization",
      title: { en: "Localization & role guide", de: "Lokalisierung & Rollen-Guide" },
      intro: {
        en: "The whole plugin speaks 26 languages, and a searchable in-game role guide explains every UC and TOR role with its own demo scene, in 3D since 1.5.2.",
        de: "Das ganze Plugin spricht 26 Sprachen, und ein durchsuchbarer In-Game-Rollen-Guide erklärt jede UC- und TOR-Rolle mit einer eigenen Demo-Szene, seit 1.5.2 in 3D."
      },
      entries: [
        {
          id: "uc-localization-langs",
          title: { en: "26 languages", de: "26 Sprachen" },
          summary: {
            en: "All UC texts follow the game language (15 vanilla languages) or the shared mod language from Forgotten Fixes (10 extra ones). Role names deliberately stay English.",
            de: "Alle UC-Texte folgen der Spielsprache (15 Vanilla-Sprachen) oder der geteilten Mod-Sprache aus Forgotten Fixes (10 weitere). Rollennamen bleiben bewusst englisch."
          },
          body: {
            en: "<p>Every UC surface (options, buttons, HUD lines, help texts) is translated into 26 languages: the 15 languages the game itself offers follow the game language automatically, 10 extra languages (Turkish, Polish, Czech, Hungarian, Romanian, Swedish, Finnish, Ukrainian, Indonesian, Vietnamese) are available through the shared mod-language setting provided by <a href='useful.html'>Forgotten Fixes</a>. UC follows that shared setting when Forgotten Fixes is installed and works standalone with the vanilla game language otherwise. Role names deliberately stay English in every language, so players in mixed-language lobbies still talk about the same roles.</p>",
            de: "<p>Jede UC-Oberfläche (Optionen, Buttons, HUD-Zeilen, Hilfetexte) ist in 26 Sprachen übersetzt: Die 15 Sprachen des Spiels folgen automatisch der Spielsprache, 10 weitere (Türkisch, Polnisch, Tschechisch, Ungarisch, Rumänisch, Schwedisch, Finnisch, Ukrainisch, Indonesisch, Vietnamesisch) sind über die geteilte Mod-Sprach-Einstellung aus <a href='useful.html'>Forgotten Fixes</a> verfügbar. UC folgt dieser geteilten Einstellung, wenn Forgotten Fixes installiert ist, und läuft sonst standalone mit der Vanilla-Spielsprache. Rollennamen bleiben in allen Sprachen bewusst englisch, damit Spieler in gemischtsprachigen Lobbys über dieselben Rollen reden.</p>"
          }
        },
        {
          id: "uc-localization-guide",
          title: { en: "The role guide", de: "Der Rollen-Guide" },
          summary: {
            en: "An in-game help menu covering every UC and TOR role and modifier (94 in 1.5.2), each with its own 3D demo, plus live search and a language toggle.",
            de: "Ein In-Game-Hilfemenü über jede UC- und TOR-Rolle und jeden Modifier (94 in 1.5.2), jede mit eigener 3D-Demo, plus Live-Suche und Sprach-Umschalter."
          },
          body: {
            en: "<p>The help menu covers every role in the lobby: 17 UC roles and 56 TOR roles, each entry with a description and a <strong>hand-choreographed demo vignette</strong>, a tiny animated scene of crewmates acting out the role's mechanic. A live search filters the list as you type (the search field requires a click to focus and only blocks player movement while you are actually typing), the list scrolls with the mouse wheel, and a toggle switches the guide between English and the active language on the fly.</p><p><strong>3D demos (1.5.2).</strong> Every role and modifier in the \"?\" help menu (all 94, Unknown's Collection and The Other Roles) plays a small 3D animation on its card instead of the flat 2D vignette: a 4-second loop at 24 fps that acts out the role's main mechanic. Nothing is downloaded until you open a role: its demo (about 200 KB on average, never more than 400 KB) loads from the Unknown's Collection asset repository in about a second and lives only in memory, nothing is written to disk. A demo you have not looked at for 10 minutes is unloaded again, at most four stay loaded, and everything is gone when you close the game. While a demo loads, without an internet connection or if a file fails its check, the card shows the familiar 2D demo; after a failed download the mod waits a minute before it tries again. New or improved demos can be published without a mod update. Many demos show only a role's core mechanic.</p><p><strong>Game look (1.5.2).</strong> The role guide and the colour change use the game's own menu look: the settings window, the title in the game's font, the white X, flat buttons and neutral greys. The \"?\" does not open through another mod's menu, and with the guide open, clicks do not reach the game's buttons underneath (like START); walking still works.</p>",
            de: "<p>Das Hilfemenü deckt jede Rolle der Lobby ab: 17 UC-Rollen und 56 TOR-Rollen, jeder Eintrag mit Beschreibung und einer <strong>handchoreografierten Demo-Vignette</strong>, einer kleinen animierten Szene, in der Crewmates die Mechanik der Rolle vorspielen. Eine Live-Suche filtert die Liste beim Tippen (das Suchfeld braucht einen Klick zum Fokussieren und blockiert die Spielerbewegung nur, während du wirklich tippst), die Liste scrollt mit dem Mausrad, und ein Umschalter wechselt den Guide fliegend zwischen Englisch und der aktiven Sprache.</p><p><strong>3D-Demos (1.5.2).</strong> Jede Rolle und jeder Modifier im \"?\"-Hilfemenü (alle 94, Unknown's Collection und The Other Roles) spielt auf ihrer Karte eine kleine 3D-Animation statt der flachen 2D-Vignette: eine 4-Sekunden-Schleife mit 24 Bildern pro Sekunde, die die Hauptmechanik der Rolle vorspielt. Heruntergeladen wird erst, wenn du eine Rolle öffnest: Ihre Demo (im Schnitt etwa 200 KB, nie mehr als 400 KB) kommt in etwa einer Sekunde aus dem Asset-Repository von Unknown's Collection und liegt nur im Arbeitsspeicher, auf die Platte wird nichts geschrieben. Eine Demo, die du 10 Minuten nicht angesehen hast, wird wieder entladen, höchstens vier bleiben geladen, und beim Schließen des Spiels ist alles weg. Während eine Demo lädt, ohne Internet oder wenn eine Datei ihre Prüfung nicht besteht, zeigt die Karte die bekannte 2D-Demo; nach einem fehlgeschlagenen Download wartet die Mod eine Minute bis zum nächsten Versuch. Neue oder verbesserte Demos kommen ohne Mod-Update. Viele Demos zeigen nur die Kernmechanik einer Rolle.</p><p><strong>Look des Spiels (1.5.2).</strong> Rollen-Guide und Farbwechsel nutzen den Menü-Look des Spiels: das Einstellungsfenster, den Titel in der Schrift des Spiels, das weiße X, flache Knöpfe und neutrale Grautöne. Das \"?\" öffnet sich nicht durch das Menü einer anderen Mod, und bei offenem Guide erreichen Klicks die Knöpfe des Spiels darunter nicht (etwa START); laufen geht weiter.</p>"
          }
        }
      ]
    },
    {
      id: "uc-fx",
      title: { en: "Visuals & audio (1.0.1.60)", de: "Visuals & Audio (1.0.1.60)" },
      intro: {
        en: "1.0.1.60 is a full audiovisual overhaul: every ability now has dedicated particle effects and sound, world-anchored cues play in positional stereo, and all sounds and icons were rebuilt against a hard quality gate.",
        de: "1.0.1.60 ist eine komplette audiovisuelle Überarbeitung: Jede Fähigkeit hat jetzt eigene Partikeleffekte und Sound, weltverankerte Cues spielen in positionalem Stereo, und alle Sounds und Icons wurden gegen ein hartes Qualitäts-Gate neu gebaut."
      },
      entries: [
        {
          id: "uc-fx-music",
          title: { en: "Music: the Music slider and your own reactor track", de: "Musik: der Music-Regler und dein eigener Reaktor-Titel" },
          summary: {
            en: "All music of Unknown's Collection plays on the game's music channel, and with Forgotten Fixes you can pick your own reactor track.",
            de: "Die ganze Musik von Unknown's Collection läuft auf dem Musik-Kanal des Spiels, und mit Forgotten Fixes kannst du einen eigenen Reaktor-Titel wählen."
          },
          body: {
            en: "<p><strong>Music slider.</strong> Role cues and the reactor music used to play on the effects channel, so the game's Music slider ignored them while the effects slider changed them. They now play on the game's music channel; fade-ins, fade-outs and resuming at the same position work as before. Together with Forgotten Fixes 1.5.1 the Music slider controls all mod music.</p><p><strong>Your own reactor music.</strong> With Forgotten Fixes 1.5.1 or newer, its music panel has a <em>Reactor</em> tab. A track picked there replaces the whole score: it loops from the alarm until the sabotage ends and then fades out, with no intro, no finale on the blast and no all-clear. <em>Default</em> keeps the score of Unknown's Collection with its six loops. It works for the reactor and the laboratory meltdown. The choice is local, nobody else hears it and nothing goes over the network. The reactor music volume is set per player in the same tab (up to 1.0, the score's own level is 0.6). Nothing changes without Forgotten Fixes or with Reactor Music switched off.</p>",
            de: "<p><strong>Music-Regler.</strong> Rollen-Cues und die Reaktor-Musik liefen früher auf dem Effekt-Kanal, sodass der Music-Regler des Spiels sie ignorierte, während der Effekt-Regler sie veränderte. Sie laufen jetzt auf dem Musik-Kanal des Spiels; Ein- und Ausblenden und das Fortsetzen an derselben Stelle funktionieren wie zuvor. Zusammen mit Forgotten Fixes 1.5.1 steuert der Music-Regler die ganze Mod-Musik.</p><p><strong>Deine eigene Reaktor-Musik.</strong> Mit Forgotten Fixes ab 1.5.1 hat dessen Musik-Panel einen Reiter <em>Reactor</em>. Ein dort gewählter Titel ersetzt die ganze Musik: Er läuft ab dem Alarm in Schleife, bis die Sabotage endet, und blendet dann aus, ohne Intro, ohne Finale beim Knall und ohne Entwarnung. <em>Default</em> behält die Musik von Unknown's Collection mit ihren sechs Schleifen. Das gilt für die Reaktor- und die Labor-Kernschmelze. Die Wahl ist lokal, niemand sonst hört sie, und nichts geht übers Netz. Die Lautstärke der Reaktor-Musik stellt jeder Spieler im selben Reiter ein (bis 1.0, die Musik selbst liegt bei 0.6). Ohne Forgotten Fixes oder bei ausgeschaltetem Reactor Music ändert sich nichts.</p>"
          }
        },
        {
          id: "uc-fx-audio",
          title: { en: "Positional stereo audio", de: "Positionaler Stereo-Sound" },
          summary: {
            en: "World-anchored sounds pan left/right by where they happen and fade smoothly with distance — a door slam to your left sounds like it.",
            de: "Weltverankerte Sounds pannen nach links/rechts, je nachdem wo sie passieren, und blenden weich mit der Distanz aus — ein Türknall links klingt auch links."
          },
          body: {
            en: "<p>Every world-anchored cue (door slams, kill bursts, relic pickups, explosions …) now pans in the stereo field based on where it happens relative to you and follows a smooth distance falloff instead of a linear ramp. Purely private cues stay centered and local. 31 new sounds were added — from the Tesla's geiger-style countdown to the Saboteur's complete search-&-defuse minigame sound set — and every single sound passes an automated quality gate (no clicks, consistent loudness, real stereo width, seamless fuse loop).</p>",
            de: "<p>Jeder weltverankerte Cue (Türknallen, Kill-Bursts, Relikt-Pickups, Explosionen …) pannt jetzt im Stereobild danach, wo er relativ zu dir passiert, und folgt einem weichen Distanz-Falloff statt einer linearen Rampe. Rein private Cues bleiben zentriert und lokal. 31 neue Sounds kamen dazu — vom Geigerzähler-Countdown der Tesla bis zum kompletten Sound-Set des Such-&-Entschärf-Minispiels des Saboteurs — und jeder einzelne Sound besteht ein automatisiertes Qualitäts-Gate (keine Klicks, konsistente Lautheit, echte Stereo-Breite, nahtloser Zündschnur-Loop).</p>"
          }
        },
        {
          id: "uc-fx-feedback",
          title: { en: "Feedback for every ability", de: "Feedback für jede Fähigkeit" },
          summary: {
            en: "Previously silent moments now land: Tesla's double-kill lightning chain, Maniac's explosion burst, clone materialize/dissolve, manifest kill-reveal, shield auras, promotion reveals and more.",
            de: "Vorher stumme Momente sitzen jetzt: Teslas Doppel-Kill-Blitzkette, Maniacs Explosions-Burst, Klon-Materialisierung/-Auflösung, Manifest-Kill-Reveal, Schild-Auren, Beförderungs-Reveals und mehr."
          },
          body: {
            en: "<p>Highlights: the Tesla's double kill fires spark bursts at both victims joined by a crackling lightning chain; the Maniac's bomb gets a real explosion burst and a fuse that audibly escalates toward zero; the Illusionist's clone materializes and dissolves with a shimmer instead of popping in and out; killing a Poltergeist manifest triggers a distinct reveal instead of a quiet poof; and mid-game role promotions get a golden reveal flash. Private information stays private: shield auras, range rings, markers and confirmation cues are rendered strictly for the player they belong to.</p>",
            de: "<p>Highlights: Teslas Doppel-Kill zündet Funken-Bursts an beiden Opfern, verbunden durch eine knisternde Blitzkette; die Bombe des Maniac bekommt einen echten Explosions-Burst und eine Zündschnur, die hörbar Richtung null eskaliert; der Klon des Illusionist materialisiert und löst sich mit einem Schimmer auf, statt ein- und auszuploppen; ein Kill auf den Poltergeist-Manifest löst ein eigenes Reveal aus statt eines leisen Poofs; und Beförderungen im laufenden Spiel bekommen einen goldenen Reveal-Flash. Private Information bleibt privat: Schild-Auren, Reichweiten-Ringe, Marker und Bestätigungs-Cues werden strikt nur für den Spieler gerendert, dem sie gehören.</p>"
          }
        },
        {
          id: "uc-fx-icons",
          title: { en: "Sharper button icons", de: "Schärfere Button-Icons" },
          summary: {
            en: "Nine icons were redrawn for legibility at real button size — trap teeth, playback, record, mask, hex and more read cleanly at 50 px now.",
            de: "Neun Icons wurden für Lesbarkeit in echter Button-Größe neu gezeichnet — Fallen-Zähne, Playback, Record, Maske, Hex und mehr sind bei 50 px jetzt sauber erkennbar."
          },
          body: {
            en: "<p>All button icons follow the TOR comic-burst style with each role's identity color. Nine were redrawn specifically for legibility at actual in-game button size (~50 px): fewer, bolder trap teeth; a larger play glyph and a tinted echo crewmate on the Illusionist icons; a clearer REC lamp; a magenta mask that separates from the red burst; a bolder hex spiral; and cleaner pass, hand, drain and collect icons.</p>",
            de: "<p>Alle Button-Icons folgen dem TOR-Comic-Burst-Stil mit der Identitätsfarbe der jeweiligen Rolle. Neun wurden gezielt für die Lesbarkeit in echter In-Game-Button-Größe (~50 px) neu gezeichnet: weniger, dafür kräftigere Fallen-Zähne; ein größeres Play-Symbol und ein getöntes Echo-Crewmate auf den Illusionist-Icons; eine klarere REC-Lampe; eine Magenta-Maske, die sich vom roten Burst abhebt; eine kräftigere Hex-Spirale; und sauberere Pass-, Hand-, Drain- und Collect-Icons.</p>"
          }
        }
      ]
    },
    {
      id: "uc-options",
      title: { en: "Local switches (Mod Options)", de: "Lokale Schalter (Mod Options)" },
      intro: {
        en: "Per-player switches for effects and music on the Unknown's Collection page of TOR's Mod Options.",
        de: "Schalter pro Spieler für Effekte und Musik auf der Unknown's-Collection-Seite von TORs Mod Options."
      },
      entries: [
        {
          id: "uc-options-toggles",
          title: { en: "The Unknown's Collection page", de: "Die Unknown's-Collection-Seite" },
          badges: [{ en: "Local only", de: "Nur lokal" }],
          summary: {
            en: "Four local switches of Unknown's Collection, plus the switches other mods register there.",
            de: "Vier lokale Schalter von Unknown's Collection, dazu die Schalter, die andere Mods dort anmelden."
          },
          body: {
            en: "<p>The <em>Unknown's Collection</em> page in TOR's <em>Mod Options...</em> holds local on/off switches that only change what you see and hear: <strong>Bug Win Glitch Effects</strong>, <strong>Werewolf Form Music</strong>, <strong>Pelican Hunt Music</strong> and <strong>Reactor Music</strong>. (The reactor score also has a host option that decides whether it plays at all in a round; this switch only mutes it for you.)</p><p>Since 1.3.2 the page also shows local switches that other mods register. The first ones come from Forgotten Fixes: the <strong>VIP scream</strong> and the <strong>Own Fail Sound</strong> switch. Without such a mod the page looks exactly as before.</p><p class='note'>For mod authors: AppDomain data <code>Unknowns.Options.Toggles</code> is a <code>List&lt;object&gt;</code>; each entry is <code>object[] { Func&lt;string&gt; title, Func&lt;bool&gt; get, Action&lt;bool&gt; set }</code>. Only BCL types, no compile-time dependency either way. The page reads the list every time it opens, so load order does not matter.</p>",
            de: "<p>Die Seite <em>Unknown's Collection</em> in TORs <em>Mod Options...</em> enthält lokale An/Aus-Schalter, die nur ändern, was du siehst und hörst: <strong>Bug Win Glitch Effects</strong>, <strong>Werewolf Form Music</strong>, <strong>Pelican Hunt Music</strong> und <strong>Reactor Music</strong>. (Die Reaktor-Musik hat außerdem eine Host-Option, die entscheidet, ob sie in einer Runde überhaupt spielt; dieser Schalter schaltet sie nur für dich stumm.)</p><p>Seit 1.3.2 zeigt die Seite auch lokale Schalter, die andere Mods anmelden. Die ersten kommen von Forgotten Fixes: der <strong>VIP-Schrei</strong> und der Schalter <strong>Own Fail Sound</strong>. Ohne eine solche Mod sieht die Seite aus wie zuvor.</p><p class='note'>Für Mod-Autoren: AppDomain-Daten <code>Unknowns.Options.Toggles</code> ist eine <code>List&lt;object&gt;</code>; jeder Eintrag ist <code>object[] { Func&lt;string&gt; title, Func&lt;bool&gt; get, Action&lt;bool&gt; set }</code>. Nur BCL-Typen, keine Abhängigkeit zur Kompilierzeit in beide Richtungen. Die Seite liest die Liste bei jedem Öffnen, die Ladereihenfolge spielt also keine Rolle.</p>"
          }
        }
      ]
    },
    {
      id: "uc-roledraft",
      title: { en: "Role Draft support", de: "Role-Draft-Unterstützung" },
      intro: {
        en: "All Unknown's Collection impostor roles plus the Collector and the Pelican are pickable in TOR's Role Draft — integrated entirely from the plugin without touching TOR's source.",
        de: "Alle Unknown's-Collection-Impostor-Rollen plus der Collector und der Pelican sind in TORs Role Draft wählbar — komplett aus dem Plugin integriert, ohne TORs Quellcode anzufassen."
      },
      entries: [
        {
          id: "uc-roledraft-pick",
          title: { en: "All impostor roles + Collector & Pelican draftable", de: "Alle Impostor-Rollen + Collector & Pelican draftbar" },
          badges: [{ en: "Draftable", de: "Draftbar" }],
          summary: {
            en: "With Role Draft on, all ten Unknown's Collection impostor roles — Tesla, Saboteur, Silencer, Poisoner, Illusionist, Maniac, Shade, Manipulator, Werewolf and Auditor — plus the neutral Collector and Pelican appear as picks instead of being assigned by the usual random promotion.",
            de: "Mit aktivem Role Draft erscheinen alle zehn Unknown's-Collection-Impostor-Rollen — Tesla, Saboteur, Silencer, Poisoner, Illusionist, Maniac, Shade, Manipulator, Werewolf und Auditor — plus die neutralen Collector und Pelican als Picks, statt über die übliche Zufalls-Beförderung vergeben zu werden."
          },
          body: {
            en: "<p>When TOR's <strong>Role Draft</strong> is enabled, all enabled Unknown's Collection impostor roles — <strong>The Tesla</strong>, <strong>The Saboteur</strong>, <strong>The Silencer</strong>, <strong>The Poisoner</strong>, <strong>The Illusionist</strong>, <strong>The Maniac</strong>, <strong>The Shade</strong>, <strong>The Manipulator</strong>, <strong>The Werewolf</strong> and <strong>The Auditor</strong> — plus the neutral <strong>Collector</strong> and <strong>Pelican</strong> become regular picks (max one each per game), and the random promotion is suppressed so the draft decides. The Poltergeist and the Hunter are deliberately not draftable — neither is a starting role. The integration lives entirely in the plugin via Harmony patches — TOR's source is untouched. (In the draft list the impostor buttons use the impostor red so the faction filter shows them; each role's own colour returns in-game.)</p>",
            de: "<p>Ist TORs <strong>Role Draft</strong> aktiv, werden alle aktivierten Unknown's-Collection-Impostor-Rollen — <strong>The Tesla</strong>, <strong>The Saboteur</strong>, <strong>The Silencer</strong>, <strong>The Poisoner</strong>, <strong>The Illusionist</strong>, <strong>The Maniac</strong>, <strong>The Shade</strong>, <strong>The Manipulator</strong>, <strong>The Werewolf</strong> und <strong>The Auditor</strong> — plus die neutralen <strong>Collector</strong> und <strong>Pelican</strong> zu normalen Picks (max. je einer pro Spiel), und die Zufalls-Beförderung wird unterdrückt, damit der Draft entscheidet. Poltergeist und Hunter sind bewusst nicht draftbar — beides sind keine Startrollen. Die Integration liegt komplett im Plugin via Harmony-Patches — TORs Quellcode bleibt unangetastet. (In der Draft-Liste sind die Impostor-Buttons impostor-rot, damit der Fraktionsfilter sie zeigt; im Spiel kehrt die jeweilige Eigenfarbe zurück.)</p>"
          }
        }
      ]
    },
    {
      id: "uc-versioning",
      title: { en: "Versioning & updater", de: "Versionierung & Updater" },
      entries: [
        {
          id: "uc-assets",
          title: { en: "Much smaller download: assets load in the background", de: "Deutlich kleinerer Download: Assets laden im Hintergrund" },
          summary: {
            en: "The DLL shrank from 17.4 MB to 5.1 MB; animations, hats, the Void eject scene and music come from a public asset repository.",
            de: "Die DLL schrumpfte von 17,4 MB auf 5,1 MB; Animationen, Hüte, die Void-Rauswurfszene und Musik kommen aus einem öffentlichen Asset-Repository."
          },
          body: {
            en: "<p>Until 1.3.3 every update brought the complete DLL again, with all button animations, hats, eject pictures and music, even when only one line of code had changed. These files now live in the public repository <a href='https://github.com/DaUnknown-0/UnknownsCollection-Assets'>UnknownsCollection-Assets</a> and are downloaded in the background, which makes the DLL 5.1 MB instead of 17.4 MB.</p><ul><li>On the first start after the update, about 12 MB are fetched once into <code>BepInEx/uc-assets</code>. Every file is checked against size and SHA-256; later updates of the mod only download files that really changed.</li><li>Moved out: the animated button icons, the hats (Virus, Billboard, Werewolf, Hunter), the Void eject scene, the music (werewolf form, pelican hunt, reactor) and twelve longer sounds such as the Tesla warning and the Collector win.</li><li>Kept inside the DLL: translations, buttons, icons, kill overlays and short sounds, so everything you need right at the start is there immediately.</li><li><strong>Without internet everything still works.</strong> Buttons show their still icon, hats use the copy that is already in <code>TheOtherHats</code>, the Void eject stays plain and the moved sounds are silent. As soon as the download arrives, even later in the session, the pictures appear. If the download keeps failing, the mod writes one warning to the log and stops trying for this session.</li><li>Old files in <code>BepInEx/uc-assets</code> that the current version does not know, files with a wrong checksum and half-finished downloads are deleted. Only that folder is touched.</li></ul>",
            de: "<p>Bis 1.3.3 brachte jedes Update die komplette DLL erneut, mit allen Knopf-Animationen, Hüten, Rauswurf-Bildern und Musik, selbst wenn sich nur eine Codezeile geändert hatte. Diese Dateien liegen jetzt im öffentlichen Repository <a href='https://github.com/DaUnknown-0/UnknownsCollection-Assets'>UnknownsCollection-Assets</a> und werden im Hintergrund geladen, wodurch die DLL 5,1 MB statt 17,4 MB groß ist.</p><ul><li>Beim ersten Start nach dem Update werden einmalig etwa 12 MB nach <code>BepInEx/uc-assets</code> geholt. Jede Datei wird gegen Größe und SHA-256 geprüft; spätere Updates der Mod laden nur Dateien, die sich wirklich geändert haben.</li><li>Ausgelagert: die animierten Knopf-Icons, die Hüte (Virus, Werbetafel, Werewolf, Hunter), die Rauswurfszene des Void, die Musik (Werwolf-Form, Pelikan-Jagd, Reaktor) und zwölf längere Sounds wie die Tesla-Warnung und der Collector-Sieg.</li><li>In der DLL geblieben: Übersetzungen, Knöpfe, Icons, Kill-Overlays und kurze Sounds, alles, was du gleich am Anfang brauchst, ist also sofort da.</li><li><strong>Ohne Internet funktioniert trotzdem alles.</strong> Knöpfe zeigen ihr Standbild, Hüte nutzen die Kopie, die schon in <code>TheOtherHats</code> liegt, der Void-Rauswurf bleibt schlicht und die ausgelagerten Sounds sind stumm. Sobald der Download eintrifft, auch später in der Sitzung, erscheinen die Bilder. Schlägt der Download dauerhaft fehl, schreibt die Mod eine Warnung ins Log und versucht es in dieser Sitzung nicht mehr.</li><li>Alte Dateien in <code>BepInEx/uc-assets</code>, die die aktuelle Version nicht kennt, Dateien mit falscher Prüfsumme und halbfertige Downloads werden gelöscht. Angefasst wird nur dieser Ordner.</li></ul>"
          }
        },
        {
          id: "uc-channels",
          title: { en: "Stable & test channels", de: "Stable- & Test-Kanäle" },
          summary: {
            en: "vX.Y.Z = stable, vX.Y.Z.W = test build. A channel-aware updater follows the shared Test Versions toggle.",
            de: "vX.Y.Z = stable, vX.Y.Z.W = Test-Build. Ein kanal-bewusster Updater folgt dem geteilten Test-Versionen-Schalter."
          },
          body: {
            en: "<p>Releases use <code>vX.Y.Z</code> for stable and <code>vX.Y.Z.W</code> for test builds (the 4th part is the test number, published as a GitHub pre-release). The shared <strong>Test Versions</strong> toggle in the Mod Manager (off by default) controls whether the <code>.W</code> suffix is shown and which channel the updater follows: off → newest stable, on → newest test build, but only when it is genuinely ahead of the latest stable. A stable <code>vX.Y.Z</code> always supersedes its own test builds.</p><p>Since 1.5.2 incoming messages are checked against their real sender (for example, a Tesla pair must be living players not charged before), and the updater only replaces the plugin with a real plugin file and gives up after a timeout. Sounds go to the game in small pieces instead of one large array per clip, so memory no longer grows every round.</p>",
            de: "<p>Releases nutzen <code>vX.Y.Z</code> für Stable und <code>vX.Y.Z.W</code> für Test-Builds (die 4. Stelle ist die Testnummer, als GitHub-Prerelease veröffentlicht). Der geteilte <strong>Test-Versionen</strong>-Schalter im Mod Manager (standardmäßig aus) steuert, ob das <code>.W</code>-Suffix angezeigt wird und welchem Kanal der Updater folgt: aus → neuster Stable, an → neuster Test-Build, aber nur wenn er dem neusten Stable wirklich vorausgeht. Ein Stable <code>vX.Y.Z</code> überholt immer seine eigenen Test-Builds.</p><p>Seit 1.5.2 werden eingehende Nachrichten gegen ihren echten Absender geprüft (ein Tesla-Paar etwa muss aus lebenden, noch nicht geladenen Spielern bestehen), und der Updater ersetzt das Plugin nur durch eine echte Plugin-Datei und gibt nach einer Zeitgrenze auf. Klänge gehen in kleinen Stücken statt als ein großes Array pro Clip ans Spiel, der Speicher wächst also nicht mehr mit jeder Runde.</p>"
          }
        }
      ]
    }
  ]
};

/* ============================================================================
 * NIGHTFALL
 * ==========================================================================*/
const NIGHTFALL = {
  key: "nightfall",
  name: "Nightfall",
  fullName: { en: "Nightfall — first person for Among Us", de: "Nightfall — Ich-Perspektive für Among Us" },
  version: "0.4.1",
  allClients: true,
  repo: "https://github.com/DaUnknown-0/Nightfall",
  download: "https://github.com/DaUnknown-0/Nightfall/releases/latest",
  tagline: {
    en: "When Unknown's Collection's werewolf transforms, the top-down view is gone: real walls in perspective, a flashlight in your hand — and the beast gets red predator sight and its own claws.",
    de: "Sobald sich der Werewolf aus Unknown's Collection verwandelt, ist die Draufsicht weg: perspektivische Wände, eine Taschenlampe in der Hand — und das Biest bekommt rote Raubtiersicht und seine eigenen Krallen."
  },
  intro: {
    en: "Nightfall is a standalone BepInEx plugin. It changes neither The Other Roles nor Unknown's Collection, it only reads their state by reflection; without Unknown's Collection it loads anyway and stays quiet. The picture is drawn by a software renderer that contains no Unity at all, and is put on screen as one full-screen sprite under the HUD. <strong>Polus, Mira HQ and the Skeld have a described world</strong>. Since 0.4.0 the graphics card can also draw real 3D models of a map in full screen resolution (<em>GPU world</em>); since 0.4.1 that works on every map, vanilla or Atlas (see <em>World &amp; maps</em>).",
    de: "Nightfall ist ein eigenständiges BepInEx-Plugin. Es verändert weder The Other Roles noch Unknown's Collection, sondern liest deren Zustand nur per Reflection mit; ohne Unknown's Collection lädt es trotzdem und hält still. Das Bild zeichnet ein Software-Renderer, der überhaupt kein Unity enthält, und landet als ein einziges Vollbild-Sprite unter dem HUD auf dem Schirm. <strong>Polus, Mira HQ und die Skeld haben eine beschriebene Welt</strong>. Seit 0.4.0 kann die Grafikkarte außerdem echte 3D-Modelle einer Karte in voller Bildschirmauflösung zeichnen (<em>GPU-Welt</em>); seit 0.4.1 geht das auf jeder Karte, Vanilla oder Atlas (siehe <em>Welt &amp; Karten</em>)."
  },
  install: {
    en: "<ol><li>Install <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> into your Among Us BepInEx setup. <a href='https://github.com/DaUnknown-0/UnknownsCollection'>Unknown's Collection</a> is optional, but it is what supplies the Werewolf whose transformation triggers Nightfall.</li><li>Download the latest <code>Nightfall.dll</code> from the releases page.</li><li>Copy it into <code>&lt;Among Us&gt;/BepInEx/plugins/</code>.</li><li>Start the game.</li></ol><p>After the first install, the built-in updater checks this repo's GitHub releases on the main menu and offers an update button — manual downloads are only needed for the initial setup.</p>",
    de: "<ol><li>Installiere <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> in dein Among-Us-BepInEx-Setup. <a href='https://github.com/DaUnknown-0/UnknownsCollection'>Unknown's Collection</a> ist optional, liefert aber den Werewolf, dessen Verwandlung Nightfall auslöst.</li><li>Lade die neueste <code>Nightfall.dll</code> von der Releases-Seite.</li><li>Kopiere sie nach <code>&lt;Among Us&gt;/BepInEx/plugins/</code>.</li><li>Starte das Spiel.</li></ol><p>Nach der ersten Installation prüft der eingebaute Updater die GitHub-Releases dieses Repos im Hauptmenü und bietet einen Update-Button an — manuelle Downloads sind nur für die Erstinstallation nötig.</p>"
  },
  deps: {
    en: "<ul><li><strong>The Other Roles 4.8.0</strong> (hard dependency)</li><li><strong>Unknown's Collection</strong> (optional) — supplies the Werewolf whose transformation is the default trigger. Without it, the view is only reachable via the <em>Always</em> mode and the debug key.</li></ul>",
    de: "<ul><li><strong>The Other Roles 4.8.0</strong> (harte Abhängigkeit)</li><li><strong>Unknown's Collection</strong> (optional) — liefert den Werewolf, dessen Verwandlung der Standard-Auslöser ist. Ohne UC ist die Sicht nur über den Modus <em>Always</em> und die Debug-Taste erreichbar.</li></ul>"
  },
  sections: [
    {
      id: "how-it-works",
      title: { en: "How it works", de: "Wie es funktioniert" },
      intro: {
        en: "A software renderer instead of real 3D, a fairness handshake before anything switches, and one relay that puts everything the mods place in the world back into the picture.",
        de: "Ein Software-Renderer statt echtem 3D, ein Fairness-Handshake, bevor überhaupt etwas umschaltet, und ein Weiterleiter, der alles zurück ins Bild holt, was die Mods in die Welt stellen."
      },
      entries: [
        {
          id: "trigger",
          title: { en: "When the world flips", de: "Wann die Welt kippt" },
          summary: {
            en: "The werewolf's transformation is the default trigger; four hard blocks come before everything else.",
            de: "Die Verwandlung des Werewolfs ist der Standard-Auslöser; vier harte Sperren stehen vor allem anderen."
          },
          body: {
            en: "<p>By default the view begins when Unknown's Collection's werewolf transforms and ends when it reverts. The host can widen or switch that off entirely with the <strong>3D Mode</strong> option (see <em>Configuration</em>).</p><p>Four blocks sit <strong>before</strong> everything else, including the debug key and the mode:</p>" + tbl(["Block", "Why"], [
              ["Ghosts", "The rest of a ghost's game is tasks and watching, and neither survives being put into a corridor."],
              ["Meeting, voting, exile", "The head must not follow the cursor that is currently voting."],
              ["Round end", "Between the win condition firing and the actual scene change the game already draws its end screen — the view has to be gone by then."],
              ["Maps without a described world", "Polus, Mira HQ and the Skeld are built. On Airship and Fungle the view never comes up at all."]
            ]),
            de: "<p>Standardmäßig beginnt die Sicht mit dem Verwandeln des Werewolfs aus Unknown's Collection und endet mit dem Zurückverwandeln. Der Host kann das mit der Option <strong>3D Mode</strong> ausweiten oder ganz abschalten (siehe <em>Einstellungen</em>).</p><p>Vier Sperren stehen <strong>vor</strong> allem anderen, auch vor der Debug-Taste und vor dem Modus:</p>" + tbl(["Sperre", "Warum"], [
              ["Geist", "Das Restspiel eines Geistes sind Aufgaben und Zusehen, und beides überlebt es nicht, in einen Gang gesteckt zu werden."],
              ["Besprechung, Abstimmung, Ausschluss", "Der Kopf darf nicht dem Zeiger folgen, der gerade abstimmt."],
              ["Rundenende", "Zwischen dem Auslösen der Siegbedingung und dem Szenenwechsel zeichnet das Spiel schon seinen Endbildschirm — die Sicht muss da weg sein."],
              ["Karten ohne beschriebene Welt", "Gebaut sind Polus, Mira HQ und die Skeld. Auf Airship und Fungle kommt die Sicht gar nicht erst hoch."]
            ])
          }
        },
        {
          id: "renderer",
          title: { en: "The renderer, and why it is not Unity 3D", de: "Der Renderer, und warum er kein Unity-3D ist" },
          summary: {
            en: "Among Us has no wall geometry. The renderer needs exactly one thing from the host: put this byte array on screen.",
            de: "Among Us hat keine Wandgeometrie. Der Renderer braucht vom Wirt genau eine Fähigkeit: leg dieses Byte-Array auf den Schirm."
          },
          body: {
            en: "<p>Real 3D would need runtime meshes, a shader that survives Il2Cpp stripping and an asset pipeline — three unknowns instead of none. Nightfall draws its own picture in plain C# instead (it began as a raycaster and is a triangle rasterizer today) and hands the finished image to a single full-screen sprite on the world camera, under the HUD. <strong>Not one call crosses the Il2Cpp border per frame.</strong></p><p>Measured on Polus over all 91 viewpoints with a full turn at each, at the default <code>854x480</code>: <strong>16.6 ms worst viewpoint, 13.7 ms average</strong>, 38 228 triangles. The 16.7 ms of a 60 Hz frame is the line the default resolution is chosen against.</p>",
            de: "<p>Echtes 3D bräuchte Laufzeit-Meshes, einen Shader, der das Il2Cpp-Stripping überlebt, und eine Asset-Pipeline: drei Unbekannte statt keiner. Nightfall zeichnet sein Bild stattdessen in reinem C# (angefangen als Raycaster, heute ein Dreiecks-Rasterizer) und übergibt es einem einzigen Vollbild-Sprite auf der Weltkamera, unter dem HUD. <strong>Pro Bild geht kein einziger Aufruf über die Il2Cpp-Grenze.</strong></p><p>Gemessen auf Polus über alle 91 Standpunkte mit voller Drehung an jedem, bei der Standardauflösung <code>854x480</code>: <strong>16,6 ms schlechtester Standpunkt, 13,7 ms im Mittel</strong>, 38 228 Dreiecke. Die 16,7 ms eines 60-Hz-Bildes sind die Grenze, gegen die die Standardauflösung gewählt ist.</p>"
          }
        },
        {
          id: "offline-tool",
          title: { en: "The same code draws PNGs outside the game", de: "Derselbe Code zeichnet PNGs außerhalb des Spiels" },
          summary: {
            en: "The renderer contains no Unity on purpose — an offline tool compiles the identical files and produces the identical picture.",
            de: "Der Renderer enthält absichtlich kein Unity — ein Offline-Werkzeug kompiliert dieselben Dateien und erzeugt dasselbe Bild."
          },
          body: {
            en: "<p>Everything under <code>Core\\</code> is Unity-free by design. The same files are compiled into an offline render tool that draws the identical picture into PNG files, which is how the look is checked and corrected without launching the game — including a camera that can be placed at an exact coordinate and angle, so a screenshot reported from a playtest can be reproduced and held against the fix. <strong>What is checked outside the game as an image is line-for-line what runs inside it.</strong></p><p>The tool also measures the frame cost across every viewpoint of the map with a full turn at each; those are the numbers quoted here.</p>",
            de: "<p>Alles unter <code>Core\\</code> ist bewusst Unity-frei. Dieselben Dateien werden in ein Offline-Render-Werkzeug kompiliert, das dasselbe Bild als PNG zeichnet — so wird die Optik geprüft und korrigiert, ohne das Spiel zu starten, samt einer Kamera, die sich auf eine exakte Koordinate und einen exakten Winkel stellen lässt: ein aus dem Spieltest gemeldeter Screenshot ist damit nachstellbar und gegen den Fix zu halten. <strong>Was außerhalb des Spiels als Bild geprüft wird, ist zeilengleich das, was im Spiel läuft.</strong></p><p>Dasselbe Werkzeug misst auch die Bildkosten über jeden Standpunkt der Karte mit voller Drehung — daher stammen die hier genannten Zahlen.</p>"
          }
        },
        {
          id: "wolf-vs-crew",
          title: { en: "Torch against predator sight", de: "Taschenlampe gegen Raubtiersicht" },
          summary: {
            en: "Crew carry a flashlight and only see people inside its beam; the beast has no lamp, sees further and shows its own claws.",
            de: "Die Crew trägt eine Taschenlampe und sieht Menschen nur in ihrem Kegel; das Biest hat keine Lampe, sieht weiter und zeigt seine eigenen Krallen."
          },
          body: {
            en: "<p>A person outside the beam has to disappear, otherwise the blackout is a radar. Player figures are judged against a narrow cone of their own (full at 22°, nothing at 33°) plus a range limit, with a deliberate arm's-length exception: closer than a metre nobody is ever invisible, but never more than half — walk through someone and you see a shape, not an identity. Walls may stay dark-but-readable; people may not.</p><p>The werewolf gets the other side of it: no torch, a red night sight that reaches further, living prey lifted to full brightness so it reads as a heat signature against the cold room, blood-red distance fog, and its own front paws at the bottom of the screen. That asymmetry is what makes the transformation playable.</p>",
            de: "<p>Ein Mensch außerhalb des Kegels muss weg, sonst ist der Blackout ein Radar. Spielerfiguren werden gegen einen eigenen, engen Kegel bewertet (voll bei 22°, null bei 33°) plus eine Reichweitengrenze, mit einer bewussten Armlängen-Ausnahme: näher als ein Meter ist nie jemand unsichtbar, aber höchstens halb — wer durch einen hindurchläuft, sieht eine Gestalt, keine Identität. Wände dürfen dunkel-aber-lesbar sein, Menschen nicht.</p><p>Der Werewolf bekommt die Gegenseite: keine Lampe, eine rote Nachtsicht, die weiter reicht, lebende Beute auf volle Helligkeit gehoben (eine Wärmesignatur gegen den kalten Raum), blutroter Distanznebel und seine eigenen Vorderpfoten im Bild. Diese Asymmetrie macht die Verwandlung spielbar.</p>"
          }
        },
        {
          id: "handshake",
          title: { en: "The fairness handshake", de: "Der Fairness-Handshake" },
          badges: [{ en: "All clients", de: "Alle Clients" }],
          summary: {
            en: "By default the view only arms when every player in the lobby has Nightfall installed.",
            de: "Standardmäßig schaltet die Sicht nur, wenn jeder in der Lobby Nightfall installiert hat."
          },
          body: {
            en: "<p>Whoever is missing the mod would keep the top-down overview during the hunt, and in a blackout that is not a cosmetic difference but a real advantage: they can read a room the others have to walk into. So <code>RequireEveryone</code> (on by default) holds the view back for <em>everybody</em> until every player in the lobby has answered the lobby handshake. The host gets a single log warning with the names.</p><p>The switch exists to be turned off for solo testing — that is the one case in which a client may act on its own settings instead of the host's.</p>",
            de: "<p>Wem die Mod fehlt, der behielte während der Jagd die Draufsicht, und im Blackout ist das kein Schönheits-, sondern ein Spielvorteil: er liest einen Raum, den die anderen betreten müssen. Deshalb hält <code>RequireEveryone</code> (standardmäßig an) die Sicht bei <em>allen</em> zurück, bis jeder Spieler in der Lobby den Lobby-Handshake beantwortet hat. Der Host bekommt einmal eine Log-Warnung mit den Namen.</p><p>Der Schalter ist dafür da, für Solo-Tests ausgeschaltet zu werden — das ist der eine Fall, in dem ein Client mit seinen eigenen Einstellungen statt mit denen des Hosts rechnet.</p>"
          }
        },
        {
          id: "world-relay",
          title: { en: "Roles in first person: one relay instead of thirty special cases", de: "Rollen in der Ich-Perspektive: ein Weiterleiter statt dreißig Sonderfällen" },
          summary: {
            en: "Traps, relics, clones, ghost hands: everything the three mods place in the world comes back into the picture through one generic path.",
            de: "Fallen, Relikte, Klone, Geisterhände: alles, was die drei Mods in die Welt stellen, kommt über einen einzigen allgemeinen Weg zurück ins Bild."
          },
          body: {
            en: "<p>Hiding the vanilla top-down world also hides every world sprite a mod creates. Rather than teaching Nightfall each ability one by one, a relay walks the scene's root objects, skips the handful Nightfall draws itself plus the HUD and the cameras, and turns everything else into a billboard. <strong>A new role appears in first person on the day it appears in the game</strong>, without a line of code here.</p><p>Two properties come for free: the relay reads the <em>live</em> renderers, so it can never show what the game has already hidden from that player (a trap only its owner may see is inactive for everyone else anyway) — and the 2D sort depth doubles as height above the floor, so floor stickers stay on the floor and auras float.</p><p>Screen arrows are handled the same way in spirit: task, sabotage and tracker arrows leave the lens and become glowing target pins standing in the room, in the arrow's own colour. They are exempt from the visibility cone — a direction hint is game information the player is entitled to — but walls still hide them.</p>",
            de: "<p>Wer die Vanilla-Draufsicht verbirgt, verbirgt auch jedes Welt-Sprite, das eine Mod erzeugt. Statt Nightfall jede Fähigkeit einzeln beizubringen, läuft ein Weiterleiter die Wurzel-Objekte der Szene ab, überspringt die wenigen, die Nightfall selbst zeichnet, plus HUD und Kameras, und macht aus allem Übrigen ein Billboard. <strong>Eine neue Rolle erscheint in der Ich-Perspektive an dem Tag, an dem sie im Spiel erscheint</strong>, ohne eine Zeile hier.</p><p>Zwei Eigenschaften fallen umsonst ab: der Weiterleiter liest die <em>lebenden</em> Renderer, kann also nie zeigen, was das Spiel vor diesem Spieler ohnehin verborgen hat (eine Falle, die nur ihr Besitzer sehen darf, ist für alle anderen längst deaktiviert) — und die 2D-Sortiertiefe ist zugleich die Höhe über dem Boden, also bleiben Boden-Aufkleber unten und Auren schweben.</p><p>Die Bildschirm-Pfeile folgen demselben Gedanken: Task-, Sabotage- und Tracker-Pfeile verlassen die Linse und werden zu leuchtenden Zielpins im Raum, in der Farbe des jeweiligen Pfeils. Sie sind vom Sichtbarkeitskegel ausgenommen — ein Richtungshinweis ist Spielinformation, die dem Spieler zusteht — aber Wände verdecken sie weiterhin.</p>"
          }
        }
      ]
    },
    {
      id: "controls",
      title: { en: "Controls & keys", de: "Steuerung & Tasten" },
      intro: {
        en: "The mouse turns the head instead of pointing at things — which is exactly why every ability needs a key, and why the key is printed on its button.",
        de: "Die Maus dreht den Kopf, statt auf etwas zu zeigen — genau deshalb braucht jede Fähigkeit eine Taste, und genau deshalb steht die Taste auf ihrem Knopf."
      },
      entries: [
        {
          id: "movement",
          title: { en: "Looking and walking", de: "Sehen und Laufen" },
          summary: {
            en: "Mouse turns the view, WASD walks relative to it, and the view freezes wherever the cursor is needed.",
            de: "Die Maus dreht den Blick, WASD läuft relativ dazu, und der Blick friert ein, wo der Zeiger gebraucht wird."
          },
          body: {
            en: "<p>The mouse turns the view and WASD walks relative to it (<code>W</code> forwards). With a task, a meeting, the chat, a vent or <strong>any map — including the sabotage map</strong> open, the view freezes and the cursor is released, so a click on a console or a reactor does not yank the player around. Holding <strong>Alt</strong> releases the cursor at any time for as long as the key is held.</p>" + tbl(["Key", "Effect"], [
              ["Mouse", "Turn the view"],
              ["W A S D", "Walk, relative to the view (configurable)"],
              ["Alt (hold)", "Release the cursor, freeze the view"],
              ["F9", "Force the first-person view on (testing). Bypasses the handshake, <strong>not</strong> the four blocks."]
            ]) + "<p class='note'>Nightfall does not touch the physics. The only intervention is one postfix that <em>rotates</em> the movement vector; collision, colliders and doors stay entirely with the game — the mod cannot change where you can walk through.</p>",
            de: "<p>Die Maus dreht den Blick, WASD läuft relativ dazu (<code>W</code> vorwärts). Bei offenem Task, Meeting, Chat, im Vent oder bei <strong>offener Karte — auch der Sabotage-Karte</strong> friert der Blick ein und der Zeiger wird freigegeben, damit ein Klick auf eine Konsole oder einen Reaktor den Spieler nicht herumreißt. <strong>Alt</strong> gibt den Zeiger jederzeit frei, solange die Taste gehalten wird.</p>" + tbl(["Taste", "Wirkung"], [
              ["Maus", "Blick drehen"],
              ["W A S D", "Laufen, relativ zum Blick (konfigurierbar)"],
              ["Alt (halten)", "Zeiger freigeben, Blick einfrieren"],
              ["F9", "Ich-Perspektive erzwingen (Test). Umgeht den Handshake, <strong>nicht</strong> die vier Sperren."]
            ]) + "<p class='note'>Nightfall fasst die Physik nicht an. Der einzige Eingriff ist ein Postfix, der den Bewegungsvektor <em>dreht</em>; Kollision, Collider und Türen bleiben vollständig beim Spiel — die Mod kann nicht ändern, wo man hindurchlaufen kann.</p>"
          }
        },
        {
          id: "ability-keys",
          title: { en: "A key for every ability", de: "Eine Taste für jede Fähigkeit" },
          summary: {
            en: "With the cursor captured, an ability without a key is an ability the player has lost. Nightfall fills the gaps and resolves clashes.",
            de: "Bei gefangenem Zeiger ist eine Fähigkeit ohne Taste eine verlorene Fähigkeit. Nightfall füllt die Lücken und löst Kollisionen auf."
          },
          body: {
            en: "<p>The HUD buttons are still drawn and still clickable — but only while Alt is held, and holding Alt also stops you looking, which in the middle of a hunt is the same as not having the ability at all. Three things were missing, and all three are fixed from the outside, <strong>without changing a line of The Other Roles</strong>:</p><ul><li><strong>Some buttons had no key at all</strong> (TOR's Shifter, garlic and bomb-defuse; Unknown's Collection's four Copycat buttons were mouse-only by design).</li><li><strong>Keys were handed out per mod, not per player.</strong> TOR's convention (Q kill, F ability, G second, H third) assumes one role per player, and that assumption is gone: a role, a modifier with its own button, a cross-role counterplay button and a Forgotten Fixes extra can all be on screen at once.</li><li><strong>The key was nowhere on the button.</strong> The player learned it from a wiki.</li></ul><p>Five buttons get a fixed, written-down key; everything else keeps whatever key its own mod gave it and only moves if a real clash is detected for that player in that moment. Nightfall is not a rebinding mod — a player who knows the Sheriff shoots with Q must not have to relearn it.</p>" + tbl(["Button", "Key", "Why this one"], [
              ["Shifter (shift)", "V", "A <em>modifier</em>, so it sits on top of an arbitrary role."],
              ["Garlic", "B", "Belongs to every living player as soon as garlic is in play."],
              ["Defuse bomb", "N", "Belongs to every living player while a bomb is armed."],
              ["Saboteur search", "M", "Belongs to every non-impostor — and sat on F, which the Scout needs for its own role."],
              ["Lover Revenger", "X", "Granted by the Lover modifier, sat on Q like the role underneath it."]
            ]) + "<p>The key is printed in the <strong>top-right corner of the button</strong>, and by default all the time rather than only during the view: a key learned during the round is a key already known when the lights go out. Vanilla buttons (use, kill, report, sabotage, vent) stay unlabelled — they carry Among Us' own bindings.</p>",
            de: "<p>Die HUD-Knöpfe werden weiter gezeichnet und sind weiter klickbar — aber nur, solange Alt gehalten wird, und wer Alt hält, dreht sich nicht mehr, was mitten in einer Jagd dasselbe ist wie keine Fähigkeit zu haben. Drei Dinge fehlten, und alle drei sind von außen gelöst, <strong>ohne eine Zeile an The Other Roles zu ändern</strong>:</p><ul><li><strong>Manche Knöpfe hatten überhaupt keine Taste</strong> (TORs Shifter, Knoblauch und Bomben-Entschärfung; die vier Copycat-Knöpfe aus Unknown's Collection waren bewusst nur mit der Maus bedienbar).</li><li><strong>Tasten wurden pro Mod vergeben, nicht pro Spieler.</strong> TORs Konvention (Q Töten, F Fähigkeit, G zweite, H dritte) setzt eine Rolle je Spieler voraus, und diese Annahme hält nicht mehr: eine Rolle, ein Modifier mit eigenem Knopf, ein fremder Gegenspiel-Knopf und ein Forgotten-Fixes-Zusatz können gleichzeitig auf dem Schirm sein.</li><li><strong>Die Taste stand nirgends auf dem Knopf.</strong> Der Spieler erfuhr sie aus der Wiki.</li></ul><p>Fünf Knöpfe bekommen eine fest vergebene, aufgeschriebene Taste; alles andere behält die Taste seiner eigenen Mod und wird nur verschoben, wenn für diesen Spieler in diesem Moment wirklich eine Kollision auftritt. Nightfall ist kein Umbelegungs-Mod — wer weiß, dass der Sheriff mit Q schießt, soll das nicht neu lernen müssen.</p>" + tbl(["Knopf", "Taste", "Warum genau der"], [
              ["Shifter (Shift)", "V", "Ein <em>Modifier</em>, sitzt also auf einer beliebigen Rolle obendrauf."],
              ["Knoblauch", "B", "Gehört jedem lebenden Spieler, sobald Knoblauch im Spiel ist."],
              ["Bombe entschärfen", "N", "Gehört jedem lebenden Spieler, solange eine Bombe scharf ist."],
              ["Saboteur-Suche", "M", "Gehört jedem Nicht-Impostor — und lag auf F, das der Scout für seine eigene Rolle braucht."],
              ["Lover Revenger", "X", "Vom Lover-Modifier verliehen, lag auf Q wie die Rolle darunter."]
            ]) + "<p>Die Taste steht <strong>oben rechts auf dem Knopf</strong>, standardmäßig immer und nicht nur während der Sicht: eine Taste, die man während der Runde gelernt hat, kennt man schon, wenn das Licht ausgeht. Vanilla-Knöpfe (Benutzen, Töten, Melden, Sabotage, Lüftung) bleiben unbeschriftet — sie tragen Among Us' eigene Bindungen.</p>"
          }
        }
      ]
    },
    {
      id: "configuration",
      title: { en: "Configuration", de: "Einstellungen" },
      intro: {
        en: "One host-synchronised option, everything else local: resolution and mouse sensitivity are a property of the machine, not of the lobby.",
        de: "Eine host-synchronisierte Option, alles andere lokal: Auflösung und Mausempfindlichkeit sind Sache der Maschine, nicht der Lobby."
      },
      entries: [
        {
          id: "mode-option",
          title: { en: "3D Mode (host setting)", de: "3D Mode (Host-Einstellung)" },
          badges: [{ en: "Host-authoritative", de: "Host-autoritativ" }],
          summary: {
            en: "Always / Werewolf only / Never — registered as a TOR option in the General tab, so the host's value travels.",
            de: "Always / Werewolf only / Never — als TOR-Option im General-Tab registriert, also reist der Wert des Hosts mit."
          },
          body: {
            en: "<p>Everything else Nightfall settles is a matter of taste on one machine. The mode is not: it decides whether a player spends the round inside a corridor or looking down on the map, and two players who answer that differently are not playing the same game. So it is registered into The Other Roles' own option list (<strong>General</strong> tab, <code>Nightfall: 3D Mode</code>) and is host-synchronised for free.</p>" + tbl(["Value", "Meaning"], [
              ["<strong>Werewolf only</strong> (default)", "The view starts when Unknown's Collection's werewolf transforms and stops when it reverts."],
              ["Always", "First person for the whole round, werewolf or not."],
              ["Never", "Off. Nothing brings the view up."]
            ]) + "<p>The default is deliberately <em>Werewolf only</em>, so an existing lobby plays exactly as it did and nobody finds themselves in a corridor after an update. <em>Always</em> waits out the lobby and the intro cutscene; ghosts keep the top-down view in all three modes.</p><p class='note'>Without The Other Roles the mode falls back to a local config entry with the same three values.</p>",
            de: "<p>Alles andere, was Nightfall einstellt, ist Geschmackssache auf einem Rechner. Der Modus ist es nicht: er entscheidet, ob ein Spieler die Runde in einem Gang verbringt oder von oben auf die Karte sieht, und zwei Spieler, die das verschieden beantworten, spielen nicht dasselbe Spiel. Deshalb trägt er sich in die Options-Liste von The Other Roles ein (<strong>General</strong>-Tab, <code>Nightfall: 3D Mode</code>) und ist damit umsonst host-synchron.</p>" + tbl(["Wert", "Bedeutung"], [
              ["<strong>Werewolf only</strong> (Standard)", "Die Sicht beginnt mit dem Verwandeln des Werewolfs aus Unknown's Collection und endet mit dem Zurückverwandeln."],
              ["Always", "Ich-Perspektive die ganze Runde, unabhängig vom Werewolf."],
              ["Never", "Aus. Nichts bringt die Sicht hoch."]
            ]) + "<p>Der Standard ist bewusst <em>Werewolf only</em>, damit eine bestehende Lobby sich exakt wie vorher spielt und niemand sich nach einem Update ungefragt in einem Korridor wiederfindet. <em>Always</em> wartet Lobby und Intro-Cutscene ab; Geister behalten in allen drei Modi die Draufsicht.</p><p class='note'>Ohne The Other Roles fällt der Modus auf einen lokalen Konfigurationseintrag mit denselben drei Werten zurück.</p>"
          }
        },
        {
          id: "config-file",
          title: { en: "Local settings", de: "Lokale Einstellungen" },
          summary: {
            en: "Everything in BepInEx\\config\\com.tormod.nightfall.cfg — feature switches, look, key labels.",
            de: "Alles in BepInEx\\config\\com.tormod.nightfall.cfg — Feature-Schalter, Optik, Tastenbeschriftung."
          },
          body: {
            en: "<p>File: <code>BepInEx\\config\\com.tormod.nightfall.cfg</code>. Editable in the game's mod-config UI as well.</p>" + tbl(["Key", "Default", "What it does"], [
              ["<code>Nightfall / Enabled</code>", "true", "Switch the first-person view on when Unknown's Collection's werewolf transforms."],
              ["<code>Nightfall / Mode</code>", "WerewolfOnly", "Fallback for the host option above — only in force when The Other Roles is not installed."],
              ["<code>Nightfall / RequireEveryone</code>", "true", "Only arm the view when every player in the lobby has Nightfall installed. Whoever is missing it would otherwise keep the top-down overview during the hunt, which is a real advantage. Turn off for solo testing."],
              ["<code>Nightfall / RelativeMovement</code>", "true", "Move relative to where you are looking (W walks forwards). Off means Among Us' normal world-axis movement, which is far less disorienting but also far less first person."],
              ["<code>Look / RenderWidth</code>", "854 <span class='note'>(160–1280)</span>", "Internal horizontal resolution; the image is point-magnified to the screen, so lower is chunkier and cheaper. Height follows at 16:9. 640 if the machine is tight, 960 is for looking at the map rather than playing on it."],
              ["<code>Look / FieldOfView</code>", "75 <span class='note'>(50–110)</span>", "Horizontal field of view in degrees."],
              ["<code>Look / TorchRange</code>", "13 <span class='note'>(4–30)</span>", "How far the flashlight reaches, in world units."],
              ["<code>Look / TurnSpeed</code>", "9 <span class='note'>(2–30)</span>", "How quickly the head follows the mouse."],
              ["<code>Look / MouseSensitivity</code>", "3.2 <span class='note'>(0.5–12)</span>", "How far the view turns per unit of mouse movement."],
              ["<code>Keys / ShowKeyOnButton</code>", "true", "Print each ability's key in the top-right corner of its button."],
              ["<code>Keys / AlwaysOn</code>", "true", "Hand out keys and label the buttons all the time, not only while the first-person view is up."],
              ["<code>General / Enabled</code>", "true", "Whether the mod is loaded at all — the Mod Manager's own switch, which needs a restart either way. Kept separate from the feature-level toggle above."]
            ]),
            de: "<p>Datei: <code>BepInEx\\config\\com.tormod.nightfall.cfg</code>. Auch über die Mod-Config-Oberfläche im Spiel editierbar.</p>" + tbl(["Schlüssel", "Standard", "Funktion"], [
              ["<code>Nightfall / Enabled</code>", "true", "Schaltet die Ich-Perspektive ein, wenn sich der Werewolf aus Unknown's Collection verwandelt."],
              ["<code>Nightfall / Mode</code>", "WerewolfOnly", "Rückfallwert für die Host-Option oben — nur wirksam, wenn The Other Roles nicht installiert ist."],
              ["<code>Nightfall / RequireEveryone</code>", "true", "Die Sicht nur scharfschalten, wenn jeder Spieler in der Lobby Nightfall installiert hat. Wem sie fehlt, der behielte während der Jagd die Draufsicht, und das ist ein echter Vorteil. Für Solo-Tests ausschalten."],
              ["<code>Nightfall / RelativeMovement</code>", "true", "Bewegung relativ zur Blickrichtung (W läuft vorwärts). Aus bedeutet Among Us' normale Bewegung entlang der Weltachsen: deutlich weniger verwirrend, aber auch deutlich weniger Ich-Perspektive."],
              ["<code>Look / RenderWidth</code>", "854 <span class='note'>(160–1280)</span>", "Interne horizontale Auflösung; das Bild wird punktweise auf den Schirm vergrößert, niedriger ist also gröber und billiger. Die Höhe folgt in 16:9. 640 für schwache Rechner, 960 zum Anschauen statt zum Spielen."],
              ["<code>Look / FieldOfView</code>", "75 <span class='note'>(50–110)</span>", "Horizontales Sichtfeld in Grad."],
              ["<code>Look / TorchRange</code>", "13 <span class='note'>(4–30)</span>", "Wie weit die Taschenlampe reicht, in Welteinheiten."],
              ["<code>Look / TurnSpeed</code>", "9 <span class='note'>(2–30)</span>", "Wie schnell der Kopf der Maus folgt."],
              ["<code>Look / MouseSensitivity</code>", "3,2 <span class='note'>(0,5–12)</span>", "Wie weit sich der Blick pro Einheit Mausbewegung dreht."],
              ["<code>Keys / ShowKeyOnButton</code>", "true", "Die Taste jeder Fähigkeit oben rechts auf ihren Knopf schreiben."],
              ["<code>Keys / AlwaysOn</code>", "true", "Tasten vergeben und Knöpfe beschriften auch außerhalb der Ich-Perspektive."],
              ["<code>General / Enabled</code>", "true", "Ob die Mod überhaupt geladen wird — der Schalter des Mod Managers, der ohnehin einen Neustart braucht. Bewusst getrennt vom Feature-Schalter oben."]
            ])
          }
        }
      ]
    },
    {
      id: "world",
      title: { en: "World & maps", de: "Welt & Karten" },
      intro: {
        en: "Three maps are hand-built for the software renderer: Polus, Mira HQ and the Skeld. Since 0.4 every other map, Airship, Fungle and the Atlas maps, runs through the GPU world with a 3D model package.",
        de: "Drei Karten sind für den Software-Renderer von Hand gebaut: Polus, Mira HQ und die Skeld. Seit 0.4 laufen alle anderen Karten, Airship, Fungle und die Atlas-Karten, mit einem 3D-Modellpaket über die GPU-Welt."
      },
      entries: [
        {
          id: "polus",
          title: { en: "Polus is built, not guessed", de: "Polus ist gebaut, nicht geraten" },
          summary: {
            en: "17 areas, every number read off a printed grid over the map photo and checked from eye level.",
            de: "17 Bereiche, jede Zahl am gedruckten Gitter über dem Kartenfoto abgelesen und aus Augenhöhe nachgeprüft."
          },
          body: {
            en: "<p>Polus' geometry is described by hand: <strong>17 areas, 172 floors, 126 walls (38 openings), 57 ceilings and over 1100 pieces of furniture</strong>, plus a catalogue of drawn surfaces. It is the most accurate description of Polus this project has.</p><p>The obvious alternative would have been the game's own colliders, and they are not walls: a collider runs into every door recess and back out, encloses crates, ends in mid-air and follows a wire fence in Electrical — windows, plinths, door frames and lintels are missing entirely, because the game never needs them as collision. What the game <em>does</em> supply and Nightfall reads directly: the footstep-sound zones (a complete floor-material map of the station, set by the developers) and the physics layers, which say what is a full-height wall and what is a hip-high table you can see over.</p><p>Sixteen doors are coupled to the game's own doors, eye height follows the floor (smoothed, so stairs carry the camera), and the night sky is a panorama baked once per session — stars, Milky Way, aurora and horizon extinction, standing still while the head pans past it.</p>",
            de: "<p>Die Geometrie von Polus ist von Hand beschrieben: <strong>17 Bereiche, 172 Böden, 126 Wände (38 Öffnungen), 57 Decken und über 1100 Einrichtungsstücke</strong>, dazu ein Katalog gezeichneter Oberflächen. Das ist die genaueste Beschreibung von Polus, die es in diesem Projekt gibt.</p><p>Die naheliegende Alternative wären die Collider des Spiels, und die sind keine Wände: ein Collider läuft in jede Türnische hinein und wieder heraus, umschließt Kisten, endet mitten im Nichts und folgt in Electrical einem Maschendrahtzaun — Fenster, Sockel, Türrahmen und Sturz fehlen ganz, weil das Spiel sie nie als Kollision braucht. Was das Spiel dagegen <em>mitliefert</em> und Nightfall direkt ausliest: die Schrittgeräusch-Zonen (eine vollständige Bodenmaterialkarte der Station, von den Entwicklern gesetzt) und die Physik-Ebenen, die sagen, was eine volle Wand ist und was ein hüfthoher Tisch, über den man hinwegsieht.</p><p>Sechzehn Türen sind an die Türen des Spiels gekoppelt, die Augenhöhe folgt dem Boden (geglättet, damit Treppen die Kamera tragen), und der Nachthimmel ist ein einmal pro Sitzung gebackenes Panorama — Sterne, Milchstraße, Aurora und Horizont-Extinktion, still stehend, während der Kopf daran vorbeischwenkt.</p>"
          }
        },
        {
          id: "mira",
          title: { en: "Mira HQ, and what it cost", de: "Mira HQ, und was es gekostet hat" },
          summary: {
            en: "17 areas and 215 drawn materials — and the first build of it ran a 32-bit Among Us out of memory.",
            de: "17 Bereiche und 215 gezeichnete Materialien — und der erste Aufbau davon hat ein 32-Bit-Among-Us den Speicher gekostet."
          },
          body: {
            en: "<p>Mira HQ is described the same way Polus is: <strong>17 areas, 161 floors, 129 walls (18 openings), 109 ceilings and 615 pieces of furniture</strong>. What makes it different is the surfaces. Mira gives almost every room its own palette, so it needs <strong>215 drawn materials</strong> against Polus\' 32 — and that is what broke it.</p><p>The first round ever played on it killed the client. The log ends mid-write, and the line before it is an <code>OutOfMemoryException</code> thrown right after the world was built. Among Us is a 32-bit process, so its address space is the budget, and the catalogue was spending it: <strong>72 MB of retained textures and 304 MB allocated to draw them</strong>, against 11 MB and 47 MB for Polus.</p><p>Two changes fixed it, and both help every map. The drawing buffer is a megabyte-sized scratch pad that nothing keeps afterwards, so there is now <em>one</em> of it, reused, instead of one per material. And texture resolution follows how much world a texture covers rather than habit: the same 256-pixel tile is 177 texels per unit on a wall panel and 1280 on a gem, so anything below a threshold is drawn at half size. Mira now retains 46 MB and allocates 63 MB. Across the offline renderer\'s 67 viewpoints the pictures differ by a mean absolute error of 0.02 of 255 — which is to say the change is invisible.</p><p>Three drawing bugs surfaced while porting it, all of them in the prototype and all invisible in a plan view: nine calls using a function signature that does not exist, which meant the SkyBridge parapet band, the roof light strips and the Door Log\'s red rings were never painted at all; a missing colour argument that silently reset a brace to hairline width; and a window carrying its glass tint on the opening, where nothing reads it. Room signs are drawn for the first time too — STORAGE, DECONTAMINATION, REACTOR and LABORATORY — through a 5x7 stencil alphabet, because the renderer\'s canvas has no text.</p>",
            de: "<p>Mira HQ ist genauso beschrieben wie Polus: <strong>17 Bereiche, 161 Böden, 129 Wände (18 Öffnungen), 109 Decken und 615 Einrichtungsstücke</strong>. Der Unterschied sind die Oberflächen. Mira gibt fast jedem Raum eine eigene Palette und braucht deshalb <strong>215 gezeichnete Materialien</strong> gegen 32 bei Polus — und daran ist es zerbrochen.</p><p>Die erste Runde darauf hat den Client getötet. Der Log endet mitten im Schreiben, und die Zeile davor ist eine <code>OutOfMemoryException</code>, geworfen direkt nach dem Weltaufbau. Among Us ist ein 32-Bit-Prozess, sein Adressraum ist also das Budget, und der Katalog hat es ausgegeben: <strong>72 MB behaltene Texturen und 304 MB alloziert, um sie zu zeichnen</strong>, gegen 11 MB und 47 MB bei Polus.</p><p>Zwei Änderungen haben es behoben, und beide helfen jeder Karte. Der Zeichenpuffer ist ein megabytegroßer Notizzettel, den danach niemand behält — es gibt jetzt <em>einen</em>, wiederverwendet, statt einen pro Material. Und die Texturauflösung folgt der Weltfläche, die eine Textur abdeckt, statt der Gewohnheit: dieselbe 256er-Kachel sind 177 Texel pro Einheit auf einer Wandplatte und 1280 auf einem Edelstein, also wird alles unterhalb einer Schwelle halb so groß gezeichnet. Mira behält jetzt 46 MB und alloziert 63 MB. Über die 67 Blickpunkte des Offline-Renderers unterscheiden sich die Bilder um einen mittleren absoluten Fehler von 0,02 von 255 — der Unterschied ist also unsichtbar.</p><p>Beim Portieren kamen drei Zeichenfehler ans Licht, alle im Prototyp und alle in der Draufsicht unsichtbar: neun Aufrufe mit einer Signatur, die es nicht gibt, wodurch das Geländerband der SkyBridge, die Dachlichtstreifen und die roten Ringe des Door Logs nie gemalt wurden; ein fehlendes Farbargument, das eine Strebe still auf Haarbreite zurücksetzte; und ein Fenster, das seine Glastönung an der Öffnung trug, wo sie niemand liest. Zum ersten Mal gibt es außerdem Raumschilder — STORAGE, DECONTAMINATION, REACTOR und LABORATORY — über ein 5x7-Schablonenalphabet, weil die Zeichenfläche des Renderers keinen Text kann.</p>"
          }
        },
        {
          id: "nf-030",
          title: { en: "New in 0.3.0", de: "Neu in 0.3.0" },
          summary: {
            en: "Decontamination doors finally open in first person, and player avatars are photographed completely instead of as empty suits.",
            de: "Dekontaminations-Türen öffnen sich endlich auch in der Ich-Perspektive, und Spieler-Avatare werden komplett fotografiert statt als leere Anzüge."
          },
          body: {
            en: "<ul><li><strong>Decon doors open now.</strong> Polus' decontamination doors are a different door type that never appears in the game's regular door list, so the world builder had baked them into the walls: the button sound played, the real door opened, the first-person wall stayed shut. Their colliders are now tracked as door sources of their own and synced from the real collider state every frame.</li><li><strong>Whole avatars, not empty suits.</strong> The body, visor and skin of a crewmate only render inside the game's sight mask, and the isolated capture camera had no mask in view, so avatar photos came out as a hat and a suit floating with nobody inside. Masking is now suspended for the duration of the capture and restored right after.</li></ul>",
            de: "<ul><li><strong>Decon-Türen öffnen jetzt.</strong> Die Dekontaminations-Türen von Polus sind ein anderer Türtyp, der nie in der regulären Türliste des Spiels auftaucht, deshalb hatte der Welt-Bau sie in die Wände eingebacken: Der Knopf-Sound spielte, die echte Tür öffnete, die Ich-Perspektiven-Wand blieb zu. Ihre Collider werden jetzt als eigene Tür-Quellen geführt und jeden Frame vom echten Collider-Zustand synchronisiert.</li><li><strong>Ganze Avatare, keine leeren Anzüge.</strong> Körper, Visor und Skin eines Crewmates rendern nur innerhalb der Sichtmaske des Spiels, und die isolierte Foto-Kamera hatte keine Maske im Blick, also kamen Avatar-Fotos als Hut und Anzug heraus, in denen niemand steckt. Die Maskierung wird jetzt für die Dauer der Aufnahme ausgesetzt und direkt danach wiederhergestellt.</li></ul>"
          }
        },
        {
          id: "nf-040",
          title: { en: "New in 0.4: the GPU world", de: "Neu in 0.4: die GPU-Welt" },
          badges: [{ en: "0.4.1", de: "0.4.1" }],
          summary: {
            en: "Real 3D models of the maps, drawn by the graphics card in screen resolution. Same light, fog and visibility rules: a better PC draws sharper, never further or brighter.",
            de: "Echte 3D-Modelle der Karten, von der Grafikkarte in Bildschirmauflösung gezeichnet. Gleiche Regeln für Licht, Nebel und Sichtbarkeit: Ein besserer PC zeichnet schärfer, nie weiter oder heller."
          },
          body: {
            en: "<ul><li><strong>GPU world (0.4.0).</strong> If a 3D model package exists for the map, the graphics card draws it in full screen resolution instead of 854 x 480. Light, fog and who you can see still follow the same rules as before, and tiles beyond your sight range stay off. Option <code>Look / GpuWorld</code> (default on).</li><li><strong>Model packages</strong> for the Atlas maps (the Museum with a 3D T. rex skeleton, the Forest, the Carnival with Ferris wheel, carousel and light tower, every prop as a real body) download from the Nightfall-Models repository and are checked by size and SHA-256 on every start. On maps without the software world (Airship, Fungle, Atlas maps) the first-person view only turns on when every player has the same package.</li><li><strong>Every map (0.4.1).</strong> The map is recognised from the active Atlas map or the vanilla scene, and the werewolf's predator vision is coloured there too, so the GPU view stays on with it.</li><li>People are visible only up to about your light radius (before: two to three times as far). Photographed players face their walking direction; Morphling and Camouflage are recognised from the rendered cosmetics. The untransformed werewolf is no longer drawn as the beast, and the beast's eyes glow.</li><li>Lifts, ladders and the zipline also raise other players; the held lamp tilts with the beam. Menus and popups free the mouse, there is an option for an inverted Y axis, and the ability keys no longer collide (Shifter Y, Defuse O).</li><li>Fixed: a newcomer without the mod who got the player id of someone who left counted as having Nightfall (0.3.4); fixed keys stopped working from round 2; the cursor stayed locked after leaving first person; open doors were drawn as a grey plate in the GPU world. Incoming messages are checked against their real sender, and the updater only replaces the plugin with a real plugin file.</li></ul>",
            de: "<ul><li><strong>GPU-Welt (0.4.0).</strong> Gibt es für die Karte ein 3D-Modellpaket, zeichnet die Grafikkarte sie in voller Bildschirmauflösung statt in 854 x 480. Licht, Nebel und wen du sehen kannst, folgen weiter denselben Regeln, und Kacheln jenseits deiner Sichtweite bleiben aus. Option <code>Look / GpuWorld</code> (Standard an).</li><li><strong>Modellpakete</strong> für die Atlas-Karten (das Museum mit 3D-T.-rex-Skelett, der Wald, der Park mit Riesenrad, Karussell und Lichtturm, jede Requisite als echter Körper) kommen aus dem Repository Nightfall-Models und werden bei jedem Start per Größe und SHA-256 geprüft. Auf Karten ohne Software-Welt (Airship, Fungle, Atlas-Karten) schaltet sich die Ich-Perspektive nur ein, wenn alle Spieler dasselbe Paket haben.</li><li><strong>Jede Karte (0.4.1).</strong> Die Karte wird an der aktiven Atlas-Karte oder der Vanilla-Szene erkannt, und die Raubtiersicht des Werwolfs wird dort ebenfalls eingefärbt, die GPU-Ansicht bleibt mit ihr also an.</li><li>Personen sind nur noch bis etwa zu deinem Lichtradius sichtbar (vorher zwei- bis dreimal so weit). Fotografierte Spieler blicken in Laufrichtung; Morphling und Camouflage werden an den gerenderten Kosmetika erkannt. Der unverwandelte Werwolf wird nicht mehr als Biest gezeichnet, und die Augen des Biests leuchten.</li><li>Aufzüge, Leitern und die Seilrutsche heben auch andere Spieler an; die gehaltene Lampe neigt sich mit dem Lichtkegel. Menüs und Popups geben die Maus frei, es gibt eine Option für eine umgekehrte Y-Achse, und die Fähigkeitstasten kollidieren nicht mehr (Shifter Y, Defuse O).</li><li>Behoben: Ein Neuling ohne die Mod, der die Spieler-ID eines Gegangenen bekam, galt als Nightfall-Spieler (0.3.4); feste Tasten gingen ab Runde 2 nicht mehr; der Cursor blieb nach dem Verlassen der Ich-Perspektive gesperrt; offene Türen erschienen in der GPU-Welt als graue Platte. Eingehende Nachrichten werden gegen ihren echten Absender geprüft, und der Updater ersetzt das Plugin nur durch eine echte Plugin-Datei.</li></ul>"
          }
        },
        {
          id: "other-maps",
          title: { en: "Maps without a software world", de: "Karten ohne Software-Welt" },
          badges: [{ en: "In progress", de: "In Arbeit" }],
          summary: {
            en: "Without a described software world the old path stays off; since 0.4.0 these maps run through the GPU world when every player has its model package.",
            de: "Ohne beschriebene Software-Welt bleibt der alte Weg aus; seit 0.4.0 laufen diese Karten über die GPU-Welt, wenn alle Spieler ihr Modellpaket haben."
          },
          body: {
            en: "<p>Airship and Fungle have no built world yet. They still run through the older collider-and-map-photograph path, and that path was never good enough to play on — it <em>renders</em>, and that is exactly the problem, because “it renders” reads to a player as “this is the mod”, and they would judge Polus by Airship.</p><p>So the map block sits <strong>before</strong> everything, including the debug key: on a map without a described world there is nothing worth forcing on. One line goes into the log per map, so that “nothing happens” does not happen silently. The old path stays in the code and remains reachable from the offline render tool.</p><p>Which maps count as described is decided in ONE place, a registry of (map key, build function). Adding the next one is an entry there plus its two generated files — that is how Mira HQ and the Skeld arrived, and it is why this list keeps getting shorter.</p><p>A side effect that saves more than the block itself: on an undescribed map the map photograph and the sprite harvest are skipped entirely — those exist only to feed a picture that is never drawn there.</p>",
            de: "<p>Airship und Fungle haben noch keine gebaute Welt. Sie laufen weiter über den älteren Weg aus Collidern und Kartenfotografie, und der war nie gut genug zum Spielen — er <em>rendert</em>, und genau das ist das Problem, denn „es rendert“ liest sich für einen Spieler als „so ist die Mod“, und er beurteilt Polus dann nach Airship.</p><p>Deshalb steht die Karten-Sperre <strong>vor</strong> allem anderen, auch vor der Debug-Taste: auf einer Karte ohne beschriebene Welt gibt es nichts, das zu erzwingen sich lohnt. Ins Log geht eine Zeile je Karte, damit „nichts passiert“ nicht schweigend passiert. Der alte Weg bleibt im Code und ist aus dem Offline-Render-Werkzeug weiter erreichbar.</p><p>Welche Karten als beschrieben gelten, entscheidet EINE Stelle, eine Liste aus (Kartenschlüssel, Bau-Funktion). Die nächste Karte ist ein Eintrag dort plus ihre zwei generierten Dateien — so kamen Mira HQ und die Skeld dazu, und deshalb wird diese Liste immer kürzer.</p><p>Ein Nebeneffekt, der mehr spart als die Sperre selbst: auf einer nicht beschriebenen Karte entfallen Kartenfotografie und Sprite-Ernte ganz — beide gibt es nur, um ein Bild zu füttern, das dort nie gezeichnet wird.</p>"
          }
        },
        {
          id: "known-limits",
          title: { en: "Known limits", de: "Bekannte Grenzen" },
          summary: {
            en: "Written down rather than hidden: invented ceilings, opaque windows, no name tags, aliased edges.",
            de: "Aufgeschrieben statt versteckt: erfundene Decken, undurchsichtige Fenster, keine Namensschilder, harte Kanten."
          },
          body: {
            en: "<ul><li><strong>Ceilings are invented.</strong> A top-down view does not contain any, so they are dark panels in a desaturated derivation of the room's colour.</li><li><strong>Windows are opaque dark blue.</strong> The rasterizer cannot blend; a window at night is nearly that anyway.</li><li><strong>There are no name tags in first person</strong>, and three abilities that write into the name (a bomb carrier's shield, a silenced marker, a red killer name) are therefore only visible in meetings. Bringing name tags back is exactly the radar question that makes players vanish outside the beam in the first place — a decision that belongs to the user.</li><li><strong>Edges are not anti-aliased.</strong> Texture filtering is in place (mip pyramid), triangle edges are not: a pillar against the night sky is still a staircase.</li><li><strong>Security Guard's cameras</strong> hang under the ship instead of at scene root and are missed by the world relay. Left open deliberately rather than guessed at.</li><li><strong>Sound and vents as walkable objects</strong> are still open.</li></ul><p class='note'>Nightfall is under active development and playtesting; the repository's README keeps the full, current list of findings and open points.</p>",
            de: "<ul><li><strong>Decken sind erfunden.</strong> Eine Draufsicht enthält keine, also sind es dunkle Paneele in einer stark entsättigten Ableitung der Raumfarbe.</li><li><strong>Fenster sind undurchsichtiges Dunkelblau.</strong> Der Rasterizer kann nicht mischen; ein Fenster bei Nacht ist ohnehin fast genau das.</li><li><strong>Namen über den Köpfen gibt es in der Ich-Perspektive nicht</strong>, und drei Fähigkeiten, die in den Namen schreiben (Bombenträger-Schild, Stumm-Markierung, roter Killername), sind deshalb nur im Meeting sichtbar. Namensschilder wieder einzublenden ist genau die Radar-Frage, wegen der Spieler außerhalb des Lichtkegels überhaupt verschwinden — eine Entscheidung, die dem Nutzer gehört.</li><li><strong>Kanten sind nicht geglättet.</strong> Die Texturfilterung sitzt (Mip-Pyramide), die Dreieckskanten nicht: eine Säulenkante gegen den Nachthimmel ist weiterhin eine Treppe.</li><li><strong>Die Kameras des Security Guard</strong> hängen unter dem Schiff statt auf Wurzelebene und fallen durch den Welt-Weiterleiter. Bewusst offen gelassen statt geraten.</li><li><strong>Ton und begehbare Lüftungen</strong> sind weiterhin offen.</li></ul><p class='note'>Nightfall wird aktiv weiterentwickelt und getestet; die README des Repos führt die vollständige, aktuelle Liste der Befunde und offenen Punkte.</p>"
          }
        }
      ]
    }
  ]
};

/** Bildreihe fuer Atlas-Eintraege: [[datei in assets/img, Bildunterschrift], ...]. */
function shots(list) {
  return "<div class='shots'>" + list.map(([src, cap]) =>
    `<figure><img src="assets/img/${src}" loading="lazy" alt="${cap}"><figcaption>${cap}</figcaption></figure>`).join("") + "</div>";
}

const ATLAS = {
  key: "atlas",
  name: "Unknown's Atlas",
  fullName: { en: "Unknown's Atlas: new maps for Among Us", de: "Unknown's Atlas: neue Karten für Among Us" },
  version: "1.1.9",
  allClients: true,
  repo: "https://github.com/DaUnknown-0/UnknownsAtlas",
  download: "https://github.com/DaUnknown-0/UnknownsAtlas/releases",
  tagline: {
    en: "Five brand-new maps: the Vesper Museum after closing time, the Nadelkamm forest station, the Moonlight Carnival, the Polaris Express, a steam train that really moves, and Amberhive, a research station inside a giant living beehive. Pick them next to the vanilla maps, in Freeplay and in the lobby.",
    de: "Fünf brandneue Karten: das Vesper-Museum nach Feierabend, die Forststation Nadelkamm, der Moonlight Carnival, der Polaris Express, ein Dampfzug, der wirklich fährt, und Amberhive, eine Forschungsstation in einem riesigen, lebenden Bienenstock. Auswählbar neben den Vanilla-Karten, im Freeplay und in der Lobby."
  },
  intro: {
    en: "Unknown's Atlas is a standalone BepInEx plugin. Its maps are built on top of the Skeld: every task, vent, door, camera and sabotage of the Skeld is moved to its new place. On top come new scenery, a minigame for every task, map-specific sabotages with their own repairs, and living maps with weather, lightning and laser barriers. Tasks and sabotages keep the Skeld rules, so everything works online like vanilla; the maps need <strong>every player</strong> to have Atlas installed. Since 1.0.2 a moving steam train, the Polaris Express, is the fourth map, and seven extra sabotages can run on the vanilla maps too. Since 1.1.7 <strong>Amberhive</strong> is the fifth map: a beehive station with one or two floors, a rotating bridge, honey floods and its own map intro.",
    de: "Unknown's Atlas ist ein eigenständiges BepInEx-Plugin. Seine Karten sitzen auf der Skeld: jede Aufgabe, jeder Vent, jede Tür, jede Kamera und jede Sabotage der Skeld wird an ihren neuen Platz gesetzt. Dazu kommen neue Kulisse, ein Minispiel für jede Aufgabe, eigene Sabotagen mit eigenen Reparaturen und lebendige Karten mit Wetter, Blitzen und Laserschranken. Aufgaben und Sabotagen behalten die Regeln der Skeld, online läuft also alles wie in Vanilla; die Karten brauchen <strong>alle Spieler</strong> mit Atlas. Seit 1.0.2 ist ein fahrender Dampfzug, der Polaris Express, die vierte Karte, und sieben zusätzliche Sabotagen können auch auf den Vanilla-Karten laufen. Seit 1.1.7 ist <strong>Amberhive</strong> die fünfte Karte: eine Bienenstock-Station mit einer oder zwei Etagen, einer Drehbrücke, Honigfluten und einem eigenen Karten-Vorspann."
  },
  install: {
    en: "<ol><li>Download <code>UnknownsAtlas.dll</code> from the latest release.</li><li>Put it into <code>BepInEx\\plugins</code> next to your other mods (Reactor is required, The Other Roles is optional).</li><li>Start the game. In <strong>Freeplay</strong> the new maps appear below the vanilla maps; in a <strong>lobby</strong> the host picks them in the map selection of the game settings.</li></ol>",
    de: "<ol><li>Lade <code>UnknownsAtlas.dll</code> aus dem neuesten Release.</li><li>Leg sie nach <code>BepInEx\\plugins</code> zu deinen anderen Mods (Reactor wird benötigt, The Other Roles ist optional).</li><li>Starte das Spiel. Im <strong>Freeplay</strong> stehen die neuen Karten unter den Vanilla-Karten; in einer <strong>Lobby</strong> wählt der Host sie in der Kartenauswahl der Spieleinstellungen.</li></ol>"
  },
  deps: {
    en: "<ul><li><strong>Reactor 2.3.1</strong> and BepInEx 6 (be.697), Among Us 2024.11.26</li><li><strong>All players</strong> need Atlas. The lobby checks it: while a player is missing Atlas or runs another version, the host cannot start on an Atlas map and sees who it is.</li><li>Works alongside The Other Roles and the rest of the mod family.</li></ul>",
    de: "<ul><li><strong>Reactor 2.3.1</strong> und BepInEx 6 (be.697), Among Us 2024.11.26</li><li><strong>Alle Spieler</strong> brauchen Atlas. Die Lobby prüft das: Solange jemandem Atlas fehlt oder er eine andere Version hat, kann der Host nicht auf einer Atlas-Karte starten und sieht, wer es ist.</li><li>Läuft zusammen mit The Other Roles und dem Rest der Mod-Familie.</li></ul>"
  },
  sections: [
    {
      id: "maps",
      title: { en: "The maps", de: "Die Karten" },
      intro: { en: "Five maps with all Skeld tasks, their own vent networks and the full set of sabotages. Since 0.3.0.14 the first four are about the size of Polus: from the spawn, the farthest point takes 14 to 15 seconds. Amberhive (1.1.7) measures 42 x 33 m on one floor.", de: "Fünf Karten mit allen Skeld-Aufgaben, eigenen Vent-Netzen und allen Sabotagen. Seit 0.3.0.14 sind die ersten vier etwa so groß wie Polus: Vom Spawn aus erreicht man den weitesten Punkt in 14 bis 15 Sekunden. Amberhive (1.1.7) misst mit einer Etage 42 x 33 m." },
      entries: [
        {
          id: "museum",
          title: { en: "Vesper Museum", de: "Vesper-Museum" },
          summary: { en: "A natural history and technology museum after closing time: dinosaur rotunda, gallery, planetarium, machine hall and more.", de: "Ein Museum für Naturkunde und Technik nach Feierabend: Dinosaurier-Rotunde, Galerie, Planetarium, Technikhalle und mehr." },
          body: {
            en: "<p>The night shift (the crew) tidies up while the impostors pose as staff. 51 x 30 m around a central rotunda. Its T. rex stands on the podium like a real museum mount: the feet on the podium, neck and head reaching about 3.5 m out into the room. Showcases block movement but not sight, while partition walls and shelves block both. Fire shutters (the doors) can be seen through.</p>" + tbl(["Sabotage", "In the museum"], [["Reactor", "Security Alarm: two hand scanners at the same time"], ["Oxygen", "Climate Failure: two sensor keypads"], ["Critical, extra", "Rex Awake: music box and night light (see Sabotages)"], ["Lights", "Replace the Fuses: fuse box in the utilities room"], ["Comms", "Restore the CCTV: picture hold knobs"], ["Doors", "Fire shutters, see-through; also during other sabotages"]]),
            de: "<p>Die Nachtschicht (die Crew) räumt auf, während sich die Impostor als Personal ausgeben. 51 x 30 m rund um eine Rotunde. Ihr T. rex steht auf dem Podest wie in einem echten Museum: die Füße auf dem Podest, Hals und Kopf ragen rund 3,5 m in den Raum. Vitrinen sperren den Weg, aber nicht die Sicht, Stellwände und Regale sperren beides. Durch die Brandschutz-Rollgitter (die Türen) sieht man hindurch.</p>" + tbl(["Sabotage", "Im Museum"], [["Reaktor", "Security Alarm: zwei Handscanner gleichzeitig"], ["Sauerstoff", "Climate Failure: zwei Sensor-Tastenfelder"], ["Kritisch, zusätzlich", "Rex Awake: Spieluhr und Nachtlicht (siehe Sabotagen)"], ["Licht", "Replace the Fuses: Sicherungskasten in der Haustechnik"], ["Comms", "Restore the CCTV: Bildfang-Knöpfe"], ["Türen", "Brandschutz-Rollgitter, durchsichtig; auch während anderer Sabotagen"]])
          }
        },
        {
          id: "forest",
          title: { en: "Forest Station", de: "Forststation" },
          summary: { en: "A remote forestry and research station: log cabins with doors, grassy clearings and forest paths.", de: "Eine abgelegene Forst- und Forschungsstation: Blockhütten mit Türen, Lichtungen und Waldwege." },
          body: {
            en: "<p>52 x 34 m: eight walk-in log cabins (mess hall, field station, lab, sawmill, storehouse, boathouse, ranger office, generator shed) and clearings (lookout rock, radio mast, water works, hunting stand), connected by forest paths. The dense forest is the wall. The mess hall bell calls the meeting. You can climb the hunting stand to look out over the map (see Living maps).</p>" + tbl(["Sabotage", "In the forest"], [["Reactor", "Forest Fire: water tower and lookout rock"], ["Oxygen", "Water Supply Failure: field lab and creek dock"], ["Lights", "Reset the Breakers: generator shed"], ["Comms", "Realign the Radio Mast"], ["Doors", "Cabin doors; also during other sabotages"]]),
            de: "<p>52 x 34 m: acht begehbare Blockhütten (Messe, Feldstation, Labor, Sägewerk, Lagerhaus, Bootshaus, Försterstube, Generatorschuppen) und Lichtungen (Aussichtsfels, Funkmast, Wasserwerk, Hochsitz), verbunden durch Waldwege. Der dichte Wald ist die Wand. Die Glocke in der Messe ruft das Meeting. Auf den Hochsitz kann man klettern und über die Karte schauen (siehe Lebendige Karten).</p>" + tbl(["Sabotage", "Im Wald"], [["Reaktor", "Forest Fire: Wasserturm und Aussichtsfels"], ["Sauerstoff", "Water Supply Failure: Labor und Bachsteg"], ["Licht", "Reset the Breakers: Generatorschuppen"], ["Comms", "Realign the Radio Mast"], ["Türen", "Hüttentüren; auch während anderer Sabotagen"]])
          }
        },
        {
          id: "carnival",
          title: { en: "Moonlight Carnival", de: "Moonlight Carnival" },
          summary: { en: "An amusement park after closing time: rides that keep running, one-way turnstiles and a pitch-dark ghost train.", de: "Ein Freizeitpark nach Ladenschluss: Fahrgeschäfte, die weiterlaufen, Einbahn-Drehkreuze und eine stockdunkle Geisterbahn." },
          body: {
            en: "<p>44 x 39 m, cheerful and a bit creepy. The 14 Skeld areas plus four attractions of its own: ghost train, hall of mirrors, log flume and main gate. The map is about distraction and paths that change: every half minute a ride starts and briefly blocks a way (see Living maps). The turnstiles at the main gate only let you through in one direction, and the ghost train is dark inside. At night the park hums: wind, buzzing neon signs and a distant barrel organ. Fourteen vents in three rings, lanterns along the paths that go out in a blackout while the neon signs keep glowing.</p>" + tbl(["Sabotage", "In the carnival"], [["Reactor", "Coaster Brake Failure: follow the moving brake at both consoles"], ["Oxygen", "Ammonia Leak: set the valves by plan, at both consoles"], ["Lights", "Park Blackout: replace the blown bulbs"], ["Comms", "Speaker Feedback: aim and gain until the sound is clean"], ["Extra", "Ride Override: an impostor starts a coaster run at once"]]),
            de: "<p>44 x 39 m, heiter und ein bisschen gruselig. Die 14 Skeld-Bereiche plus vier eigene Attraktionen: Geisterbahn, Spiegelkabinett, Wildwasserbahn und Haupteingang. Die Karte lebt von Ablenkung und Wegen, die sich ändern: Etwa alle halbe Minute startet ein Fahrgeschäft und sperrt kurz einen Weg (siehe Lebendige Karten). Die Drehkreuze am Haupteingang lassen nur in eine Richtung durch, und in der Geisterbahn ist es dunkel. Nachts summt der Park: Wind, brummende Leuchtreklamen und eine ferne Drehorgel. Vierzehn Vents in drei Ringen, Laternen an den Wegen, die bei einem Blackout ausgehen, während die Neonschilder weiterleuchten.</p>" + tbl(["Sabotage", "Im Park"], [["Reaktor", "Coaster Brake Failure: an beiden Konsolen der wandernden Bremse folgen"], ["Sauerstoff", "Ammonia Leak: Ventile nach Plan stellen, an beiden Konsolen"], ["Licht", "Park Blackout: durchgebrannte Glühbirnen tauschen"], ["Comms", "Speaker Feedback: Richtung und Pegel, bis der Ton sauber ist"], ["Zusätzlich", "Ride Override: ein Impostor startet sofort eine Achterbahnfahrt"]])
          }
        },
        {
          id: "train",
          title: { en: "Polaris Express", de: "Polaris Express" },
          summary: { en: "A steam train in seven cars that really moves: one main level through all cars, an upper deck with stairs and a running board outside.", de: "Ein Dampfzug in sieben Wagen, der wirklich fährt: eine durchgehende Hauptebene, ein Oberdeck mit Treppen und ein Laufsteg außen." },
          body: {
            en: "<p>A steam train in seven cars. The landscape scrolls past in layers and the camera rattles; everything is drawn for this map. Like the other maps it is built on the Skeld, so tasks, vents, doors and cameras follow the Skeld rules.</p><ul><li>One continuous <strong>main level</strong> through all cars: Rear Platform, Conductor's Office, Luggage Room, Dining Car, Telegraph, Dynamo Room, Generator, Mail Room, Tender and Cab.</li><li>An <strong>upper deck</strong> above the three double-deck cars (Sleeper Car, Kitchen, Vista Dome) as dead ends, reached by stairs with the Use button.</li><li>An <strong>outside running board</strong> along the whole train with steps down in every gap between cars: a second route next to the centre aisle, which makes loops and chases possible.</li></ul>" + tbl(["Sabotage", "On the train"], [["Reactor", "Runaway Train (critical): one player holds the steam brake while another cranks the hand brake, both at the same time"], ["Oxygen", "Smoke in the Cars (critical): open the roof hatches before it is too late"], ["Critical, extra", "Conductor's Round: everybody gets their ticket stamped or is thrown off the train"], ["Lights", "Blown Dynamo: repaired in the Dynamo Room"], ["Comms", "Telegraph Down: repaired in the Telegraph"]]) + "<p>The three train sabotages are described in the Sabotages chapter.</p>",
            de: "<p>Ein Dampfzug in sieben Wagen. Die Landschaft zieht in Ebenen vorbei und die Kamera ruckelt; alles ist für diese Karte gezeichnet. Wie die anderen Karten sitzt sie auf der Skeld, Aufgaben, Vents, Türen und Kameras folgen also den Regeln der Skeld.</p><ul><li>Eine durchgehende <strong>Hauptebene</strong> durch alle Wagen: Rear Platform, Conductor's Office, Luggage Room, Dining Car, Telegraph, Dynamo Room, Generator, Mail Room, Tender und Cab.</li><li>Ein <strong>Oberdeck</strong> über den drei Doppelstockwagen (Sleeper Car, Kitchen, Vista Dome) als Sackgassen, erreichbar über Treppen mit dem Use-Knopf.</li><li>Ein <strong>Laufsteg außen</strong> am ganzen Zug entlang, mit Stufen nach unten in jeder Lücke zwischen den Wagen: eine zweite Route neben dem Mittelgang, die Runden und Verfolgungsjagden möglich macht.</li></ul>" + tbl(["Sabotage", "Im Zug"], [["Reaktor", "Runaway Train (kritisch): ein Spieler hält die Dampfbremse, während ein anderer die Handbremse kurbelt, beide gleichzeitig"], ["Sauerstoff", "Smoke in the Cars (kritisch): die Dachluken öffnen, bevor es zu spät ist"], ["Kritisch, zusätzlich", "Conductor's Round: alle lassen ihre Fahrkarte stempeln oder fliegen aus dem Zug"], ["Licht", "Blown Dynamo: repariert wird im Dynamo Room"], ["Comms", "Telegraph Down: repariert wird im Telegraph"]]) + "<p>Die drei Zug-Sabotagen stehen im Kapitel Sabotagen.</p>"
          }
        },
        {
          id: "amberhive",
          title: { en: "Amberhive", de: "Amberhive" },
          badges: [{ en: "New in 1.1.7", de: "Neu in 1.1.7" }],
          summary: { en: "A research station inside a giant living beehive: wax halls, honey machinery, a rotating bridge over the honey well and, if the host wants, a second floor called the Crown.", de: "Eine Forschungsstation in einem riesigen, lebenden Bienenstock: Wachshallen, Honigmaschinen, eine Drehbrücke über dem Honigbrunnen und, wenn der Host will, eine zweite Etage namens Krone." },
          body: {
            en: "<p>A beekeeping research station that has grown into a living hive: warm amber light through wax walls, honey running in channels, bees the size of a crewmate's head and, in the centre, the Honey Well. The ground floor measures 42 x 33 m with 14 rooms, 11 vents in four networks and 4 cameras. The emergency button is the Queen's bell in the Mead Hall.</p><ul><li><strong>Rooms:</strong> Mead Hall (spawn and meetings), Queen's Chamber, Jar Cellar, Keeper's Office, Bellows, Brood Nursery, Lamphouse, Wax Foundry, Guard Comb, Waggle Studio, West Press, East Press, Wasp Watch and Sun Compass, linked by corridors and connecting routes around the hive.</li><li><strong>One or two floors.</strong> With <em>Amberhive Floors</em> set to 2 Floors the <strong>Crown</strong> opens above the hive: Sun Deck, Royal Archive and Drone Dock, reached by three stair connections. A <strong>nectar chute</strong> takes you back down in one go, into the ring around the Honey Well. The ground floor is the same in both versions.</li><li><strong>Rotating bridge.</strong> The bridge over the honey lake turns every 22 seconds and connects north to south or west to east in turn. A warning comes 3 seconds before it moves, and nobody can cross while it turns. Bodies on the turning bridge are moved to the shore for everyone.</li><li><strong>Honey floods.</strong> From 40 seconds into the round, every 45 to 65 seconds honey runs into one of the corridors, after a warning. Whoever stands in it walks at 70 % speed until it seeps away about 10 seconds later.</li></ul>" + tbl(["Sabotage", "In the hive"], [["Reactor", "Hive Fever, in the Queen's Chamber"], ["Oxygen", "Stale Air, in the Bellows and the Keeper's Office"], ["Lights", "Glow Fade, in the Lamphouse"], ["Comms", "Dance Jam, in the Waggle Studio"], ["Doors", "Wax comb shutters that slide open and shut"]]) + tbl(["Option", "Default", "What it does"], [["Amberhive Floors (1729)", "1 Floor", "Host option (General tab): 1 Floor or 2 Floors (with the Crown). Without TOR: config <code>[Amberhive] Floors</code>."], ["Amberhive Pollen Trails (1730)", "Off", "Host option: golden pollen footprints behind the players (see Living maps). Without TOR: config <code>[Amberhive] PollenTrails</code>."]]) + "<p class='note'>Amberhive's large images and its intro come from the asset catalog and are downloaded on first use, so the DLL stays at about 3.5 MB.</p>",
            de: "<p>Eine Imkerei-Forschungsstation, die in einen lebenden Bienenstock hineingewachsen ist: warmes Bernsteinlicht durch Wachswände, Honig in Rinnen, Bienen so groß wie ein Crewmate-Kopf und in der Mitte der Honigbrunnen (Honey Well). Das Erdgeschoss misst 42 x 33 m mit 14 Räumen, 11 Vents in vier Netzen und 4 Kameras. Der Notfallknopf ist die Glocke der Königin in der Mead Hall.</p><ul><li><strong>Räume:</strong> Mead Hall (Spawn und Meetings), Queen's Chamber, Jar Cellar, Keeper's Office, Bellows, Brood Nursery, Lamphouse, Wax Foundry, Guard Comb, Waggle Studio, West Press, East Press, Wasp Watch und Sun Compass, verbunden durch Gänge und Rundwege um den Stock.</li><li><strong>Eine oder zwei Etagen.</strong> Steht <em>Amberhive Floors</em> auf 2 Floors, öffnet sich über dem Stock die <strong>Krone</strong> (Crown): Sun Deck, Royal Archive und Drone Dock, erreichbar über drei Treppenverbindungen. Eine <strong>Nektarrutsche</strong> bringt dich in einem Zug zurück nach unten, in den Ring um den Honigbrunnen. Das Erdgeschoss ist in beiden Fassungen gleich.</li><li><strong>Drehbrücke.</strong> Die Brücke über dem Honigsee dreht sich alle 22 Sekunden und verbindet abwechselnd Nord mit Süd und West mit Ost. 3 Sekunden vorher kommt eine Warnung, und solange sie sich dreht, kommt niemand hinüber. Leichen auf der drehenden Brücke werden für alle ans Ufer gelegt.</li><li><strong>Honigfluten.</strong> Ab 40 Sekunden nach Rundenbeginn läuft alle 45 bis 65 Sekunden nach einer Warnung Honig in einen der Gänge. Wer darin steht, läuft mit 70 % Tempo, bis der Honig nach etwa 10 Sekunden versickert.</li></ul>" + tbl(["Sabotage", "Im Stock"], [["Reaktor", "Hive Fever, in der Queen's Chamber"], ["Sauerstoff", "Stale Air, in den Bellows und im Keeper's Office"], ["Licht", "Glow Fade, im Lamphouse"], ["Comms", "Dance Jam, im Waggle Studio"], ["Türen", "Wabenschotten, die auf- und zugleiten"]]) + tbl(["Option", "Standard", "Funktion"], [["Amberhive Floors (1729)", "1 Floor", "Host-Option (Reiter General): 1 Floor oder 2 Floors (mit der Krone). Ohne TOR: Config <code>[Amberhive] Floors</code>."], ["Amberhive Pollen Trails (1730)", "Off", "Host-Option: goldene Pollen-Fußspuren hinter den Spielern (siehe Lebendige Karten). Ohne TOR: Config <code>[Amberhive] PollenTrails</code>."]]) + "<p class='note'>Die großen Bilder von Amberhive und der Vorspann kommen aus dem Asset-Katalog und werden beim ersten Gebrauch geladen, die DLL bleibt also bei etwa 3,5 MB.</p>"
          }
        },
        {
          id: "collision-117",
          title: { en: "Collision pass on all maps (1.1.7)", de: "Kollisionsdurchgang auf allen Karten (1.1.7)" },
          summary: { en: "No more blocked starting spots, vents inside walls or tasks usable through walls; the roller coaster crossings follow the train.", de: "Keine blockierten Startplätze, Vents in Wänden oder Aufgaben durch Wände mehr; die Achterbahn-Übergänge folgen dem Zug." },
          body: {
            en: "<p>A collision audit of every Atlas map found blocked starting spots, vents inside walls, tasks that could be used through walls and narrow passages. Everything was fixed and measured again:</p><ul><li><strong>Vesper Museum:</strong> spawn and meeting circle moved slightly north; the cable box and the rotunda console aim their line of sight at the room side.</li><li><strong>Moonlight Carnival:</strong> vents 2, 6, 7 and 12 moved out of the walls (vent 2 is reachable again), platform B moved out of the bench, a smaller starting circle at the fairground, and five consoles (Admin, Electrical, LifeSupp, Storage, UpperEngine) can no longer be used around a corner through a wall. The roller coaster crossings now close exactly while the train passes them instead of on a fixed timer, so nobody walks through the train or is blocked for no reason.</li><li><strong>Forest Station:</strong> mess hall starting circle recentred, the storm never drops trees 8 and 9 together (that cut off an area completely), cable box and fuel console check the full line of sight.</li><li><strong>Polaris Express:</strong> a smaller dining car starting circle, all stair landings in front of the stairwell (all six stairs work both ways), vents 9, 12 and 13 moved out of the walls, the middle smoke hatch needs line of sight, the running board is 0.80 m wide and the second tender opening 1.30 m. The ticket stations of the Conductor's Round check reach and line of sight from your feet, locally and on the host: stamping through a wall is rejected, after a rejected try you can stamp again from the right side at once, and stamping at the edge of the reach no longer fails silently for guests.</li><li><strong>Amberhive:</strong> the corridors connect properly to the Honey Well (the cross route was 30 m instead of 12 m), four consoles can no longer be used through walls, vents 7 and 10 moved away from walls, the door from West Press to Wasp Watch has its full 1 m and two closed-off spots in the Mead Hall are gone.</li></ul><p>Also fixed in 1.1.7: a map that finishes downloading during a round no longer changes the map selection.</p>",
            de: "<p>Eine Kollisionsprüfung aller Atlas-Karten fand blockierte Startplätze, Vents in Wänden, Aufgaben, die sich durch Wände benutzen ließen, und enge Durchgänge. Alles wurde behoben und neu vermessen:</p><ul><li><strong>Vesper-Museum:</strong> Spawn und Meetingkreis ein Stück nach Norden; Kabelkasten und Rotunden-Konsole richten ihre Sichtlinie auf die Raumseite.</li><li><strong>Moonlight Carnival:</strong> Vents 2, 6, 7 und 12 aus den Wänden gerückt (Vent 2 ist wieder erreichbar), Bahnsteig B aus der Bank gerückt, ein kleinerer Startkreis am Festplatz, und fünf Konsolen (Admin, Electrical, LifeSupp, Storage, UpperEngine) lassen sich nicht mehr um die Ecke durch eine Wand benutzen. Die Achterbahn-Übergänge schließen jetzt genau, während der Zug sie passiert, statt nach festem Takt; niemand läuft mehr durch den Zug oder wird grundlos aufgehalten.</li><li><strong>Forststation:</strong> Startkreis in der Messe neu zentriert, der Sturm wirft die Bäume 8 und 9 nie mehr zusammen um (das schnitt einen Bereich ganz ab), Kabelkasten und Tank-Konsole prüfen die volle Sichtlinie.</li><li><strong>Polaris Express:</strong> ein kleinerer Startkreis im Speisewagen, alle Treppenabsätze vor dem Treppenhaus (alle sechs Treppen gehen in beide Richtungen), Vents 9, 12 und 13 aus den Wänden gerückt, die mittlere Rauchluke braucht Sichtlinie, der Laufsteg ist 0,80 m breit und die zweite Tender-Öffnung 1,30 m. Die Stempelstationen der Conductor's Round prüfen Reichweite und Sichtlinie von deinen Füßen aus, lokal und beim Host: Stempeln durch eine Wand wird abgelehnt, nach einem abgelehnten Versuch kannst du von der richtigen Seite sofort wieder stempeln, und Stempeln am Rand der Reichweite scheitert für Gäste nicht mehr stillschweigend.</li><li><strong>Amberhive:</strong> Die Gänge schließen richtig an den Honigbrunnen an (der Querweg war 30 m statt 12 m), vier Konsolen lassen sich nicht mehr durch Wände benutzen, Vents 7 und 10 von den Wänden weggerückt, die Tür von West Press zur Wasp Watch hat ihren vollen Meter, und zwei abgeschlossene Stellen in der Mead Hall sind weg.</li></ul><p>Außerdem behoben in 1.1.7: Eine Karte, die während einer Runde fertig heruntergeladen wird, ändert die Kartenwahl nicht mehr.</p>"
          }
        },
        {
          id: "maps-redraw",
          title: { en: "All maps redrawn (1.1.0)", de: "Alle Karten neu gezeichnet (1.1.0)" },
          summary: { en: "Every object and task console of the four maps got new, more detailed pictures. Layout, rooms and collision stay the same.", de: "Jedes Objekt und jede Aufgaben-Konsole der vier Karten bekam neue, detailliertere Bilder. Grundriss, Räume und Kollision bleiben gleich." },
          body: {
            en: "<p>All four maps are redrawn in a new, more detailed style: Polaris Express (91 images), Vesper Museum (103), Forest Station (79) and Moonlight Carnival (67), every object and task console. Layout, rooms, floors and collision stay the same, every object keeps its spot and footprint.</p><ul><li><strong>Museum:</strong> a new T. rex skull and jaw (the body stays the original), a proper Treasury in the rotunda niche, a readable steam engine and turbine set in the Machine Hall, and mummy-shaped sarcophagi that no longer cast a sight shadow.</li><li><strong>Polaris Express:</strong> the Dynamo Room was reordered (the free-standing consoles blocked the walkway) and vent 12 moved off the firebox.</li></ul>",
            de: "<p>Alle vier Karten sind in einem neuen, detaillierteren Stil neu gezeichnet: Polaris Express (91 Bilder), Vesper-Museum (103), Forststation (79) und Moonlight Carnival (67), jedes Objekt und jede Aufgaben-Konsole. Grundriss, Räume, Böden und Kollision bleiben gleich, jedes Objekt behält seinen Platz und seinen Fußabdruck.</p><ul><li><strong>Museum:</strong> ein neuer T.-rex-Schädel samt Kiefer (der Körper bleibt das Original), eine richtige Schatzkammer in der Rotunden-Nische, eine lesbare Dampfmaschine mit Turbinensatz in der Technikhalle und mumienförmige Sarkophage, die keinen Sichtschatten mehr werfen.</li><li><strong>Polaris Express:</strong> der Dynamo Room wurde umgeordnet (die frei stehenden Konsolen versperrten den Gang) und Vent 12 vom Feuerkasten weggerückt.</li></ul>"
          }
        },
        {
          id: "furniture-fade",
          title: { en: "Furniture fades for every visible player", de: "Möbel blenden für jeden sichtbaren Spieler aus" },
          summary: { en: "Tall furniture turns see-through when any player you could see without it stands behind it.", de: "Hohe Möbel werden durchsichtig, wenn irgendein Spieler dahinter steht, den du sonst sehen könntest." },
          body: {
            en: "<p>Tall furniture used to turn see-through only when you yourself stood behind it, so another player behind a shelf was simply hidden. Now any player you could see without the furniture (inside your light radius, no wall in between) makes it fade. Dead players only count when you are dead yourself.</p>",
            de: "<p>Hohe Möbel wurden früher nur durchsichtig, wenn du selbst dahinter standest, ein anderer Spieler hinter einem Regal war also schlicht verdeckt. Jetzt lässt jeder Spieler, den du ohne das Möbel sehen könntest (innerhalb deines Lichtradius, keine Wand dazwischen), es verblassen. Tote Spieler zählen nur, wenn du selbst tot bist.</p>"
          }
        },
        {
          id: "collision",
          title: { en: "Collision matches the pictures", de: "Kollision passt zu den Bildern" },
          summary: { en: "Console footprints come from the visible pixels, and free-standing consoles can be used from all sides.", de: "Konsolen-Fußabdrücke kommen aus den sichtbaren Pixeln, und frei stehende Konsolen lassen sich von allen Seiten benutzen." },
          body: {
            en: "<p>Since 1.1.0 the solid areas match what you see on every map: console footprints come from the visible pixels (up to 0.66 m of invisible wall in front of 35 consoles is gone), crates close to walls are solid again, trees collide only at the trunk, and many single shapes (boiler, kitchen, mail sorting, carousel, light tower, flywheel, music boxes) were corrected. The Skeld consoles no longer keep the colliders of their old images, so there are no invisible obstacles at consoles (the comms table, the steering desk, the wiring boxes); using a console works by distance as before.</p><p><strong>Consoles can be used from all sides.</strong> Free-standing consoles reach up to 1.5 m (beyond 1 m only without a wall in between); consoles without a trigger, like the emergency button on the train, get one, so the Use key finds them. Leaving any vehicle, for example the cable car, now also resets physics and the walk animation, so there is no moonwalk afterwards.</p>",
            de: "<p>Seit 1.1.0 passen die festen Flächen auf jeder Karte zu dem, was du siehst: Konsolen-Fußabdrücke kommen aus den sichtbaren Pixeln (bis zu 0,66 m unsichtbare Wand vor 35 Konsolen sind weg), Kisten nahe an Wänden sind wieder fest, Bäume kollidieren nur am Stamm, und viele einzelne Formen (Kessel, Küche, Postsortierung, Karussell, Lichtturm, Schwungrad, Spieluhren) wurden korrigiert. Die Skeld-Konsolen behalten die Kollisionsflächen ihrer alten Bilder nicht mehr, es gibt also keine unsichtbaren Hindernisse an Konsolen (Comms-Tisch, Steuerpult, Kabelkästen); eine Konsole benutzt man weiter per Abstand.</p><p><strong>Konsolen lassen sich von allen Seiten benutzen.</strong> Frei stehende Konsolen reichen bis 1,5 m (jenseits von 1 m nur ohne Wand dazwischen); Konsolen ohne Trigger, wie der Notfallknopf im Zug, bekommen einen, damit die Use-Taste sie findet. Das Verlassen eines Fahrzeugs, etwa der Seilbahn, setzt jetzt auch Physik und Laufanimation zurück, es gibt danach also keinen Moonwalk mehr.</p>"
          }
        }
      ]
    },
    {
      id: "tasks",
      title: { en: "Minigames", de: "Minispiele" },
      intro: { en: "Every map task has its own minigame. Underneath it rides on one Skeld task, so task bar, TOR's task options and the crew task win stay exactly as in vanilla.", de: "Jede Karten-Aufgabe hat ein eigenes Minispiel. Darunter steckt jeweils eine Skeld-Aufgabe, deshalb bleiben Taskleiste, TORs Aufgaben-Optionen und der Crew-Aufgabensieg genau wie in Vanilla." },
      entries: [
        {
          id: "tasks-museum",
          title: { en: "Museum tasks", de: "Aufgaben im Museum" },
          summary: { en: "17 minigames from the till to the tomb lock. Authenticity X-Ray stays the vanilla scan, because others watch it.", de: "17 Minispiele von der Kasse bis zum Grabschloss. Der Echtheits-Röntgenscan bleibt der Vanilla-Scan, weil andere zusehen." },
          body: {
            en: tbl(["Task", "What you do"], [
              ["Repair Showcase Lighting", "Turn light-guide tiles until all three showcase spots glow; new solvable layout each step."],
              ["Close Out the Till", "Drag coins and notes into the tray until the receipt total matches. One too many and the change flap returns everything."],
              ["Stabilise Climate Control", "Keep three drifting gauges in the green band for 3 seconds."],
              ["Trace a Constellation", "Connect the stars of the reference card in one stroke; a decoy star starts over."],
              ["Dust the Skeleton", "Wipe the dust off the T. rex."],
              ["Restore Exhibit Power", "Replace the blown fuse, then throw the hall switch."],
              ["Arm the Vault Showcase", "Turn the mirrors until the laser hits all four receivers."],
              ["Focus the Dome Projector", "Coarse and fine focus ring."],
              ["Hieroglyph Sequence", "Press ten cartouches in the order of the legend."],
              ["Sync the Audio Guide", "Pick the track that matches the exhibit, then dock the device."],
              ["Align the Flywheel", "Hold the sluggish speed in the green band."],
              ["Chase the Moths", "Catch 12 moths with the torch."],
              ["Empty the Bins", "Sort paper, glass and the rest, then hold the container lever."],
              ["Stoke the Steam Engine", "Fill the can to the line without overflowing, then pour it into the boiler."],
              ["Pigment Analysis", "Start the 60-second analysis, come back, pick the anomaly."],
              ["Tomb Lock", "Three coupled hieroglyph rings: turning one also turns the next."]
            ]),
            de: tbl(["Aufgabe", "Was du tust"], [
              ["Repair Showcase Lighting", "Lichtleiter-Kacheln drehen, bis alle drei Vitrinenspots leuchten; jede Stufe ein neues, lösbares Muster."],
              ["Close Out the Till", "Münzen und Scheine in die Schale ziehen, bis die Bon-Summe stimmt. Einer zu viel, und die Wechselklappe gibt alles zurück."],
              ["Stabilise Climate Control", "Drei driftende Anzeigen 3 Sekunden lang im grünen Band halten."],
              ["Trace a Constellation", "Die Sterne der Vorlage in einem Zug verbinden; ein Köderstern setzt zurück."],
              ["Dust the Skeleton", "Den Staub vom T. rex wischen."],
              ["Restore Exhibit Power", "Die durchgebrannte Sicherung tauschen, dann den Saalschalter umlegen."],
              ["Arm the Vault Showcase", "Spiegel drehen, bis der Laser alle vier Empfänger trifft."],
              ["Focus the Dome Projector", "Grob- und Feinfokus-Ring."],
              ["Hieroglyph Sequence", "Zehn Kartuschen in der Reihenfolge der Legende drücken."],
              ["Sync the Audio Guide", "Die passende Spur zum Exponat wählen, dann das Gerät andocken."],
              ["Align the Flywheel", "Die träge Drehzahl im grünen Band halten."],
              ["Chase the Moths", "12 Motten mit der Taschenlampe fangen."],
              ["Empty the Bins", "Papier, Glas und Rest sortieren, dann den Container-Hebel halten."],
              ["Stoke the Steam Engine", "Die Kanne bis zum Strich füllen, ohne überzulaufen, dann in den Kessel gießen."],
              ["Pigment Analysis", "Die 60-Sekunden-Analyse starten, zurückkommen, die Auffälligkeit wählen."],
              ["Tomb Lock", "Drei gekoppelte Hieroglyphenringe: wer einen dreht, dreht den nächsten mit."]
            ])
          }
        },
        {
          id: "tasks-forest",
          title: { en: "Forest tasks", de: "Aufgaben im Wald" },
          summary: { en: "17 minigames from the time card to the wildlife census. Tick Check stays the vanilla scan.", de: "17 Minispiele von der Stempelkarte bis zur Wildzählung. Der Zeckencheck bleibt der Vanilla-Scan." },
          body: {
            en: tbl(["Task", "What you do"], [
              ["Splice Field Cable", "Connect three wires to the matching clamps and screw them tight."],
              ["Punch the Time Card", "Take your own card and punch it exactly on the full hour."],
              ["Tune the Generator", "Choke into the green field, then pull the cord; a wrong choke floods it."],
              ["Plot the Patrol Route", "Drag the marker along the trail through every flag."],
              ["Route Generator Power", "Plug the cable into the socket of the target area, then flip the toggle."],
              ["Light the Dock Lanterns", "Strike a match and light four lanterns before a gust blows it out."],
              ["Focus the Binoculars", "Pan to the deer, then focus."],
              ["Open the Valves", "Open five wheels in number order; a wrong one vents steam and closes all."],
              ["Collect Trail Cam Footage", "Find the photo with the animal, then insert the SD card."],
              ["Wildlife Census", "Count 12 deer and boars; clicking an owl costs two."],
              ["Water Sample Analysis", "Start the 60-second analysis, come back, pick the anomaly."],
              ["Prime the Pump", "Pump the handle in a steady rhythm; too fast means overpressure."],
              ["More", "Clear the Intake Grate, Align the Saw Blade, Trim the Outboard, Haul the Compost, Refuel the Machines."]
            ]),
            de: tbl(["Aufgabe", "Was du tust"], [
              ["Splice Field Cable", "Drei Drähte an die passenden Klemmen und festschrauben."],
              ["Punch the Time Card", "Die eigene Karte nehmen und genau zur vollen Stunde stempeln."],
              ["Tune the Generator", "Choke ins grüne Feld, dann am Seil ziehen; falscher Choke säuft ab."],
              ["Plot the Patrol Route", "Die Markierung den Pfad entlang durch alle Fähnchen ziehen."],
              ["Route Generator Power", "Das Kabel in die Buchse des Zielbereichs, dann den Kippschalter."],
              ["Light the Dock Lanterns", "Ein Streichholz anreißen und vier Laternen anzünden, bevor eine Böe es ausbläst."],
              ["Focus the Binoculars", "Zum Reh schwenken, dann scharfstellen."],
              ["Open the Valves", "Fünf Räder in Zahlenreihenfolge öffnen; ein falsches lässt Dampf ab und schließt alle."],
              ["Collect Trail Cam Footage", "Das Foto mit dem Tier finden, dann die SD-Karte einstecken."],
              ["Wildlife Census", "12 Rehe und Wildschweine zählen; eine angeklickte Eule kostet zwei."],
              ["Water Sample Analysis", "Die 60-Sekunden-Analyse starten, zurückkommen, die Auffälligkeit wählen."],
              ["Prime the Pump", "Den Schwengel im gleichmäßigen Takt pumpen; zu schnell gibt Überdruck."],
              ["Weitere", "Clear the Intake Grate, Align the Saw Blade, Trim the Outboard, Haul the Compost, Refuel the Machines."]
            ])
          }
        },
        {
          id: "tasks-carnival",
          title: { en: "Carnival tasks", de: "Aufgaben im Park" },
          summary: { en: "15 minigames from the light strings to the coaster brakes. Height Check stays the vanilla scan.", de: "15 Minispiele von den Lichterketten bis zu den Achterbahnbremsen. Der Größencheck bleibt der Vanilla-Scan." },
          body: {
            en: tbl(["Task", "What you do"], [
              ["Fix the Light Strings", "Connect the wires of the light strings to their clamps."],
              ["Badge Through the Turnstile", "Swipe your staff badge at the right speed."],
              ["Balance the Carousel Motors", "Keep speed, organ and lights in the green band."],
              ["Plan the Parade Route", "Drag the marker through every stop of the parade."],
              ["Clean the Cotton Candy Machine", "Wipe the sugar off the machine."],
              ["Power a Ride", "Plug the cable into the ride's socket, then flip the switch."],
              ["Aim the Tower Spotlights", "Turn the mirrors until the beam hits every receiver."],
              ["Spot the Runaway Balloon", "Pan the binoculars to the balloon and focus."],
              ["Unlock the Ride Keys", "Press the keys in the order of the legend."],
              ["Collect the Ride Photos", "Find the photo with the screamer, then insert the photo card."],
              ["Tune the Ride Motors", "Carousel gear, then the bumper car motor: hold them in the green band."],
              ["Shooting Gallery", "Hit the targets that pop up."],
              ["More", "Clear the Popcorn Bins, Refuel the Ride Generators, Allergen Test, Pump the Coaster Brakes."]
            ]),
            de: tbl(["Aufgabe", "Was du tust"], [
              ["Fix the Light Strings", "Die Drähte der Lichterketten an ihre Klemmen."],
              ["Badge Through the Turnstile", "Den Mitarbeiterausweis im richtigen Tempo durchziehen."],
              ["Balance the Carousel Motors", "Tempo, Orgel und Licht im grünen Band halten."],
              ["Plan the Parade Route", "Die Markierung durch alle Stationen der Parade ziehen."],
              ["Clean the Cotton Candy Machine", "Den Zucker von der Maschine wischen."],
              ["Power a Ride", "Das Kabel in die Buchse des Fahrgeschäfts, dann den Schalter."],
              ["Aim the Tower Spotlights", "Spiegel drehen, bis der Strahl alle Empfänger trifft."],
              ["Spot the Runaway Balloon", "Mit dem Fernglas zum Ballon schwenken und scharfstellen."],
              ["Unlock the Ride Keys", "Die Schlüssel in der Reihenfolge der Legende drücken."],
              ["Collect the Ride Photos", "Das Foto mit dem Schreihals finden, dann die Fotokarte einstecken."],
              ["Tune the Ride Motors", "Karussell-Getriebe, dann Autoscooter-Motor im grünen Band halten."],
              ["Shooting Gallery", "Die auftauchenden Ziele treffen."],
              ["Weitere", "Clear the Popcorn Bins, Refuel the Ride Generators, Allergen Test, Pump the Coaster Brakes."]
            ])
          }
        },
        {
          id: "tasks-colorblind",
          title: { en: "Colourblind symbols", de: "Farbenblind-Symbole" },
          summary: { en: "The wire tasks of the forest and the carnival show a shape on every colour.", de: "Die Kabel-Aufgaben in Wald und Park zeigen auf jeder Farbe eine Form." },
          body: {
            en: "<p>Like the vanilla wire task, every wire and clamp in Splice Field Cable and Fix the Light Strings carries a symbol (triangle, square, circle, diamond, cross), so the task can be solved without telling the colours apart.</p>",
            de: "<p>Wie beim Vanilla-Kabeltask trägt in Splice Field Cable und Fix the Light Strings jeder Draht und jede Klemme ein Symbol (Dreieck, Quadrat, Kreis, Raute, Kreuz), so lässt sich die Aufgabe lösen, ohne die Farben zu unterscheiden.</p>"
          }
        },
        {
          id: "tasks-train",
          title: { en: "Train tasks", de: "Aufgaben im Zug" },
          summary: { en: "17 tasks with train names, each riding on one Skeld task.", de: "17 Aufgaben mit Zug-Namen, jede sitzt auf einer Skeld-Aufgabe." },
          body: {
            en: "<p>The tasks of the Polaris Express carry train names. Each one rides on one Skeld task, so task bar, TOR's task options and the crew task win stay as in vanilla.</p>" + tbl(["Skeld task", "On the train"], [
              ["Fix Wiring", "Repair the Lamp Wiring"],
              ["Swipe Card", "Stamp the Mail Pass"],
              ["Calibrate Distributor", "Balance the Dynamo"],
              ["Chart Course", "Plot the Route"],
              ["Clean O2 Filter", "Clean the Stove Hood"],
              ["Divert Power", "Divert Steam Power"],
              ["Prime Shields", "Set the Signal Lamps"],
              ["Stabilize Steering", "Aim the Headlamp"],
              ["Unlock Manifolds", "Open the Steam Valves"],
              ["Upload Data", "Send a Telegram"],
              ["Align Engine Output", "Balance the Steam Engine"],
              ["Clear Asteroids", "Clear the Line"],
              ["Empty Garbage", "Empty the Ash Pan"],
              ["Fuel Engines", "Shovel Coal"],
              ["Inspect Sample", "Taste Test"],
              ["Start Reactor", "Fire Up the Boiler"],
              ["Submit Scan", "Ticket Inspection"]
            ]),
            de: "<p>Die Aufgaben im Polaris Express tragen Zug-Namen. Jede sitzt auf einer Skeld-Aufgabe, deshalb bleiben Taskleiste, TORs Aufgaben-Optionen und der Crew-Aufgabensieg wie in Vanilla.</p>" + tbl(["Skeld-Aufgabe", "Im Zug"], [
              ["Fix Wiring", "Repair the Lamp Wiring"],
              ["Swipe Card", "Stamp the Mail Pass"],
              ["Calibrate Distributor", "Balance the Dynamo"],
              ["Chart Course", "Plot the Route"],
              ["Clean O2 Filter", "Clean the Stove Hood"],
              ["Divert Power", "Divert Steam Power"],
              ["Prime Shields", "Set the Signal Lamps"],
              ["Stabilize Steering", "Aim the Headlamp"],
              ["Unlock Manifolds", "Open the Steam Valves"],
              ["Upload Data", "Send a Telegram"],
              ["Align Engine Output", "Balance the Steam Engine"],
              ["Clear Asteroids", "Clear the Line"],
              ["Empty Garbage", "Empty the Ash Pan"],
              ["Fuel Engines", "Shovel Coal"],
              ["Inspect Sample", "Taste Test"],
              ["Start Reactor", "Fire Up the Boiler"],
              ["Submit Scan", "Ticket Inspection"]
            ])
          }
        },
        {
          id: "tasks-wiring-screw",
          title: { en: "Wiring: turn the screw", de: "Verkabelung: die Schraube drehen" },
          summary: { en: "A pulsing arrow shows that a clamped wire still has to be screwed down.", de: "Ein pulsierender Pfeil zeigt, dass ein eingeklemmter Draht noch festgeschraubt werden muss." },
          body: {
            en: "<p>After clamping a wire onto its terminal, nothing used to tell you that you still had to screw it down. A pulsing arrow now circles the screw of every clamped wire and fades as you turn; the screw wiggles until the first turn. This applies to the wiring task on every map.</p>",
            de: "<p>Nachdem man einen Draht an seine Klemme gesteckt hatte, sagte nichts, dass man ihn noch festschrauben muss. Jetzt kreist ein pulsierender Pfeil um die Schraube jedes eingeklemmten Drahts und verblasst beim Drehen; die Schraube wackelt bis zur ersten Drehung. Das gilt für die Kabel-Aufgabe auf jeder Karte.</p>"
          }
        },
        {
          id: "tasks-pets",
          title: { en: "Stairs and stations with a pet", de: "Treppen und Stationen mit Haustier" },
          summary: { en: "Players with a pet can use stairs and Atlas stations again.", de: "Spieler mit Haustier können Treppen und Atlas-Stationen wieder benutzen." },
          body: {
            en: "<p>A player with a pet gets the pet button instead of the Use button whenever nothing vanilla is in reach. Stairs (Polaris Express) and every other Atlas station offered themselves on the hidden Use button and could not be used. While a station is in reach, the Use button now comes back.</p>",
            de: "<p>Ein Spieler mit Haustier bekommt den Haustier-Knopf statt des Use-Knopfs, sobald nichts aus Vanilla in Reichweite ist. Treppen (Polaris Express) und jede andere Atlas-Station boten sich auf dem versteckten Use-Knopf an und ließen sich nicht benutzen. Solange eine Station in Reichweite ist, kommt der Use-Knopf jetzt zurück.</p>"
          }
        },
        {
          id: "tasks-guard",
          title: { en: "Task guard: nobody misses tasks", de: "Aufgaben-Wächter: niemandem fehlen Aufgaben" },
          summary: { en: "Every client numbers the tasks like the host, the task list is held back until the map is built, and the client checks it against the host.", de: "Jeder Client nummeriert die Aufgaben wie der Host, die Aufgabenliste wird zurückgehalten, bis die Karte gebaut ist, und der Client gleicht sie mit dem Host ab." },
          body: {
            en: "<p><strong>Same numbers as the host (1.1.5):</strong> Among Us numbers all tasks of a map once more when the host starts the round, but only on the host. On Atlas maps the borrowed tasks and the removed ones (a map of another plugin can drop tasks such as Clear Asteroids and Align Engine Output) made a guest's numbers differ from the host's. A task the host handed out then meant a different task or none at all for the guest, and the game stopped loading the rest of the list: the guest got only part of their tasks and the task bar could never fill up. This was the real cause of the missing tasks. Every client now numbers the tasks exactly like the host right after the map is built.</p><p>Atlas builds the map when the ship starts and only then adds the tasks borrowed from other maps. When a guest received the ship and the task list in the same network packet, the game could create the tasks before the map was built, miss a borrowed task and silently stop. Guests then had only 2 or 3 of their 8 tasks: the missing ones were not in the list, had no marker on the map and their consoles did nothing. The task list is now held back until the map is built and then applied unchanged.</p><p>Three safety nets sit on top. They run only on Atlas maps, at the earliest 3 seconds after the map is built, and never for impostors (fake tasks, and roles that remove tasks on purpose such as the Unknown's Collection Auditor, are left alone):</p><ul><li><strong>Your own tasks:</strong> every two seconds your client compares the task list the host assigned with the tasks it actually has and rebuilds any that are missing, exactly like the game would. Finished tasks stay finished.</li><li><strong>Check with the host:</strong> a guest asks the host for the task list 4 seconds after the map is built and every 30 seconds after that. Entries missing on the guest are added, so the task bar and the \"tasks done\" count match the host. Differences in progress are only logged, never changed. Only an answer from the host counts; a host without 1.1.2 does not answer, and everything stays as before.</li><li><strong>Other players:</strong> the guard looks at every player, not only at yourself. When a task object of a player is missing on your side, the game ignores their \"task completed\" messages; missing task objects are rebuilt the same way the game builds them (completed tasks stay completed). For other players this only happens when their list is partly there; an empty list is only logged.</li></ul><p><strong>Tasks spread out, one look for all minigames (1.1.9).</strong> On Museum, Forest, Carnival, Polaris Express and Amberhive, consoles moved from overfull rooms into rooms with little to do, and the task list names the room a station really stands in, also for tasks with several stations. Every own minigame now has a title plaque, step dots, a progress bar, a green stamp when a step is done and a short shake with a buzz on a mistake. Polaris Express runs 11 tasks as own minigames, Amberhive 9. The 12 stations of the 7 crises on the vanilla maps have own minigames instead of a lever or a crank, with visible effects during the crisis.</p>",
            de: "<p><strong>Dieselben Nummern wie beim Host (1.1.5):</strong> Among Us nummeriert alle Aufgaben einer Karte beim Rundenstart noch einmal neu, aber nur beim Host. Auf Atlas-Karten wichen die Nummern der Gäste dadurch ab, wegen der geliehenen und der entfernten Aufgaben (eine Karte eines anderen Plugins kann Aufgaben wie Clear Asteroids und Align Engine Output streichen). Eine Aufgabe, die der Host vergab, war beim Gast dann eine andere oder gar keine, und das Spiel lud den Rest der Liste nicht mehr: der Gast bekam nur einen Teil seiner Aufgaben, und die Aufgabenleiste wurde nie voll. Das war die eigentliche Ursache der fehlenden Aufgaben. Jeder Client nummeriert die Aufgaben jetzt direkt nach dem Kartenbau genau wie der Host.</p><p>Atlas baut die Karte, wenn das Schiff startet, und fügt erst danach die Aufgaben hinzu, die von anderen Karten geliehen sind. Bekam ein Gast das Schiff und die Aufgabenliste im selben Netzwerkpaket, konnte das Spiel die Aufgaben vor dem Bau der Karte erzeugen, eine geliehene Aufgabe nicht finden und still abbrechen. Gästen blieben dann nur 2 oder 3 ihrer 8 Aufgaben: Die fehlenden standen nicht in der Liste, hatten keine Markierung auf der Karte und ihre Konsolen taten nichts. Die Aufgabenliste wird jetzt zurückgehalten, bis die Karte gebaut ist, und dann unverändert angewendet.</p><p>Dazu kommen drei Sicherheitsnetze. Sie laufen nur auf Atlas-Karten, frühestens 3 Sekunden nach dem Kartenbau und nie für Impostor (Fake-Aufgaben und Rollen, die Aufgaben absichtlich entfernen, etwa der Auditor aus Unknown's Collection, bleiben unberührt):</p><ul><li><strong>Deine eigenen Aufgaben:</strong> Alle zwei Sekunden vergleicht dein Client die vom Host zugewiesene Aufgabenliste mit den Aufgaben, die er tatsächlich hat, und baut fehlende genau so nach, wie es das Spiel täte. Erledigte Aufgaben bleiben erledigt.</li><li><strong>Abgleich mit dem Host:</strong> Ein Gast fragt den Host 4 Sekunden nach dem Kartenbau und danach alle 30 Sekunden nach der Aufgabenliste. Beim Gast fehlende Einträge werden ergänzt, sodass Aufgabenleiste und \"Aufgaben erledigt\"-Zähler zum Host passen. Unterschiede im Fortschritt werden nur protokolliert, nie geändert. Es zählt nur eine Antwort des Hosts; ein Host ohne 1.1.2 antwortet nicht, und alles bleibt wie zuvor.</li><li><strong>Andere Spieler:</strong> Der Wächter schaut auf jeden Spieler, nicht nur auf dich selbst. Fehlt bei dir das Aufgabenobjekt eines Spielers, ignoriert das Spiel dessen \"Aufgabe erledigt\"-Meldungen; fehlende Aufgabenobjekte werden so nachgebaut, wie das Spiel sie baut (erledigte bleiben erledigt). Bei anderen Spielern passiert das nur, wenn ihre Liste teilweise da ist; eine leere Liste wird nur protokolliert.</li></ul><p><strong>Aufgaben verteilt, ein Aussehen für alle Minispiele (1.1.9).</strong> In Museum, Wald, Park, Polaris Express und Amberhive sind Konsolen aus überfüllten Räumen in Räume mit wenig Aufgaben umgezogen, und die Aufgabenliste nennt den Raum, in dem eine Station wirklich steht, auch bei Aufgaben mit mehreren Stationen. Jedes eigene Minispiel hat jetzt ein Titelschild, Schrittpunkte, eine Fortschrittsleiste, einen grünen Stempel beim Abschluss eines Schritts und ein kurzes Wackeln mit Summer bei einem Fehler. Polaris Express spielt 11 Aufgaben als eigene Minispiele, Amberhive 9. Die 12 Stationen der 7 Krisen auf den Vanilla-Karten haben eigene Minispiele statt Hebel oder Kurbel, mit sichtbaren Effekten während der Krise.</p>"
          }
        },
        {
          id: "tasks-amberhive",
          title: { en: "Amberhive tasks", de: "Aufgaben in Amberhive" },
          summary: { en: "The Skeld minigames under hive names; with two floors the Crown adds six Airship minigames.", de: "Die Skeld-Minispiele unter Bienenstock-Namen; mit zwei Etagen bringt die Krone sechs Airship-Minispiele dazu." },
          body: {
            en: "<p>Amberhive is the one Atlas map that keeps the game's own minigames: every task is the Skeld minigame (in the Crown the Airship minigame) under a name of the hive.</p>" + tbl(["Task", "Underneath"], [
              ["Rethread the Comb Wires", "Fix Wiring"], ["Stamp the Keeper's Log", "Swipe Card"], ["Tune the Glow Jars", "Calibrate Distributor"], ["Plot the Forage Route", "Chart Course"],
              ["Brush the Bellows Filter", "Clean O2 Filter"], ["Route the Nectar Flow", "Divert Power"], ["Seal the Wax Plates", "Prime Shields"], ["Align the Sun Compass", "Stabilize Steering"],
              ["Open the Royal Cells", "Unlock Manifolds"], ["Copy the Dance Notes", "Upload Data"], ["Set the Press Screw", "Align Engine Output"], ["Shoo the Wasps", "Clear Asteroids"],
              ["Empty the Wax Scraps", "Empty Garbage"], ["Clear the Wax Chute", "Empty Chute"], ["Fill the Nectar Tanks", "Fuel Engines"], ["Taste the Honey", "Inspect Sample"],
              ["Warm the Queen's Comb", "Start Reactor"], ["Visit the Nursery", "Submit Scan"],
              ["Open the Royal Vault, Polish the Royal Amber", "Crown only: Unlock Safe, Polish Ruby (Airship)"], ["Water the Sunflowers, Refill the Dew Basin", "Crown only: Fix Shower, Clean Toilet (Airship)"],
              ["Rack the Drone Stingers, Pack the Pollen Lunch", "Crown only: Put Away Pistols, Make Burger (Airship)"]
            ]),
            de: "<p>Amberhive ist die eine Atlas-Karte, die die Minispiele des Spiels behält: Jede Aufgabe ist das Skeld-Minispiel (in der Krone das Airship-Minispiel) unter einem Namen aus dem Stock.</p>" + tbl(["Aufgabe", "Darunter"], [
              ["Rethread the Comb Wires", "Fix Wiring"], ["Stamp the Keeper's Log", "Swipe Card"], ["Tune the Glow Jars", "Calibrate Distributor"], ["Plot the Forage Route", "Chart Course"],
              ["Brush the Bellows Filter", "Clean O2 Filter"], ["Route the Nectar Flow", "Divert Power"], ["Seal the Wax Plates", "Prime Shields"], ["Align the Sun Compass", "Stabilize Steering"],
              ["Open the Royal Cells", "Unlock Manifolds"], ["Copy the Dance Notes", "Upload Data"], ["Set the Press Screw", "Align Engine Output"], ["Shoo the Wasps", "Clear Asteroids"],
              ["Empty the Wax Scraps", "Empty Garbage"], ["Clear the Wax Chute", "Empty Chute"], ["Fill the Nectar Tanks", "Fuel Engines"], ["Taste the Honey", "Inspect Sample"],
              ["Warm the Queen's Comb", "Start Reactor"], ["Visit the Nursery", "Submit Scan"],
              ["Open the Royal Vault, Polish the Royal Amber", "Nur Krone: Unlock Safe, Polish Ruby (Airship)"], ["Water the Sunflowers, Refill the Dew Basin", "Nur Krone: Fix Shower, Clean Toilet (Airship)"],
              ["Rack the Drone Stingers, Pack the Pollen Lunch", "Nur Krone: Put Away Pistols, Make Burger (Airship)"]
            ])
          }
        }
      ]
    },
    {
      id: "sabotages",
      title: { en: "Sabotages", de: "Sabotagen" },
      intro: { en: "Own names, own repairs, same rules: underneath they are the Skeld reactor, oxygen, lights and comms, so timers, the critical win and TOR's options behave as before.", de: "Eigene Namen, eigene Reparaturen, gleiche Regeln: darunter stecken Reaktor, Sauerstoff, Licht und Comms der Skeld, Timer, kritischer Sieg und TORs Optionen verhalten sich wie gewohnt." },
      entries: [
        {
          id: "sab-museum",
          title: { en: "Museum sabotages", de: "Sabotagen im Museum" },
          summary: { en: "Security Alarm, Climate Failure, Replace the Fuses, Restore the CCTV.", de: "Security Alarm, Climate Failure, Replace the Fuses, Restore the CCTV." },
          body: {
            en: tbl(["Sabotage", "Skeld system", "Repair"], [
              ["Security Alarm", "Reactor", "Keep your hand on the scanner at both consoles at the same time; letting go interrupts it."],
              ["Climate Failure", "Oxygen", "Type the sensor reset code into a shuffled keypad, at both consoles."],
              ["Replace the Fuses", "Lights", "Drag the spare into every blown fuse slot."],
              ["Restore the CCTV", "Comms", "Turn the horizontal and vertical hold knobs until the picture is stable."]
            ]) + shots([["atlas_sab_alarm.webp", "Security Alarm"], ["atlas_sab_climatefail.webp", "Climate Failure"], ["atlas_sab_fusebox.webp", "Replace the Fuses"], ["atlas_sab_cctv.webp", "Restore the CCTV"]]),
            de: tbl(["Sabotage", "Skeld-System", "Reparatur"], [
              ["Security Alarm", "Reaktor", "An beiden Konsolen gleichzeitig die Hand auf dem Scanner halten; Loslassen unterbricht."],
              ["Climate Failure", "Sauerstoff", "Den Sensor-Reset-Code in ein gemischtes Tastenfeld tippen, an beiden Konsolen."],
              ["Replace the Fuses", "Licht", "Die Ersatzsicherung in jeden durchgebrannten Platz ziehen."],
              ["Restore the CCTV", "Comms", "Horizontal- und Vertikal-Knopf drehen, bis das Bild steht."]
            ]) + shots([["atlas_sab_alarm.webp", "Security Alarm"], ["atlas_sab_climatefail.webp", "Climate Failure"], ["atlas_sab_fusebox.webp", "Replace the Fuses"], ["atlas_sab_cctv.webp", "Restore the CCTV"]])
          }
        },
        {
          id: "sab-forest",
          title: { en: "Forest sabotages", de: "Sabotagen im Wald" },
          summary: { en: "Forest Fire, Water Supply Failure, Reset the Breakers, Realign the Radio Mast.", de: "Forest Fire, Water Supply Failure, Reset the Breakers, Realign the Radio Mast." },
          body: {
            en: tbl(["Sabotage", "Skeld system", "Repair"], [
              ["Forest Fire", "Reactor", "Keep the hose on the moving flame at both consoles at the same time."],
              ["Water Supply Failure", "Oxygen", "Set four valves to the pattern on your console's plan, at both consoles."],
              ["Reset the Breakers", "Lights", "Flip every breaker back to ON."],
              ["Realign the Radio Mast", "Comms", "Turn azimuth and frequency until the signal locks."]
            ]) + shots([["atlas_sab_fire.webp", "Forest Fire"], ["atlas_sab_waterworks.webp", "Water Supply Failure"], ["atlas_sab_breakers.webp", "Reset the Breakers"], ["atlas_sab_antenna.webp", "Realign the Radio Mast"]]),
            de: tbl(["Sabotage", "Skeld-System", "Reparatur"], [
              ["Forest Fire", "Reaktor", "An beiden Konsolen gleichzeitig den Schlauch auf der wandernden Flamme halten."],
              ["Water Supply Failure", "Sauerstoff", "Vier Ventile nach dem Plan der eigenen Konsole stellen, an beiden Konsolen."],
              ["Reset the Breakers", "Licht", "Alle Schutzschalter wieder auf ON."],
              ["Realign the Radio Mast", "Comms", "Azimut und Frequenz drehen, bis das Signal steht."]
            ]) + shots([["atlas_sab_fire.webp", "Forest Fire"], ["atlas_sab_waterworks.webp", "Water Supply Failure"], ["atlas_sab_breakers.webp", "Reset the Breakers"], ["atlas_sab_antenna.webp", "Realign the Radio Mast"]])
          }
        },
        {
          id: "sab-rex",
          title: { en: "Rex Awake (museum, extra critical sabotage)", de: "Rex Awake (Museum, zusätzliche kritische Sabotage)" },
          summary: { en: "The impostors wake the T. rex. The crew has 50 seconds to put it back to sleep with a music box and a night light, or the impostors win.", de: "Die Impostor wecken den T. rex. Die Crew hat 50 Sekunden, ihn mit Spieluhr und Nachtlicht wieder einzuschläfern, sonst gewinnen die Impostor." },
          body: {
            en: "<p>A third critical sabotage next to Security Alarm and Climate Failure, started from the dino button in the Rotunda on the sabotage map. The skeleton comes alive: the head sways, the jaw snaps, the eye sockets glow red, and every 10 to 13 seconds it roars (it opens its jaw 1.6 seconds before). Red alarm like the reactor, red arrows to both stations, a <strong>Rex Awake!</strong> line with countdown and sleep progress in the task list, and the emergency button is locked.</p>" + tbl(["Station", "What you do"], [["Music box (Rotunda, in front of the podium)", "Turn the crank clockwise. The lullaby plays exactly as fast as you crank; only the green tempo zone (0.75 to 1.35 turns per second) counts."], ["Night light (Security Office)", "Keep the star projector's constellation inside the drifting target rings, at most 9 degrees off. A small live view of camera K1 shows how the Rex reacts."]]) + "<p>The sleep bar fills by <strong>+2 per second</strong> while one station is in time and <strong>+6 per second</strong> while both are; with nobody in time it drops by 1 per second. Each roar costs 6 points, knocks the crank back and throws the constellation off target. Alone it is deliberately impossible (about 67 seconds), two players need about 20 seconds plus the walk. Impostors can join in at the stations but can only help: wrong input counts as zero, and several players can use the same station. A reported body ends the sabotage like the reactor.</p>" + shots([["atlas_rex_awake.webp", "Rex Awake"], ["atlas_rex_music.webp", "The music box"], ["atlas_rex_light.webp", "The night light with camera K1"]]),
            de: "<p>Eine dritte kritische Sabotage neben Security Alarm und Climate Failure, gestartet über den Dino-Knopf in der Rotunde auf der Sabotage-Karte. Das Skelett erwacht: Der Kopf pendelt, der Kiefer schnappt, die Augenhöhlen glühen rot, und alle 10 bis 13 Sekunden brüllt es (1,6 Sekunden vorher reißt es das Maul auf). Roter Alarm wie beim Reaktor, rote Pfeile zu beiden Stationen, eine Zeile <strong>Rex Awake!</strong> mit Countdown und Schlaffortschritt in der Aufgabenliste, und der Notfallknopf ist gesperrt.</p>" + tbl(["Station", "Was du tust"], [["Spieluhr (Rotunde, vor dem Podest)", "Die Kurbel im Uhrzeigersinn drehen. Das Wiegenlied spielt genau so schnell, wie du kurbelst; es zählt nur das grüne Tempofeld (0,75 bis 1,35 Umdrehungen pro Sekunde)."], ["Nachtlicht (Security Office)", "Das Sternbild des Projektors in den wandernden Zielringen halten, höchstens 9 Grad daneben. Ein kleines Livebild der Kamera K1 zeigt, wie der Rex reagiert."]]) + "<p>Der Schlafbalken füllt sich mit <strong>+2 pro Sekunde</strong>, solange eine Station im Takt ist, und mit <strong>+6 pro Sekunde</strong>, wenn beide es sind; ist niemand im Takt, fällt er um 1 pro Sekunde. Jedes Brüllen kostet 6 Punkte, lässt die Kurbel zurückschlagen und das Sternbild wegspringen. Allein ist es mit Absicht nicht zu schaffen (etwa 67 Sekunden), zu zweit dauert es etwa 20 Sekunden plus Laufweg. Impostor können an den Stationen mitmachen, aber nur helfen: Fehlbedienung zählt null, und mehrere Spieler können dieselbe Station bedienen. Eine gemeldete Leiche beendet die Sabotage wie beim Reaktor.</p>" + shots([["atlas_rex_awake.webp", "Rex Awake"], ["atlas_rex_music.webp", "Die Spieluhr"], ["atlas_rex_light.webp", "Das Nachtlicht mit Kamera K1"]])
          }
        },
        {
          id: "sab-carnival",
          title: { en: "Carnival sabotages", de: "Sabotagen im Park" },
          summary: { en: "Coaster Brake Failure, Ammonia Leak, Park Blackout, Speaker Feedback, plus the Ride Override button.", de: "Coaster Brake Failure, Ammonia Leak, Park Blackout, Speaker Feedback, dazu der Ride-Override-Knopf." },
          body: {
            en: tbl(["Sabotage", "Skeld system", "Repair"], [
              ["Coaster Brake Failure", "Reactor", "Follow the moving brake at both consoles at the same time."],
              ["Ammonia Leak", "Oxygen", "Set the valves to the plan of your console, at both consoles."],
              ["Park Blackout", "Lights", "Replace every blown bulb. The lanterns go out, the neon signs stay on."],
              ["Speaker Feedback", "Comms", "Turn aim and gain until the sound is clean."],
              ["Ride Override", "Extra", "Button on the sabotage map: starts a coaster run at once, the level crossings close (30 s cooldown)."]
            ]),
            de: tbl(["Sabotage", "Skeld-System", "Reparatur"], [
              ["Coaster Brake Failure", "Reaktor", "An beiden Konsolen gleichzeitig der wandernden Bremse folgen."],
              ["Ammonia Leak", "Sauerstoff", "Die Ventile nach dem Plan der eigenen Konsole stellen, an beiden Konsolen."],
              ["Park Blackout", "Licht", "Jede durchgebrannte Glühbirne tauschen. Die Laternen gehen aus, die Neonschilder bleiben an."],
              ["Speaker Feedback", "Comms", "Richtung und Pegel drehen, bis der Ton sauber ist."],
              ["Ride Override", "Zusätzlich", "Knopf auf der Sabotage-Karte: startet sofort eine Achterbahnfahrt, die Bahnübergänge schließen (30 s Abklingzeit)."]
            ])
          }
        },
        {
          id: "sab-doors",
          title: { en: "Doors during sabotages", de: "Türen während Sabotagen" },
          summary: { en: "Doors can be closed while another sabotage runs, like on Polus and the Airship.", de: "Türen lassen sich schließen, während eine andere Sabotage läuft, wie auf Polus und dem Airship." },
          body: {
            en: "<p>The Skeld locks the door buttons as long as a sabotage is active, and closed doors block new sabotages. The Atlas maps are technically the Skeld, so both rules are lifted there: Impostors can combine doors with any other sabotage.</p>",
            de: "<p>Die Skeld sperrt die Türknöpfe, solange eine Sabotage läuft, und geschlossene Türen blockieren neue Sabotagen. Die Atlas-Karten sind technisch die Skeld, deshalb sind dort beide Regeln aufgehoben: Impostor können Türen mit jeder anderen Sabotage kombinieren.</p>"
          }
        },
        {
          id: "sab-train",
          title: { en: "Polaris Express sabotages", de: "Sabotagen im Polaris Express" },
          summary: { en: "Conductor's Round, Runaway Train and Smoke in the Cars.", de: "Conductor's Round, Runaway Train und Smoke in the Cars." },
          body: {
            en: "<p>Three sabotages of the train come on top of Blown Dynamo (lights) and Telegraph Down (comms). Their remaining time shows at the top of the screen for everyone (see below).</p><ul><li><strong>Conductor's Round</strong> (extra, critical). Every living player, impostors included, has 60 seconds to get their ticket stamped at one of the ticket punches. Whoever is not stamped when the time runs out is thrown off the train. Once everyone is stamped, the sabotage is over. The emergency button is locked meanwhile. A player thrown off the train while in a vent is taken out of the vent first.</li><li><strong>Runaway Train</strong> (replaces the reactor). One player holds the steam brake while another cranks the hand brake, both at the same time, before the countdown ends.</li><li><strong>Smoke in the Cars</strong> (replaces oxygen). Smoke fills the cars; open the roof hatches before it is too late.</li></ul>",
            de: "<p>Drei Sabotagen des Zugs kommen zu Blown Dynamo (Licht) und Telegraph Down (Comms) hinzu. Ihre Restzeit steht für alle oben im Bild (siehe unten).</p><ul><li><strong>Conductor's Round</strong> (zusätzlich, kritisch). Jeder lebende Spieler, auch die Impostor, hat 60 Sekunden, um sich an einer der Fahrkarten-Lochzangen die Fahrkarte stempeln zu lassen. Wer bei Ablauf der Zeit nicht gestempelt ist, fliegt aus dem Zug. Sind alle gestempelt, ist die Sabotage vorbei. Der Notfallknopf ist währenddessen gesperrt. Wer aus dem Zug geworfen wird, während er in einem Vent steckt, wird zuerst aus dem Vent geholt.</li><li><strong>Runaway Train</strong> (ersetzt den Reaktor). Ein Spieler hält die Dampfbremse, während ein anderer die Handbremse kurbelt, beide gleichzeitig, bevor der Countdown abläuft.</li><li><strong>Smoke in the Cars</strong> (ersetzt Sauerstoff). Rauch füllt die Wagen; die Dachluken öffnen, bevor es zu spät ist.</li></ul>"
          }
        },
        {
          id: "sab-vanilla",
          title: { en: "Seven extra sabotages for the vanilla maps", de: "Sieben zusätzliche Sabotagen für die Vanilla-Karten" },
          badges: [{ en: "Host option", de: "Host-Option" }],
          summary: { en: "Engine Failure, Meteor Shower, Blizzard, Lava Flood, Turbulence, Blackout and Comms Chaos. Off by default.", de: "Engine Failure, Meteor Shower, Blizzard, Lava Flood, Turbulence, Blackout und Comms Chaos. Standardmäßig aus." },
          body: {
            en: "<p>Atlas can add sabotages to Skeld, Polus and the Airship. They are off by default and a host setting in the TOR settings (General tab, <em>Atlas: Extra Sabotages On Vanilla Maps</em>, option 1720); without TOR the config entry <code>[VanillaCrises] Enabled</code> is the fallback. Everyone needs the same Atlas version; otherwise the host keeps them disabled for that round. Every crisis has its own minigame art (panel, lever, gauge, wheel), map button and effects.</p>" + tbl(["Sabotage (option)", "Map", "What it is", "Can replace"], [
              ["Engine Failure (1721)", "Skeld", "Critical, two stations to fix at the same time", "Reactor"],
              ["Meteor Shower (1722)", "Skeld", "Critical, two stations to fix at the same time", "Reactor"],
              ["Blizzard (1723)", "Polus", "Critical, two stations at the same time; less vision outside", "Seismic"],
              ["Lava Flood (1724)", "Polus", "Critical, two stations to fix at the same time", "Seismic"],
              ["Turbulence (1725)", "Airship", "Critical, two stations to fix at the same time", "Crash Course"],
              ["Blackout (1726)", "All maps", "Only a small flashlight cone around you. Not critical, a few seconds to fix, survives meetings", "Lights"],
              ["Comms Chaos (1727)", "All maps", "Task arrows point the wrong way, static over the minimap. Not critical, a few seconds to fix, survives meetings", "Comms"]
            ]) + "<p>Each one is set separately to <em>Extra</em> (default), <em>Replaces</em> the vanilla sabotage named above (it disappears from the sabotage map and can no longer be triggered) or <em>Off</em>.</p><p>Every station sits on a fitting object and is reached from the floor right in front of it; the arrow points at the object and the text sits just above it:</p><ul><li><strong>Skeld:</strong> Engine Failure at the exhaust of the upper and lower engine, Meteor Shower at the right gun barrel in Weapons and the glowing tubes in Shields.</li><li><strong>Polus:</strong> Blizzard at the weather node in the east and the gas bottle at the crates in the north-west, Lava Flood at the coolant pipe over the lava pit and the pipe wall inside the boiler room.</li><li><strong>Airship:</strong> Turbulence at the netted cargo in the Cargo Bay and the counterweight gears in the Gap Room.</li><li><strong>Blackout and Comms Chaos:</strong> exactly on the map's own light switch and comms console (on the Airship the light panel at the Gap Room, on The Fungle at the campfire).</li></ul>",
            de: "<p>Atlas kann Skeld, Polus und dem Airship Sabotagen hinzufügen. Sie sind standardmäßig aus und eine Host-Einstellung in den TOR-Einstellungen (Reiter General, <em>Atlas: Extra Sabotages On Vanilla Maps</em>, Option 1720); ohne TOR gilt als Ersatz der Config-Eintrag <code>[VanillaCrises] Enabled</code>. Alle brauchen dieselbe Atlas-Version; sonst hält der Host sie für diese Runde abgeschaltet. Jede Krise hat eigene Minispiel-Bilder (Schalttafel, Hebel, Anzeige, Rad), einen Kartenknopf und eigene Effekte.</p>" + tbl(["Sabotage (Option)", "Karte", "Was es ist", "Kann ersetzen"], [
              ["Engine Failure (1721)", "Skeld", "Kritisch, zwei Stationen gleichzeitig zu reparieren", "Reaktor"],
              ["Meteor Shower (1722)", "Skeld", "Kritisch, zwei Stationen gleichzeitig zu reparieren", "Reaktor"],
              ["Blizzard (1723)", "Polus", "Kritisch, zwei Stationen gleichzeitig; weniger Sicht draußen", "Seismic"],
              ["Lava Flood (1724)", "Polus", "Kritisch, zwei Stationen gleichzeitig zu reparieren", "Seismic"],
              ["Turbulence (1725)", "Airship", "Kritisch, zwei Stationen gleichzeitig zu reparieren", "Crash Course"],
              ["Blackout (1726)", "Alle Karten", "Nur ein kleiner Taschenlampenkegel um dich. Nicht kritisch, wenige Sekunden Reparatur, übersteht Meetings", "Licht"],
              ["Comms Chaos (1727)", "Alle Karten", "Aufgabenpfeile zeigen in die falsche Richtung, Rauschen über der Minimap. Nicht kritisch, wenige Sekunden Reparatur, übersteht Meetings", "Comms"]
            ]) + "<p>Jede wird einzeln auf <em>Extra</em> (Standard), <em>Replaces</em> die oben genannte Vanilla-Sabotage (sie verschwindet von der Sabotage-Karte und lässt sich nicht mehr auslösen) oder <em>Off</em> gestellt.</p><p>Jede Station sitzt auf einem passenden Objekt und wird vom Boden direkt davor erreicht; der Pfeil zeigt auf das Objekt und der Text sitzt knapp darüber:</p><ul><li><strong>Skeld:</strong> Engine Failure am Auspuff des oberen und unteren Triebwerks, Meteor Shower am rechten Geschützlauf in Weapons und an den glühenden Röhren in Shields.</li><li><strong>Polus:</strong> Blizzard am Wetterknoten im Osten und an der Gasflasche bei den Kisten im Nordwesten, Lava Flood am Kühlrohr über der Lavagrube und an der Rohrwand im Kesselraum.</li><li><strong>Airship:</strong> Turbulence an der vernetzten Fracht im Cargo Bay und an den Gegengewicht-Zahnrädern im Gap Room.</li><li><strong>Blackout und Comms Chaos:</strong> genau am eigenen Lichtschalter und an der Comms-Konsole der Karte (auf dem Airship das Lichtpanel im Gap Room, auf The Fungle am Lagerfeuer).</li></ul>"
          }
        },
        {
          id: "sab-timer",
          title: { en: "Remaining time and crisis rules", de: "Restzeit und Regeln für Krisen" },
          summary: { en: "A line at the top shows the time left for everyone; a crisis freezes the other sabotages.", de: "Eine Zeile oben zeigt allen die Restzeit; eine Krise friert die anderen Sabotagen ein." },
          body: {
            en: "<p>While Conductor's Round, Runaway Train, Smoke in the Cars or Rex Awake is running, a line at the top of the screen shows the time left, also for ghosts and for players who are already done.</p><p>When one of these crises starts, all other sabotages go to a 30-second cooldown and stay frozen until it is over. A sabotage cannot be started while a critical one is running.</p>",
            de: "<p>Solange Conductor's Round, Runaway Train, Smoke in the Cars oder Rex Awake läuft, zeigt eine Zeile oben im Bild die Restzeit, auch für Geister und für Spieler, die schon fertig sind.</p><p>Startet eine dieser Krisen, gehen alle anderen Sabotagen auf 30 Sekunden Abklingzeit und bleiben bis zum Ende eingefroren. Während einer kritischen Sabotage lässt sich keine weitere starten.</p>"
          }
        }
      ]
    },
    {
      id: "world",
      title: { en: "Living maps", de: "Lebendige Karten" },
      intro: { en: "Weather, lightning, fallen trees and laser barriers. The host decides and sends it to everyone.", de: "Wetter, Blitze, umgestürzte Bäume und Laserschranken. Der Host entscheidet und schickt es an alle." },
      entries: [
        {
          id: "weather",
          title: { en: "Weather (forest)", de: "Wetter (Wald)" },
          summary: { en: "Rain, fog and storms come and go; rain buys time against the Forest Fire.", de: "Regen, Nebel und Sturm kommen und gehen; Regen verschafft Zeit gegen den Waldbrand." },
          body: {
            en: "<p>Every round starts clear. After 40 to 70 seconds rain, fog or a storm moves in for a while and clears again. Fog and storms shorten everyone's view. <strong>Rain and storms slow the Forest Fire countdown to half speed</strong> and visibly shrink the flames, so a fire during a downpour gives the crew twice the time.</p>",
            de: "<p>Jede Runde beginnt klar. Nach 40 bis 70 Sekunden zieht Regen, Nebel oder Sturm auf und verzieht sich wieder. Nebel und Sturm verkürzen die Sicht aller Spieler. <strong>Regen und Sturm lassen den Waldbrand-Countdown halb so schnell laufen</strong> und die Flammen sichtbar kleiner werden, ein Brand im Regen gibt der Crew also doppelt so viel Zeit.</p>"
          }
        },
        {
          id: "lightning",
          title: { en: "Lightning and Forest Fire", de: "Blitz und Waldbrand" },
          summary: { en: "A strike can set the forest on fire, even on top of a lights or comms sabotage.", de: "Ein Einschlag kann den Wald in Brand setzen, auch zusätzlich zu einer Licht- oder Comms-Sabotage." },
          body: {
            en: "<p>In a storm lightning strikes every few seconds: a flash, a bolt, thunder that arrives later the further away it hit. A strike can start a <strong>Forest Fire</strong> even while the lights or comms are sabotaged, so two sabotages run at the same time. It never starts one while another critical sabotage is active. While the fire burns, flames and smoke fill the reactor area.</p>" + shots([["atlas_world_firestorm.webp", "Forest Fire and breakers at once"], ["atlas_world_fire.webp", "Forest Fire"]]),
            de: "<p>Im Sturm schlagen alle paar Sekunden Blitze ein: ein Aufleuchten, ein Blitz, Donner, der umso später kommt, je weiter weg er einschlug. Ein Einschlag kann einen <strong>Waldbrand</strong> auslösen, auch während Licht oder Comms sabotiert sind, dann laufen zwei Sabotagen gleichzeitig. Neben einer anderen kritischen Sabotage zündet er nie. Solange es brennt, stehen Flammen und Rauch im Reaktorbereich.</p>" + shots([["atlas_world_firestorm.webp", "Waldbrand und Schutzschalter zugleich"], ["atlas_world_fire.webp", "Waldbrand"]])
          }
        },
        {
          id: "trees",
          title: { en: "Fallen Trees (forest)", de: "Sturmholz (Wald)" },
          summary: { en: "Trees fall across paths; click and saw them through, or wait 45 seconds.", de: "Bäume fallen quer über Wege; anklicken und durchsägen, oder 45 Sekunden warten." },
          body: {
            en: "<p>Lightning, or an Impostor through the tree button on the sabotage map, throws up to three trees across forest paths. A tree blocks the path. Walk up to it, click it and saw it through in a short minigame; otherwise it disappears after 45 seconds. Impostors can use it to cut off escape routes or split the crew.</p>" + shots([["atlas_world_trees.webp", "A fallen tree across the path"]]),
            de: "<p>Ein Blitz, oder ein Impostor über den Baum-Knopf auf der Sabotage-Karte, wirft bis zu drei Bäume quer über Waldwege. Ein Baum sperrt den Weg. Hingehen, anklicken und in einem kurzen Minispiel durchsägen; sonst verschwindet er nach 45 Sekunden. Impostor schneiden damit Fluchtwege ab oder trennen die Crew.</p>" + shots([["atlas_world_trees.webp", "Ein umgestürzter Baum über dem Weg"]])
          }
        },
        {
          id: "barriers",
          title: { en: "Barriers never trap you", de: "Sperren schließen niemanden ein" },
          summary: { en: "If a barrier closes while you stand in it, you come out on the side you came from.", de: "Schließt sich eine Sperre, während du darin stehst, kommst du auf der Seite heraus, von der du kamst." },
          body: {
            en: "<p>Level crossings, the carousel rope, the flume bridge, jammed turnstiles and fallen trees block the way while they are closed. If one closes while you stand right in it, you are set back to the side you came from instead of being pushed out somewhere. Every player's own game takes care of its own player, so this works for everybody.</p>",
            de: "<p>Bahnübergänge, das Karussellseil, die Wildwasser-Brücke, klemmende Drehkreuze und umgestürzte Bäume sperren den Weg, solange sie zu sind. Schließt sich eine, während du genau darin stehst, wirst du auf die Seite zurückgesetzt, von der du kamst, statt irgendwohin geschoben zu werden. Jedes Spiel kümmert sich um den eigenen Spieler, so gilt das für alle.</p>"
          }
        },
        {
          id: "lasers",
          title: { en: "Laser barriers (museum)", de: "Laserschranken (Museum)" },
          summary: { en: "Every second passage has a laser barrier; each crossing lands in the log on the cameras.", de: "Jeder zweite Durchgang hat eine Laserschranke; jeder Durchgang landet im Protokoll an den Kameras." },
          body: {
            en: "<p>Thin red beams run across every second passage. Walking through makes the beam flash and adds an entry to the <strong>laser log</strong> under the security cameras: the last four crossings with room and seconds ago. It does not say who, but it tells you where someone just went. Out in the museum the beam follows your sight like the floor, and its flash only shows when the barrier is in your own view, so a flash behind a wall gives nothing away.</p>" + shots([["atlas_world_laser.webp", "Laser barrier in a passage"]]),
            de: "<p>Dünne rote Strahlen laufen quer durch jeden zweiten Durchgang. Wer hindurchgeht, lässt den Strahl aufleuchten und erzeugt einen Eintrag im <strong>Laserprotokoll</strong> unter den Überwachungskameras: die letzten vier Durchgänge mit Raum und Sekunden. Es verrät nicht wer, aber wo gerade jemand langging. Im Museum folgt der Strahl der Sicht wie der Boden, und sein Aufleuchten sieht nur, wer die Schranke selbst im Blick hat; ein Blitz hinter einer Wand verrät also nichts.</p>" + shots([["atlas_world_laser.webp", "Laserschranke in einem Durchgang"]])
          }
        },
        {
          id: "lookout",
          title: { en: "The hunting stand (forest)", de: "Der Hochsitz (Wald)" },
          summary: { en: "Climb the stand to look out over the map; climbing down brings everything back to normal.", de: "Auf den Hochsitz klettern und über die Karte schauen; runterklettern macht alles wieder normal." },
          body: {
            en: "<p>Next to the ladder the Use button shows its own icon and <strong>CLIMB</strong>, like the cameras; up there it says <strong>CLIMB DOWN</strong> (the E key and any movement key work too). Up there the camera zooms out and moves west, where the map is (east of the stand there is only forest), and your vision radius triples. Your crewmate stands inside the cabin, shrunk to the size of TOR's Mini, head in the window, and everyone sees you up there. You can still be killed as usual, because your real position stays at the foot of the ladder; a meeting, your death or a minigame brings you down at once. While you are up, the on-screen buttons get smaller, like TOR's zoom for ghosts.</p>" + shots([["atlas_lookout.webp", "The view from the hunting stand"]]),
            de: "<p>Neben der Leiter zeigt der Use-Knopf ein eigenes Symbol und <strong>CLIMB</strong>, wie an den Kameras; oben steht dort <strong>CLIMB DOWN</strong> (die Taste E und jede Bewegungstaste gehen auch). Oben zoomt die Kamera heraus und rückt nach Westen, wo die Karte liegt (östlich des Hochsitzes ist nur Wald), und dein Sichtradius verdreifacht sich. Deine Figur steht in der Kabine, auf die Größe von TORs Mini verkleinert, den Kopf im Fenster, und alle sehen dich dort oben. Du bleibst normal killbar, weil deine echte Position am Fuß der Leiter bleibt; ein Meeting, dein Tod oder ein Minispiel holen dich sofort herunter. Solange du oben bist, werden die Knöpfe auf dem Bildschirm kleiner, wie bei TORs Zoom für Geister.</p>" + shots([["atlas_lookout.webp", "Der Blick vom Hochsitz"]])
          }
        },
        {
          id: "rides",
          title: { en: "Rides (carnival)", de: "Fahrgeschäfte (Park)" },
          summary: { en: "Every 22 to 38 seconds a ride starts and briefly blocks a path. A bell and blinking lamps warn two seconds before.", de: "Alle 22 bis 38 Sekunden startet ein Fahrgeschäft und sperrt kurz einen Weg. Glocke und blinkende Lampen warnen zwei Sekunden vorher." },
          body: {
            en: tbl(["Ride", "What happens"], [
              ["Coaster Run", "The barriers at the three level crossings close for 6 seconds while the train goes round."],
              ["Carousel Spin", "The carousel turns for 10 seconds; ropes block the north and west openings."],
              ["Ghost Flash", "A car rides through the dark tunnel and the flash photographs everyone inside; the monitor at the north exit shows the photo until the next flash."],
              ["Log Flume Drop", "A boat comes down the channel; the east bridge is wet and blocked for 4 seconds."],
              ["Turnstile Jam", "Both turnstiles at the main gate jam for 5 seconds."]
            ]) + "<p>Never during a meeting, an ejection or a critical sabotage. The turnstiles are one-way all the time (west only into the park, east only out), and the ghost train is dark inside.</p>" + shots([["atlas_ride_coaster.webp", "Coaster Run"], ["atlas_ride_carousel.webp", "Carousel Spin"], ["atlas_ride_ghost.webp", "Ghost Flash"], ["atlas_ride_flume.webp", "Log Flume Drop"]]),
            de: tbl(["Fahrgeschäft", "Was passiert"], [
              ["Coaster Run", "Die Schranken an den drei Bahnübergängen schließen 6 Sekunden, während der Zug seine Runde fährt."],
              ["Carousel Spin", "Das Karussell dreht sich 10 Sekunden; Seile sperren die Nord- und Westöffnung."],
              ["Ghost Flash", "Ein Wagen fährt durch den dunklen Tunnel, der Blitz fotografiert alle darin; der Monitor am Nordausgang zeigt das Foto bis zum nächsten Blitz."],
              ["Log Flume Drop", "Ein Boot kommt den Kanal herunter; die Ostbrücke ist 4 Sekunden nass und gesperrt."],
              ["Turnstile Jam", "Beide Drehkreuze am Haupteingang klemmen 5 Sekunden."]
            ]) + "<p>Nie während eines Meetings, eines Rauswurfs oder einer kritischen Sabotage. Die Drehkreuze sind immer Einbahn (West nur in den Park hinein, Ost nur hinaus), und die Geisterbahn ist innen dunkel.</p>" + shots([["atlas_ride_coaster.webp", "Coaster Run"], ["atlas_ride_carousel.webp", "Carousel Spin"], ["atlas_ride_ghost.webp", "Ghost Flash"], ["atlas_ride_flume.webp", "Log Flume Drop"]])
          }
        },
        {
          id: "attractions",
          title: { en: "Attractions (since 0.3.0.19)", de: "Attraktionen (seit 0.3.0.19)" },
          summary: { en: "Things to use on every map: a bell, a costume, a Ferris wheel, a shuttle car, a canoe, a planetarium show, a portrait that watches you and nightfall in the forest.", de: "Dinge zum Benutzen auf jeder Karte: eine Glocke, ein Kostüm, ein Riesenrad, ein Pendelwagen, ein Kanu, eine Planetariums-Show, ein Porträt, das dich ansieht, und die Dämmerung im Wald." },
          body: {
            en: tbl(["Attraction", "Map", "What happens"], [
              ["High striker", "Carnival", "In the Shooting Gallery. A hit rings the bell across the whole map and blinks on the minimap for 4 seconds: a lure. 25 s cooldown for everyone."],
              ["Mascot costume", "Carnival", "In the workshop. The mascot 'Moony' hides colour, hat and name until taken off or until the next meeting. One suit; everybody may wear it once per round."],
              ["Ferris wheel", "Carnival", "Boarding south of the wheel. One turn (18 s) in the lower gondola; at the top you see three times as far. One rider at a time, cannot be cancelled, attackable at the boarding point."],
              ["Shuttle car", "Carnival", "Between the Coaster Station and a platform north of the Ferris wheel. RIDE takes you along; CALL fetches the empty car. One rider, cannot be cancelled, a meeting puts the car at its destination."],
              ["Canoe", "Forest", "On the creek down to the waterworks, same rules as the shuttle car."],
              ["Planetarium show", "Museum", "Every 45 to 75 seconds: a gong, then 16 seconds of darkness with a turning starry sky. Whoever stands in the planetarium sees only 45 % as far. Never during meetings, critical sabotages or 'Rex awakens'."],
              ["Portrait 'The Founder'", "Museum", "Its eyes follow you in the gallery. Pure creepiness: everybody only sees that the portrait looks at them."],
              ["Nightfall", "Forest", "The round starts in the early evening and turns into night over six minutes: the screen gets deep blue, vision drops to 82 % and fireflies appear over the clearings."]
            ]),
            de: tbl(["Attraktion", "Karte", "Was passiert"], [
              ["Hau den Lukas", "Park", "In der Shooting Gallery. Ein Treffer lässt die Glocke über die ganze Karte klingen und blinkt 4 Sekunden auf der Minimap: ein Lockmittel. 25 s Abklingzeit für alle."],
              ["Maskottchen-Kostüm", "Park", "In der Werkstatt. Das Maskottchen 'Moony' verdeckt Farbe, Hut und Namen bis zum Ablegen oder zum nächsten Meeting. Ein Anzug; jeder darf ihn einmal pro Runde tragen."],
              ["Riesenrad", "Park", "Einstieg südlich des Rads. Eine Runde (18 s) in der unteren Gondel; oben sieht man dreimal so weit. Ein Fahrgast zugleich, nicht abbrechbar, am Einstieg angreifbar."],
              ["Pendelwagen", "Park", "Zwischen der Coaster Station und einem Bahnsteig nördlich des Riesenrads. RIDE fährt mit; CALL holt den leeren Wagen heran. Ein Fahrgast, nicht abbrechbar, ein Meeting setzt den Wagen ans Ziel."],
              ["Kanu", "Wald", "Auf dem Bach bis zum Wasserwerk, gleiche Regeln wie der Pendelwagen."],
              ["Planetariums-Show", "Museum", "Alle 45 bis 75 Sekunden: ein Gong, dann 16 Sekunden Dunkelheit mit kreisendem Sternenhimmel. Wer im Planetarium steht, sieht nur noch 45 % so weit. Nie während Meetings, kritischer Sabotagen oder 'Rex erwacht'."],
              ["Porträt 'The Founder'", "Museum", "Seine Augen folgen dir in der Galerie. Reiner Grusel: jeder sieht nur, dass das Bild ihn selbst ansieht."],
              ["Dämmerung", "Wald", "Die Runde beginnt am frühen Abend und wird über sechs Minuten Nacht: das Bild wird tiefblau, die Sicht sinkt auf 82 % und über den Lichtungen tauchen Glühwürmchen auf."]
            ])
          }
        },
        {
          id: "amberhive-life",
          title: { en: "The living hive (Amberhive)", de: "Der lebende Stock (Amberhive)" },
          summary: { en: "Reactive bees, moving machinery, candle flames, honey footprints, a wandering patch of sunlight and a soundscape with its own volume.", de: "Reaktive Bienen, laufende Maschinen, Kerzenflammen, Honig-Fußspuren, ein wandernder Sonnenfleck und eine Klangkulisse mit eigener Lautstärke." },
          body: {
            en: "<ul><li><strong>Reactive bees</strong> fly through the halls and react to the players; bellows, nectar presses, the wax cauldron and the dance floor are animated, and the candles flicker.</li><li><strong>Honey footprints:</strong> whoever walks through a honey flood leaves sticky steps behind for a while.</li><li><strong>Wandering sunlight:</strong> a patch of sun moves through the hive during the round (one cycle takes ten minutes). It is only a look and changes nobody's vision.</li><li><strong>Pollen Trails</strong> (host option, ID 1730, default Off): golden pollen footprints behind the players. Only new footprints are sent, the full list is resynced rarely and spread over several frames.</li><li><strong>Soundscape:</strong> ten local sounds (bees, bridge, floods, chute and more). Every player sets the volume in the BepInEx config (<code>[Amberhive Sound] Volume</code>, default 60 %) or turns it off.</li></ul>",
            de: "<ul><li><strong>Reaktive Bienen</strong> fliegen durch die Hallen und reagieren auf die Spieler; Blasebälge, Nektarpressen, der Wachskessel und die Tanzfläche sind animiert, und die Kerzen flackern.</li><li><strong>Honig-Fußspuren:</strong> Wer durch eine Honigflut läuft, hinterlässt eine Weile klebrige Schritte.</li><li><strong>Wanderndes Sonnenlicht:</strong> Ein Sonnenfleck zieht während der Runde durch den Stock (ein Umlauf dauert zehn Minuten). Das ist nur Optik und ändert niemandes Sicht.</li><li><strong>Pollen Trails</strong> (Host-Option, ID 1730, Standard Off): goldene Pollen-Fußspuren hinter den Spielern. Gesendet werden nur neue Spuren, die ganze Liste wird selten und über mehrere Frames verteilt abgeglichen.</li><li><strong>Klangkulisse:</strong> zehn lokale Klänge (Bienen, Brücke, Fluten, Rutsche und mehr). Jeder Spieler stellt die Lautstärke in der BepInEx-Config ein (<code>[Amberhive Sound] Volume</code>, Standard 60 %) oder schaltet sie ab.</li></ul>"
          }
        },
        {
          id: "sound",
          title: { en: "Sound and mood", de: "Klang und Stimmung" },
          summary: { en: "Ambient sound generated in code, a weather tint and rain on screen.", de: "Im Code erzeugter Umgebungsklang, Wetter-Tönung und Regen im Bild." },
          body: {
            en: "<p>The forest has wind, crickets, an owl and snapping twigs; the museum has ventilation, mains hum, a ticking clock and creaking floors. Rain, thunder and a crackling fire join in when they happen. All of it is generated in code instead of shipped as audio files, and it fades out during meetings and ejections. On screen, the forest night is slightly blue, and rain, fog and storms tint the picture.</p>",
            de: "<p>Im Wald gibt es Wind, Grillen, einen Kauz und knackende Zweige; im Museum Lüftung, Netzbrummen, eine tickende Uhr und knarzende Dielen. Regen, Donner und knisterndes Feuer kommen dazu, wenn sie passieren. Alles wird im Code erzeugt statt als Audiodatei mitgeliefert und blendet in Meetings und beim Rauswurf aus. Im Bild ist die Waldnacht leicht blau, Regen, Nebel und Sturm tönen das Bild.</p>"
          }
        }
      ]
    },
    {
      id: "ejections",
      title: { en: "Ejection scenes", de: "Rauswurf-Szenen" },
      intro: { en: "Each map replaces the flight through space with its own short scenes, for ejections and for skipped votes.", de: "Jede Karte ersetzt den Flug durchs All durch eigene kurze Szenen, für Rauswürfe und für übersprungene Abstimmungen." },
      entries: [
        {
          id: "eject-scenes",
          title: { en: "Scenes per map", de: "Szenen je Karte" },
          summary: { en: "Museum 4 + 2, forest 3 + 2, carnival 5 + 2, Amberhive 2 + 2 (ejection + skip). The host picks one at the start of every meeting, never the same twice in a row.", de: "Museum 4 + 2, Wald 3 + 2, Park 5 + 2, Amberhive 2 + 2 (Rauswurf + Skip). Der Host wählt zu Beginn jedes Meetings eine aus, nie zweimal dieselbe hintereinander." },
          body: {
            en: tbl(["Map", "Ejection", "Skip"], [
              ["Vesper Museum", "Sarcophagus, trapdoor into the depot, T. rex, thrown out", "Empty showcase, night shift"],
              ["Forest Station", "White water, dragged into the forest, off the hunting stand", "Quiet campfire, by the river"],
              ["Moonlight Carnival", "Human cannonball, Ferris wheel, log flume, ghost train, loop", "Empty carousel, popcorn and cardboard clown"],
              ["Amberhive (1.1.7)", "Bee swarm (carried up through the Crown into the evening sky), Honey Well", "The Queen yawns, quiet sun deck"]
            ]) + "<p>The scenes are data played by a small engine, with their sounds generated in code; the ejection text shows as usual. If Unknown's Collection plays its own scene for the Void, Atlas stays out of that ejection.</p><p>Since 1.1.0 the ejection backgrounds of the Vesper Museum, the Forest Station, the Moonlight Carnival and the Polaris Express are repainted (25 scenes); the log flume in the carnival now has solid ground and a pool.</p>",
            de: tbl(["Karte", "Rauswurf", "Skip"], [
              ["Vesper-Museum", "Sarkophag, Falltür ins Depot, T. rex, hinausgeworfen", "Leere Vitrine, Nachtschicht"],
              ["Forststation", "Wildwasser, in den Wald gezerrt, vom Hochsitz", "Stilles Lagerfeuer, am Fluss"],
              ["Moonlight Carnival", "Menschenkanone, Riesenrad, Wildwasserbahn, Geisterbahn, Looping", "Leeres Karussell, Popcorn und Pappclown"],
              ["Amberhive (1.1.7)", "Bienenschwarm (trägt ihn durch die Krone in den Abendhimmel), Honigbrunnen", "Die Königin gähnt, stilles Sonnendeck"]
            ]) + "<p>Die Szenen sind Daten, die eine kleine Engine abspielt, ihre Klänge entstehen im Code; der Rauswurf-Text erscheint wie gewohnt. Spielt Unknown's Collection seine eigene Szene für den Void, hält sich Atlas bei diesem Rauswurf heraus.</p><p>Seit 1.1.0 sind die Rauswurf-Hintergründe von Vesper-Museum, Forststation, Moonlight Carnival und Polaris Express neu gemalt (25 Szenen); die Wildwasserbahn im Park hat jetzt festen Boden und ein Becken.</p>"
          }
        }
      ]
    },
    {
      id: "selection",
      title: { en: "Choosing a map", de: "Karte wählen" },
      intro: { en: "Next to the vanilla maps, no config file needed.", de: "Neben den Vanilla-Karten, ohne Config-Datei." },
      entries: [
        {
          id: "pick",
          title: { en: "Freeplay and lobby", de: "Freeplay und Lobby" },
          summary: { en: "Extra map buttons in the Freeplay menu and in the host's map picker; the host's choice is sent to everyone.", de: "Zusätzliche Kartenknöpfe im Freeplay-Menü und in der Kartenauswahl des Hosts; die Wahl des Hosts geht an alle." },
          body: {
            en: "<p>In <strong>Freeplay</strong> the buttons of the five Atlas maps sit below the vanilla maps. In a <strong>lobby</strong> the host finds them in the map picker of the game settings; picking a vanilla map switches back. In Freeplay a map button that stands alone in its row sits in the middle. The choice is sent to all players whenever it changes, when someone joins, every few seconds in the lobby and right before the game starts. With Submerged installed, the lobby picker shows all maps.</p><p>Before the start every client reports its Atlas version. If someone is missing Atlas or runs another version, the host cannot start on an Atlas map and a warning above the start button names the player; after the build every client checks that its map really was built.</p>",
            de: "<p>Im <strong>Freeplay</strong> stehen die Knöpfe der fünf Atlas-Karten unter den Vanilla-Karten. In einer <strong>Lobby</strong> findet der Host sie in der Kartenauswahl der Spieleinstellungen; eine Vanilla-Karte schaltet zurück. Im Freeplay steht ein Kartenknopf, der allein in seiner Reihe sitzt, in der Mitte. Die Wahl geht an alle Spieler, sobald sie sich ändert, wenn jemand beitritt, alle paar Sekunden in der Lobby und direkt vor dem Spielstart. Mit installiertem Submerged zeigt die Lobby-Auswahl alle Karten.</p><p>Vor dem Start meldet jeder Client seine Atlas-Version. Fehlt jemandem Atlas oder hat er eine andere Version, kann der Host nicht auf einer Atlas-Karte starten, und eine Warnung über dem Startknopf nennt den Spieler; nach dem Bau prüft jeder Client, ob seine Karte wirklich gebaut wurde.</p>"
          }
        },
        {
          id: "intros",
          title: { en: "Map intros", de: "Karten-Vorspanne" },
          badges: [{ en: "Host option", de: "Host-Option" }],
          summary: { en: "A rendered first-person film plays before the role intro, for everyone at the same time. The Polaris Express and Amberhive have one.", de: "Ein gerenderter Ich-Perspektive-Film läuft vor dem Rollen-Intro, für alle gleichzeitig. Der Polaris Express und Amberhive haben einen." },
          body: {
            en: "<p>A rendered first-person film (voice, sounds, German and English subtitles) plays before the role intro, for everyone at the same time. The Polaris Express has one: the conductor greets you on a snowy platform and walks you through the train (about a minute, recorded sound effects, all voices from one TTS model). <strong>Amberhive</strong> (1.1.7) has a 56.5-second film built in Blender: the Keeper gives you a guided tour through the hive, voiced in English and German with subtitles. Other mods can register intros for their own maps.</p>" + tbl(["Option", "Default", "What it does"], [
              ["Atlas: Map Intro (1728)", "Once Per Evening", "Host option (General tab): Once Per Evening, Every Round or Off. Without TOR: config <code>[Cinematics] IntroMode</code>."]
            ]) + "<p class='note'>The host skips for everybody with Space, Esc, Enter or a click on the hint. Skipping also reaches clients that are still loading the map. Players without the package see black for the same length.</p>",
            de: "<p>Ein gerenderter Film in Ich-Perspektive (Stimme, Geräusche, deutsche und englische Untertitel) läuft vor dem Rollen-Intro, für alle gleichzeitig. Der Polaris Express hat einen: Der Schaffner begrüßt dich auf einem verschneiten Bahnsteig und führt dich durch den Zug (etwa eine Minute, aufgenommene Geräusche, alle Stimmen aus einem TTS-Modell). <strong>Amberhive</strong> (1.1.7) hat einen 56,5 Sekunden langen, in Blender gebauten Film: Der Keeper führt dich durch den Stock, gesprochen auf Englisch und Deutsch, mit Untertiteln. Andere Mods können Vorspanne für ihre eigenen Karten anmelden.</p>" + tbl(["Option", "Standard", "Funktion"], [
              ["Atlas: Map Intro (1728)", "Once Per Evening", "Host-Option (Reiter General): Once Per Evening, Every Round oder Off. Ohne TOR: Config <code>[Cinematics] IntroMode</code>."]
            ]) + "<p class='note'>Der Host überspringt für alle mit Leertaste, Esc, Enter oder einem Klick auf den Hinweis. Das Überspringen erreicht auch Clients, die noch die Karte laden. Spieler ohne das Paket sehen für dieselbe Dauer Schwarz.</p>"
          }
        },
        {
          id: "preload",
          title: { en: "Fast start: ready-made textures and lobby preload", de: "Schneller Start: fertige Texturen und Lobby-Vorladen" },
          summary: { en: "The maps ship compressed textures and the lobby preloads the chosen map, so the round starts without a long pause.", de: "Die Karten bringen komprimierte Texturen mit und die Lobby lädt die gewählte Karte vor, die Runde startet also ohne lange Pause." },
          body: {
            en: "<p>Until 1.0.1 every floor tile and every object atlas (17 to 22 per map) was decoded from PNG/JPG, given mipmaps and compressed on the main thread right when the round started. That cost about half a second per texture, and on one evening the first Museum round stood for about 12 seconds before the tasks were handed out. The maps now ship their textures already compressed (DXT with mipmaps); unpacking runs on a background thread and the main thread only uploads the finished data, a few milliseconds per texture. Measured in freeplay on the same PC without the lobby preload, the Vesper Museum builds in 362 ms instead of 2207 ms, the Forest Station in 401 ms and the Moonlight Carnival in 478 ms. The maps look the same as before.</p><p><strong>Preloading in the lobby:</strong> as soon as the host's map choice has stood for 2 seconds, every client frees the textures of the other maps and loads the chosen map: two textures are unpacked ahead in the background and one is uploaded per frame. When the round starts, the map is usually already in memory. A round that starts while the preload is still running is fine, the map build loads the rest itself. Tasks a map borrows from another vanilla map are loaded asynchronously in the lobby instead of at the start.</p><p><strong>Downloads and memory:</strong> since 1.0.2 the DLL is only 2.3 MB. The train map and the crisis art are downloaded in the background from <a href='https://github.com/DaUnknown-0/UnknownsAtlas-Assets'>UnknownsAtlas-Assets</a>, checked by SHA-256, and later updates only fetch what changed. Going back to a vanilla map frees the textures of the Atlas map you looked at last (50 to 80 MB).</p>",
            de: "<p>Bis 1.0.1 wurde jede Bodenkachel und jeder Objekt-Atlas (17 bis 22 pro Karte) genau beim Rundenstart im Hauptthread aus PNG/JPG dekodiert, mit Mipmaps versehen und komprimiert. Das kostete etwa eine halbe Sekunde pro Textur, und an einem Abend stand die erste Museums-Runde rund 12 Sekunden, bevor die Aufgaben verteilt wurden. Die Karten bringen ihre Texturen jetzt schon komprimiert mit (DXT mit Mipmaps); das Entpacken läuft in einem Hintergrund-Thread, und der Hauptthread lädt nur noch die fertigen Daten hoch, wenige Millisekunden pro Textur. Im Freeplay auf demselben PC ohne Lobby-Vorladen gemessen baut das Vesper-Museum in 362 ms statt 2207 ms, die Forststation in 401 ms und der Moonlight Carnival in 478 ms. Die Karten sehen aus wie zuvor.</p><p><strong>Vorladen in der Lobby:</strong> Sobald die Kartenwahl des Hosts 2 Sekunden steht, gibt jeder Client die Texturen der anderen Karten frei und lädt die gewählte: zwei Texturen werden im Hintergrund vorab entpackt, eine pro Frame hochgeladen. Beim Rundenstart ist die Karte meist schon im Speicher. Startet eine Runde, während das Vorladen noch läuft, ist das in Ordnung, der Kartenbau lädt den Rest selbst. Aufgaben, die eine Karte von einer anderen Vanilla-Karte leiht, werden in der Lobby asynchron statt beim Start geladen.</p><p><strong>Downloads und Speicher:</strong> Seit 1.0.2 ist die DLL nur noch 2,3 MB groß. Die Zugkarte und die Bilder der Krisen werden im Hintergrund aus <a href='https://github.com/DaUnknown-0/UnknownsAtlas-Assets'>UnknownsAtlas-Assets</a> geladen, per SHA-256 geprüft, und spätere Updates holen nur, was sich geändert hat. Der Wechsel zurück auf eine Vanilla-Karte gibt die Texturen der zuletzt angesehenen Atlas-Karte frei (50 bis 80 MB).</p>"
          }
        },
        {
          id: "map-plugins",
          title: { en: "Maps from other plugins", de: "Karten anderer Plugins" },
          summary: { en: "A plugin that depends on Atlas can register its own map, built from a map.json or in code, with its own mechanics.", de: "Ein Plugin, das von Atlas abhängt, kann eine eigene Karte anmelden, aus einer map.json oder im Code gebaut, mit eigenen Mechaniken." },
          body: {
            en: "<p>A plugin that depends on Atlas can register its own map (<code>AtlasMaps.Register</code>). It appears next to the built-in maps in the freeplay menu and in the lobby map picker and is built the same way. The map choice is sent by key, and the start check makes sure every player has the same version of that map before the round can begin. Room sounds and world effects of the built-in maps stay off on such maps.</p><ul><li><strong>Maps as files:</strong> a map can be described as a <code>map.json</code> (see <code>docs/MAP_FORMAT.md</code> in the repository). The Polaris Express is the first map built that way.</li><li><strong>Own world mechanics</strong> (<code>AtlasMapDef.World</code>, interface <code>IAtlasMapWorld</code>): Atlas calls them after the build, every frame, in the light calculation and when the map is torn down, exactly like its own weather and rides. Helpers in <code>AtlasMaps</code> cover the Use button with an own icon, the built furniture of a kind, sprites from the map's console atlas, sounds and the autotest hooks. While a station offers its action, the pet button stays away, so E never pets your pet instead (1.1.3), and you no longer have to pet it once before a station works (1.1.4). Errors inside a plugin are caught and logged a few times, they do not break the map.</li><li><strong>Tasks from other vanilla maps:</strong> a map can place a task of another vanilla map (for example Make Burger from the Airship) at one of its consoles. Atlas loads the source map briefly for that (about 0.8 s per round, only when a map uses it). Borrowed multi-step tasks always work at their own console (since 1.1.8 also Pick Up Towels, whose console used to be refused, which also cut off the map markers of the remaining tasks).</li><li><strong>Own art and minigames:</strong> maps can ship their own minigame images, a camera zoom per map and tall furniture tops drawn above the wall shadow. New minigame types are <em>spirit</em> (a board spells a word letter by letter; you drag the planchette over the same letters in order and finally onto GOODBYE, a wrong letter restarts the sequence), watering, roasting and lunch sorting, plus a hold task <em>Feed</em> with its own pictures and texts.</li><li><strong>Own doors, cameras and vent flaps</strong> (optional per map): a map that ships door image sequences gets doors that swing shut and open; own security cameras show a red tally light while someone watches; vents can play a flap animation when someone enters or leaves (a second player right behind keeps it open). Maps without such images look exactly as before.</li><li>The use spots of all stations are published so other mods can keep their objects away from them.</li></ul>",
            de: "<p>Ein Plugin, das von Atlas abhängt, kann eine eigene Karte anmelden (<code>AtlasMaps.Register</code>). Sie erscheint neben den eingebauten Karten im Freeplay-Menü und in der Lobby-Kartenauswahl und wird auf dieselbe Weise gebaut. Die Kartenwahl wird per Schlüssel gesendet, und die Startprüfung stellt sicher, dass alle Spieler dieselbe Version dieser Karte haben, bevor die Runde beginnen kann. Raumklänge und Welteffekte der eingebauten Karten bleiben auf solchen Karten aus.</p><ul><li><strong>Karten als Dateien:</strong> Eine Karte lässt sich als <code>map.json</code> beschreiben (siehe <code>docs/MAP_FORMAT.md</code> im Repository). Der Polaris Express ist die erste so gebaute Karte.</li><li><strong>Eigene Weltmechaniken</strong> (<code>AtlasMapDef.World</code>, Interface <code>IAtlasMapWorld</code>): Atlas ruft sie nach dem Bau auf, in jedem Frame, in der Lichtberechnung und beim Abbau der Karte, genau wie sein eigenes Wetter und seine Fahrgeschäfte. Helfer in <code>AtlasMaps</code> decken den Use-Knopf mit eigenem Icon, die gebauten Möbel einer Art, Sprites aus dem Konsolen-Atlas der Karte, Klänge und die Autotest-Hooks ab. Solange eine Station ihre Aktion anbietet, bleibt der Haustier-Knopf weg, E streichelt also nie stattdessen dein Haustier (1.1.3), und du musst es nicht mehr erst einmal streicheln, bevor eine Station geht (1.1.4). Fehler in einem Plugin werden abgefangen und einige Male protokolliert, sie zerstören die Karte nicht.</li><li><strong>Aufgaben von anderen Vanilla-Karten:</strong> Eine Karte kann eine Aufgabe einer anderen Vanilla-Karte (zum Beispiel Make Burger vom Airship) an eine ihrer Konsolen setzen. Atlas lädt dafür kurz die Quellkarte (etwa 0,8 s pro Runde, nur wenn eine Karte das nutzt). Geliehene mehrstufige Aufgaben funktionieren immer an ihrer eigenen Konsole (seit 1.1.8 auch Pick Up Towels, deren Konsole vorher abgelehnt wurde, wodurch auch die Kartenmarken der übrigen Aufgaben abbrachen).</li><li><strong>Eigene Bilder und Minispiele:</strong> Karten können eigene Minispiel-Bilder mitbringen, einen Kamerazoom pro Karte und hohe Möbeloberseiten über dem Wandschatten. Neue Minispiel-Typen sind <em>spirit</em> (ein Brett buchstabiert ein Wort Buchstabe für Buchstabe; du ziehst den Planchette-Zeiger der Reihe nach über dieselben Buchstaben und zuletzt auf GOODBYE, ein falscher Buchstabe startet die Folge neu), Gießen, Rösten und Mittagessen-Sortieren, dazu eine Halte-Aufgabe <em>Feed</em> mit eigenen Bildern und Texten.</li><li><strong>Eigene Türen, Kameras und Vent-Klappen</strong> (pro Karte optional): Eine Karte mit Bildfolgen für Türen bekommt Türen, die zu- und aufschwingen; eigene Überwachungskameras zeigen ein rotes Lämpchen, solange jemand zuschaut; Vents können eine Klappen-Animation spielen, wenn jemand hinein- oder hinausgeht (ein zweiter Spieler direkt dahinter hält sie offen). Karten ohne solche Bilder sehen genau aus wie zuvor.</li><li>Die Benutzungspunkte aller Stationen werden veröffentlicht, damit andere Mods ihre Objekte davon fernhalten können.</li></ul>"
          }
        }
      ]
    }
  ]
};

/* ----- option rows of Unknown's Halloween: [name, id, default, en, de], one source for both languages ----- */
function hwOptTbl(lang, rows) {
  const head = lang === "de" ? ["Option", "ID", "Standard", "Werte und Wirkung"] : ["Option", "ID", "Default", "Values and effect"];
  return tbl(head, rows.map(r => [r[0], String(r[1]), r[2], lang === "de" ? r[4] : r[3]]));
}

const HW_OPTS_ROLES = [
  ["Xenomorph", 1785, "0%", "Spawn chance of the role (Neutral tab), 0% to 100%.", "Spawn-Chance der Rolle (Neutral-Reiter), 0 % bis 100 %."],
  ["Xenomorph Minimum Players To Spawn", 1786, "7", "4 to 15 players.", "4 bis 15 Spieler."],
  ["Transformation Duration", 1787, "20 s", "5 to 60 s, in steps of 2.5 s.", "5 bis 60 s, in Schritten von 2,5 s."],
  ["Transformation Cooldown", 1788, "30 s", "10 to 90 s, in steps of 2.5 s.", "10 bis 90 s, in Schritten von 2,5 s."],
  ["Xenomorph Kill Cooldown", 1789, "10 s", "2.5 to 45 s, in steps of 2.5 s.", "2,5 bis 45 s, in Schritten von 2,5 s."],
  ["Xenomorph Speed While Transformed", 1790, "1x", "1x, 1.1x, 1.2x, 1.3x, 1.4x or 1.5x.", "1x, 1,1x, 1,2x, 1,3x, 1,4x oder 1,5x."],
  ["Xenomorph Can Use Vents While Transformed", 1791, "On", "Vents in creature form.", "Venten in Kreaturform."],
  ["Jackal And Xenomorph Exclude Each Other", 1792, "On", "No Jackal and Xenomorph in the same round.", "Kein Jackal und Xenomorph in derselben Runde."],
  ["Banshee", 1983, "0%", "Spawn chance of the role (Crewmate tab), 0% to 100%.", "Spawn-Chance der Rolle (Crewmate-Reiter), 0 % bis 100 %."],
  ["Banshee Scream Cooldown", 1984, "30 s", "10 to 90 s, in steps of 2.5 s.", "10 bis 90 s, in Schritten von 2,5 s."],
  ["Banshee Number Of Screams", 1985, "2", "1 to 10 screams per game.", "1 bis 10 Schreie pro Spiel."],
  ["Banshee Scream Reveals For", 1986, "2 s", "1, 1.5, 2, 2.5, 3 or 4 s.", "1, 1,5, 2, 2,5, 3 oder 4 s."],
  ["Scaredy-Cat", 2060, "0%", "Spawn chance of the modifier (Modifier tab), 0% to 100%.", "Spawn-Chance des Modifiers (Modifier-Reiter), 0 % bis 100 %."],
  ["Scaredy-Cat Mark Shows For", 2061, "4 s", "2, 3, 4, 5, 6 or 8 s.", "2, 3, 4, 5, 6 oder 8 s."],
  ["Scaredy-Cat Scream Cooldown", 2062, "10 s", "0, 5, 10, 15, 20 or 30 s.", "0, 5, 10, 15, 20 oder 30 s."],
  ["Phantom Parade", 2070, "Off", "Switch for the sabotage (Impostor tab).", "Schalter für die Sabotage (Impostor-Reiter)."],
  ["Phantom Parade Duration", 2071, "30 s", "20, 25, 30 or 40 s.", "20, 25, 30 oder 40 s."],
  ["Phantom Parade Cooldown", 2072, "60 s", "30, 45, 60, 90, 120 or 180 s.", "30, 45, 60, 90, 120 oder 180 s."],
  ["Phantom Parade Uses Per Game", 2073, "1", "1, 2, 3 or Unlimited.", "1, 2, 3 oder Unlimited."]
];

const HW_OPTS_MODES = [
  ["Masquerade Ball", 1980, "Off", "Switch for the game mode.", "Schalter für den Spielmodus."],
  ["Masquerade: Same Color For All", 1981, "On", "The colours disappear too, so only the costume tells players apart.", "Auch die Farben verschwinden, nur das Kostüm unterscheidet die Spieler."],
  ["Zombie Outbreak", 2040, "Off", "Switch for the game mode.", "Schalter für den Spielmodus."],
  ["Players Per Start Zombie", 2041, "6", "4 to 10.", "4 bis 10."],
  ["Zombie Outbreak Round Time", 2042, "4 min", "2, 3, 4, 5, 6 or 8 min.", "2, 3, 4, 5, 6 oder 8 min."],
  ["Infect Cooldown", 2043, "15 s", "5 to 30 s, in steps of 5 s.", "5 bis 30 s, in Schritten von 5 s."],
  ["Zombie Speed", 2044, "85%", "70% to 100%, in steps of 5%.", "70 % bis 100 %, in Schritten von 5 %."],
  ["Time Until A Bitten Player Turns", 2045, "3 s", "1 to 5 s.", "1 bis 5 s."],
  ["Zombies Can Use Vents", 2046, "Off", "Vents for zombies.", "Vents für Zombies."],
  ["Sole Survivor", 2050, "Off", "Switch for the finale.", "Schalter für das Finale."],
  ["Sole Survivor: Last Survivors", 2051, "1-2", "1 or 1-2 crewmates left.", "1 oder 1-2 verbleibende Crewmates."],
  ["Sole Survivor: Dead Crew Tasks Needed", 2052, "50%", "Not Counted, 50%, 75% or 100% of the dead crew's tasks.", "Not Counted, 50 %, 75 % oder 100 % der Aufgaben der toten Crew."],
  ["Sole Survivor: Escape Time", 2053, "60 s", "30, 45, 60, 90 or 120 s.", "30, 45, 60, 90 oder 120 s."],
  ["Sole Survivor: Killer Freeze", 2054, "5 s", "3, 5, 8 or 10 s.", "3, 5, 8 oder 10 s."],
  ["Sole Survivor: Survivor Speed", 2055, "110%", "100%, 110%, 120% or 130%.", "100 %, 110 %, 120 % oder 130 %."],
  ["Haunted Mirrors", 2065, "Off", "Switch for the mirrors.", "Schalter für die Spiegel."],
  ["Mirrors Fog After A Reflection", 2066, "10 s", "Off, 5, 10 or 15 s.", "Off, 5, 10 oder 15 s."],
  ["Haunted Mirrors On Atlas Maps", 2067, "On", "Two mirrors on the other Atlas maps.", "Zwei Spiegel auf den übrigen Atlas-Karten."]
];

const HW_OPTS_KILL = [
  ["Halloween Costume Kill Animations", 1793, "On", "Master switch for all costume kill scenes.", "Hauptschalter für alle Kostüm-Kill-Szenen."]
].concat([
  ["Freddy", 1970], ["Jason", 1971], ["Xenomorph", 1972], ["Ghostface", 1973], ["Thing", 1974], ["Predator", 1975], ["Sadako", 1976],
  ["Spider", 1977], ["Pumpkin Head", 1978], ["Reaper", 1979], ["Vampire", 1944], ["Medusa", 1945], ["Weeping Angel", 1946]
].map(([n, id]) => ["Kill Animation: " + n, id, "On", "Switch for the scene of this costume (a child of the master switch).", "Schalter für die Szene dieses Kostüms (Kind des Hauptschalters)."]));

const HW_OPTS_LOOK = [
  ["Halloween Look (Meeting, End Screen)", 2100, "On", "Meeting room, exile lines, end screen and the Candy Bowl ejection.", "Meetingraum, Rauswurfzeilen, Endbildschirm und der Süßigkeitenschüssel-Rauswurf."],
  ["Costume Ghosts", 2101, "On", "Costume props on the ghosts of the dead.", "Kostüm-Requisiten auf den Geistern der Toten."],
  ["Guesser Spell Sound", 2102, "On", "The spell clip at every Guesser shot.", "Der Zauber-Clip bei jedem Guesser-Schuss."],
  ["Halloween Titles Of The Evening", 2120, "On", "Five titles in the session statistics (needs Forgotten Fixes).", "Fünf Titel in der Session-Statistik (braucht Forgotten Fixes)."],
  ["Halloween Tasks", 2140, "On", "Task skins for five vanilla tasks.", "Aufgaben-Skins für fünf Vanilla-Aufgaben."],
  ["Haunted Tasks", 2141, "Off", "Off, 10%, 20% or 30% of opened tasks are haunted.", "Off, 10 %, 20 % oder 30 % der geöffneten Aufgaben spuken."]
];

const HW_OPTS_HOLLOW = [
  ["Hollowmere Manor Size", 1960, "Small", "Small or Large. Takes effect with the next round.", "Small oder Large. Gilt ab der nächsten Runde."],
  ["Hollowmere Upper Floor", 1939, "On", "The upper floor with both staircases and its six tasks, for both sizes (1.1.4). Off keeps the manor as before.", "Das Obergeschoss mit beiden Treppen und seinen sechs Aufgaben, für beide Größen (1.1.4). Off lässt das Anwesen wie zuvor."],
  ["Secret Passages", 1962, "On", "The four passages.", "Die vier Geheimgänge."],
  ["Secret Passage Cooldown", 1963, "10 s", "0 to 30 s, in steps of 5 s.", "0 bis 30 s, in Schritten von 5 s."],
  ["Midnight Clock", 1964, "90 s", "Interval: 90, 60, 120, 180 s or Off.", "Intervall: 90, 60, 120, 180 s oder Off."],
  ["Clock Shuts Doors For", 1965, "4 s", "0 to 10 s.", "0 bis 10 s."],
  ["Portraits Look At Last Body", 1966, "On", "The portraits turn to the last reported body.", "Die Porträts drehen sich zur zuletzt gemeldeten Leiche."],
  ["Dark Room Vision", 1967, "50%", "Vision in dark rooms: 50%, 40%, 60%, 70% or Off.", "Sicht in dunklen Räumen: 50 %, 40 %, 60 %, 70 % oder Off."],
  ["Candle Burn Time", 1968, "60 s", "20 to 120 s, in steps of 10 s.", "20 bis 120 s, in Schritten von 10 s."],
  ["Impostor Blow-Out Cooldown", 1969, "30 s", "30, 20, 45, 60 s or Off.", "30, 20, 45, 60 s oder Off."],
  ["Weeping Angels Attack", 1951, "On", "Whether the angels kill. Off: only the poses change.", "Ob die Engel töten. Off: Nur die Posen wechseln."],
  ["Angel Breakout Sabotage", 1953, "On", "Wrath meter and the 45-second crisis (a child of Weeping Angels Attack).", "Zornpegel und 45-Sekunden-Krise (Kind von Weeping Angels Attack)."],
  ["Weeping Angels Behaviour", 1955, "Gaze", "Gaze, Awaken or Stages.", "Gaze, Awaken oder Stages."],
  ["Summoning Circle", 1954, "Easy", "Easy, Hard or Off.", "Easy, Hard oder Off."],
  ["Summoning Without Reading", 1957, "Instant Kill", "Instant Kill or No Kill.", "Instant Kill oder No Kill."],
  ["Hide In The Portable Toilet", 1956, "On", "Hiding place at the Crew Camp (Large).", "Versteck am Crew Camp (Large)."],
  ["Hiding Time", 1958, "20 s", "10, 15, 20, 30, 45, 60 s or Unlimited.", "10, 15, 20, 30, 45, 60 s oder Unlimited."],
  ["Hiding Cooldown", 1959, "30 s", "0 to 60 s, in steps of 5 s.", "0 bis 60 s, in Schritten von 5 s."],
  ["Radio Microphone", 2160, "Selected Players", "Selected Players, Everyone or Off.", "Selected Players, Everyone oder Off."]
];

const HW_OPTS_RAVEN = [
  ["Ravenhollow Fog", 1990, "Light", "Light, Thick or Off.", "Light, Thick oder Off."],
  ["Miasma Vision", 1991, "75%", "Vision during the Oxygen sabotage: 75%, 60%, 90% or Off.", "Sicht während der Sauerstoff-Sabotage: 75 %, 60 %, 90 % oder Off."],
  ["Death Knell Dims Vision", 1992, "On", "Every stroke of the bell dims the sight briefly.", "Jeder Glockenschlag drückt die Sicht kurz."]
];

/* ============================================================================
 * UNKNOWN'S HALLOWEEN
 * ==========================================================================*/
const HALLOWEEN = {
  key: "halloween",
  name: "Unknown's Halloween",
  fullName: { en: "Unknown's Halloween: costumes, kill scenes, candy and haunted maps", de: "Unknown's Halloween: Kostüme, Kill-Szenen, Süßigkeiten und Spukkarten" },
  version: "1.1.6",
  allClients: true,
  repo: "https://github.com/DaUnknown-0/UnknownsHalloween",
  download: "https://github.com/DaUnknown-0/UnknownsHalloween/releases/latest",
  tagline: {
    en: "Full-body costume hats with their own kill scenes, the Xenomorph, Trick or Treat with 43 candy effects, Halloween game modes and omens, and two haunted maps for Unknown's Atlas: Hollowmere Manor and Ravenhollow Cemetery.",
    de: "Ganzkörper-Kostüme mit eigenen Kill-Szenen, der Xenomorph, Trick or Treat mit 43 Süßigkeiten-Effekten, Halloween-Spielmodi und Omen sowie zwei Spukkarten für Unknown's Atlas: Hollowmere Manor und Ravenhollow Cemetery."
  },
  intro: {
    en: "Unknown's Halloween is an add-on for Unknown's Collection and runs on its infrastructure: RPC channel, option tabs, Role Draft and Guesser. It brings costume hats with frame-by-frame kill scenes, the roles <strong>Xenomorph</strong> and <strong>Banshee</strong>, the modifier <strong>Scaredy-Cat</strong>, <strong>Trick or Treat</strong>, the game modes <strong>Masquerade Ball</strong>, <strong>Zombie Outbreak</strong> and <strong>Sole Survivor</strong>, omens, haunted mirrors, the Phantom Parade sabotage, a Halloween look for meetings and the end screen, and the maps <strong>Hollowmere Manor</strong> and <strong>Ravenhollow Cemetery</strong> for Unknown's Atlas. The large pictures are not part of the DLL: they are downloaded in the background as asset packages. <strong>Everybody in a lobby needs the same version.</strong> The lobby checks it as soon as a feature with a gameplay effect is switched on, and the host cannot start while somebody is missing the mod or runs another version. Purely cosmetic parts (costumes, Halloween look, task skins) simply stay invisible for players without the mod.",
    de: "Unknown's Halloween ist ein Add-on für Unknown's Collection und läuft auf dessen Infrastruktur: RPC-Kanal, Options-Reiter, Role Draft und Guesser. Es bringt Kostüm-Hüte mit Kill-Szenen Bild für Bild, die Rollen <strong>Xenomorph</strong> und <strong>Banshee</strong>, den Modifier <strong>Scaredy-Cat</strong>, <strong>Trick or Treat</strong>, die Spielmodi <strong>Masquerade Ball</strong>, <strong>Zombie Outbreak</strong> und <strong>Sole Survivor</strong>, Omen, Spukspiegel, die Phantom-Parade-Sabotage, eine Halloween-Optik für Meetings und Endbildschirm sowie die Karten <strong>Hollowmere Manor</strong> und <strong>Ravenhollow Cemetery</strong> für Unknown's Atlas. Die großen Bilder gehören nicht zur DLL: Sie werden als Asset-Pakete im Hintergrund heruntergeladen. <strong>Alle in einer Lobby brauchen dieselbe Version.</strong> Die Lobby prüft das, sobald ein Feature mit Spielwirkung eingeschaltet ist, und der Host kann nicht starten, solange jemandem die Mod fehlt oder er eine andere Version hat. Rein kosmetische Teile (Kostüme, Halloween-Optik, Aufgaben-Skins) bleiben für Spieler ohne die Mod einfach unsichtbar."
  },
  install: {
    en: "<ol><li>Install The Other Roles and Unknown's Collection, and Unknown's Atlas if you want the two maps.</li><li>Download <code>UnknownsHalloween.dll</code> from the latest release and put it into <code>BepInEx\\plugins</code> next to <code>UnknownsCollection.dll</code>.</li><li>Start the game. On the first start the asset packages are downloaded in the background into <code>BepInEx\\halloween-assets</code> (about 280 MB). Costumes and maps show up in the hat shop and the map picker as soon as their packages are complete.</li><li>Every player in the lobby needs the same version.</li></ol><p>An in-game updater on the main menu checks GitHub for new releases, and the mod is listed in the Mod Manager of Forgotten Fixes. The master switch is <code>Enabled</code> in <code>BepInEx\\config\\com.daunknown.unknownshalloween.cfg</code>.</p>",
    de: "<ol><li>Installiere The Other Roles und Unknown's Collection, dazu Unknown's Atlas, wenn du die beiden Karten willst.</li><li>Lade <code>UnknownsHalloween.dll</code> aus dem neuesten Release und leg sie nach <code>BepInEx\\plugins</code> neben <code>UnknownsCollection.dll</code>.</li><li>Starte das Spiel. Beim ersten Start werden die Asset-Pakete im Hintergrund nach <code>BepInEx\\halloween-assets</code> geladen (rund 280 MB). Kostüme und Karten erscheinen im Hutladen und in der Kartenauswahl, sobald ihre Pakete vollständig sind.</li><li>Jeder Spieler in der Lobby braucht dieselbe Version.</li></ol><p>Ein In-Game-Updater im Hauptmenü sucht auf GitHub nach neuen Releases, und die Mod steht im Mod Manager von Forgotten Fixes. Der Hauptschalter ist <code>Enabled</code> in <code>BepInEx\\config\\com.daunknown.unknownshalloween.cfg</code>.</p>"
  },
  deps: {
    en: "<ul><li><strong>The Other Roles 4.8.0</strong> (hard dependency), Among Us 2024.11.26, BepInEx 6.0.0-be.697 and Reactor 2.3.1</li><li><strong>Unknown's Collection</strong> (hard dependency: RPC channel, options, Role Draft, Guesser). Tested with 1.5.2.</li><li><strong>Unknown's Atlas</strong> (optional, needed for the two maps). Hollowmere Manor needs 1.0.3.12 or newer, the task Feed the Plant needs 1.1.2, and from 1.1.4 on E at the candles, the summoning circle, the book or a secret passage no longer pets your pet, and they work without petting it first. Without Atlas the maps simply do not appear and everything else works as before.</li><li><strong>TOR - Forgotten Fixes</strong> (optional): lobby menu entries for Trick or Treat, Omens and the lobby games (without it Trick or Treat and Omens get a small button in the lobby corner and the lobby games have no entry), the music manager, the titles in the session statistics, the Mod Manager and the Round Replay. Tested with 1.7.7.</li><li><strong>All players</strong> need the same Unknown's Halloween version. The lobby checks it for every feature with a gameplay effect (see Version check).</li><li>An internet connection on the first start, for the asset packages.</li></ul>",
    de: "<ul><li><strong>The Other Roles 4.8.0</strong> (harte Abhängigkeit), Among Us 2024.11.26, BepInEx 6.0.0-be.697 und Reactor 2.3.1</li><li><strong>Unknown's Collection</strong> (harte Abhängigkeit: RPC-Kanal, Optionen, Role Draft, Guesser). Getestet mit 1.5.2.</li><li><strong>Unknown's Atlas</strong> (optional, nötig für die beiden Karten). Hollowmere Manor braucht 1.0.3.12 oder neuer, die Aufgabe Feed the Plant braucht 1.1.2, und ab 1.1.4 streichelt E an Kerzen, Beschwörungskreis, Buch oder Geheimgang nicht mehr dein Haustier, und sie gehen, ohne dass du es vorher streichelst. Ohne Atlas erscheinen die Karten schlicht nicht, alles andere läuft wie gewohnt.</li><li><strong>TOR - Forgotten Fixes</strong> (optional): Lobby-Menü-Einträge für Trick or Treat, Omens und die Lobby-Spiele (ohne Forgotten Fixes bekommen Trick or Treat und Omens einen kleinen Knopf in der Lobby-Ecke und die Lobby-Spiele keinen Eintrag), der Musik-Manager, die Titel in der Session-Statistik, der Mod Manager und der Round Replay. Getestet mit 1.7.7.</li><li><strong>Alle Spieler</strong> brauchen dieselbe Unknown's-Halloween-Version. Die Lobby prüft das für jedes Feature mit Spielwirkung (siehe Versionsabgleich).</li><li>Beim ersten Start eine Internetverbindung, für die Asset-Pakete.</li></ul>"
  },
  sections: [
    /* ---------------------------------------------------------------- costumes */
    {
      id: "costumes",
      title: { en: "Costumes", de: "Kostüme" },
      intro: {
        en: "Costume hats are full-body hats: the picture is the whole figure, or a costume painted directly onto the crewmate's own run animation. You pick them in the hat shop like any other hat. The player colour shows on every costume (on the highlights of the figure). Costumes are cosmetic; their pictures come as asset packages.",
        de: "Kostüm-Hüte sind Ganzkörper-Hüte: Das Bild ist die ganze Figur oder ein Kostüm, das direkt auf die Laufanimation des Crewmates gemalt ist. Du wählst sie im Hutladen wie jeden anderen Hut. Die Spielerfarbe ist an jedem Kostüm zu sehen (an den Akzenten der Figur). Kostüme sind rein kosmetisch; ihre Bilder kommen als Asset-Pakete."
      },
      entries: [
        {
          id: "costumes-builtin",
          title: { en: "Built-in costumes", de: "Eingebaute Kostüme" },
          summary: {
            en: "Eighteen costume hats plus the Halloween Corpse. Each has an idle loop, a walk loop, a back layer and a ladder pose.",
            de: "Achtzehn Kostüm-Hüte plus der Halloween Corpse. Jeder hat eine Steh- und eine Laufanimation, eine Rückenebene und eine Leiterpose."
          },
          body: {
            en: "<p>The walk loop of most costumes follows the twelve sprites of the crewmate's own run cycle. Costumes with a kill scene appear in the table below; the others use the normal kill.</p>" + tbl(["Costume", "Look", "Kill scene"], [
              ["Halloween Freddy", "Full figure, player colour on the head.", "Yes"],
              ["Halloween Jason", "Full figure, player colour on the head.", "Yes, two"],
              ["Halloween Xenomorph", "Player colour on tail spikes, ribs and the dome reflection. Also worn by the transformed Xenomorph role.", "Yes, two"],
              ["Halloween Ghostface", "Player colour on hood rim and cloth folds.", "Yes"],
              ["Halloween Thing", "A head that opens; player colour on the highlights.", "Yes"],
              ["Halloween Predator", "Player colour on the highlights.", "Yes"],
              ["Halloween Sadako", "Player colour on the highlights.", "Yes"],
              ["Halloween Spider", "Knitted spider hood. The crewmate keeps its idle pose while its eight legs step on their own and are worked out live every frame.", "Yes"],
              ["Halloween Pumpkin Head", "Lantern head; player colour on the scarf.", "Yes"],
              ["Halloween Reaper", "Hooded, floats instead of walking, scythe.", "Yes"],
              ["Halloween Vampire", "Cape; player colour in the cape lining, the collar and the medallion band.", "Yes"],
              ["Halloween Medusa", "An overlay: snake crown and chiton over the real crewmate. Player colour in the sash and the snakes' tongues.", "Yes"],
              ["Halloween Weeping Angel", "Stone crewmate with wings. It weeps and peeks through a cracked visor, flies with wing beats when it moves (the first walk frames are the take-off, landing plays them backwards). Visor and cracks glow in the player colour.", "Yes, four"],
              ["Halloween BVB Fan", "A football fan outfit on the real body.", "No"],
              ["Halloween Sam, Halloween Dean, Halloween Castiel", "Hair and clothes on the real body, sized to cover the whole crewmate (1.1.3). Visor, colour and face of the player stay visible. Since 1.1.4 all three have a real walk animation instead of sliding along, and their 16 standing frames and the climbing frame are redrawn without the old baked-in crewmate body.", "No"],
              ["Halloween Angel Ghost", "A floating ghost figure that replaces the body. Also the ghost costume of the lobby game Boo!.", "No"]
            ]) + "<p><strong>Chameleon in gliding costumes (1.1.4).</strong> Costumes that glide instead of walking (Angel Ghost, Reaper, Weeping Angel, Spider and the online Vampire Bat, Transformer Jet, Fox Demon and Banshee Veil) used to keep TOR's Chameleon from noticing any movement, so a Chameleon in them mostly never faded. Now it fades while standing and shows again as soon as you walk, as in any other costume.</p>",
            de: "<p>Die Laufanimation der meisten Kostüme folgt den zwölf Sprites des Laufzyklus des Crewmates. Kostüme mit Kill-Szene stehen in der Tabelle unten, die übrigen nutzen den normalen Kill.</p>" + tbl(["Kostüm", "Aussehen", "Kill-Szene"], [
              ["Halloween Freddy", "Ganze Figur, Spielerfarbe am Kopf.", "Ja"],
              ["Halloween Jason", "Ganze Figur, Spielerfarbe am Kopf.", "Ja, zwei"],
              ["Halloween Xenomorph", "Spielerfarbe an Schwanzstacheln, Rippen und der Kuppel-Spiegelung. Trägt auch die verwandelte Xenomorph-Rolle.", "Ja, zwei"],
              ["Halloween Ghostface", "Spielerfarbe an Kapuzenrand und Stofffalten.", "Ja"],
              ["Halloween Thing", "Ein Kopf, der sich öffnet; Spielerfarbe an den Akzenten.", "Ja"],
              ["Halloween Predator", "Spielerfarbe an den Akzenten.", "Ja"],
              ["Halloween Sadako", "Spielerfarbe an den Akzenten.", "Ja"],
              ["Halloween Spider", "Gestrickte Spinnenkapuze. Der Crewmate behält seine Standpose, während seine acht Beine von allein Schritte machen und jedes Bild live berechnet werden.", "Ja"],
              ["Halloween Pumpkin Head", "Laternenkopf; Spielerfarbe am Schal.", "Ja"],
              ["Halloween Reaper", "Mit Kapuze, schwebt statt zu laufen, Sense.", "Ja"],
              ["Halloween Vampire", "Umhang; Spielerfarbe im Umhangfutter, am Kragen und am Medaillon-Band.", "Ja"],
              ["Halloween Medusa", "Eine Auflage: Schlangenkrone und Chiton über dem echten Crewmate. Spielerfarbe in der Schärpe und an den Schlangenzungen.", "Ja"],
              ["Halloween Weeping Angel", "Steinerner Crewmate mit Flügeln. Er weint und späht durch ein gesprungenes Visier, fliegt mit Flügelschlägen, wenn er sich bewegt (die ersten Laufbilder sind der Start, die Landung spielt sie rückwärts). Visier und Risse leuchten in der Spielerfarbe.", "Ja, vier"],
              ["Halloween BVB Fan", "Ein Fußballfan-Outfit auf dem echten Körper.", "Nein"],
              ["Halloween Sam, Halloween Dean, Halloween Castiel", "Haare und Kleidung auf dem echten Körper, so groß, dass sie den ganzen Crewmate abdecken (1.1.3). Visier, Farbe und Gesicht des Spielers bleiben sichtbar. Seit 1.1.4 haben alle drei eine echte Laufanimation, statt zu gleiten, und ihre 16 Stehbilder und das Kletterbild sind neu gezeichnet, ohne den alten eingebackenen Crewmate-Körper.", "Nein"],
              ["Halloween Angel Ghost", "Eine schwebende Geisterfigur, die den Körper ersetzt. Auch das Geisterkostüm des Lobby-Spiels Boo!.", "Nein"]
            ]) + "<p><strong>Chameleon in gleitenden Kostümen (1.1.4).</strong> Kostüme, die gleiten statt zu laufen (Angel Ghost, Reaper, Weeping Angel, Spider und die Online-Kostüme Vampire Bat, Transformer Jet, Fox Demon und Banshee Veil), ließen TORs Chameleon keine Bewegung bemerken, ein Chameleon darin verblasste also meist nie. Jetzt verblasst er im Stand und ist wieder zu sehen, sobald er läuft, wie in jedem anderen Kostüm.</p>"
          }
        },
        {
          id: "costume-corpse",
          title: { en: "Halloween Corpse", de: "Halloween Corpse" },
          summary: {
            en: "The wearer looks like the game's own corpse: the lower half with the bone sticking out, in the wearer's colours.",
            de: "Der Träger sieht aus wie die Leiche des Spiels: die untere Hälfte mit dem herausragenden Knochen, in den Farben des Trägers."
          },
          body: {
            en: "<p>The corpse sits at the size and spot of a real corpse. Body, skin and visor are hidden while it is worn and come back when it is taken off. The costume walks on its own leg stumps (twelve walking frames, a little hop per step) and faces the way it walks. Ghosts, players on ladders, in vents, on the moving platform and in horse or long mode show the normal crewmate. Players without the mod see the corpse picture as a normal hat.</p><p>Zombie Outbreak uses this costume for every zombie. Since 1.1.4 the stray pixel mush under the body is gone.</p>",
            de: "<p>Die Leiche sitzt in Größe und Position einer echten Leiche. Körper, Haut und Visier sind versteckt, solange sie getragen wird, und kommen zurück, wenn man sie ablegt. Das Kostüm läuft auf seinen eigenen Beinstümpfen (zwölf Laufbilder, ein kleiner Hüpfer pro Schritt) und blickt in Laufrichtung. Geister, Spieler auf Leitern, in Vents, auf der Plattform und im Horse- oder Long-Modus zeigen den normalen Crewmate. Spieler ohne die Mod sehen das Leichenbild als normalen Hut.</p><p>Zombie Outbreak nutzt dieses Kostüm für jeden Zombie. Seit 1.1.4 ist der verirrte Pixelbrei unter dem Körper weg.</p>"
          }
        },
        {
          id: "costumes-online",
          title: { en: "Online costumes and live updates", de: "Online-Kostüme und Live-Updates" },
          summary: {
            en: "New costumes arrive without a mod update: a costume list and picture packages are loaded from the asset repository.",
            de: "Neue Kostüme kommen ohne Mod-Update: Eine Kostümliste und Bildpakete werden aus dem Asset-Repository geladen."
          },
          body: {
            en: "<p>Since 1.0.2 the mod loads a costume list from the asset repository when the game starts and downloads a picture package for every costume on it (size and SHA-256 are verified). As soon as a package is complete, its costume appears in the hat shop. The list is checked again every time you join a lobby (at most once a minute), so new or updated costumes show up without a restart. Without internet the last downloaded list is used. Online costumes have no host option of their own, and a costume may have fewer than 16 standing pictures.</p><ul><li><strong>Halloween Vampire Bat</strong> (the first online costume, 1.0.2): a hood with little fangs and glowing eyes and a long wing cape. When you start walking you turn into a bat in a puff of purple smoke and fly; when you stop, you land and turn back. The body is in your player colour.</li><li><strong>Halloween Witch, Mummy, Zombie, Skeleton, Plague Doctor and Sheet Ghost</strong> (1.1.0): each standing and walking, painted directly onto the game's own run animation, with your player colour on dress, suit, coat and so on. They also reach players on 1.0.2 and 1.0.3 through the online list.</li><li><strong>Halloween Transformer Jet</strong>: a crewmate in robot armour made of jet parts. When you start walking it transforms into a jet (four frames) and flies; when you stop it transforms back. Body in your player colour.</li><li><strong>Halloween Fox Demon</strong>: a fox head mask without visor, a yellow slit eye, horns, bat wings, a fox tail and a knife. The fur is in your player colour; it walks without a transformation.</li><li><strong>Halloween Banshee Veil</strong>: a ghost in a torn veil with glowing eyes and a long screaming mouth that floats while standing. When you start walking the veil tears open (four frames) and you fly with a long trail of cloth; when you stop it turns back. The veil is in your player colour.</li></ul><p>The Vampire Bat is 80 % of its old size since 1.1.4.</p><p><strong>Dragons and owls (1.1.5).</strong> The four dragon costumes (Knight, Ember, Ironhorn, Serpent) and the four owl costumes (Horned, Snowy, Barn, Night) are online costumes too. With TOR - Forgotten Fixes 1.7.9.1 or newer each group takes one chip in the hats tab, and a click picks the variant; without it they appear one by one.</p><p><strong>Online kill scenes (1.1.5).</strong> The online list can also carry kill scenes. The four dragons and the Vampire Bat kill with their own scene, and a scene can belong to a regular hat as well: The Unknown and the three Feeling Cute cats (Blue, Overalls, Pawprint) have one.</p><p><strong>Live updates (1.0.3).</strong> The list can also carry packages that replace files of built-in costumes (the newest package wins); the affected hats are rebuilt right away, without a restart. It can also change the data of built-in costumes, including kill scene frame counts and flashes. The original values are remembered, so removing a tweak restores them.</p><p><code>/loadcostumes</code> reloads the costume list for everybody in the lobby at once. Only the mod author can use it; every client checks the sender itself.</p>",
            de: "<p>Seit 1.0.2 lädt die Mod beim Spielstart eine Kostümliste aus dem Asset-Repository und holt für jedes Kostüm darauf ein Bildpaket (Größe und SHA-256 werden geprüft). Sobald ein Paket vollständig ist, erscheint sein Kostüm im Hutladen. Die Liste wird bei jedem Betreten einer Lobby erneut geprüft (höchstens einmal pro Minute), neue oder geänderte Kostüme erscheinen also ohne Neustart. Ohne Internet gilt die zuletzt geladene Liste. Online-Kostüme haben keine eigene Host-Option, und ein Kostüm darf weniger als 16 Stehbilder haben.</p><ul><li><strong>Halloween Vampire Bat</strong> (das erste Online-Kostüm, 1.0.2): eine Kapuze mit kleinen Fangzähnen und leuchtenden Augen und ein langer Flügelumhang. Wenn du losläufst, verwandelst du dich in einer lila Rauchwolke in eine Fledermaus und fliegst; bleibst du stehen, landest du und verwandelst dich zurück. Der Körper hat deine Spielerfarbe.</li><li><strong>Halloween Witch, Mummy, Zombie, Skeleton, Plague Doctor und Sheet Ghost</strong> (1.1.0): jeweils stehend und laufend, direkt auf die Laufanimation des Spiels gemalt, mit deiner Spielerfarbe an Kleid, Anzug, Mantel und so weiter. Sie erreichen über die Online-Liste auch Spieler auf 1.0.2 und 1.0.3.</li><li><strong>Halloween Transformer Jet</strong>: ein Crewmate in einer Roboterrüstung aus Jet-Teilen. Wenn du losläufst, verwandelt er sich in einen Düsenjet (vier Bilder) und fliegt; bleibst du stehen, verwandelt er sich zurück. Körper in deiner Spielerfarbe.</li><li><strong>Halloween Fox Demon</strong>: eine Fuchskopf-Maske ohne Visier, ein gelbes Schlitzauge, Hörner, Fledermausflügel, ein Fuchsschwanz und ein Messer. Das Fell hat deine Spielerfarbe; er läuft ohne Verwandlung.</li><li><strong>Halloween Banshee Veil</strong>: ein Geist im zerrissenen Schleier mit Leuchtaugen und langem Schrei-Mund, der im Stand schwebt. Wenn du losläufst, reißt der Schleier auf (vier Bilder), und du fliegst mit einem langen Stoffschweif; bleibst du stehen, verwandelt er sich zurück. Der Schleier hat deine Spielerfarbe.</li></ul><p>Die Vampire Bat ist seit 1.1.4 nur noch 80 % so groß wie zuvor.</p><p><strong>Drachen und Eulen (1.1.5).</strong> Die vier Drachen-Kostüme (Knight, Ember, Ironhorn, Serpent) und die vier Eulen-Kostüme (Horned, Snowy, Barn, Night) sind ebenfalls Online-Kostüme. Mit TOR - Forgotten Fixes 1.7.9.1 oder neuer belegt jede Gruppe einen Chip im Hut-Reiter, ein Klick wählt die Variante; ohne Forgotten Fixes erscheinen sie einzeln.</p><p><strong>Online-Kill-Szenen (1.1.5).</strong> Die Online-Liste kann auch Kill-Szenen bringen. Die vier Drachen und die Vampire Bat töten mit eigener Szene, und eine Szene kann auch zu einem normalen Hut gehören: The Unknown und die drei Feeling-Cute-Katzen (Blue, Overalls, Pawprint) haben eine.</p><p><strong>Live-Updates (1.0.3).</strong> Die Liste kann auch Pakete enthalten, die Dateien eingebauter Kostüme ersetzen (das neueste Paket gewinnt); die betroffenen Hüte werden sofort neu gebaut, ohne Neustart. Sie kann außerdem die Daten eingebauter Kostüme ändern, auch Bildzahlen und Blitze der Kill-Szenen. Die Originalwerte werden gemerkt, ein entfernter Eingriff stellt sie also wieder her.</p><p><code>/loadcostumes</code> lädt die Kostümliste für alle in der Lobby auf einmal neu. Nur der Mod-Autor kann das; jeder Client prüft den Absender selbst.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- kill scenes */
    {
      id: "kill-scenes",
      title: { en: "Kill scenes", de: "Kill-Szenen" },
      intro: {
        en: "Whoever kills while wearing a costume plays the costume's own cutscene on the victim's screen: a frame-by-frame scene with a red flash on the hits. The sound is the vanilla kill stinger.",
        de: "Wer in einem Kostüm tötet, spielt auf dem Bildschirm des Opfers die Cutscene des Kostüms ab: eine Szene Bild für Bild mit rotem Blitz bei den Treffern. Der Ton ist der Kill-Stinger des Spiels."
      },
      entries: [
        {
          id: "kill-rules",
          title: { en: "When a scene plays", de: "Wann eine Szene läuft" },
          summary: {
            en: "Only when the killer wears the costume in the outfit that is drawn right now, on a normal field kill, and only if the host has the scenes on.",
            de: "Nur wenn der Killer das Kostüm im aktuell gezeichneten Outfit trägt, bei einem normalen Feld-Kill, und nur wenn der Host die Szenen eingeschaltet hat."
          },
          body: {
            en: "<ul><li>A scene counts only on a normal field kill that no role cutscene of Unknown's Collection has already claimed.</li><li>The scene goes by what is actually drawn, not by the stored outfit. Under <em>Camouflage</em> and during the mushroom sabotage no costume counts at all; a morphed killer shows the scene of the costume they are copying. A camouflaged killer therefore does not give themselves away.</li><li>Some costumes have several scenes and one is drawn at random per kill: Jason (slash or lift), Xenomorph (tail stab or bite) and the Weeping Angel (four scenes).</li><li>The host switches the scenes with <strong>Halloween Costume Kill Animations</strong> (ID 1793, default On) and each costume with its own switch below it, see Host options.</li><li>The red flash is softened by the local switch <em>Reduce Flashes</em>.</li></ul>",
            de: "<ul><li>Eine Szene zählt nur bei einem normalen Feld-Kill, den noch keine Rollen-Cutscene von Unknown's Collection beansprucht hat.</li><li>Die Szene richtet sich nach dem, was tatsächlich gezeichnet wird, nicht nach dem gespeicherten Outfit. Unter <em>Camouflage</em> und während der Pilz-Sabotage zählt gar kein Kostüm; ein gemorphter Killer zeigt die Szene des Kostüms, das er kopiert. Ein getarnter Killer verrät sich also nicht.</li><li>Einige Kostüme haben mehrere Szenen, pro Kill wird eine zufällig gezogen: Jason (Hieb oder Hochheben), Xenomorph (Schwanzstich oder Biss) und der Weeping Angel (vier Szenen).</li><li>Der Host schaltet die Szenen mit <strong>Halloween Costume Kill Animations</strong> (ID 1793, Standard On) und jedes Kostüm mit einem eigenen Schalter darunter, siehe Host-Optionen.</li><li>Der rote Blitz wird durch den lokalen Schalter <em>Reduce Flashes</em> gedämpft.</li></ul>"
          }
        },
        {
          id: "kill-list",
          title: { en: "The scenes", de: "Die Szenen" },
          summary: {
            en: "What happens to the victim in each costume's scene.",
            de: "Was dem Opfer in der Szene jedes Kostüms passiert."
          },
          body: {
            en: tbl(["Costume", "Scene"], [
              ["Halloween Freddy", "One frame-by-frame scene."],
              ["Halloween Jason", "Two scenes: a diagonal machete slash, or he grabs the victim, lifts them and throws them down."],
              ["Halloween Xenomorph", "Two scenes: a tail stab, or the inner jaw bites through the visor."],
              ["Halloween Ghostface", "Drags the victim down by the backpack, stabs three times, takes a selfie with the dying crewmate and pulls the knife out."],
              ["Halloween Thing", "The head opens, tentacles pull the victim in, gulp, burp."],
              ["Halloween Predator", "Wrist blades."],
              ["Halloween Sadako", "She climbs out of a CRT television."],
              ["Halloween Spider", "Abseils behind the victim, wraps a cocoon from the feet up, bites, the cocoon tips over. The killer's own crewmate shows under the costume in the killer's colour."],
              ["Halloween Pumpkin Head", "The glow jumps over to the victim and goes out."],
              ["Halloween Reaper", "One swing with the scythe held beside the hood, the soul rises."],
              ["Halloween Vampire", "The cape closes over the victim, bats rise."],
              ["Halloween Medusa", "Her gaze turns the victim to a grey stone statue, step by step. The statue stays up for a moment."],
              ["Halloween Weeping Angel", "Four scenes, one per angel shape of Hollowmere Manor."],
              ["The Demon", "No costume: shown to the victim of the pentagram demon on Hollowmere Manor and Ravenhollow Cemetery."]
            ]) + "<p>Halloween Corpse, BVB Fan, Sam, Dean, Castiel, Angel Ghost and all online costumes have no scene of their own.</p>",
            de: tbl(["Kostüm", "Szene"], [
              ["Halloween Freddy", "Eine Szene Bild für Bild."],
              ["Halloween Jason", "Zwei Szenen: ein diagonaler Machetenhieb, oder er packt das Opfer, hebt es hoch und wirft es zu Boden."],
              ["Halloween Xenomorph", "Zwei Szenen: ein Schwanzstich, oder der Innenkiefer beißt durchs Visier."],
              ["Halloween Ghostface", "Zieht das Opfer am Rucksack zu Boden, sticht dreimal zu, macht ein Selfie mit dem sterbenden Crewmate und zieht das Messer heraus."],
              ["Halloween Thing", "Der Kopf öffnet sich, Tentakel ziehen das Opfer hinein, Schlucken, Rülpsen."],
              ["Halloween Predator", "Handgelenkklingen."],
              ["Halloween Sadako", "Sie klettert aus einem Röhrenfernseher."],
              ["Halloween Spider", "Seilt sich hinter dem Opfer ab, wickelt einen Kokon von den Füßen aufwärts, beißt zu, der Kokon kippt um. Der eigene Crewmate des Killers ist unter dem Kostüm in der Farbe des Killers zu sehen."],
              ["Halloween Pumpkin Head", "Das Leuchten springt auf das Opfer über und erlischt."],
              ["Halloween Reaper", "Ein Hieb mit der Sense neben der Kapuze, die Seele steigt auf."],
              ["Halloween Vampire", "Der Umhang schließt sich über dem Opfer, Fledermäuse steigen auf."],
              ["Halloween Medusa", "Ihr Blick macht das Opfer Schritt für Schritt zu einer grauen Steinstatue. Die Statue bleibt einen Moment stehen."],
              ["Halloween Weeping Angel", "Vier Szenen, eine pro Engelsgestalt von Hollowmere Manor."],
              ["The Demon", "Kein Kostüm: wird dem Opfer des Pentagramm-Dämons auf Hollowmere Manor und Ravenhollow Cemetery gezeigt."]
            ]) + "<p>Halloween Corpse, BVB Fan, Sam, Dean, Castiel, Angel Ghost und alle Online-Kostüme haben keine eigene Szene.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- roles */
    {
      id: "roles",
      title: { en: "Roles and modifier", de: "Rollen und Modifier" },
      intro: {
        en: "Two roles and one modifier, all host-authoritative. They register themselves with Unknown's Collection, so they show up in the Role Draft and as guessable roles for the Guesser.",
        de: "Zwei Rollen und ein Modifier, alle host-autoritativ. Sie melden sich selbst bei Unknown's Collection an, erscheinen also im Role Draft und als ratbare Rollen für den Guesser."
      },
      entries: [
        {
          id: "xenomorph",
          title: { en: "Xenomorph (Neutral, killer)", de: "Xenomorph (Neutral, Killer)" },
          summary: {
            en: "Looks like a Crewmate, transforms on a button for a set time, then kills, can move faster, sees like an Impostor and may vent. Wins like the Jackal, alone.",
            de: "Sieht aus wie ein Crewmate, verwandelt sich auf Knopfdruck für eine feste Zeit, tötet dann, kann schneller sein, sieht wie ein Impostor und darf venten. Gewinnt wie der Jackal, allein."
          },
          body: {
            en: "<p>As a human the Xenomorph looks like any Crewmate and cannot kill. The button <strong>TRANSFORM</strong> (F) turns him into the creature for <em>Transformation Duration</em>; <strong>REVERT</strong> (F, not within the first second) ends the form early. In creature form:</p><ul><li>the <strong>KILL</strong> button (Q) works, with its own cooldown;</li><li>he can move faster (<em>Xenomorph Speed While Transformed</em>, 1x to 1.5x, default 1x);</li><li>he sees like an Impostor and a lights sabotage does not reduce it;</li><li>he may use vents (<em>Xenomorph Can Use Vents While Transformed</em>);</li><li>the costume covers him completely and his name tag is blanked for everybody but himself and the dead: everyone knows <em>what</em> is coming, but not <em>who</em>.</li></ul><p>The form ends on its timer, when a meeting starts or when he dies; the button then goes on cooldown. While the role is switched on, the Halloween Xenomorph costume cannot be worn as an ordinary hat.</p><p><strong>Winning.</strong> Like the Jackal: alive, no Impostor and no other killing team left, and at least as many Xenomorphs (there is only one) as everybody else together. There is no reinforcement, no egg and no sidekick. While a Xenomorph is alive, the host swallows the wins that would otherwise end the round by vote, disconnect or kill parity for the crew, the Impostors or the Jackal team. Task wins and sabotage wins still go through: the crew can out-task him, and a meltdown still kills everybody.</p><p><strong>Spawning.</strong> Needs at least <em>Xenomorph Minimum Players To Spawn</em> players, respects TOR's Maximum Neutral Roles, and by default never shares a round with a Jackal (<em>Jackal And Xenomorph Exclude Each Other</em>: with a Jackal in the round he is not rolled, and the draft does not offer him once a Jackal has been picked). Options are in the Neutral tab, see Host options.</p><p><strong>Kills as a guest (1.1.4).</strong> Forgotten Fixes (from 1.7.6.1) only lets kill messages of known attacking roles through. The Xenomorph registers its own rule there: an attack counts only from the active, transformed Xenomorph on another player. Before, a transformed Xenomorph who was not the host saw the victim die while everyone else kept it alive.</p>",
            de: "<p>Als Mensch sieht der Xenomorph aus wie jeder Crewmate und kann nicht töten. Der Knopf <strong>TRANSFORM</strong> (F) verwandelt ihn für <em>Transformation Duration</em> in die Kreatur; <strong>REVERT</strong> (F, nicht in der ersten Sekunde) beendet die Form vorzeitig. In Kreaturform:</p><ul><li>der <strong>KILL</strong>-Knopf (Q) funktioniert, mit eigener Abklingzeit;</li><li>er kann sich schneller bewegen (<em>Xenomorph Speed While Transformed</em>, 1x bis 1,5x, Standard 1x);</li><li>er sieht wie ein Impostor und eine Licht-Sabotage mindert das nicht;</li><li>er darf venten (<em>Xenomorph Can Use Vents While Transformed</em>);</li><li>das Kostüm verdeckt ihn komplett und sein Namensschild ist für alle außer ihm selbst und den Toten leer: Alle wissen, <em>was</em> kommt, aber nicht <em>wer</em>.</li></ul><p>Die Form endet mit ihrem Timer, beim Meeting-Start oder mit seinem Tod; der Knopf geht dann auf Abklingzeit. Solange die Rolle eingeschaltet ist, lässt sich das Kostüm Halloween Xenomorph nicht als gewöhnlicher Hut tragen.</p><p><strong>Gewinnen.</strong> Wie der Jackal: am Leben, kein Impostor und kein anderes Killer-Team übrig, und mindestens so viele Xenomorphs (es gibt einen) wie alle anderen zusammen. Es gibt keine Verstärkung, kein Ei und keinen Sidekick. Solange ein Xenomorph lebt, schluckt der Host die Siege, die die Runde sonst per Abstimmung, Disconnect oder Kill-Gleichstand für Crew, Impostoren oder das Jackal-Team beenden würden. Aufgaben- und Sabotage-Siege gehen weiter durch: Die Crew kann ihn überrennen, und eine Kernschmelze tötet weiter alle.</p><p><strong>Spawn.</strong> Braucht mindestens <em>Xenomorph Minimum Players To Spawn</em> Spieler, beachtet TORs Maximum Neutral Roles und teilt sich standardmäßig nie eine Runde mit einem Jackal (<em>Jackal And Xenomorph Exclude Each Other</em>: Ist ein Jackal in der Runde, wird er nicht gewürfelt, und der Draft bietet ihn nicht an, sobald ein Jackal gewählt wurde). Die Optionen stehen im Neutral-Reiter, siehe Host-Optionen.</p><p><strong>Kills als Gast (1.1.4).</strong> Forgotten Fixes (ab 1.7.6.1) lässt Kill-Nachrichten nur von bekannten Angriffsrollen durch. Der Xenomorph meldet dort eine eigene Regel an: Ein Angriff zählt nur vom aktiven, verwandelten Xenomorph auf einen anderen Spieler. Vorher sah ein verwandelter Xenomorph, der nicht Host war, das Opfer sterben, während es für alle anderen weiterlebte.</p>"
          }
        },
        {
          id: "banshee",
          title: { en: "Banshee (Crewmate)", de: "Banshee (Crewmate)" },
          summary: {
            en: "Her scream shows every player, for a moment, where every living player is, the Banshee herself included.",
            de: "Ihr Schrei zeigt allen Spielern für einen Moment, wo jeder lebende Spieler ist, die Banshee selbst eingeschlossen."
          },
          body: {
            en: "<p>The button <strong>SCREAM</strong> (F) is an omen for everybody: for <em>Banshee Scream Reveals For</em> every player, crew and Impostors alike, sees a marker over each living player (through walls and the shadow) and an arrow at the screen edge for those out of sight. The number of screams per game and the cooldown between them are set by the host.</p><p>The scream is double-edged. It can expose an Impostor walking away from a body, but it also tells the Impostors where the lonely crewmates are, and where the Banshee stands. Phantoms of the Phantom Parade are not players and are not marked.</p>",
            de: "<p>Der Knopf <strong>SCREAM</strong> (F) ist ein Omen für alle: Für <em>Banshee Scream Reveals For</em> sieht jeder Spieler, Crew wie Impostoren, einen Marker über jedem lebenden Spieler (durch Wände und den Schatten) und am Bildschirmrand einen Pfeil für alle, die außer Sicht sind. Die Zahl der Schreie pro Spiel und die Abklingzeit dazwischen stellt der Host ein.</p><p>Der Schrei ist zweischneidig. Er kann einen Impostor entlarven, der sich von einer Leiche entfernt, verrät den Impostoren aber auch, wo die einsamen Crewmates sind, und wo die Banshee steht. Phantome der Phantom Parade sind keine Spieler und werden nicht markiert.</p>"
          }
        },
        {
          id: "scaredy-cat",
          title: { en: "Scaredy-Cat (modifier, crew only)", de: "Scaredy-Cat (Modifier, nur Crew)" },
          summary: {
            en: "Screams on his own when he sees a body. Everybody reads <em>Someone screams in &lt;room&gt;!</em>, without a name.",
            de: "Schreit von allein, wenn er eine Leiche sieht. Alle lesen <em>Someone screams in &lt;Raum&gt;!</em>, ohne Namen."
          },
          body: {
            en: "<p>When the Scaredy-Cat sees a body (it lies inside his light radius and no shadow wall is in between), he screams on his own. A big exclamation mark pops up over him, visible only to those who have him in sight, and everybody reads <em>Someone screams in &lt;room&gt;!</em>. He does not have to report, but the body is given away all the same.</p><p>Crew only (an Impostor would give his own kill away), never together with another modifier. The host checks every scream before telling everybody: the sender must be the living carrier, no meeting may run, the body must exist and lie within his light radius, every body counts once, and the cooldown between two screams applies. Options are in the Modifier tab.</p>",
            de: "<p>Sieht der Scaredy-Cat eine Leiche (sie liegt in seinem Lichtradius und keine Schattenwand ist dazwischen), schreit er von allein. Ein großes Ausrufezeichen erscheint über ihm, sichtbar nur für alle, die ihn im Blick haben, und alle lesen <em>Someone screams in &lt;Raum&gt;!</em>. Er muss nicht melden, aber die Leiche ist trotzdem verraten.</p><p>Nur Crew (ein Impostor würde seinen eigenen Kill verraten), nie zusammen mit einem anderen Modifier. Der Host prüft jeden Schrei, bevor er allen Bescheid sagt: Der Absender muss der lebende Träger sein, es darf kein Meeting laufen, die Leiche muss existieren und in seinem Lichtradius liegen, jede Leiche zählt einmal, und die Abklingzeit zwischen zwei Schreien gilt. Die Optionen stehen im Modifier-Reiter.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- trick or treat */
    {
      id: "treats",
      title: { en: "Trick or Treat", de: "Trick or Treat" },
      intro: {
        en: "Candies on the map, in the spirit of the candy event of Roblox DOORS: twelve kinds, forty-three effects, drawn anew every round.",
        de: "Süßigkeiten auf der Karte, im Geist des Süßigkeiten-Events von Roblox DOORS: zwölf Sorten, dreiundvierzig Effekte, jede Runde neu ausgelost."
      },
      entries: [
        {
          id: "treats-how",
          title: { en: "How it works", de: "So funktioniert es" },
          summary: {
            en: "The host scatters candies at the start of the round and after every meeting. Eat one with the Use button and find out what it does.",
            de: "Der Host verteilt Süßigkeiten zum Rundenstart und nach jedem Meeting. Iss eine mit dem Use-Knopf und finde heraus, was sie bewirkt."
          },
          body: {
            en: "<p>Trick or Treat is off by default and set up by the host in its own menu (the entry <em>Trick or Treat</em> in the lobby menu of Forgotten Fixes; without Forgotten Fixes there is a small button in the bottom-left lobby corner). At the start of the round and after every meeting the host scatters candies over random spots of the current map that players can actually reach; the old ones are gone. You eat a candy with the Use button next to it. There is no limit per player. Ghosts cannot eat, and running effects end with the death of the eater.</p><ul><li>There are 12 candy kinds: Pumpkin Caramel, Spider Lolly, Bat Gummy, Eyeball Gum, Tombstone Truffle, Witch Licorice, Ghost Floss, Moon Drop, Bone Biscuit, Sour Worm, Candy Apple and Zombie Tooth. Which kind does what is drawn anew by the host every round, with one seed for everybody.</li><li>Only the eater learns the effect: a card at the top of the screen names the kind and the effect with a short line, and a small list of the running effects stays on the left edge.</li><li>Impostors eat too and get their own version of some effects.</li><li>Timed effects end when a meeting starts. Round effects end with the x-th meeting after eating (<em>Round Effects Last</em>, 1 to 3 meetings, default 1).</li><li>The Harvest omen doubles the number of candies.</li></ul><p>Every player needs Unknown's Halloween: the host cannot start while Trick or Treat is on and somebody is missing the mod.</p>",
            de: "<p>Trick or Treat ist standardmäßig aus und wird vom Host in einem eigenen Menü eingestellt (der Eintrag <em>Trick or Treat</em> im Lobby-Menü von Forgotten Fixes; ohne Forgotten Fixes gibt es einen kleinen Knopf in der Lobby-Ecke unten links). Zum Rundenstart und nach jedem Meeting verteilt der Host Süßigkeiten auf zufällige Stellen der aktuellen Karte, die Spieler wirklich erreichen können; die alten sind weg. Eine Süßigkeit isst du mit dem Use-Knopf direkt daneben. Pro Spieler gibt es kein Limit. Geister können nicht essen, und laufende Effekte enden mit dem Tod des Essers.</p><ul><li>Es gibt 12 Sorten: Pumpkin Caramel, Spider Lolly, Bat Gummy, Eyeball Gum, Tombstone Truffle, Witch Licorice, Ghost Floss, Moon Drop, Bone Biscuit, Sour Worm, Candy Apple und Zombie Tooth. Welche Sorte was bewirkt, lost der Host jede Runde neu aus, mit einem Seed für alle.</li><li>Nur der Esser erfährt den Effekt: Eine Karte oben am Bildschirm nennt Sorte und Effekt mit einer kurzen Zeile, und eine kleine Liste der laufenden Effekte bleibt am linken Rand.</li><li>Impostoren essen auch und bekommen bei einigen Effekten eine eigene Version.</li><li>Zeitliche Effekte enden, wenn ein Meeting beginnt. Rundeneffekte enden mit dem x-ten Meeting nach dem Essen (<em>Round Effects Last</em>, 1 bis 3 Meetings, Standard 1).</li><li>Das Omen Harvest verdoppelt die Zahl der Süßigkeiten.</li></ul><p>Jeder Spieler braucht Unknown's Halloween: Der Host kann nicht starten, solange Trick or Treat an ist und jemandem die Mod fehlt.</p>"
          }
        },
        {
          id: "treats-cabinets",
          title: { en: "Cabinets and the candy bag", de: "Schränke und Süßigkeiten-Tüte" },
          summary: {
            en: "On the own maps candies hide in cabinets you search for two seconds. The candy bag holds two candies for later.",
            de: "Auf den eigenen Karten verstecken sich die Süßigkeiten in Schränken, die du zwei Sekunden lang durchsuchst. Die Tüte hält zwei Süßigkeiten für später."
          },
          body: {
            en: "<p>On the own maps (Vesper Museum, Forest Station, Moonlight Carnival and Polaris Express of Unknown's Atlas, plus Hollowmere Manor and Ravenhollow Cemetery) the candies hide in cabinets. The host places twice as many cabinets as candies once per round, against the walls of the rooms; they never block a path. The Use button says <strong>SEARCH</strong>: hold it (or E) for two seconds without moving. Moving, letting go, a meeting or death breaks it off. Then the cabinet stands open for everybody, and a candy inside is eaten. On the vanilla maps candies lie on the floor, only on spots players can reach and never right next to consoles, the emergency button or vents.</p><p><strong>Candy bag</strong> (default on). The Use button <strong>TAKE</strong>s a candy into your bag instead of eating it; the bag holds two. A <strong>BAG</strong> button opens a card with what you carry, and a click on a candy eats it. The Use button never eats from the bag, so it no longer fights with consoles and the emergency button. Candies from cabinets go into the bag as well. While the bag card or the Omens menu is open, you stand still and every game button outside it is off.</p>",
            de: "<p>Auf den eigenen Karten (Vesper-Museum, Forststation, Moonlight Carnival und Polaris Express von Unknown's Atlas sowie Hollowmere Manor und Ravenhollow Cemetery) verstecken sich die Süßigkeiten in Schränken. Der Host stellt einmal pro Runde doppelt so viele Schränke wie Süßigkeiten an die Wände der Räume; sie versperren nie einen Weg. Der Use-Knopf sagt <strong>SEARCH</strong>: Halte ihn (oder E) zwei Sekunden lang, ohne dich zu bewegen. Bewegen, Loslassen, ein Meeting oder der Tod brechen es ab. Dann steht der Schrank für alle offen, und eine Süßigkeit darin wird gegessen. Auf den Vanilla-Karten liegen die Süßigkeiten auf dem Boden, nur an Stellen, die Spieler erreichen können, und nie direkt neben Konsolen, dem Notfallknopf oder Vents.</p><p><strong>Süßigkeiten-Tüte</strong> (Standard an). Der Use-Knopf <strong>TAKE</strong> steckt eine Süßigkeit in deine Tüte, statt sie zu essen; die Tüte fasst zwei. Ein <strong>BAG</strong>-Knopf öffnet eine Karte mit dem, was du trägst, und ein Klick auf eine Süßigkeit isst sie. Der Use-Knopf isst nie aus der Tüte, er streitet also nicht mehr mit Konsolen und Notfallknopf. Süßigkeiten aus Schränken wandern ebenfalls in die Tüte. Solange die Tütenkarte oder das Omen-Menü offen ist, stehst du still und jeder Spielknopf außerhalb ist aus.</p>"
          }
        },
        {
          id: "treats-tricks",
          title: { en: "Trick Candy and Sugar Shock", de: "Trick Candy und Zuckerschock" },
          summary: {
            en: "Impostors can lay one trap candy between two meetings. The third candy in a row brings a Sugar Crash.",
            de: "Impostoren können zwischen zwei Meetings eine Fallen-Süßigkeit auslegen. Die dritte Süßigkeit in Folge bringt einen Sugar Crash."
          },
          body: {
            en: "<p><strong>Trick Candy</strong> (default on). Every Impostor can lay one candy between two meetings with the <strong>TRICK</strong> button. It looks like any other kind and always hinders, whoever eats it. Only the host knows which candies are tricks.</p><p><strong>Sugar Shock</strong> (default on). The third candy one player eats between two meetings adds a Sugar Crash on top.</p>",
            de: "<p><strong>Trick Candy</strong> (Standard an). Jeder Impostor kann zwischen zwei Meetings mit dem <strong>TRICK</strong>-Knopf eine Süßigkeit auslegen. Sie sieht aus wie jede andere Sorte und behindert immer, egal wer sie isst. Nur der Host weiß, welche Süßigkeiten Tricks sind.</p><p><strong>Zuckerschock</strong> (Standard an). Die dritte Süßigkeit, die ein Spieler zwischen zwei Meetings isst, bringt obendrauf einen Sugar Crash.</p>"
          }
        },
        {
          id: "treats-bonbon",
          title: { en: "Midnight Bonbon", de: "Midnight Bonbon" },
          summary: {
            en: "The deadly candy: always looks the same, exactly one per scatter, kills whoever eats it at once.",
            de: "Die tödliche Süßigkeit: sieht immer gleich aus, genau eine pro Verteilung, tötet sofort, wer sie isst."
          },
          body: {
            en: "<p>With <em>Deadly Candy</em> on (default), exactly one <strong>Midnight Bonbon</strong> lies among every scatter. It always looks the same and kills whoever eats it at once. No shield helps (Medic, Iron Taffy, Hard Candy, Armored, Time Master), Impostors die too, and the body can be reported. Kill feeds and the Medium name the Midnight Bonbon instead of showing a self-kill.</p>",
            de: "<p>Mit <em>Deadly Candy</em> an (Standard) liegt in jeder Verteilung genau ein <strong>Midnight Bonbon</strong>. Es sieht immer gleich aus und tötet sofort, wer es isst. Kein Schild hilft (Medic, Iron Taffy, Hard Candy, Armored, Time Master), Impostoren sterben auch, und die Leiche kann gemeldet werden. Kill-Feeds und das Medium nennen das Midnight Bonbon, statt einen Selbstkill zu zeigen.</p>"
          }
        },
        {
          id: "treats-helpful",
          title: { en: "Effects that help (16)", de: "Effekte, die helfen (16)" },
          summary: {
            en: "Green on the card: speed, vision, shields, tasks and tools. Impostor versions in brackets where they differ.",
            de: "Grün auf der Karte: Tempo, Sicht, Schilde, Aufgaben und Werkzeuge. Impostor-Versionen in Klammern, wo sie abweichen."
          },
          body: {
            en: tbl(["Effect", "What it does"], [
              ["Iron Taffy", "The next kill on you fails, round effect. (Impostor: the next Sheriff shot at you fails.)"],
              ["Sugar Rush", "40% faster for 5 s."],
              ["Cinnamon Stick", "8% faster, round effect."],
              ["Night Owl", "20% more vision, round effect."],
              ["Shortcut Caramel", "One of your tasks is done. (Impostor: your kill cooldown drops by 2.5 s, once.)"],
              ["Prize Inside", "An open task step finishes itself. (Impostor: the sabotage cooldown is back to 0.)"],
              ["Guiding Mint", "For 20 s an arrow points to the nearest body."],
              ["Lucky Lolly", "You get one more emergency meeting. Rare: it is in the pot with a 30% chance per round."],
              ["Echo Drop", "For 10 s you see players within 6 m through walls."],
              ["Double Dip", "Your vote counts twice in the next meeting."],
              ["Candy Corn Compass", "For 15 s an arrow points to the nearest living player."],
              ["Peek-a-Pop", "You see the admin map for 5 s."],
              ["Sticky Toffee", "Whoever kills you is stuck for 5 s afterwards, round effect."],
              ["Vent Mint", "You may use a vent once, round effect. (Impostor: two vents are linked for you.)"],
              ["Fizz Pop", "For 15 s you see everyone's footprints."],
              ["Homing Humbug", "A button takes you back to the meeting spot once, round effect."]
            ]),
            de: tbl(["Effekt", "Was er bewirkt"], [
              ["Iron Taffy", "Der nächste Kill gegen dich scheitert, Rundeneffekt. (Impostor: Der nächste Sheriff-Schuss auf dich scheitert.)"],
              ["Sugar Rush", "5 s lang 40 % schneller."],
              ["Cinnamon Stick", "8 % schneller, Rundeneffekt."],
              ["Night Owl", "20 % mehr Sicht, Rundeneffekt."],
              ["Shortcut Caramel", "Eine deiner Aufgaben ist erledigt. (Impostor: Deine Kill-Abklingzeit sinkt einmal um 2,5 s.)"],
              ["Prize Inside", "Ein offener Aufgabenschritt erledigt sich selbst. (Impostor: Die Sabotage-Abklingzeit steht auf 0.)"],
              ["Guiding Mint", "20 s lang zeigt ein Pfeil zur nächsten Leiche."],
              ["Lucky Lolly", "Du hast einen Notfallknopf mehr. Selten: Sie liegt nur mit 30 % Chance pro Runde im Topf."],
              ["Echo Drop", "10 s lang siehst du Spieler im Umkreis von 6 m durch Wände."],
              ["Double Dip", "Deine Stimme zählt im nächsten Meeting doppelt."],
              ["Candy Corn Compass", "15 s lang zeigt ein Pfeil zum nächsten lebenden Spieler."],
              ["Peek-a-Pop", "5 s lang siehst du die Admin-Karte."],
              ["Sticky Toffee", "Wer dich tötet, klebt danach 5 s lang fest, Rundeneffekt."],
              ["Vent Mint", "Du darfst einmal venten, Rundeneffekt. (Impostor: Zwei Vents sind für dich verbunden.)"],
              ["Fizz Pop", "15 s lang siehst du die Fußspuren aller Spieler."],
              ["Homing Humbug", "Ein Knopf bringt dich einmal zurück zum Treffpunkt, Rundeneffekt."]
            ])
          }
        },
        {
          id: "treats-hindering",
          title: { en: "Effects that hinder (15)", de: "Effekte, die behindern (15)" },
          summary: {
            en: "Red on the card: slowdowns, blindness, noise and give-aways.",
            de: "Rot auf der Karte: Verlangsamung, Blindheit, Lärm und Verräter-Effekte."
          },
          body: {
            en: tbl(["Effect", "What it does"], [
              ["Rock Candy", "30% slower for 30 s."],
              ["Fog Fudge", "25% less vision for 60 s."],
              ["Extra Chore", "You get one more task. (Impostor: your kill cooldown grows by 2.5 s, once.)"],
              ["Hiccups", "60 s of hiccups. Players nearby can hear them."],
              ["Lights Out", "Your lights go out for 10 s. Only yours."],
              ["Earmuffs", "No game sounds for you for 60 s."],
              ["Jinkies", "Your sight blurs for 20 s."],
              ["Butterfingers", "You cannot open tasks for 30 s. (Impostor: no venting and no kill for 30 s.)"],
              ["Glowing", "You glow for 60 s, even in the dark."],
              ["Crow Company", "Crows circle above you for 30 s. Everyone sees them."],
              ["Gobstopper", "Your emergency button is gone, round effect."],
              ["Tattletale Taffy", "The Impostors see you for 10 s, and the next meeting tells everyone where you were."],
              ["Brain Freeze", "Frozen for 3 s."],
              ["Reverse Gummy", "Your controls are reversed for 10 s."],
              ["Wrapper Trail", "For 30 s you leave a trail of candy wrappers."]
            ]),
            de: tbl(["Effekt", "Was er bewirkt"], [
              ["Rock Candy", "30 s lang 30 % langsamer."],
              ["Fog Fudge", "60 s lang 25 % weniger Sicht."],
              ["Extra Chore", "Du hast eine Aufgabe mehr. (Impostor: Deine Kill-Abklingzeit wächst einmal um 2,5 s.)"],
              ["Hiccups", "60 s Schluckauf. Wer in der Nähe ist, hört ihn."],
              ["Lights Out", "10 s lang gehen deine Lichter aus. Nur deine."],
              ["Earmuffs", "60 s lang hörst du keine Spielgeräusche."],
              ["Jinkies", "20 s lang verschwimmt deine Sicht."],
              ["Butterfingers", "30 s lang kannst du keine Aufgaben öffnen. (Impostor: 30 s lang kein Venten und kein Kill.)"],
              ["Glowing", "60 s lang leuchtest du, auch im Dunkeln."],
              ["Crow Company", "30 s lang kreisen Krähen über dir. Alle sehen sie."],
              ["Gobstopper", "Dein Notfallknopf ist weg, Rundeneffekt."],
              ["Tattletale Taffy", "Die Impostoren sehen dich 10 s lang, und das nächste Meeting verrät allen, wo du warst."],
              ["Brain Freeze", "3 s lang eingefroren."],
              ["Reverse Gummy", "10 s lang ist deine Steuerung vertauscht."],
              ["Wrapper Trail", "30 s lang hinterlässt du eine Spur aus Bonbonpapier."]
            ])
          }
        },
        {
          id: "treats-odd",
          title: { en: "Odd effects (12)", de: "Seltsame Effekte (12)" },
          summary: {
            en: "Purple on the card: trade-offs, copies and disguises. Volatile Starlight and Copycat Caramel show the real effect in brackets.",
            de: "Lila auf der Karte: Tauschgeschäfte, Kopien und Verkleidungen. Volatile Starlight und Copycat Caramel zeigen den echten Effekt in Klammern."
          },
          body: {
            en: tbl(["Effect", "What it does"], [
              ["Hard Candy", "10% slower, but armored against one kill, round effect."],
              ["Brittle", "15% faster and 20% less vision, round effect."],
              ["Nausea", "Your view sways for 20 s, but you are 20% faster."],
              ["Regurgitate", "The effect of your last candy is gone."],
              ["Volatile Starlight", "Stands in for a random other effect. The card names the stand-in and shows the real effect in brackets."],
              ["Nothing?", "Nothing happens. Or does it?"],
              ["Swap Sweet", "For 30 s you look like another player to everyone."],
              ["Shrink Sherbet", "You are smaller and 5% faster, round effect."],
              ["Big Bite", "You are bigger and 5% slower, round effect."],
              ["Sugar Crash", "30% faster for 20 s, then 30% slower for 20 s."],
              ["Copycat Caramel", "Copies the effect somebody else ate last (a random one if there is none). The card shows the real effect in brackets."],
              ["Ghostly Gum", "You are half see-through for everyone for 20 s."]
            ]),
            de: tbl(["Effekt", "Was er bewirkt"], [
              ["Hard Candy", "10 % langsamer, dafür gegen einen Kill gepanzert, Rundeneffekt."],
              ["Brittle", "15 % schneller und 20 % weniger Sicht, Rundeneffekt."],
              ["Nausea", "20 s lang schwankt dein Bild, dafür bist du 20 % schneller."],
              ["Regurgitate", "Die Wirkung deiner letzten Süßigkeit ist weg."],
              ["Volatile Starlight", "Steht für einen zufälligen anderen Effekt. Die Karte nennt den Stellvertreter und zeigt den echten Effekt in Klammern."],
              ["Nothing?", "Nichts passiert. Oder doch?"],
              ["Swap Sweet", "30 s lang siehst du für alle aus wie ein anderer Spieler."],
              ["Shrink Sherbet", "Du bist kleiner und 5 % schneller, Rundeneffekt."],
              ["Big Bite", "Du bist größer und 5 % langsamer, Rundeneffekt."],
              ["Sugar Crash", "20 s lang 30 % schneller, dann 20 s lang 30 % langsamer."],
              ["Copycat Caramel", "Kopiert den Effekt, den zuletzt jemand anderes gegessen hat (einen zufälligen, wenn es keinen gibt). Die Karte zeigt den echten Effekt in Klammern."],
              ["Ghostly Gum", "20 s lang bist du für alle halb durchsichtig."]
            ])
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- modes and events */
    {
      id: "modes",
      title: { en: "Modes and night events", de: "Modi und Nachtereignisse" },
      intro: {
        en: "Game modes, omens and extra mechanics for Halloween night. Everything here is off by default, and the lobby checks that every player has the mod while one of them is on.",
        de: "Spielmodi, Omen und zusätzliche Mechaniken für die Halloween-Nacht. Alles hier ist standardmäßig aus, und die Lobby prüft, dass jeder Spieler die Mod hat, solange eines davon an ist."
      },
      entries: [
        {
          id: "masquerade",
          title: { en: "Masquerade Ball", de: "Masquerade Ball" },
          summary: {
            en: "At the start and after every meeting everybody gets a random costume and loses their name. In meetings everybody shows up as themselves.",
            de: "Zum Start und nach jedem Meeting bekommt jeder ein zufälliges Kostüm und verliert den Namen. In Meetings erscheint jeder als er selbst."
          },
          body: {
            en: "<p>At the start of the round and after every meeting each living player gets one of the Halloween costumes at random and the name tag disappears. With <em>Masquerade: Same Color For All</em> (default On) the colours go too, so the costume is the only thing that tells players apart, and it changes after every meeting. Impostors still see each other's names. Voice chat gives voices away: the mode is meant for confusion on the map, not as a perfect disguise.</p><p>The costumes in the draw are Freddy, Jason, Ghostface, Thing, Predator, Sadako, Spider and BVB Fan. Every client draws the same costumes from the same seed, so nothing goes over the network. While a Camouflage, a morph or the Fungle mushroom mix-up runs, TOR's look wins and the masquerade comes back afterwards. The mode needs everybody's costume packages: the host cannot start while somebody has not loaded them.</p>",
            de: "<p>Zum Rundenstart und nach jedem Meeting bekommt jeder lebende Spieler zufällig eines der Halloween-Kostüme, und das Namensschild verschwindet. Mit <em>Masquerade: Same Color For All</em> (Standard On) verschwinden auch die Farben, das Kostüm ist dann das Einzige, woran man Spieler unterscheidet, und es wechselt nach jedem Meeting. Impostoren sehen weiter gegenseitig ihre Namen. Der Voice-Chat verrät Stimmen: Der Modus ist für Verwirrung auf der Karte gedacht, nicht als perfekte Tarnung.</p><p>Im Los sind Freddy, Jason, Ghostface, Thing, Predator, Sadako, Spider und BVB Fan. Jeder Client zieht dieselben Kostüme aus demselben Seed, es geht also nichts übers Netz. Läuft eine Camouflage, ein Morph oder das Pilz-Durcheinander auf Fungle, gewinnt TORs Aussehen, und der Maskenball kommt danach zurück. Der Modus braucht die Kostümpakete aller: Der Host kann nicht starten, solange jemand sie nicht geladen hat.</p>"
          }
        },
        {
          id: "zombie",
          title: { en: "Zombie Outbreak", de: "Zombie Outbreak" },
          summary: {
            en: "One start zombie per six players. Whoever gets caught turns into a zombie instead of dying. No meetings.",
            de: "Ein Start-Zombie pro sechs Spieler. Wer erwischt wird, stirbt nicht, sondern wird selbst zum Zombie. Keine Meetings."
          },
          body: {
            en: "<p>The start zombies are the vanilla Impostors: in this mode the host's Impostor count is replaced by the number of players divided by <em>Players Per Start Zombie</em> (default 6, at least 1, TOR's limit of 3 stays), so every client knows them without a message. The normal kill button is hidden; everybody infects with the same button <strong>INFECT</strong> (Q), host-authoritative, with <em>Infect Cooldown</em>.</p><ul><li>Whoever a zombie catches does not die: after <em>Time Until A Bitten Player Turns</em> (default 3 s) he is a zombie himself, wears the Halloween Corpse costume in his own colour, walks slower (<em>Zombie Speed</em>) and gets the infect button.</li><li>There are no meetings and no roles.</li><li>The survivors win when the clock runs out (<em>Zombie Outbreak Round Time</em>, default 4 min) or when all still open tasks are done. An infected player's tasks leave the game, so the bar shrinks to what the survivors still have to do. The zombies win when nobody is left.</li><li>Zombies cannot use vents unless <em>Zombies Can Use Vents</em> is on.</li></ul>",
            de: "<p>Die Start-Zombies sind die Vanilla-Impostoren: In diesem Modus wird die Impostor-Zahl des Hosts durch die Spielerzahl geteilt durch <em>Players Per Start Zombie</em> ersetzt (Standard 6, mindestens 1, TORs Grenze von 3 bleibt), jeder Client kennt sie also ohne Nachricht. Der normale Kill-Knopf ist versteckt; alle infizieren mit demselben Knopf <strong>INFECT</strong> (Q), host-autoritativ, mit <em>Infect Cooldown</em>.</p><ul><li>Wen ein Zombie erwischt, der stirbt nicht: Nach <em>Time Until A Bitten Player Turns</em> (Standard 3 s) ist er selbst ein Zombie, trägt das Kostüm Halloween Corpse in seiner Farbe, läuft langsamer (<em>Zombie Speed</em>) und bekommt den Infizieren-Knopf.</li><li>Es gibt keine Meetings und keine Rollen.</li><li>Die Überlebenden gewinnen, wenn die Uhr abläuft (<em>Zombie Outbreak Round Time</em>, Standard 4 min) oder alle noch offenen Aufgaben erledigt sind. Die Aufgaben eines Infizierten verlassen das Spiel, der Balken schrumpft also auf das, was die Überlebenden noch tun müssen. Die Zombies gewinnen, wenn niemand mehr übrig ist.</li><li>Zombies dürfen nicht venten, außer <em>Zombies Can Use Vents</em> ist an.</li></ul>"
          }
        },
        {
          id: "sole-survivor",
          title: { en: "Sole Survivor", de: "Sole Survivor" },
          summary: {
            en: "Instead of losing to parity, the last crewmate who finished their tasks gets a chance: lights out, a flashlight and an exit only the survivor gets an arrow to.",
            de: "Statt am Gleichstand zu verlieren, bekommt der letzte Crewmate mit fertigen Aufgaben eine Chance: Licht aus, eine Taschenlampe und ein Ausgang, zu dem nur der Überlebende einen Pfeil hat."
          },
          body: {
            en: "<p>Would the Impostors win by parity (by kill or by vote), is no killing neutral alive, and has the last crewmate (or the last two, see <em>Sole Survivor: Last Survivors</em>) done all of their own tasks, the round does not end: the finale starts. It happens at most once per game.</p><ul><li>The light goes out. Only the survivors carry a flashlight, the Impostors' sight is halved.</li><li>The Impostors stand frozen for <em>Sole Survivor: Killer Freeze</em> (default 5 s).</li><li>At a far point of the map an exit opens. Everybody can see it, but only the survivors get an arrow to it. A survivor reaches it faster with <em>Sole Survivor: Survivor Speed</em> (default 110%).</li><li>A survivor who reaches the exit wins the round for the crew. If the time runs out (<em>Sole Survivor: Escape Time</em>, default 60 s) or the last survivor dies, the Impostors win.</li><li>Meetings, sabotage, vents and ghost tasks are locked during the finale. A sabotage win, a disconnect win or a full task bar still end the round.</li></ul><p><em>Sole Survivor: Dead Crew Tasks Needed</em> (default 50%) adds a share of the dead crewmates' tasks that must be done as well, so ghosts who keep tasking earn the finale for their team.</p>",
            de: "<p>Würden die Impostoren per Gleichstand gewinnen (durch Kill oder Abstimmung), lebt kein Killer-Neutraler mehr und hat der letzte Crewmate (oder die letzten zwei, siehe <em>Sole Survivor: Last Survivors</em>) alle eigenen Aufgaben erledigt, endet die Runde nicht: Das Finale beginnt. Es passiert höchstens einmal pro Spiel.</p><ul><li>Das Licht geht aus. Nur die Überlebenden tragen eine Taschenlampe, die Sicht der Impostoren ist halbiert.</li><li>Die Impostoren stehen für <em>Sole Survivor: Killer Freeze</em> (Standard 5 s) eingefroren.</li><li>An einem weit entfernten Punkt der Karte öffnet sich ein Ausgang. Alle können ihn sehen, aber nur die Überlebenden bekommen einen Pfeil dorthin. Mit <em>Sole Survivor: Survivor Speed</em> (Standard 110 %) kommen sie schneller hin.</li><li>Ein Überlebender, der den Ausgang erreicht, gewinnt die Runde für die Crew. Läuft die Zeit ab (<em>Sole Survivor: Escape Time</em>, Standard 60 s) oder stirbt der letzte Überlebende, gewinnen die Impostoren.</li><li>Meetings, Sabotagen, Vents und Geister-Aufgaben sind im Finale gesperrt. Ein Sabotage-Sieg, ein Disconnect-Sieg oder ein voller Aufgabenbalken beenden die Runde weiterhin.</li></ul><p><em>Sole Survivor: Dead Crew Tasks Needed</em> (Standard 50 %) fügt einen Anteil der Aufgaben der toten Crewmates hinzu, der ebenfalls erledigt sein muss; Geister, die weiter Aufgaben machen, verdienen ihrem Team also das Finale.</p>"
          }
        },
        {
          id: "omens",
          title: { en: "Omens", de: "Omen" },
          summary: {
            en: "At the start of the round the host draws one omen that changes a rule for the whole round. Seven omens, own lobby menu.",
            de: "Zum Rundenstart zieht der Host ein Omen, das für die ganze Runde eine Regel ändert. Sieben Omen, eigenes Lobby-Menü."
          },
          body: {
            en: "<p>The host switches omens on in the lobby menu (<em>Omens</em>, off by default) and decides which omens lie in the pot; at least one stays in. At the start of every round one is drawn, everybody gets a card with its name and one line, and the rule holds for the whole round.</p>" + tbl(["Omen", "Rule"], [
              ["Raven Omen", "20 s after a kill, ravens circle over the body. Everybody sees them."],
              ["New Moon", "No moonlight: everybody sees 20% less."],
              ["Full Moon", "A bright night: everybody sees a little further (x1.15), and the Werewolf of Unknown's Collection stays transformed 50% longer."],
              ["Bat Night", "A Comms sabotage has to be fixed twice."],
              ["Harvest", "Twice as many candies. Only in the pot while Trick or Treat is on."],
              ["Silent Night", "The emergency button stays locked for 60 s after the round start and after every meeting."],
              ["Thunderstorm", "Lightning every 40 to 90 s: 0.2 s of full sight, a second of afterglow, rain on screen."]
            ]),
            de: "<p>Der Host schaltet Omen im Lobby-Menü ein (<em>Omens</em>, standardmäßig aus) und bestimmt, welche Omen im Topf liegen; mindestens eines bleibt drin. Zu Beginn jeder Runde wird eines gezogen, alle bekommen eine Karte mit Namen und einer Zeile, und die Regel gilt für die ganze Runde.</p>" + tbl(["Omen", "Regel"], [
              ["Raven Omen", "20 s nach einem Kill kreisen Raben über der Leiche. Alle sehen sie."],
              ["New Moon", "Kein Mondlicht: Alle sehen 20 % weniger."],
              ["Full Moon", "Helle Nacht: Alle sehen etwas weiter (x1,15), und der Werewolf aus Unknown's Collection bleibt 50 % länger verwandelt."],
              ["Bat Night", "Eine Comms-Sabotage muss zweimal repariert werden."],
              ["Harvest", "Doppelt so viele Süßigkeiten. Nur im Topf, solange Trick or Treat an ist."],
              ["Silent Night", "Der Notfallknopf bleibt 60 s nach Rundenstart und nach jedem Meeting gesperrt."],
              ["Thunderstorm", "Alle 40 bis 90 s ein Blitz: 0,2 s volle Sicht, eine Sekunde Nachglühen, Regen auf dem Bildschirm."]
            ])
          }
        },
        {
          id: "spooks",
          title: { en: "Spook moments", de: "Spukmomente" },
          summary: {
            en: "Every one to two minutes something harmless happens somewhere on the map, the same for everyone. At real midnight the clock strikes twelve.",
            de: "Alle ein bis zwei Minuten passiert irgendwo auf der Karte etwas Harmloses, für alle gleich. Um echte Mitternacht schlägt die Uhr zwölf."
          },
          body: {
            en: "<p>A second switch in the Omens menu (off by default). Every one to two minutes of play a ghost drifts along a wall, bats flutter through a passage, a spider lets itself down from the ceiling or a pumpkin grins out of a corner. Nothing looks like a game signal (no bodies, no players, no sabotage), and the light system hides the objects outside your sight like everything else. Intro and meetings do not count as play time.</p><p>At real midnight on the host's clock a midnight moment follows, once per night: twelve strikes as writing with a screen shake, the screen darkens and a full moon drifts across.</p>",
            de: "<p>Ein zweiter Schalter im Omen-Menü (standardmäßig aus). Alle ein bis zwei Minuten Spielzeit schwebt ein Geist an einer Wand entlang, flattern Fledermäuse durch einen Durchgang, lässt sich eine Spinne von der Decke herab oder grinst ein Kürbis aus einer Ecke. Nichts sieht aus wie ein Spielsignal (keine Leichen, keine Spieler, keine Sabotage), und das Lichtsystem verbirgt die Objekte außerhalb deiner Sicht wie alles andere. Intro und Meetings zählen nicht als Spielzeit.</p><p>Um echte Mitternacht auf der Uhr des Hosts folgt ein Mitternachtsmoment, einmal pro Nacht: zwölf Schläge als Schriftzug mit Bildschirmwackeln, der Bildschirm dunkelt ab und ein Vollmond zieht vorbei.</p>"
          }
        },
        {
          id: "phantom-parade",
          title: { en: "Phantom Parade (Impostor sabotage)", de: "Phantom Parade (Impostor-Sabotage)" },
          summary: {
            en: "For about 30 seconds phantoms that look like living players walk real paths across the map. Touch one and it turns into mist.",
            de: "Rund 30 Sekunden lang laufen Phantome, die wie lebende Spieler aussehen, echte Wege über die Karte. Wer eines berührt, löst es in Nebel auf."
          },
          body: {
            en: "<p>An Impostor starts the parade with a button on the sabotage map; it is off by default. For <em>Phantom Parade Duration</em> half as many phantoms as there are living players walk over the map. They look like living players (colour, name, hat, visor and skin as the player shows them right now) and walk real paths, but do no tasks. A living player who touches a phantom makes it fall apart into mist.</p><ul><li>Phantoms are no players: they are not on the admin table, have no reflection in the Haunted Mirrors, and the Banshee's scream marks only the real players.</li><li>Impostors see the phantoms a little transparent.</li><li>Cooldown and uses per game are set by the host. A meeting ends the parade everywhere.</li></ul>",
            de: "<p>Ein Impostor startet die Parade mit einem Knopf auf der Sabotage-Karte; sie ist standardmäßig aus. Für <em>Phantom Parade Duration</em> laufen halb so viele Phantome wie lebende Spieler über die Karte. Sie sehen aus wie lebende Spieler (Farbe, Name, Hut, Visier und Skin, wie der Spieler sie gerade zeigt) und laufen echte Wege, machen aber keine Aufgaben. Ein lebender Spieler, der ein Phantom berührt, lässt es in Nebel zerfallen.</p><ul><li>Phantome sind keine Spieler: Sie stehen nicht auf dem Admin-Tisch, haben keine Spiegelung in den Spukspiegeln, und der Schrei der Banshee markiert nur die echten Spieler.</li><li>Impostoren sehen die Phantome etwas durchsichtig.</li><li>Abklingzeit und Einsätze pro Spiel stellt der Host ein. Ein Meeting beendet die Parade überall.</li></ul>"
          }
        },
        {
          id: "mirrors",
          title: { en: "Haunted Mirrors", de: "Spukspiegel" },
          summary: {
            en: "Whoever stands in front of a mirror shows up in it as themselves, even while morphed, camouflaged or in a costume.",
            de: "Wer vor einem Spiegel steht, erscheint darin als er selbst, auch gemorpht, getarnt oder im Kostüm."
          },
          body: {
            en: "<p>A few mirrors hang on the walls (off by default). Whoever stands in front of one shows up in it in their real colour from the default outfit, even while morphed, camouflaged, in a Masquerade costume or as the Xenomorph. Everybody who sees the mirror sees the reflection. After a reflection the glass fogs up for <em>Mirrors Fog After A Reflection</em> (default 10 s), so a mirror is a short glimpse and not a permanent scanner.</p><ul><li>Places are the same on every client: on Hollowmere Manor above the dressing table, on Ravenhollow Cemetery on the north wall of the chapel, on the original maps two or three north walls of the biggest rooms, on the other Atlas maps two (switch <em>Haunted Mirrors On Atlas Maps</em>, default On).</li><li>Ghosts, players in vents, an invisible Ninja and the phantoms of the Phantom Parade have no reflection.</li></ul>",
            de: "<p>An den Wänden hängen ein paar Spiegel (standardmäßig aus). Wer vor einem steht, erscheint darin in seiner echten Farbe aus dem Standard-Outfit, auch gemorpht, getarnt, im Masquerade-Kostüm oder als Xenomorph. Alle, die den Spiegel sehen, sehen die Spiegelung. Nach einer Spiegelung beschlägt das Glas für <em>Mirrors Fog After A Reflection</em> (Standard 10 s), ein Spiegel ist also ein kurzer Blick und kein Dauer-Scanner.</p><ul><li>Die Orte sind auf jedem Client gleich: auf Hollowmere Manor über dem Schminktisch, auf Ravenhollow Cemetery an der Nordwand der Kapelle, auf den Originalkarten zwei oder drei Nordwände der größten Räume, auf den übrigen Atlas-Karten zwei (Schalter <em>Haunted Mirrors On Atlas Maps</em>, Standard On).</li><li>Geister, Spieler in Vents, ein unsichtbarer Ninja und die Phantome der Phantom Parade haben keine Spiegelung.</li></ul>"
          }
        },
        {
          id: "lobby-games",
          title: { en: "Lobby games: Pumpkin Carving and Boo!", de: "Lobby-Spiele: Pumpkin Carving und Boo!" },
          summary: {
            en: "Two things to do while the lobby fills up. Both are host switches and need the lobby menu of Forgotten Fixes.",
            de: "Zwei Beschäftigungen, während sich die Lobby füllt. Beides sind Host-Schalter und brauchen das Lobby-Menü von Forgotten Fixes."
          },
          body: {
            en: "<p><strong>Pumpkin Carving</strong> (off by default). Everybody carves a face on a 24 x 24 grid in 60 seconds. The faces glow on lanterns in the lobby with the name of the carver. The host can start a 30-second vote (one vote per player, not for yourself); the winning pumpkin stands at the spawn point of the map in the next round.</p><p><strong>Boo!</strong> A lobby tag, started only by the host's button press. A random player with the mod becomes the first ghost (Angel Ghost costume) and turns others into ghosts with the Use button, which says <strong>BOO!</strong>. The round lasts 60 to 120 seconds (default 90). When one player is left, or the time is up, the players still standing wear a small crown until the game starts. The host can stop it at any time.</p>",
            de: "<p><strong>Pumpkin Carving</strong> (standardmäßig aus). Alle schnitzen in 60 Sekunden ein Gesicht auf ein 24-x-24-Raster. Die Gesichter leuchten auf Laternen in der Lobby, mit dem Namen des Schnitzers. Der Host kann eine 30-Sekunden-Abstimmung starten (eine Stimme pro Spieler, nicht für dich selbst); der Gewinnerkürbis steht in der nächsten Runde am Spawnpunkt der Karte.</p><p><strong>Boo!</strong> Ein Fangspiel in der Lobby, nur auf Knopfdruck des Hosts gestartet. Ein zufälliger Spieler mit der Mod wird der erste Geist (Kostüm Angel Ghost) und macht andere mit dem Use-Knopf zu Geistern, der <strong>BOO!</strong> heißt. Die Runde dauert 60 bis 120 Sekunden (Standard 90). Bleibt ein Spieler übrig oder ist die Zeit um, tragen die noch Stehenden eine kleine Krone bis zum Spielstart. Der Host kann jederzeit abbrechen.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- look and sound */
    {
      id: "look",
      title: { en: "Halloween look and sound", de: "Halloween-Optik und -Klang" },
      intro: {
        en: "Cosmetic extras. Every client draws them itself; the host's switch decides for everybody, and players without the mod simply do not see them.",
        de: "Kosmetische Extras. Jeder Client zeichnet sie selbst; der Schalter des Hosts gilt für alle, und Spieler ohne die Mod sehen sie schlicht nicht."
      },
      entries: [
        {
          id: "look-meeting",
          title: { en: "Meeting room and end screen", de: "Meetingraum und Endbildschirm" },
          summary: {
            en: "Cobwebs, candles and a bat in meetings, ghost vote tokens, Halloween exile lines and a themed end screen.",
            de: "Spinnweben, Kerzen und eine Fledermaus im Meeting, Geister als Stimmzeichen, Halloween-Rauswurfzeilen und ein thematischer Endbildschirm."
          },
          body: {
            en: "<p>Switch: <em>Halloween Look (Meeting, End Screen)</em> (ID 2100, default On).</p><ul><li><strong>Meeting.</strong> Cobwebs in the two top corners, a group of flickering candles at the bottom of the tablet and a bat next to the Skip button. The vote tokens become little ghosts in the voter's colour (anonymous votes stay grey). The decoration follows the meeting tablet and moves aside for TOR's Mayor and Swapper button.</li><li><strong>Exile lines.</strong> On the original maps (Skeld, Mira, Polus, Airship, Fungle) the typewriter line of a real ejection gets a Halloween lead. With Confirm Ejects on, the line the game and TOR built stays behind the lead; with Confirm Ejects off the neutral lead replaces the vanilla text, so it never says more than the game would. Skips and ties stay as they are.</li><li><strong>End screen.</strong> A backdrop by result: moon night for an Impostor win, the first morning light for a crew win, the cemetery gate for a neutral win. Leaves and candies fall in front of it. TOR's texts stay as they are.</li></ul>",
            de: "<p>Schalter: <em>Halloween Look (Meeting, End Screen)</em> (ID 2100, Standard On).</p><ul><li><strong>Meeting.</strong> Spinnweben in den beiden oberen Ecken, eine Gruppe flackernder Kerzen unten am Tablet und eine Fledermaus neben dem Skip-Knopf. Die Stimmzeichen werden zu kleinen Geistern in der Farbe des Wählers (anonyme Stimmen bleiben grau). Die Dekoration läuft mit dem Meeting-Tablet mit und weicht dem Mayor- und Swapper-Knopf von TOR aus.</li><li><strong>Rauswurfzeilen.</strong> Auf den Originalkarten (Skeld, Mira, Polus, Airship, Fungle) bekommt die Schreibmaschinenzeile eines echten Rauswurfs einen Halloween-Auftakt. Bei eingeschaltetem Confirm Ejects bleibt die Zeile, die das Spiel und TOR gebaut haben, hinter dem Auftakt stehen; bei ausgeschaltetem Confirm Ejects ersetzt der neutrale Auftakt den Vanilla-Text, sagt also nie mehr, als das Spiel sagen würde. Skips und Gleichstände bleiben, wie sie sind.</li><li><strong>Endbildschirm.</strong> Ein Hintergrund je nach Ergebnis: Mondnacht bei einem Impostor-Sieg, das erste Morgenlicht bei einem Crew-Sieg, das Friedhofstor bei einem neutralen Sieg. Davor fallen Blätter und Süßigkeiten. TORs Texte bleiben, wie sie sind.</li></ul>"
          }
        },
        {
          id: "look-candy-bowl",
          title: { en: "The Candy Bowl ejection", de: "Der Rauswurf in die Süßigkeitenschüssel" },
          summary: {
            en: "A Halloween ejection scene for the original maps: the ejected player drops into a giant bowl of candy and a purple shaggy monster eats them.",
            de: "Eine Halloween-Rauswurfszene für die Originalkarten: Der Rausgeworfene fällt in eine riesige Süßigkeitenschüssel, und ein lila Zottelmonster frisst ihn."
          },
          body: {
            en: "<p>With the Halloween Look (ID 2100) on, a real ejection on Skeld, Mira, Polus, Airship and Fungle no longer plays the game's space animation. The ejected player drops into a giant bowl of Halloween candy, sinks in and bobs back up. A purple shaggy monster rises behind the table, rolls its eyes, grabs the player with its paw, lifts them into its mouth, chews three times (crumbs fly), swallows with sleepy eyes and burps a green cloud; only the candy wrapper sails down onto the table. It takes about seven and a half seconds, with cinema bars and four sounds of its own (rustling wrappers, munching, gulping, the burp).</p><ul><li>The typewriter line gets matching leads such as <em>... lands in the candy bowl.</em> or <em>... gets gobbled up whole.</em> With Confirm Ejects on, TOR's role line stays behind the lead.</li><li>Skips and ties keep the Void scene of Unknown's Collection. The Atlas maps, Hollowmere Manor and Ravenhollow Cemetery keep their own scenes; Submerged is left alone.</li><li>Everything is local. A player without the mod sees the normal space animation, and until the package <code>candy_eject.hwp</code> (about 1.5 MB) has arrived, the game's own animation stays.</li></ul>",
            de: "<p>Bei eingeschalteter Halloween-Optik (ID 2100) spielt ein echter Rauswurf auf Skeld, Mira, Polus, Airship und Fungle nicht mehr die Weltraum-Animation des Spiels. Der Rausgeworfene fällt in eine riesige Schüssel Halloween-Süßigkeiten, versinkt und taucht wieder auf. Hinter dem Tisch erhebt sich ein lila Zottelmonster, rollt mit den Augen, packt den Spieler mit der Pfote, hebt ihn in den Mund, kaut dreimal (Krümel fliegen), schluckt mit schläfrigen Augen und rülpst eine grüne Wolke; nur das Bonbonpapier segelt auf den Tisch. Das dauert etwa siebeneinhalb Sekunden, mit Kinobalken und vier eigenen Geräuschen (raschelndes Papier, Mampfen, Schlucken, Rülpsen).</p><ul><li>Die Schreibmaschinenzeile bekommt passende Auftakte wie <em>... lands in the candy bowl.</em> oder <em>... gets gobbled up whole.</em> Bei eingeschaltetem Confirm Ejects bleibt TORs Rollenzeile hinter dem Auftakt.</li><li>Skips und Gleichstände behalten die Void-Szene von Unknown's Collection. Die Atlas-Karten, Hollowmere Manor und Ravenhollow Cemetery behalten ihre eigenen Szenen; Submerged bleibt unberührt.</li><li>Alles ist lokal. Ein Spieler ohne die Mod sieht die normale Weltraum-Animation, und bis das Paket <code>candy_eject.hwp</code> (rund 1,5 MB) angekommen ist, bleibt die Animation des Spiels.</li></ul>"
          }
        },
        {
          id: "look-ghosts",
          title: { en: "Costume ghosts", de: "Kostüm-Geister" },
          summary: {
            en: "Whoever dies in a Halloween costume haunts on with the costume's prop. Only the dead see it.",
            de: "Wer in einem Halloween-Kostüm stirbt, spukt mit dem Requisit des Kostüms weiter. Nur die Toten sehen es."
          },
          body: {
            en: "<p>Switch: <em>Costume Ghosts</em> (ID 2101, default On). The prop is drawn on the standard ghost: Pumpkin Head a glowing lantern head, Reaper hood and scythe, Vampire bat wings, Medusa the snakes, Spider the eight legs, Freddy hat and glove, Jason the mask, Ghostface hood and mask, Xenomorph the dome. The costume is taken from the outfit worn at the moment of death, so a camouflaged or morphed death shows what the others saw. Costumes without a prop picture keep the plain ghost.</p>",
            de: "<p>Schalter: <em>Costume Ghosts</em> (ID 2101, Standard On). Das Requisit wird auf den normalen Geist gezeichnet: bei Pumpkin Head ein leuchtender Laternenkopf, beim Reaper Kapuze und Sense, beim Vampire Fledermausflügel, bei Medusa die Schlangen, bei Spider die acht Beine, bei Freddy Hut und Handschuh, bei Jason die Maske, bei Ghostface Kapuze und Maske, beim Xenomorph die Kuppel. Das Kostüm kommt aus dem Outfit im Moment des Todes, ein getarnter oder gemorphter Tod zeigt also, was die anderen gesehen haben. Kostüme ohne Requisitenbild behalten den normalen Geist.</p>"
          }
        },
        {
          id: "look-tasks",
          title: { en: "Task skins and Haunted Tasks", de: "Aufgaben-Skins und Haunted Tasks" },
          summary: {
            en: "Five vanilla tasks in Halloween dress, and tasks that now and then fight back.",
            de: "Fünf Vanilla-Aufgaben im Halloween-Kleid und Aufgaben, die sich ab und zu wehren."
          },
          body: {
            en: "<p><strong>Task skins</strong> (<em>Halloween Tasks</em>, ID 2140, default On). The mechanics stay exactly the same, only the pictures change: Fuel Engines becomes a witch's cauldron with a green brew, Clear Asteroids shoots bats, Empty Garbage sorts candy wrappers, Prime Shields lights pumpkin facets, and the sliders of Divert Power become lanterns.</p><p><strong>Haunted Tasks</strong> (<em>Haunted Tasks</em>, ID 2141: Off, 10%, 20% or 30%, default Off). That share of opened tasks is haunted. In Fix Wiring the first wire you connect jumps out again a moment later; any other normal task slams shut after a few seconds (finished steps stay done, so it only costs time). Sabotage fixes, the emergency button, cameras and admin are never haunted. Every client rolls for its own tasks, nothing is sent.</p>",
            de: "<p><strong>Aufgaben-Skins</strong> (<em>Halloween Tasks</em>, ID 2140, Standard On). Die Mechanik bleibt exakt gleich, nur die Bilder ändern sich: Fuel Engines wird zum Hexenkessel mit grünem Gebräu, bei Clear Asteroids werden Fledermäuse abgeschossen, Empty Garbage sortiert Bonbonpapier, Prime Shields leuchtet in Kürbisfacetten, und die Schieber von Divert Power werden zu Laternen.</p><p><strong>Haunted Tasks</strong> (<em>Haunted Tasks</em>, ID 2141: Off, 10 %, 20 % oder 30 %, Standard Off). Dieser Anteil der geöffneten Aufgaben spukt. Bei Fix Wiring springt das erste richtig verbundene Kabel einen Moment später wieder heraus; jede andere normale Aufgabe schlägt nach ein paar Sekunden zu (erledigte Schritte bleiben erledigt, es kostet also nur Zeit). Sabotage-Reparaturen, der Notfallknopf, Kameras und Admin spuken nie. Jeder Client würfelt für seine eigenen Aufgaben, es wird nichts gesendet.</p>"
          }
        },
        {
          id: "look-menus",
          title: { en: "Menus in the game's look (1.1.4)", de: "Menüs im Look des Spiels (1.1.4)" },
          summary: {
            en: "Trick or Treat, Omens and Pumpkin Carving use the game's own settings window, and an open menu blocks what is behind it.",
            de: "Trick or Treat, Omens und Pumpkin Carving nutzen das Einstellungsfenster des Spiels, und ein offenes Menü sperrt, was dahinter liegt."
          },
          body: {
            en: "<p>The menus of Trick or Treat, Omens and Pumpkin Carving now look like the game's own settings: the settings window, the title in the game's font, flat buttons, grey section bars, black value boxes and the white X; \"on\" is the game's teal plate. The effect colours stay (green helps, red hinders, purple is odd). While any mod's menu is open, the game's buttons, hotkeys and ability buttons do nothing. Trick or Treat with more than 32 effects sends its effect list in full, and its per-frame checks no longer create garbage every frame.</p>",
            de: "<p>Die Menüs von Trick or Treat, Omens und Pumpkin Carving sehen jetzt aus wie die Einstellungen des Spiels: das Einstellungsfenster, der Titel in der Schrift des Spiels, flache Knöpfe, graue Abschnittsbalken, schwarze Wertfelder und das weiße X; \"an\" ist die türkise Platte des Spiels. Die Effektfarben bleiben (Grün hilft, Rot behindert, Lila ist seltsam). Solange irgendein Mod-Menü offen ist, tun die Knöpfe, Tasten und Fähigkeitsknöpfe des Spiels nichts. Trick or Treat mit mehr als 32 Effekten sendet seine Effektliste vollständig, und seine Prüfungen pro Frame erzeugen keinen Speichermüll mehr.</p>"
          }
        },
        {
          id: "look-sound",
          title: { en: "Spooky classics, Guesser spell and titles", de: "Gruselklassiker, Guesser-Zauber und Titel" },
          summary: {
            en: "Four horror classics for the music manager, a spell sound at every Guesser shot and five titles of the evening.",
            de: "Vier Gruselklassiker für den Musik-Manager, ein Zauber-Klang bei jedem Guesser-Schuss und fünf Titel des Abends."
          },
          body: {
            en: "<p><strong>Spooky classics.</strong> Four public-domain compositions as extra choices in the music manager of Forgotten Fixes: Danse Macabre (Saint-Saens), Night on Bald Mountain (Mussorgsky), Toccata in D Minor (Bach) and In the Hall of the Mountain King (Grieg). Only the compositions are public domain, so every piece is rendered from the notes by an own synthesizer. In the Hall of the Mountain King plays faster the less time a critical sabotage has left. Which tab plays which piece stays every player's own choice, nothing is switched on by itself.</p><p><strong>Guesser spell.</strong> At every Guesser shot in a meeting, hit or miss, an \"Avada Kedavra\" clip plays, the same for both outcomes so it gives nothing away. The clip contains a swear word. Switch: <em>Guesser Spell Sound</em> (ID 2102, default On) for the host, and the local config entry <code>[Sounds] GuesserSpellSound</code> for every player.</p><p><strong>Titles of the evening.</strong> Five titles in the session statistics of Forgotten Fixes: <em>Sole Survivor</em> (most often the last crewmate alive when a round ends), <em>Candy Glutton</em> (most candies eaten), <em>Midnight Snack</em> (most often caught by the Midnight Bonbon), <em>Most Haunted</em> (most often the first to die in a round) and <em>Mirror Gazer</em> (most often seen in a Haunted Mirror). Switch: <em>Halloween Titles Of The Evening</em> (ID 2120, default On); off means nothing is counted.</p>",
            de: "<p><strong>Gruselklassiker.</strong> Vier gemeinfreie Kompositionen als zusätzliche Auswahl im Musik-Manager von Forgotten Fixes: Danse Macabre (Saint-Saëns), Night on Bald Mountain (Mussorgsky), Toccata in D Minor (Bach) und In the Hall of the Mountain King (Grieg). Gemeinfrei sind nur die Kompositionen, deshalb wird jedes Stück von einem eigenen Synthesizer aus den Noten gerendert. In the Hall of the Mountain King spielt schneller, je weniger Zeit eine kritische Sabotage noch hat. Welcher Reiter welches Stück spielt, bleibt die Wahl jedes Spielers, nichts schaltet sich von selbst ein.</p><p><strong>Guesser-Zauber.</strong> Bei jedem Guesser-Schuss im Meeting, Treffer oder Fehlschuss, spielt ein \"Avada Kedavra\"-Clip, bei beiden Ausgängen derselbe, damit er nichts verrät. Der Clip enthält ein Schimpfwort. Schalter: <em>Guesser Spell Sound</em> (ID 2102, Standard On) für den Host und der lokale Config-Eintrag <code>[Sounds] GuesserSpellSound</code> für jeden Spieler.</p><p><strong>Titel des Abends.</strong> Fünf Titel in der Session-Statistik von Forgotten Fixes: <em>Sole Survivor</em> (am häufigsten der letzte lebende Crewmate bei Rundenende), <em>Candy Glutton</em> (die meisten Süßigkeiten gegessen), <em>Midnight Snack</em> (am häufigsten vom Midnight Bonbon erwischt), <em>Most Haunted</em> (am häufigsten als Erster einer Runde gestorben) und <em>Mirror Gazer</em> (am häufigsten in einem Spukspiegel gesehen). Schalter: <em>Halloween Titles Of The Evening</em> (ID 2120, Standard On); aus heißt, nichts wird gezählt.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- hollowmere manor */
    {
      id: "hollowmere",
      title: { en: "Hollowmere Manor", de: "Hollowmere Manor" },
      intro: {
        en: "A haunted villa on a horror film set, a map for Unknown's Atlas. You pick it in the Freeplay menu and in the lobby map picker next to the Atlas maps. All players need the same version of the map, otherwise the host cannot start the round. Since 1.1.4 the manor has an upper floor.",
        de: "Eine Spukvilla auf einem Horrorfilm-Set, eine Karte für Unknown's Atlas. Du wählst sie im Freeplay-Menü und in der Kartenauswahl der Lobby neben den Atlas-Karten. Alle Spieler brauchen dieselbe Version der Karte, sonst kann der Host die Runde nicht starten. Seit 1.1.4 hat das Anwesen ein Obergeschoss."
      },
      entries: [
        {
          id: "hollowmere-map",
          title: { en: "The house and its two sizes", de: "Das Haus und seine zwei Größen" },
          summary: {
            en: "Small is the house alone, Large adds garden, crew camp, greenhouse, graveyard and crypt. Wooden doors, film cameras, house-prop consoles.",
            de: "Small ist nur das Haus, Large fügt Garten, Crew Camp, Gewächshaus, Friedhof und Gruft hinzu. Holztüren, Filmkameras, Konsolen als Hausrat."
          },
          body: {
            en: "<p>The option <em>Hollowmere Manor Size</em> (ID 1960: Small or Large) takes effect with the next round, because Atlas rebuilds the map before every round.</p>" + tbl(["Size", "Rooms"], [
              ["Small", "Kitchen, Laundry, Seance Parlour, Radio Room, Box Room, Observatory, Boiler Room, Long Library, Chapel, Entrance Hall, Director's Booth, Makeup, Portrait Gallery, Trophy Room, Fireplace Room, Study"],
              ["Large", "All of the above plus Terrace, Driveway, Crew Camp, Greenhouse, Fountain Court, Graveyard and Family Crypt"]
            ]) + "<ul><li>The Long Library is L-shaped, the Entrance Hall T-shaped, and a small door connects the library and the chapel.</li><li>Wooden doors inside, heavy front and back doors, iron gates outside, all swinging open and shut. Film-crew cameras show a red tally light while someone watches.</li><li>Every console is a house prop (flight case, dimmer rack, porcelain fuse board, damper wheel, puzzle box, brass plates, barber chair with ring light, a 1930s radio and more). Indoor vents are cast-iron floor grates with a flap animation.</li><li>Furniture and props for house, garden and crypt, plus traces on the floors (drag marks, soot, a chalk circle, blood, shards, roots, scratches, cables, papers). Furniture, boards and a KEEP OUT sign block the grand staircase.</li><li>A new admin table (1.1.0), and smaller blocking areas at the camper van and the camera crane: only the body of the van and the base of the crane block you.</li><li>Its own opening film (see below) and its own exile scenes.</li></ul>",
            de: "<p>Die Option <em>Hollowmere Manor Size</em> (ID 1960: Small oder Large) gilt ab der nächsten Runde, weil Atlas die Karte vor jeder Runde neu baut.</p>" + tbl(["Größe", "Räume"], [
              ["Small", "Kitchen, Laundry, Seance Parlour, Radio Room, Box Room, Observatory, Boiler Room, Long Library, Chapel, Entrance Hall, Director's Booth, Makeup, Portrait Gallery, Trophy Room, Fireplace Room, Study"],
              ["Large", "Alles oben plus Terrace, Driveway, Crew Camp, Greenhouse, Fountain Court, Graveyard und Family Crypt"]
            ]) + "<ul><li>Die Long Library ist L-förmig, die Entrance Hall T-förmig, und eine kleine Tür verbindet Bibliothek und Kapelle.</li><li>Holztüren innen, schwere Vorder- und Hintertüren, Eisentore draußen, alle schwingen auf und zu. Kameras der Filmcrew zeigen ein rotes Tally-Licht, solange jemand zusieht.</li><li>Jede Konsole ist ein Hausrat-Stück (Flightcase, Dimmer-Rack, Porzellan-Sicherungstafel, Dämpferrad, Rätselbox, Messingtafeln, Friseurstuhl mit Ringlicht, ein Radio aus den 1930ern und mehr). Vents im Haus sind gusseiserne Bodengitter mit Klappenanimation.</li><li>Möbel und Requisiten für Haus, Garten und Gruft, dazu Spuren auf den Böden (Schleifspuren, Ruß, ein Kreidekreis, Blut, Scherben, Wurzeln, Kratzer, Kabel, Papiere). Möbel, Bretter und ein KEEP-OUT-Schild versperren die große Treppe.</li><li>Ein neuer Admin-Tisch (1.1.0) und kleinere Sperrflächen am Campingbus und am Kamerakran: Nur der Bus selbst und der Fuß des Krans versperren dir den Weg.</li><li>Ein eigener Eröffnungsfilm (siehe unten) und eigene Rauswurf-Szenen.</li></ul>"
          }
        },
        {
          id: "hollowmere-upper",
          title: { en: "The upper floor (1.1.4)", de: "Das Obergeschoss (1.1.4)" },
          badges: [{ en: "New in 1.1.4", de: "Neu in 1.1.4" }],
          summary: {
            en: "Walk up the grand staircase or the servants' stairs: landing, master bedroom, field hospital, attic, darkroom, bathroom and sewing room, each with its own minigame.",
            de: "Die große Treppe oder die Dienstbotentreppe hinauf: Flur, Schlafzimmer, Lazarett, Dachboden, Dunkelkammer, Bad und Nähzimmer, jedes mit eigenem Minispiel."
          },
          body: {
            en: "<p>The boards in front of the grand staircase are gone. Walk up the stairs and you are upstairs: no button, no fade. <em>Hollowmere Upper Floor</em> (ID 1939, default On) switches it on for both sizes; turned off, the manor stays exactly as before and none of the upstairs tasks are handed out.</p><ul><li><strong>Rooms:</strong> Upper Landing, Master Bedroom, the field hospital (where the nursery used to be), Attic, Darkroom, Bathroom, Sewing Room and a long corridor.</li><li><strong>Two staircases:</strong> the grand staircase in the Entrance Hall and the servants' staircase in the Kitchen, so the upper floor is never a dead end. The stairs work across the whole width of the stairwell, up and down; you can no longer walk on the banisters.</li><li>New vents upstairs (Master Bedroom; on Small also the Attic), one security camera watches the Upper Landing, the candles upstairs can be lit and blown out, and the Attic and the Darkroom are dark rooms. The minimap shows both floors.</li><li>Collision upstairs follows the pictures: beds, wardrobes, mannequins, candelabras and the bathroom have no invisible walls or gaps to hide in, and the fallen chair and the open suitcase in the Attic are solid.</li></ul><p><strong>The field hospital.</strong> The nursery has become a wartime field hospital: two rows of five beds, each with a crewmate in an old gas mask, sitting, half raised or lying down. A <strong>tape recorder</strong> can be played from its console, and the whole house hears it: \"Are you my mummy?\" (in German \"Bist du meine Mami?\", following your game language). It has a 30-second cooldown and plays only once between two meetings. The family portrait, the group photo and the painting of the lady of the house now show gas masks, and the ward has a painting of its own.</p>" + tbl(["Task (room)", "What you do"], [
              ["Sort the Family Records (Attic)", "File the old family photos into the drawer of their decade."],
              ["Develop the Set Photos (Darkroom)", "Developer, stop bath, fixer, then hang them up; the next free peg blinks. Look closely at what shows up."],
              ["Dress the Mannequin (Sewing Room)", "Dress the form exactly as the pattern card says."],
              ["Rewind the Ghost Tapes (Master Bedroom)", "Crank the tape back, then mark the ghost every time it shows up on screen."],
              ["Put Away the Toys (field hospital)", "Tidy up. The doll does not want to stay in the chest."],
              ["Drain the Bloody Bath (Bathroom)", "Pull the plug and scrub the tub clean."]
            ]) + "<p>The six minigames have their own art and work with mouse, touch and controller, like the vanilla tasks. Underneath they are Airship tasks, so task bar and task win behave as usual.</p><p><strong>Downstairs</strong> the three Doctor portraits hang in the right order in the Fireplace Room, flush against the wall (the passage to the Trophy Room is walled up for them, so on Large the Trophy Room is reached through the Gallery), a table with two armchairs stands in front of the fireplace, and the cat portrait moved to the Study.</p>",
            de: "<p>Die Bretter vor der großen Treppe sind weg. Geh die Treppe hinauf, und du bist oben: kein Knopf, keine Blende. <em>Hollowmere Upper Floor</em> (ID 1939, Standard On) schaltet es für beide Größen ein; ausgeschaltet bleibt das Anwesen genau wie zuvor, und keine der Aufgaben von oben wird verteilt.</p><ul><li><strong>Räume:</strong> Upper Landing, Master Bedroom, das Lazarett (wo früher die Kinderstube war), Attic, Darkroom, Bathroom, Sewing Room und ein langer Flur.</li><li><strong>Zwei Treppen:</strong> die große Treppe in der Entrance Hall und die Dienstbotentreppe in der Küche, das Obergeschoss ist also nie eine Sackgasse. Die Treppen gehen über die ganze Breite des Treppenhauses, hinauf und hinunter; auf den Geländern laufen geht nicht mehr.</li><li>Neue Vents oben (Master Bedroom; auf Small auch der Attic), eine Überwachungskamera blickt auf das Upper Landing, die Kerzen oben lassen sich anzünden und ausblasen, und Attic und Darkroom sind dunkle Räume. Die Minikarte zeigt beide Etagen.</li><li>Die Kollision oben folgt den Bildern: Betten, Schränke, Schneiderpuppen, Kandelaber und das Bad haben keine unsichtbaren Wände oder Lücken zum Verstecken, und der umgekippte Stuhl und der offene Koffer auf dem Dachboden sind fest.</li></ul><p><strong>Das Lazarett.</strong> Die Kinderstube ist ein Feldlazarett aus Kriegszeiten geworden: zwei Reihen mit je fünf Betten, in jedem ein Crewmate mit alter Gasmaske, sitzend, halb aufgerichtet oder liegend. Ein <strong>Tonband</strong> lässt sich an seiner Konsole abspielen, und das ganze Haus hört es: \"Bist du meine Mami?\" (auf Englisch \"Are you my mummy?\", je nach Spielsprache). Es hat 30 Sekunden Abklingzeit und läuft nur einmal zwischen zwei Meetings. Familienporträt, Gruppenfoto und das Gemälde der Hausherrin zeigen jetzt Gasmasken, und im Lazarett hängt ein eigenes Bild.</p>" + tbl(["Aufgabe (Raum)", "Was du tust"], [
              ["Sort the Family Records (Attic)", "Die alten Familienfotos in die Schublade ihres Jahrzehnts sortieren."],
              ["Develop the Set Photos (Darkroom)", "Entwickler, Stoppbad, Fixierer, dann aufhängen; der nächste freie Haken blinkt. Schau genau hin, was zum Vorschein kommt."],
              ["Dress the Mannequin (Sewing Room)", "Die Schneiderpuppe genau so anziehen, wie es die Musterkarte sagt."],
              ["Rewind the Ghost Tapes (Master Bedroom)", "Das Band zurückkurbeln, dann den Geist jedes Mal markieren, wenn er im Bild auftaucht."],
              ["Put Away the Toys (Lazarett)", "Aufräumen. Die Puppe will nicht in der Kiste bleiben."],
              ["Drain the Bloody Bath (Bathroom)", "Den Stöpsel ziehen und die Wanne sauber schrubben."]
            ]) + "<p>Die sechs Minispiele haben eigene Grafik und gehen mit Maus, Touch und Controller, wie die Vanilla-Aufgaben. Darunter stecken Airship-Aufgaben, Taskleiste und Aufgabensieg verhalten sich also wie gewohnt.</p><p><strong>Unten</strong> hängen die drei Doctor-Porträts in der richtigen Reihenfolge im Fireplace Room, flach an der Wand (der Durchgang zum Trophy Room ist dafür zugemauert, auf Large erreicht man den Trophy Room also über die Galerie), vor dem Kamin steht ein Tisch mit zwei Sesseln, und das Katzenporträt ist ins Arbeitszimmer (Study) umgezogen.</p>"
          }
        },
        {
          id: "hollowmere-collision-114",
          title: { en: "Collision pass (1.1.4)", de: "Kollisionsdurchgang (1.1.4)" },
          summary: {
            en: "No blocked starting spots, a working crypt tunnel exit, wider doors and stairs that work at the edges; one vent on Ravenhollow moved out of the wall.",
            de: "Keine blockierten Startplätze, ein funktionierender Ausgang des Gruft-Tunnels, breitere Türen und Treppen, die auch am Rand gehen; ein Vent auf Ravenhollow aus der Wand gerückt."
          },
          body: {
            en: "<p>After a map audit, Hollowmere Manor (all sizes and texture variants) was gone through again:</p><ul><li>Spawn radius 1.40 m without blocked starting spots (before, up to 31 of 360 directions were blocked).</li><li>The crypt tunnel puts you exactly on its exit point instead of inside the hatch.</li><li>The Weeping Angels no longer jump into the two blocked cells in the Observatory.</li><li>The main staircase works in the middle and at both edges, up and down.</li><li>Terrace door and the director's passage are 0.25 m wider on each side, the furniture there moved; the catering console has a free spot to use it from.</li><li>The shower in the Bathroom moved a bit so you can reach the tub.</li></ul><p><strong>Ravenhollow Cemetery:</strong> vent 13 moved out of the wall, spawn radius 1.55 m.</p>",
            de: "<p>Nach einer Kartenprüfung wurde Hollowmere Manor (alle Größen und Texturvarianten) noch einmal durchgegangen:</p><ul><li>Spawn-Radius 1,40 m ohne blockierte Startplätze (vorher waren bis zu 31 von 360 Richtungen blockiert).</li><li>Der Gruft-Tunnel setzt dich genau auf seinen Ausgangspunkt statt in die Luke.</li><li>Die Weeping Angels springen nicht mehr in die zwei blockierten Felder im Observatorium.</li><li>Die Haupttreppe geht in der Mitte und an beiden Rändern, hinauf und hinunter.</li><li>Terrassentür und der Durchgang des Regisseurs sind je Seite 0,25 m breiter, die Möbel dort verschoben; die Catering-Konsole hat einen freien Platz zum Benutzen.</li><li>Die Dusche im Bad ist ein Stück gerückt, damit man an die Wanne kommt.</li></ul><p><strong>Ravenhollow Cemetery:</strong> Vent 13 aus der Wand gerückt, Spawn-Radius 1,55 m.</p>"
          }
        },
        {
          id: "hollowmere-tasks",
          title: { en: "Tasks and sabotages", de: "Aufgaben und Sabotagen" },
          summary: {
            en: "Every task has its own minigame in the house style. Large adds five tasks.",
            de: "Jede Aufgabe hat ein eigenes Minispiel im Hausstil. Large bringt fünf Aufgaben dazu."
          },
          body: {
            en: "<p><strong>Both sizes:</strong> Rewire the Set Lights, Sign the Call Sheet, Balance the Dimmer Board, Chart the Stars, Sweep the Chimney, Route Generator Power, Light the Ward Candles, Focus the Telescope, Open the Puzzle Box, Back Up the Dailies, Tune the Generator, Shoo the Bats, Take Out the Trash, Refuel the Generators, Mix the Fake Blood, Makeup Check, Set the Seance Table, Make Burger, Unlock the Safe and Release the Boiler Pressure (one pass since 1.1.5, it was three).</p><p><strong>Large only:</strong> Water the Plants, Roast Marshmallows, Tune the Generator (a second one, at the generator of the Crew Camp), Grab Lunch and <strong>Feed the Plant</strong> (1.1.0): hold a piece of meat to each of the four mouths of the giant plant in the greenhouse (needs Unknown's Atlas 1.1.2).</p><ul><li><strong>Set the Seance Table</strong> is a spirit board: it spells a word and you trace it with the planchette.</li><li><strong>Make Burger</strong> is the Airship task and waits at the kitchen stove; Unlock the Safe is the Airship safe.</li></ul><p><strong>Sabotages</strong> carry the map's names: The Ritual Escalates (Reactor), Smoke in the Chimney (Oxygen, both O2 consoles are kept, on Large one of them outside on the terrace), Set Lights Down (Lights) and Radio Silence (Comms). On Large the Angel Breakout comes on top, see below.</p><p><strong>Tasks spread out (1.1.6).</strong> Consoles moved from overfull rooms into rooms that had little to do: 9 stations in the large manor, 7 in the small one. The task list names the room a station really stands in. All 23 own minigames carry the Hollowmere title plaque with a progress bar and a green stamp. Ravenhollow got the same pass and a plaque made of gravestone.</p>",
            de: "<p><strong>Beide Größen:</strong> Rewire the Set Lights, Sign the Call Sheet, Balance the Dimmer Board, Chart the Stars, Sweep the Chimney, Route Generator Power, Light the Ward Candles, Focus the Telescope, Open the Puzzle Box, Back Up the Dailies, Tune the Generator, Shoo the Bats, Take Out the Trash, Refuel the Generators, Mix the Fake Blood, Makeup Check, Set the Seance Table, Make Burger, Unlock the Safe und Release the Boiler Pressure (seit 1.1.5 ein Durchgang statt drei).</p><p><strong>Nur Large:</strong> Water the Plants, Roast Marshmallows, Tune the Generator (eine zweite, am Generator des Crew Camps), Grab Lunch und <strong>Feed the Plant</strong> (1.1.0): Halte ein Stück Fleisch an jedes der vier Mäuler der Riesenpflanze im Gewächshaus (braucht Unknown's Atlas 1.1.2).</p><ul><li><strong>Set the Seance Table</strong> ist ein Geisterbrett: Es buchstabiert ein Wort, und du fährst es mit dem Planchette nach.</li><li><strong>Make Burger</strong> ist die Airship-Aufgabe und wartet am Küchenherd; Unlock the Safe ist der Airship-Tresor.</li></ul><p><strong>Sabotagen</strong> tragen die Namen der Karte: The Ritual Escalates (Reactor), Smoke in the Chimney (Oxygen, beide O2-Konsolen bleiben, auf Large eine davon draußen auf der Terrasse), Set Lights Down (Lights) und Radio Silence (Comms). Auf Large kommt der Angel Breakout obendrauf, siehe unten.</p><p><strong>Aufgaben verteilt (1.1.6).</strong> Konsolen sind aus überfüllten Räumen in Räume mit wenig Aufgaben umgezogen: 9 Stationen in der großen Villa, 7 in der kleinen. Die Aufgabenliste nennt den Raum, in dem eine Station wirklich steht. Alle 23 eigenen Minispiele tragen das Hollowmere-Titelschild mit Fortschrittsleiste und grünem Stempel. Ravenhollow hat denselben Durchgang und ein Schild aus Grabstein bekommen.</p>"
          }
        },
        {
          id: "hollowmere-passages",
          title: { en: "Secret passages", de: "Geheimgänge" },
          summary: {
            en: "A tapestry, a revolving bookcase, a dumbwaiter and, on Large, a crypt tunnel. Use button ENTER, a short fade to black.",
            de: "Ein Wandteppich, ein Drehregal, ein Speiseaufzug und auf Large ein Gruft-Tunnel. Use-Knopf ENTER, kurzes Abblenden."
          },
          body: {
            en: "<ul><li>The tapestry in the Seance Parlour leads into the Entrance Hall.</li><li>The revolving bookcase connects the Long Library and the hall, both ways.</li><li>The dumbwaiter in the kitchen comes out in the Radio Room.</li><li>On Large the tunnel in the crypt leads to a floor slab in the chapel.</li></ul><p>Every living player uses the Use button <strong>ENTER</strong>. The screen fades to black for 1.2 s, the furniture moves visibly for everyone and can be heard nearby. Switch: <em>Secret Passages</em> (ID 1962, default On), with <em>Secret Passage Cooldown</em> (ID 1963, default 10 s).</p>",
            de: "<ul><li>Der Wandteppich im Seance Parlour führt in die Entrance Hall.</li><li>Das Drehregal verbindet Long Library und Halle, in beide Richtungen.</li><li>Der Speiseaufzug in der Küche kommt im Radio Room heraus.</li><li>Auf Large führt der Tunnel in der Gruft zu einer Bodenplatte in der Kapelle.</li></ul><p>Jeder lebende Spieler nutzt den Use-Knopf <strong>ENTER</strong>. Der Bildschirm blendet 1,2 s lang ab, die Möbel bewegen sich für alle sichtbar und sind in der Nähe zu hören. Schalter: <em>Secret Passages</em> (ID 1962, Standard On), mit <em>Secret Passage Cooldown</em> (ID 1963, Standard 10 s).</p>"
          }
        },
        {
          id: "hollowmere-clock",
          title: { en: "Midnight clock, candles and darkness", de: "Mitternachtsuhr, Kerzen und Dunkelheit" },
          summary: {
            en: "The grandfather clock slams every open door shut and the portraits turn to the last body. Dark rooms halve your sight until you light a candle.",
            de: "Die Standuhr schlägt alle offenen Türen zu, und die Porträts drehen sich zur letzten Leiche. Dunkle Räume halbieren deine Sicht, bis du eine Kerze anzündest."
          },
          body: {
            en: "<p><strong>Midnight clock.</strong> The grandfather clock in the hall strikes at an interval (<em>Midnight Clock</em>, ID 1964, default 90 s; 60, 120, 180 s or Off). Five seconds of ticking and a swinging pendulum, then three chimes, 3 s of flickering light, and every open door slams shut for <em>Clock Shuts Doors For</em> (ID 1965, default 4 s). The host closes the doors directly, so the Impostors' door cooldown is not touched. The portraits in the gallery shake and turn their heads towards the last reported body (<em>Portraits Look At Last Body</em>, ID 1966, default On). The clock pauses during meetings, ejections, reactor and oxygen.</p><p><strong>Candles and darkness.</strong> Dark rooms reduce your vision to the factor of <em>Dark Room Vision</em> (ID 1967, default 50%). The candelabras start out cold: <strong>LIGHT</strong> burns one for <em>Candle Burn Time</em> (ID 1968, default 60 s) and restores normal vision within 3.5 m. During a lights sabotage the spotlights go dark, but crewmates near a burning candle keep their full vision. Impostors can blow candles out with <strong>BLOW OUT</strong> (cooldown <em>Impostor Blow-Out Cooldown</em>, ID 1969, default 30 s; the sender is checked on every client).</p>",
            de: "<p><strong>Mitternachtsuhr.</strong> Die Standuhr in der Halle schlägt in einem Intervall (<em>Midnight Clock</em>, ID 1964, Standard 90 s; 60, 120, 180 s oder Off). Fünf Sekunden Ticken und ein schwingendes Pendel, dann drei Glockenschläge, 3 s flackerndes Licht, und jede offene Tür schlägt für <em>Clock Shuts Doors For</em> (ID 1965, Standard 4 s) zu. Der Host schließt die Türen direkt, die Tür-Abklingzeit der Impostoren bleibt also unberührt. Die Porträts in der Galerie wackeln und drehen die Köpfe zur zuletzt gemeldeten Leiche (<em>Portraits Look At Last Body</em>, ID 1966, Standard On). Die Uhr pausiert bei Meetings, Rauswürfen, Reaktor und Sauerstoff.</p><p><strong>Kerzen und Dunkelheit.</strong> Dunkle Räume senken deine Sicht auf den Faktor von <em>Dark Room Vision</em> (ID 1967, Standard 50 %). Die Kandelaber sind zunächst kalt: <strong>LIGHT</strong> lässt einen für <em>Candle Burn Time</em> (ID 1968, Standard 60 s) brennen und stellt die normale Sicht im Umkreis von 3,5 m wieder her. Bei einer Licht-Sabotage gehen die Strahler aus, aber Crewmates nahe einer brennenden Kerze behalten ihre volle Sicht. Impostoren können Kerzen mit <strong>BLOW OUT</strong> ausblasen (Abklingzeit <em>Impostor Blow-Out Cooldown</em>, ID 1969, Standard 30 s; der Absender wird auf jedem Client geprüft).</p>"
          }
        },
        {
          id: "hollowmere-angels",
          title: { en: "Weeping Angels (Large)", de: "Weeping Angels (Large)" },
          summary: {
            en: "The fountain figure and the angels of the cemetery cover their eyes while anyone looks at them and strike when you look away.",
            de: "Die Brunnenfigur und die Engel des Friedhofs halten sich die Augen zu, solange jemand hinsieht, und schlagen zu, wenn du wegschaust."
          },
          body: {
            en: "<p>The figure in the Fountain Court and the angels on the cemetery of Large (four shapes: mourning angel, veiled angel, cherub, ruined angel) stand with their hands over their eyes. If <strong>any</strong> living player looks at an angel, it covers its eyes again for everyone and kills nobody. Sight uses normal crew vision and the standard 16:9 view for everyone, so Impostors and roles with more vision do not see further. A victim is \"sent back in time\": no shield stops it, and the victim sees the kill scene of that angel's shape.</p><p><em>Weeping Angels Behaviour</em> (ID 1955) picks how the angels become dangerous:</p><ul><li><strong>Gaze</strong> (default): every angel has its own aggression value with every living player. It rises while the angel is in your sight but you look away: hands over the eyes, then a stare at 2 s, the attack pose at 4 s, the kill at 5 s within 1.5 m. Looking at it sets the value back to 0; out of sight it slowly drops.</li><li><strong>Awaken</strong>: an angel that someone sees and nobody looks at wakes after 5 s, then climbs stage 1 to 3 in second steps and stays awake until the next meeting.</li><li><strong>Stages</strong>: the angel climbs one stage every 2 s while nobody looks at it, and falls back in the same rhythm when somebody does.</li></ul><p>In Awaken and Stages, stage 3 kills within 1 m whoever is not looking at the angel. <em>Weeping Angels Attack</em> (ID 1951, default On) switches the killing on; with it off only the poses change. The Round Replay of Forgotten Fixes shows a bar per player at every angel. The local switch <em>Angel Blink Effect</em> (Unknown's Collection settings page) turns off the eyelid picture of the blink, you still blink.</p>",
            de: "<p>Die Figur im Fountain Court und die Engel auf dem Friedhof von Large (vier Gestalten: trauernder Engel, verschleierter Engel, Putto, zerfallener Engel) stehen mit den Händen vor den Augen. Sieht <strong>irgendein</strong> lebender Spieler einen Engel an, hält er sich für alle wieder die Augen zu und tötet niemanden. Die Sicht entspricht der normalen Crew-Sicht und dem Standardbild 16:9 für alle, Impostoren und Rollen mit mehr Sicht sehen also nicht weiter. Ein Opfer wird \"in die Zeit zurückgeschickt\": Kein Schild hält das auf, und das Opfer sieht die Kill-Szene der Engelsgestalt.</p><p><em>Weeping Angels Behaviour</em> (ID 1955) wählt, wie die Engel gefährlich werden:</p><ul><li><strong>Gaze</strong> (Standard): Jeder Engel hat mit jedem lebenden Spieler einen eigenen Aggressionswert. Er steigt, solange der Engel in deiner Sicht ist, du aber wegschaust: Hände vor den Augen, dann ein Starren bei 2 s, die Angriffspose bei 4 s, der Kill bei 5 s im Umkreis von 1,5 m. Hinsehen setzt den Wert auf 0 zurück; außer Sicht sinkt er langsam.</li><li><strong>Awaken</strong>: Ein Engel, den jemand sieht und den niemand ansieht, wacht nach 5 s auf, klettert dann in Sekundenschritten von Stufe 1 auf 3 und bleibt bis zum nächsten Meeting wach.</li><li><strong>Stages</strong>: Der Engel steigt alle 2 s eine Stufe, solange ihn niemand ansieht, und fällt im selben Takt zurück, wenn es jemand tut.</li></ul><p>In Awaken und Stages tötet Stufe 3 im Umkreis von 1 m, wer den Engel gerade nicht ansieht. <em>Weeping Angels Attack</em> (ID 1951, Standard On) schaltet das Töten ein; ist sie aus, wechseln nur die Posen. Der Round Replay von Forgotten Fixes zeigt einen Balken pro Spieler an jedem Engel. Der lokale Schalter <em>Angel Blink Effect</em> (Einstellungsseite von Unknown's Collection) schaltet das Lidschlag-Bild ab, geblinzelt wird trotzdem.</p>"
          }
        },
        {
          id: "hollowmere-breakout",
          title: { en: "Angel Breakout (sabotage)", de: "Angel Breakout (Sabotage)" },
          summary: {
            en: "A shared wrath meter fills when players turn their backs on angels. At full, a 45-second countdown starts, two seals must be held, otherwise the angels roam.",
            de: "Ein gemeinsamer Zornpegel füllt sich, wenn Spieler den Engeln den Rücken zukehren. Voll startet ein 45-Sekunden-Countdown, zwei Siegel müssen gehalten werden, sonst ziehen die Engel los."
          },
          body: {
            en: "<p>Switch: <em>Angel Breakout Sabotage</em> (ID 1953, default On, needs Weeping Angels Attack). The wrath meter rises for every player who turns their back on an angel or stands closer than 3 m, and falls slowly otherwise. Impostors cannot trigger the sabotage. When the meter is full:</p><ul><li>A <strong>45-second countdown</strong> starts. The angels stand still, and every player who has an angel in sight blinks every 8 to 14 s, for a moment their gaze does not count.</li><li>Two <strong>seals</strong> in the north-west corner of the cemetery must be held at the same time, one living player each (<strong>HOLD</strong>), for a second, to stop the breakout.</li><li>When the time runs out, the angels roam the whole map towards the nearest player and kill anyone in reach, Impostors included, as long as nobody is looking at that angel, in every behaviour mode, until the next meeting. Before that they never leave their place.</li><li>The emergency button and the Mayor's remote meeting are locked during the whole crisis. Body reports still work.</li></ul><p>After a breakout the meter rests for 60 s.</p>",
            de: "<p>Schalter: <em>Angel Breakout Sabotage</em> (ID 1953, Standard On, braucht Weeping Angels Attack). Der Zornpegel steigt für jeden Spieler, der einem Engel den Rücken zukehrt oder näher als 3 m steht, und sinkt sonst langsam. Impostoren können die Sabotage nicht auslösen. Ist der Pegel voll:</p><ul><li>Ein <strong>45-Sekunden-Countdown</strong> beginnt. Die Engel stehen still, und jeder Spieler, der einen Engel im Blick hat, blinzelt alle 8 bis 14 s; für einen Moment zählt sein Blick nicht.</li><li>Zwei <strong>Siegel</strong> in der Nordwestecke des Friedhofs müssen gleichzeitig gehalten werden, je ein lebender Spieler (<strong>HOLD</strong>), eine Sekunde lang, um den Ausbruch zu stoppen.</li><li>Läuft die Zeit ab, ziehen die Engel über die ganze Karte zum nächsten Spieler und töten jeden in Reichweite, Impostoren eingeschlossen, solange niemand diesen Engel ansieht, in jedem Verhaltensmodus, bis zum nächsten Meeting. Vorher verlassen sie ihren Platz nie.</li><li>Notfallknopf und das Remote-Meeting des Mayors sind während der gesamten Krise gesperrt. Leichenmeldungen funktionieren weiter.</li></ul><p>Nach einem Ausbruch ruht der Pegel 60 s.</p>"
          }
        },
        {
          id: "hollowmere-summoning",
          title: { en: "Summoning circle", de: "Beschwörungskreis" },
          summary: {
            en: "Read the book in the Long Library, light the five candles of the pentagram in the Seance Parlour in the right order and a being appears.",
            de: "Lies das Buch in der Long Library, zünde die fünf Kerzen des Pentagramms im Seance Parlour in der richtigen Reihenfolge an, und ein Wesen erscheint."
          },
          body: {
            en: "<p><strong>The book.</strong> On the reading table of the Long Library (<strong>READ</strong>). At most half of the players may read it; the host hands the permission out as a secret task line in the task list. It opens with a page showing the candle circle and its numbers (1 at the top, then clockwise, as in the Seance Parlour); the warning has its own page with the poltergeist. On Hard a second, hidden book stands in the study.</p><p><strong>The candles.</strong> The pentagram in the Seance Parlour has five candles (<strong>LIGHT</strong>). Who lights them does not matter, the host remembers the order, and whoever lights the fifth summons. <em>Summoning Circle</em> (ID 1954) sets the rules:</p><ul><li><strong>Easy</strong> (default): one fixed order calls a good being (Tyrael, Castiel or Bobby, rolled), every other order a demon.</li><li><strong>Hard</strong>: every being has its own order on the book pages; Castiel and Bobby are in the hidden second book. Any other order calls a rolled demon.</li><li><strong>Off</strong>: the old ritual. When all five candles burn, the demon of the circle stands up.</li></ul><p>Summoning without having read a book calls a restless ghost (4 s, with its own picture since 1.1.3). <em>Summoning Without Reading</em> (ID 1957) decides what that does: <strong>Instant Kill</strong> (default, the body lies in two halves) or <strong>No Kill</strong> (a harmless appearance).</p>" + tbl(["Being", "Effect (lasts 25 s on screen)"], [
              ["Tyrael", "Armour for crew and neutrals until the next meeting."],
              ["Castiel", "Grace for crew and neutrals: protection from the next ejection."],
              ["Bobby", "The Weeping Angels sleep until the next meeting."],
              ["Diablo, Baal", "Demons. Armour for the Impostors until the next meeting, and they kill 2 to 3 players who come too close. Fire: charred body."],
              ["Mephisto", "Demon with poison: death after 6 s or at the meeting, green body."],
              ["Cthulhu", "Demon with stormfire like lightning."],
              ["Shadow Pact", "A page that only Impostors see. Once per game it absorbs one demonic attack before the next meeting."]
            ]) + "<p>Every being has its own voice lines and stingers. You can put your own sounds into <code>BepInEx\\config\\UnknownsHalloween\\sounds\\summon_&lt;being&gt;.wav</code> (or <code>.ogg</code>) to replace them.</p><p><strong>Kill scenes (1.1.5).</strong> Whoever dies to a being sees its own scene, rendered in Blender (120 frames, 1280 x 800, 24 fps): Diablo burns the victim with a jet of flame, Baal's tentacles and a pillar of fire, Mephisto's poison fog, Cthulhu's lightning in a thunderstorm, and the restless ghost that comes through the wall and passes through the victim. The scenes are downloaded in the background; until they are there, the old pentagram scene plays.</p>",
            de: "<p><strong>Das Buch.</strong> Auf dem Lesetisch der Long Library (<strong>READ</strong>). Höchstens die Hälfte der Spieler darf es lesen; der Host vergibt die Erlaubnis als geheime Aufgabenzeile in der Aufgabenliste. Es beginnt mit einer Seite, die den Kerzenkreis mit seinen Nummern zeigt (1 oben, dann im Uhrzeigersinn, wie im Seance Parlour); die Warnung hat eine eigene Seite mit dem Poltergeist. Auf Hard steht ein zweites, verstecktes Buch im Arbeitszimmer (Study).</p><p><strong>Die Kerzen.</strong> Das Pentagramm im Seance Parlour hat fünf Kerzen (<strong>LIGHT</strong>). Wer sie anzündet, ist egal, der Host merkt sich die Reihenfolge, und wer die fünfte anzündet, beschwört. <em>Summoning Circle</em> (ID 1954) legt die Regeln fest:</p><ul><li><strong>Easy</strong> (Standard): Eine feste Reihenfolge ruft ein gutes Wesen (Tyrael, Castiel oder Bobby, gewürfelt), jede andere einen Dämon.</li><li><strong>Hard</strong>: Jedes Wesen hat seine eigene Reihenfolge auf den Buchseiten; Castiel und Bobby stehen im versteckten zweiten Buch. Jede andere Reihenfolge ruft einen gewürfelten Dämon.</li><li><strong>Off</strong>: das alte Ritual. Brennen alle fünf Kerzen, steht der Dämon des Kreises auf.</li></ul><p>Wer beschwört, ohne ein Buch gelesen zu haben, ruft einen ruhelosen Geist (4 s, seit 1.1.3 mit eigenem Bild). <em>Summoning Without Reading</em> (ID 1957) bestimmt, was der tut: <strong>Instant Kill</strong> (Standard, die Leiche liegt in zwei Hälften) oder <strong>No Kill</strong> (ein harmloser Auftritt).</p>" + tbl(["Wesen", "Wirkung (bleibt 25 s auf dem Bildschirm)"], [
              ["Tyrael", "Rüstung für Crew und Neutrale bis zum nächsten Meeting."],
              ["Castiel", "Gnade für Crew und Neutrale: Schutz vor dem nächsten Rauswurf."],
              ["Bobby", "Die Weeping Angels schlafen bis zum nächsten Meeting."],
              ["Diablo, Baal", "Dämonen. Rüstung für die Impostoren bis zum nächsten Meeting, und sie töten 2 bis 3 Spieler, die ihnen zu nahe kommen. Feuer: verkohlte Leiche."],
              ["Mephisto", "Dämon mit Gift: Tod nach 6 s oder beim Meeting, grüne Leiche."],
              ["Cthulhu", "Dämon mit Sturmfeuer wie ein Blitz."],
              ["Shadow Pact", "Eine Seite, die nur Impostoren sehen. Einmal pro Spiel schluckt er einen dämonischen Angriff vor dem nächsten Meeting."]
            ]) + "<p>Jedes Wesen hat eigene Sprachzeilen und Stinger. Eigene Klänge kannst du nach <code>BepInEx\\config\\UnknownsHalloween\\sounds\\summon_&lt;Wesen&gt;.wav</code> (oder <code>.ogg</code>) legen, um sie zu ersetzen.</p><p><strong>Kill-Szenen (1.1.5).</strong> Wer durch ein Wesen stirbt, sieht dessen eigene Szene, in Blender gerendert (120 Bilder, 1280 x 800, 24 fps): Diablo verbrennt das Opfer mit einem Feuerstrahl, Baals Tentakel und eine Feuersäule, Mephistos Giftnebel, Cthulhus Blitze im Gewitter und der ruhelose Geist, der durch die Wand kommt und durch das Opfer hindurchfährt. Die Szenen laden im Hintergrund; bis sie da sind, läuft die alte Pentagramm-Szene.</p>"
          }
        },
        {
          id: "hollowmere-toilet",
          title: { en: "Hiding in the portable toilet (Large)", de: "Verstecken im Dixi-Klo (Large)" },
          summary: {
            en: "In the portable toilet of the Crew Camp nobody can kill you, for a limited time.",
            de: "Im Dixi-Klo des Crew Camps kann dich niemand töten, für begrenzte Zeit."
          },
          body: {
            en: "<p>At the door the Use button says <strong>HIDE</strong>. Inside, you are invisible to the others, stand still and see the outside only through a peephole (a black screen with a small round cut-out). <strong>LEAVE</strong>, a meeting or your own death gets you out. The door opens and closes when you get in and out.</p><p>Since 1.1.0 hiding protects you: nobody can kill you while you hide (TOR kills, Unknown's Collection roles, angels, demons). In return the time at a stretch is limited. When it runs out you have to leave, and the toilet stays closed to you for the cooldown. The button shows the time left.</p><ul><li><em>Hide In The Portable Toilet</em> (ID 1956, default On)</li><li><em>Hiding Time</em> (ID 1958): 10, 15, 20, 30, 45, 60 s or Unlimited, default 20 s</li><li><em>Hiding Cooldown</em> (ID 1959): 0 to 60 s, default 30 s</li></ul>",
            de: "<p>An der Tür sagt der Use-Knopf <strong>HIDE</strong>. Drinnen bist du für die anderen unsichtbar, stehst still und siehst die Außenwelt nur durch ein Guckloch (ein schwarzer Bildschirm mit kleinem runden Ausschnitt). <strong>LEAVE</strong>, ein Meeting oder dein eigener Tod holen dich heraus. Die Tür geht beim Rein- und Rausgehen auf und zu.</p><p>Seit 1.1.0 schützt dich das Verstecken: Solange du dich versteckst, kann dich niemand töten (TOR-Kills, Rollen aus Unknown's Collection, Engel, Dämonen). Dafür ist die Zeit am Stück begrenzt. Läuft sie ab, musst du raus, und das Klo bleibt für dich für die Abklingzeit geschlossen. Der Knopf zeigt die Restzeit.</p><ul><li><em>Hide In The Portable Toilet</em> (ID 1956, Standard On)</li><li><em>Hiding Time</em> (ID 1958): 10, 15, 20, 30, 45, 60 s oder Unlimited, Standard 20 s</li><li><em>Hiding Cooldown</em> (ID 1959): 0 bis 60 s, Standard 30 s</li></ul>"
          }
        },
        {
          id: "hollowmere-radio",
          title: { en: "Radio microphone", de: "Funkmikrofon" },
          summary: {
            en: "At the radio desk in the Radio Room, allowed players record a real three-second message that everyone near the desk hears.",
            de: "Am Funktisch im Radio Room nehmen erlaubte Spieler eine echte Drei-Sekunden-Durchsage auf, die alle in der Nähe des Tischs hören."
          },
          body: {
            en: "<p>Players who are allowed see <strong>SPEAK</strong> instead of <strong>TUNE</strong> at the radio desk and record a real message of 3 seconds with their microphone. Everyone close to the desk hears it with radio noise and crackle. Nothing is stored, and the cooldown is 30 seconds per player. The receivers check permission and distance themselves.</p><p><em>Radio Microphone</em> (ID 2160): <strong>Selected Players</strong> (default), <strong>Everyone</strong> or <strong>Off</strong>. Who counts as selected, the host picks in the lobby menu under <strong>Radio Microphone</strong> (1.1.1): one button per player in the lobby, green means the player may speak, everyone else sees the list read-only. By default the host is on, plus the players listed in <code>BepInEx\\config\\UnknownsHalloween\\radio_mic.txt</code> (one SHA-256 of a PUID or friend code per line, prefilled with Mo and one friend); the host can switch anyone off, themselves included. In the chat <code>/mic &lt;name&gt;</code> toggles a player and <code>/mic</code> shows the list. Since 1.1.1 the message really carries your voice; 1.1.0 sent silence.</p><p>Everybody else keeps the normal <strong>TUNE</strong> at the desk: static, Morse beeps and a whispering voice in between. More curios of the house: a phonograph in the Seance Parlour (<strong>PLAY</strong>, three tunes), and knight armours that turn their helmets towards the nearest player.</p>",
            de: "<p>Wer darf, sieht am Funktisch <strong>SPEAK</strong> statt <strong>TUNE</strong> und nimmt mit dem Mikrofon eine echte Durchsage von 3 Sekunden auf. Alle in der Nähe des Tischs hören sie mit Rauschen und Knacken. Es wird nichts gespeichert, und die Abklingzeit beträgt 30 Sekunden pro Spieler. Die Empfänger prüfen Erlaubnis und Abstand selbst.</p><p><em>Radio Microphone</em> (ID 2160): <strong>Selected Players</strong> (Standard), <strong>Everyone</strong> oder <strong>Off</strong>. Wer ausgewählt ist, stellt der Host im Lobby-Menü unter <strong>Radio Microphone</strong> ein (1.1.1): ein Knopf je Spieler in der Lobby, grün heißt, der Spieler darf sprechen, alle anderen sehen die Liste nur lesend. Standardmäßig an sind der Host und die Spieler aus <code>BepInEx\\config\\UnknownsHalloween\\radio_mic.txt</code> (je Zeile der SHA-256 einer PUID oder eines Friend-Codes, vorbelegt mit Mo und einem Mitspieler); der Host kann jeden abschalten, auch sich selbst. Im Chat schaltet <code>/mic &lt;Name&gt;</code> einen Spieler an oder aus, <code>/mic</code> zeigt die Liste. Seit 1.1.1 kommt deine Stimme wirklich an; 1.1.0 schickte Stille.</p><p>Alle anderen behalten am Tisch das normale <strong>TUNE</strong>: Rauschen, Morsepiepen und dazwischen eine flüsternde Stimme. Weitere Kuriositäten des Hauses: ein Grammophon im Seance Parlour (<strong>PLAY</strong>, drei Melodien) und Ritterrüstungen, die ihre Helme zum nächsten Spieler drehen.</p>"
          }
        },
        {
          id: "hollowmere-intro",
          title: { en: "Opening film and exile scenes", de: "Eröffnungsfilm und Rauswurf-Szenen" },
          summary: {
            en: "The first start of the manor each evening plays a rendered first-person film for everyone at once.",
            de: "Der erste Start des Anwesens jeden Abend spielt für alle gleichzeitig einen gerenderten Ich-Film ab."
          },
          body: {
            en: "<p>The film is rendered first person and lasts about a minute: a ghost lord leads you through the hall, the library, the dining room and the chapel, with voice, sounds and German and English subtitles. It is played by Unknown's Atlas for everyone at once, and the host can skip it for all. The Atlas option <em>Atlas: Map Intro</em> (ID 1728) sets once per evening, every round or off. The film ships as the asset package <code>cine_villa.hwp</code> (about 85 MB). Since 1.1.4 it has a new ending: the barricade on the staircase blows apart, warm light pours down the stairs and Lord Hollowmere discovers \"a second floor!\" (the film shows this even when the host turns the upper floor off).</p><p>Ejections on the manor play their own scenes, picked from the game id, the number of dead and the ejected player, so every client shows the same scene without network traffic. The Void scene of Unknown's Collection takes precedence for skips and ties.</p>",
            de: "<p>Der Film ist in Ich-Perspektive gerendert und dauert rund eine Minute: Ein Geist-Lord führt dich durch Halle, Bibliothek, Speisezimmer und Kapelle, mit Stimme, Geräuschen und deutschen und englischen Untertiteln. Unknown's Atlas spielt ihn für alle gleichzeitig ab, und der Host kann ihn für alle überspringen. Die Atlas-Option <em>Atlas: Map Intro</em> (ID 1728) stellt einmal pro Abend, jede Runde oder aus ein. Der Film kommt als Asset-Paket <code>cine_villa.hwp</code> (rund 85 MB). Seit 1.1.4 hat er ein neues Ende: Die Barrikade auf der Treppe fliegt auseinander, warmes Licht fällt die Stufen hinab, und Lord Hollowmere entdeckt \"ein zweites Stockwerk!\" (das zeigt der Film auch, wenn der Host das Obergeschoss abschaltet).</p><p>Rauswürfe auf dem Anwesen spielen eigene Szenen, gewählt aus Spiel-ID, Zahl der Toten und rausgeworfenem Spieler, damit jeder Client dieselbe Szene zeigt, ohne Netzverkehr. Die Void-Szene von Unknown's Collection hat bei Skips und Gleichständen Vorrang.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- ravenhollow cemetery */
    {
      id: "ravenhollow",
      title: { en: "Ravenhollow Cemetery", de: "Ravenhollow Cemetery" },
      intro: {
        en: "A graveyard with a crypt, a second map for Unknown's Atlas. It has its own tasks, minimap and eject scene, and light and sight reach across the grave fields while only the buildings cast shadows.",
        de: "Ein Friedhof mit Gruft, eine zweite Karte für Unknown's Atlas. Sie hat eigene Aufgaben, eine eigene Minimap und eine eigene Rauswurfszene, und Licht und Sicht reichen über die Gräberfelder, während nur Gebäude Schatten werfen."
      },
      entries: [
        {
          id: "ravenhollow-map",
          title: { en: "Rooms and tasks", de: "Räume und Aufgaben" },
          summary: {
            en: "Fourteen areas from the chapel to the raven roost, with graveyard-themed tasks and sabotages.",
            de: "Vierzehn Bereiche von der Kapelle bis zum Rabennest, mit Friedhofs-Aufgaben und -Sabotagen."
          },
          body: {
            en: "<p><strong>Rooms:</strong> Chapel, Coffin Store, Well House, Mausoleum, Morgue, Crematorium, Caretaker's Office, Gatehouse, Lantern Shed, Watchman's Lodge, Bell Tower, Old Graves, Raven Roost and Ward Stones. Since 1.1.0 the gatehouse and the lantern shed are furnished, the old graves and the grave fields have varied stones, the paths have puddles, moss, leaves and stepping stones, and the morgue is a bit lighter.</p>" + tbl(["Task", "Name on this map"], [
              ["Fix Wiring", "Rewire the Grave Lamps"],
              ["Swipe Card", "Sign the Burial Register"],
              ["Calibrate Distributor", "Trim the Lantern Wicks"],
              ["Chart Course", "Map the Graves"],
              ["Clean O2 Filter", "Sweep the Crypt"],
              ["Divert Power", "Light the Path"],
              ["Prime Shields", "Relight the Ward Candles"],
              ["Stabilize Steering", "Straighten a Headstone"],
              ["Unlock Manifolds", "Unlock the Ossuary"],
              ["Upload Data", "Copy the Epitaphs"],
              ["Align Engine Output", "Wind the Well Crank"],
              ["Clear Asteroids", "Shoo the Ravens"],
              ["Empty Garbage", "Clear the Wreaths"],
              ["Fuel Engines", "Stoke the Furnace"],
              ["Inspect Sample", "Identify the Ashes"],
              ["Start Reactor", "Ring the Bell"],
              ["Submit Scan", "Identify the Remains"]
            ]),
            de: "<p><strong>Räume:</strong> Chapel, Coffin Store, Well House, Mausoleum, Morgue, Crematorium, Caretaker's Office, Gatehouse, Lantern Shed, Watchman's Lodge, Bell Tower, Old Graves, Raven Roost und Ward Stones. Seit 1.1.0 sind Torhaus und Laternenschuppen eingerichtet, die alten Gräber und die Gräberfelder haben abwechslungsreiche Steine, die Wege Pfützen, Moos, Laub und Trittsteine, und die Leichenhalle ist etwas heller.</p>" + tbl(["Aufgabe", "Name auf dieser Karte"], [
              ["Fix Wiring", "Rewire the Grave Lamps"],
              ["Swipe Card", "Sign the Burial Register"],
              ["Calibrate Distributor", "Trim the Lantern Wicks"],
              ["Chart Course", "Map the Graves"],
              ["Clean O2 Filter", "Sweep the Crypt"],
              ["Divert Power", "Light the Path"],
              ["Prime Shields", "Relight the Ward Candles"],
              ["Stabilize Steering", "Straighten a Headstone"],
              ["Unlock Manifolds", "Unlock the Ossuary"],
              ["Upload Data", "Copy the Epitaphs"],
              ["Align Engine Output", "Wind the Well Crank"],
              ["Clear Asteroids", "Shoo the Ravens"],
              ["Empty Garbage", "Clear the Wreaths"],
              ["Fuel Engines", "Stoke the Furnace"],
              ["Inspect Sample", "Identify the Ashes"],
              ["Start Reactor", "Ring the Bell"],
              ["Submit Scan", "Identify the Remains"]
            ])
          }
        },
        {
          id: "ravenhollow-weather",
          title: { en: "Fog, death knell and miasma", de: "Nebel, Totenglocke und Miasma" },
          summary: {
            en: "Fog banks drift over the map. The sabotages change the sky: the bell tolls, the fog turns poison green, the lanterns go out.",
            de: "Nebelbänke ziehen über die Karte. Die Sabotagen verändern den Himmel: Die Glocke läutet, der Nebel wird giftgrün, die Laternen gehen aus."
          },
          body: {
            en: "<ul><li><strong>Fog.</strong> Soft fog banks drift across the map with the wind and lie in the same places for every player. <em>Ravenhollow Fog</em> (ID 1990): Light (default), Thick or Off.</li><li><strong>Death Knell</strong> (Reactor sabotage). The bell tolls every 2.8 s, and every stroke briefly dims everyone's sight. <em>Death Knell Dims Vision</em> (ID 1992, default On).</li><li><strong>Miasma</strong> (Oxygen sabotage). The fog turns poison green and thicker, and the vision drops to the value of <em>Miasma Vision</em> (ID 1991: 75% default, 60%, 90% or Off).</li><li><strong>Lanterns Out</strong> (Lights sabotage). The lamp posts and candelabras show their extinguished picture.</li><li><strong>Gate Bell Silent</strong> (Comms sabotage).</li><li>Now and then a raven's cry or an owl in the distance.</li></ul>",
            de: "<ul><li><strong>Nebel.</strong> Weiche Nebelbänke ziehen mit dem Wind über die Karte und liegen für jeden Spieler an denselben Stellen. <em>Ravenhollow Fog</em> (ID 1990): Light (Standard), Thick oder Off.</li><li><strong>Death Knell</strong> (Reaktor-Sabotage). Die Glocke schlägt alle 2,8 s, und jeder Schlag drückt kurz die Sicht aller. <em>Death Knell Dims Vision</em> (ID 1992, Standard On).</li><li><strong>Miasma</strong> (Sauerstoff-Sabotage). Der Nebel wird giftgrün und dichter, und die Sicht sinkt auf den Wert von <em>Miasma Vision</em> (ID 1991: 75 % Standard, 60 %, 90 % oder Off).</li><li><strong>Lanterns Out</strong> (Licht-Sabotage). Laternenpfähle und Kandelaber zeigen ihr erloschenes Bild.</li><li><strong>Gate Bell Silent</strong> (Comms-Sabotage).</li><li>Ab und zu ein Rabenschrei oder ein Kauz in der Ferne.</li></ul>"
          }
        },
        {
          id: "ravenhollow-ritual",
          title: { en: "Pentagram ritual", de: "Pentagramm-Ritual" },
          summary: {
            en: "Five candles at the rune circle. When all burn, the Demon rises and kills whoever stands in the inner circle.",
            de: "Fünf Kerzen am Runenkreis. Brennen alle, steigt der Dämon auf und tötet, wer im inneren Kreis steht."
          },
          body: {
            en: "<p>At the rune circle of the Ward Stones a candle stands at each of the five star points. Living players light them with the Use button <strong>LIGHT</strong>. When all five burn, the Demon rises for 6.66 s and kills whoever stands in the inner circle after 2 s, which leaves time to step out. No shield stops it. The victim sees the kill scene <em>The Demon</em>, and the kill feeds and the Medium name \"The Demon\" instead of a self-kill. The candles go out after the ritual and at every meeting.</p>",
            de: "<p>Am Runenkreis der Ward Stones steht an jeder der fünf Sternspitzen eine Kerze. Lebende Spieler zünden sie mit dem Use-Knopf <strong>LIGHT</strong> an. Brennen alle fünf, steigt der Dämon für 6,66 s auf und tötet, wer nach 2 s im inneren Kreis steht, es bleibt also Zeit, hinauszutreten. Kein Schild hält das auf. Das Opfer sieht die Kill-Szene <em>The Demon</em>, und die Kill-Feeds und das Medium nennen \"The Demon\" statt eines Selbstkills. Die Kerzen gehen nach dem Ritual und bei jedem Meeting aus.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- host options */
    {
      id: "options",
      title: { en: "Host options", de: "Host-Optionen" },
      intro: {
        en: "The options sit in TOR's settings, where the tab and the heading are named below. The host's values count for everybody. Defaults are what a fresh install shows. Child options only appear while their parent is on. Trick or Treat, Omens and the lobby games are not TOR options but cards in the lobby menu, see the last two entries.",
        de: "Die Optionen stehen in TORs Einstellungen, Reiter und Überschrift stehen unten. Die Werte des Hosts gelten für alle. Als Standard ist angegeben, was eine frische Installation zeigt. Kind-Optionen erscheinen nur, solange ihr Elternteil an ist. Trick or Treat, Omens und die Lobby-Spiele sind keine TOR-Optionen, sondern Karten im Lobby-Menü, siehe die letzten beiden Einträge."
      },
      entries: [
        {
          id: "opts-roles",
          title: { en: "Roles, modifier and sabotage", de: "Rollen, Modifier und Sabotage" },
          summary: {
            en: "Xenomorph (Neutral tab), Banshee (Crewmate tab), Scaredy-Cat (Modifier tab), Phantom Parade (Impostor tab).",
            de: "Xenomorph (Neutral-Reiter), Banshee (Crewmate-Reiter), Scaredy-Cat (Modifier-Reiter), Phantom Parade (Impostor-Reiter)."
          },
          body: {
            en: hwOptTbl("en", HW_OPTS_ROLES),
            de: hwOptTbl("de", HW_OPTS_ROLES)
          }
        },
        {
          id: "opts-modes",
          title: { en: "Game modes and mirrors", de: "Spielmodi und Spiegel" },
          summary: {
            en: "General tab, with the headings Masquerade Ball, Zombie Outbreak, Sole Survivor and Haunted Mirrors.",
            de: "Reiter General, mit den Überschriften Masquerade Ball, Zombie Outbreak, Sole Survivor und Haunted Mirrors."
          },
          body: {
            en: hwOptTbl("en", HW_OPTS_MODES),
            de: hwOptTbl("de", HW_OPTS_MODES)
          }
        },
        {
          id: "opts-kills",
          title: { en: "Kill scenes", de: "Kill-Szenen" },
          summary: {
            en: "General tab, heading Unknown's Halloween: one master switch and one switch per costume.",
            de: "Reiter General, Überschrift Unknown's Halloween: ein Hauptschalter und ein Schalter pro Kostüm."
          },
          body: {
            en: hwOptTbl("en", HW_OPTS_KILL),
            de: hwOptTbl("de", HW_OPTS_KILL)
          }
        },
        {
          id: "opts-look",
          title: { en: "Look, sound and tasks", de: "Optik, Klang und Aufgaben" },
          summary: {
            en: "General tab, with the headings Halloween Look, Halloween Titles and Halloween Tasks.",
            de: "Reiter General, mit den Überschriften Halloween Look, Halloween Titles und Halloween Tasks."
          },
          body: {
            en: hwOptTbl("en", HW_OPTS_LOOK),
            de: hwOptTbl("de", HW_OPTS_LOOK)
          }
        },
        {
          id: "opts-hollowmere",
          title: { en: "Hollowmere Manor", de: "Hollowmere Manor" },
          summary: {
            en: "General tab, heading Hollowmere Manor.",
            de: "Reiter General, Überschrift Hollowmere Manor."
          },
          body: {
            en: hwOptTbl("en", HW_OPTS_HOLLOW),
            de: hwOptTbl("de", HW_OPTS_HOLLOW)
          }
        },
        {
          id: "opts-ravenhollow",
          title: { en: "Ravenhollow Cemetery", de: "Ravenhollow Cemetery" },
          summary: {
            en: "General tab, heading Ravenhollow Cemetery.",
            de: "Reiter General, Überschrift Ravenhollow Cemetery."
          },
          body: {
            en: hwOptTbl("en", HW_OPTS_RAVEN),
            de: hwOptTbl("de", HW_OPTS_RAVEN)
          }
        },
        {
          id: "opts-lobby",
          title: { en: "Lobby menu cards", de: "Karten im Lobby-Menü" },
          summary: {
            en: "Trick or Treat, Omens and the lobby games are set on cards in the lobby menu. The host's choice is saved in the host's config and sent to everyone.",
            de: "Trick or Treat, Omens und die Lobby-Spiele werden auf Karten im Lobby-Menü eingestellt. Die Wahl des Hosts wird in dessen Config gespeichert und an alle geschickt."
          },
          body: {
            en: "<p>The entries sit in the lobby menu of Forgotten Fixes. Without it Trick or Treat and Omens get a small button of their own in the bottom-left lobby corner, and the lobby games have no entry. Only the host changes anything; guests see the same card read-only. Each card is sent to everybody when a player joins and on every change.</p>" + tbl(["Card and setting", "Default", "Values"], [
              ["Trick or Treat: on/off", "Off", "Candies on the map."],
              ["Candies per meeting", "6", "1 to 20."],
              ["Round effects last", "1 meeting", "1 to 3 meetings."],
              ["Pickup range", "Normal", "Short, Normal or Long."],
              ["Deadly candy", "On", "One Midnight Bonbon per scatter."],
              ["Candy bag (2)", "On", "Carry up to two candies."],
              ["Trick Candy (impostors)", "On", "Impostors lay one trap candy between two meetings."],
              ["Sugar Shock (3rd candy)", "On", "The third candy between two meetings brings a Sugar Crash."],
              ["Candies and Effects", "All On", "One switch per candy kind (12) and per effect (43), plus All on and All off. At least one of each stays on; with fewer effects than kinds, some effects are handed out twice."],
              ["Omens: on/off", "Off", "An omen per round."],
              ["Omens in the pot", "All 7", "One switch per omen; at least one stays in."],
              ["Spook moments", "Off", "Harmless moments every one to two minutes plus the midnight moment."],
              ["Pumpkin Carving", "Off", "Carving in the lobby."],
              ["Boo! round length", "90 s", "60 to 120 s."]
            ]) + "<p>The files are <code>com.daunknown.unknownshalloween.treats.cfg</code>, <code>.omens.cfg</code> and <code>.lobby.cfg</code> in <code>BepInEx\\config</code>.</p>",
            de: "<p>Die Einträge stehen im Lobby-Menü von Forgotten Fixes. Ohne es bekommen Trick or Treat und Omens einen eigenen kleinen Knopf in der Lobby-Ecke unten links, und die Lobby-Spiele haben keinen Eintrag. Nur der Host ändert etwas; Gäste sehen dieselbe Karte nur lesend. Jede Karte geht an alle, wenn ein Spieler beitritt und bei jeder Änderung.</p>" + tbl(["Karte und Einstellung", "Standard", "Werte"], [
              ["Trick or Treat: an/aus", "Off", "Süßigkeiten auf der Karte."],
              ["Candies per meeting", "6", "1 bis 20."],
              ["Round effects last", "1 Meeting", "1 bis 3 Meetings."],
              ["Pickup range", "Normal", "Short, Normal oder Long."],
              ["Deadly candy", "On", "Ein Midnight Bonbon pro Verteilung."],
              ["Candy bag (2)", "On", "Bis zu zwei Süßigkeiten tragen."],
              ["Trick Candy (impostors)", "On", "Impostoren legen zwischen zwei Meetings eine Fallen-Süßigkeit aus."],
              ["Sugar Shock (3rd candy)", "On", "Die dritte Süßigkeit zwischen zwei Meetings bringt einen Sugar Crash."],
              ["Candies und Effects", "Alle On", "Ein Schalter pro Sorte (12) und pro Effekt (43), dazu All on und All off. Von beidem bleibt mindestens eines an; gibt es weniger Effekte als Sorten, werden einige Effekte doppelt vergeben."],
              ["Omens: an/aus", "Off", "Ein Omen pro Runde."],
              ["Omens im Topf", "Alle 7", "Ein Schalter pro Omen; mindestens eines bleibt drin."],
              ["Spook moments", "Off", "Harmlose Momente alle ein bis zwei Minuten plus der Mitternachtsmoment."],
              ["Pumpkin Carving", "Off", "Schnitzen in der Lobby."],
              ["Boo! round length", "90 s", "60 bis 120 s."]
            ]) + "<p>Die Dateien heißen <code>com.daunknown.unknownshalloween.treats.cfg</code>, <code>.omens.cfg</code> und <code>.lobby.cfg</code> in <code>BepInEx\\config</code>.</p>"
          }
        },
        {
          id: "opts-local",
          title: { en: "Local settings", de: "Lokale Einstellungen" },
          summary: {
            en: "Switches every player sets for themselves, in the config file or on the settings page of Unknown's Collection.",
            de: "Schalter, die jeder Spieler für sich setzt, in der Config-Datei oder auf der Einstellungsseite von Unknown's Collection."
          },
          body: {
            en: tbl(["Setting", "Default", "What it does"], [
              ["Enabled (<code>[General]</code>)", "On", "Master switch of the mod. Off means no patches are applied. The mod still shows up in the Mod Manager."],
              ["Reduce Flashes (<code>[Accessibility] ReduceFlashes</code>)", "Off", "Softens the red flash of kill scenes, the Omens lightning, candy shield flashes, the false alarm, the start flash of Sole Survivor and the zombie bite. Only affects you; also on the settings page of Unknown's Collection."],
              ["Angel Blink Effect (<code>[Weeping Angels] BlinkEffect</code>)", "On", "Shows the eyelid blink on your screen when the Weeping Angels make you blink. Off: no picture, you still blink."],
              ["Guesser Spell Sound (<code>[Sounds] GuesserSpellSound</code>)", "On", "The spell clip at every Guesser shot. Contains a swear word."]
            ]) + "<p>All entries live in <code>BepInEx\\config\\com.daunknown.unknownshalloween.cfg</code>.</p>",
            de: tbl(["Einstellung", "Standard", "Funktion"], [
              ["Enabled (<code>[General]</code>)", "On", "Hauptschalter der Mod. Off heißt, es werden keine Patches angewendet. Im Mod Manager erscheint die Mod trotzdem."],
              ["Reduce Flashes (<code>[Accessibility] ReduceFlashes</code>)", "Off", "Dämpft den roten Blitz der Kill-Szenen, den Omen-Blitz, die Schildblitze der Süßigkeiten, den Fehlalarm, den Startblitz von Sole Survivor und den Zombie-Biss. Wirkt nur bei dir; auch auf der Einstellungsseite von Unknown's Collection."],
              ["Angel Blink Effect (<code>[Weeping Angels] BlinkEffect</code>)", "On", "Zeigt den Lidschlag auf deinem Bildschirm, wenn dich die Weeping Angels blinzeln lassen. Off: kein Bild, geblinzelt wird trotzdem."],
              ["Guesser Spell Sound (<code>[Sounds] GuesserSpellSound</code>)", "On", "Der Zauber-Clip bei jedem Guesser-Schuss. Enthält ein Schimpfwort."]
            ]) + "<p>Alle Einträge stehen in <code>BepInEx\\config\\com.daunknown.unknownshalloween.cfg</code>.</p>"
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- asset packages */
    {
      id: "assets",
      title: { en: "Asset packages", de: "Asset-Pakete" },
      intro: {
        en: "The large pictures are not part of the DLL. They live in an asset repository and are downloaded in the background.",
        de: "Die großen Bilder gehören nicht zur DLL. Sie liegen in einem Asset-Repository und werden im Hintergrund heruntergeladen."
      },
      entries: [
        {
          id: "assets-download",
          title: { en: "Download in the background", de: "Download im Hintergrund" },
          summary: {
            en: "42 packages, about 280 MB, checked by SHA-256. Costumes and maps appear once their packages are complete.",
            de: "42 Pakete, rund 280 MB, per SHA-256 geprüft. Kostüme und Karten erscheinen, sobald ihre Pakete vollständig sind."
          },
          body: {
            en: "<p>Since 0.1.2 the costume, kill scene, spider leg and map pictures come as packages (<code>.hwp</code>) from the asset repository instead of the DLL, which shrank it from 97.9 MB to about 10 MB. The packages are stored in <code>BepInEx\\halloween-assets</code>.</p><ul><li><strong>Start.</strong> Packages whose size and timestamp match the last confirmed state count as present right away, so costumes and maps are ready on a normal start without waiting. A background task then checks every package in full (SHA-256); whatever is missing or different is downloaded.</li><li><strong>Download.</strong> Four at a time, in the background, with retries and pauses in between. The biggest package is the intro film of Hollowmere Manor (about 85 MB).</li><li><strong>Costumes and maps appear only once their packages are complete.</strong> Hollowmere Manor and Ravenhollow Cemetery join Unknown's Atlas as soon as theirs are there, right away on a normal start, otherwise when the download is done.</li><li><strong>No access.</strong> If the asset repository cannot be reached, the mod writes one line to the log, tries again on the next start and runs without costumes and the two maps until then.</li><li><strong>Tidying up.</strong> When all packages are confirmed, the mod deletes everything in its own folder that does not belong to the current catalog (old packages, foreign files), and half-finished downloads at start. It never touches anything outside the folder.</li></ul><p>Each version of the mod names the catalog tag it needs (1.1.0: v35), so an update downloads only what changed. Online costumes follow the costume list of the main branch, see Costumes.</p>",
            de: "<p>Seit 0.1.2 kommen die Bilder der Kostüme, Kill-Szenen, Spinnenbeine und Karten als Pakete (<code>.hwp</code>) aus dem Asset-Repository statt aus der DLL, die dadurch von 97,9 MB auf rund 10 MB geschrumpft ist. Die Pakete liegen in <code>BepInEx\\halloween-assets</code>.</p><ul><li><strong>Start.</strong> Pakete, deren Größe und Zeitstempel zum zuletzt bestätigten Stand passen, gelten sofort als vorhanden, Kostüme und Karten stehen bei einem normalen Start also ohne Warten bereit. Danach prüft ein Hintergrund-Task jedes Paket vollständig (SHA-256); was fehlt oder abweicht, wird geladen.</li><li><strong>Download.</strong> Vier gleichzeitig, im Hintergrund, mit Wiederholungen und Pausen dazwischen. Das größte Paket ist der Einführungsfilm von Hollowmere Manor (rund 85 MB).</li><li><strong>Kostüme und Karten erscheinen erst, wenn ihre Pakete vollständig sind.</strong> Hollowmere Manor und Ravenhollow Cemetery melden sich bei Unknown's Atlas an, sobald ihre da sind, bei einem normalen Start sofort, sonst nach dem Download.</li><li><strong>Kein Zugriff.</strong> Ist das Asset-Repository nicht erreichbar, schreibt die Mod eine Zeile ins Log, versucht es beim nächsten Start erneut und läuft bis dahin ohne Kostüme und die beiden Karten.</li><li><strong>Aufräumen.</strong> Sind alle Pakete bestätigt, löscht die Mod im eigenen Ordner alles, was nicht zum aktuellen Katalog gehört (alte Pakete, Fremddateien), und beim Start halbfertige Downloads. Außerhalb des Ordners fasst sie nie etwas an.</li></ul><p>Jede Version der Mod nennt den Katalog-Tag, den sie braucht (1.1.0: v35), ein Update lädt also nur, was sich geändert hat. Online-Kostüme folgen der Kostümliste des Hauptzweigs, siehe Kostüme.</p>"
          }
        },
        {
          id: "assets-folders",
          title: { en: "Folders and files", de: "Ordner und Dateien" },
          summary: {
            en: "Where the mod keeps packages, cached music and your own files.",
            de: "Wo die Mod Pakete, zwischengespeicherte Musik und deine eigenen Dateien ablegt."
          },
          body: {
            en: tbl(["Path (below BepInEx)", "Content"], [
              ["<code>halloween-assets</code>", "The asset packages (<code>.hwp</code>) and the file that remembers the confirmed state."],
              ["<code>halloween-assets\\extra</code>", "Packages of the online costumes."],
              ["<code>cache\\UnknownsHalloween\\music</code>", "The four spooky classics, written once and rewritten only when the embedded file differs, because the music manager reads files from disk."],
              ["<code>config\\UnknownsHalloween\\radio_mic.txt</code>", "The players who may use the radio microphone."],
              ["<code>config\\UnknownsHalloween\\sounds</code>", "Your own <code>summon_&lt;being&gt;.wav</code> or <code>.ogg</code> to replace the summoning sounds."],
              ["<code>config</code>", "<code>com.daunknown.unknownshalloween.cfg</code> (local settings) and the three cards <code>.treats.cfg</code>, <code>.omens.cfg</code>, <code>.lobby.cfg</code>."]
            ]),
            de: tbl(["Pfad (unterhalb von BepInEx)", "Inhalt"], [
              ["<code>halloween-assets</code>", "Die Asset-Pakete (<code>.hwp</code>) und die Datei, die den bestätigten Stand merkt."],
              ["<code>halloween-assets\\extra</code>", "Pakete der Online-Kostüme."],
              ["<code>cache\\UnknownsHalloween\\music</code>", "Die vier Gruselklassiker, einmal geschrieben und nur neu geschrieben, wenn die eingebettete Datei abweicht, weil der Musik-Manager Dateien von der Platte liest."],
              ["<code>config\\UnknownsHalloween\\radio_mic.txt</code>", "Die Spieler, die das Funkmikrofon nutzen dürfen."],
              ["<code>config\\UnknownsHalloween\\sounds</code>", "Deine eigenen <code>summon_&lt;Wesen&gt;.wav</code> oder <code>.ogg</code>, um die Beschwörungsklänge zu ersetzen."],
              ["<code>config</code>", "<code>com.daunknown.unknownshalloween.cfg</code> (lokale Einstellungen) und die drei Karten <code>.treats.cfg</code>, <code>.omens.cfg</code>, <code>.lobby.cfg</code>."]
            ])
          }
        }
      ]
    },
    /* ---------------------------------------------------------------- version check */
    {
      id: "version-check",
      title: { en: "Version check", de: "Versionsabgleich" },
      intro: {
        en: "Unknown's Halloween checks who has the mod, so a missing plugin never turns into a silent bug.",
        de: "Unknown's Halloween prüft, wer die Mod hat, damit ein fehlendes Plugin nie zu einem stillen Fehler wird."
      },
      entries: [
        {
          id: "handshake",
          title: { en: "Who has the mod", de: "Wer die Mod hat" },
          summary: {
            en: "Every player reports their version and whether their costume packages are loaded. The host cannot start while a feature with gameplay effect is on and somebody is missing.",
            de: "Jeder Spieler meldet seine Version und ob seine Kostümpakete geladen sind. Der Host kann nicht starten, solange ein Feature mit Spielwirkung an ist und jemand fehlt."
          },
          body: {
            en: "<p>Every client says hello to everyone: its Halloween version (four parts) and whether its costume packages are loaded. This is sent once a local player exists and again whenever somebody joins. The check does not run in Freeplay.</p><ul><li><strong>Features with a gameplay effect</strong> need the mod on every client: Xenomorph, Banshee, Scaredy-Cat, Haunted Mirrors, Phantom Parade, Trick or Treat, Omens, Spook moments, Zombie Outbreak, Sole Survivor and Masquerade Ball. While one is on and somebody is missing the mod or has a different version, the lobby shows the host a warning with their names (<em>Unknown's Halloween missing or different: ...</em>), and starting the game is blocked with a message.</li><li>The Masquerade Ball additionally needs everybody's costume packages, the host's included.</li><li><strong>Cosmetics</strong> (costumes, Halloween look, task skins) do not count: a guest without the mod just does not see them.</li><li>In the round, the role picks and the candy and omen spawns ask the check once more as a second safety net.</li><li>Since 1.0.3 both sides compare versions with four parts. Before that, 1.0.2 and 1.0.2.0 never counted as equal, and every other player showed up as different.</li></ul><p>Hollowmere Manor and Ravenhollow Cemetery have a check of their own through Unknown's Atlas: everybody needs the same version of the map, otherwise the host cannot start on it.</p>",
            de: "<p>Jeder Client begrüßt alle anderen: mit seiner Halloween-Version (vier Teile) und ob seine Kostümpakete geladen sind. Das wird gesendet, sobald ein lokaler Spieler existiert, und erneut, wenn jemand beitritt. Im Freeplay läuft die Prüfung nicht.</p><ul><li><strong>Features mit Spielwirkung</strong> brauchen die Mod auf jedem Client: Xenomorph, Banshee, Scaredy-Cat, Haunted Mirrors, Phantom Parade, Trick or Treat, Omens, Spook moments, Zombie Outbreak, Sole Survivor und Masquerade Ball. Ist eines an und jemandem fehlt die Mod oder er hat eine andere Version, zeigt die Lobby dem Host eine Warnung mit den Namen (<em>Unknown's Halloween missing or different: ...</em>), und der Spielstart wird mit einer Meldung blockiert.</li><li>Der Masquerade Ball braucht zusätzlich die Kostümpakete aller, die des Hosts eingeschlossen.</li><li><strong>Kosmetik</strong> (Kostüme, Halloween-Optik, Aufgaben-Skins) zählt nicht: Ein Gast ohne die Mod sieht sie einfach nicht.</li><li>In der Runde fragen die Rollenvergabe und die Süßigkeiten- und Omen-Spawns die Prüfung noch einmal ab, als zweites Sicherheitsnetz.</li><li>Seit 1.0.3 vergleichen beide Seiten Versionen mit vier Teilen. Davor galten 1.0.2 und 1.0.2.0 nie als gleich, und jeder andere Spieler erschien als abweichend.</li></ul><p>Hollowmere Manor und Ravenhollow Cemetery haben über Unknown's Atlas eine eigene Prüfung: Alle brauchen dieselbe Version der Karte, sonst kann der Host darauf nicht starten.</p>"
          }
        },
        {
          id: "updates",
          title: { en: "Updates and Mod Manager", de: "Updates und Mod Manager" },
          summary: {
            en: "An in-game updater on the main menu, an entry in the Mod Manager and a version line in the corner readout.",
            de: "Ein In-Game-Updater im Hauptmenü, ein Eintrag im Mod Manager und eine Versionszeile in der Eckanzeige."
          },
          body: {
            en: "<p>The mod checks the GitHub releases of its repository and offers an update button on the main menu, the same flow as TOR's own updater. It registers with the Mod Manager of Forgotten Fixes (orange button, update progress, restart prompt), even when the master switch is off. The version line <em>Unknown's Halloween v1.1.0</em> is folded into the shared <em>Unknown's Collective</em> readout in the top corner next to the other mods of this family.</p><p>Test versions have four-part version numbers (X.Y.Z.W); a full release sums up the test versions before it. Everybody in a lobby needs exactly the same version, test versions included.</p>",
            de: "<p>Die Mod prüft die GitHub-Releases ihres Repositorys und bietet einen Update-Knopf im Hauptmenü an, im selben Ablauf wie TORs eigener Updater. Sie meldet sich beim Mod Manager von Forgotten Fixes an (orangefarbener Knopf, Update-Fortschritt, Neustart-Hinweis), auch wenn der Hauptschalter aus ist. Die Versionszeile <em>Unknown's Halloween v1.1.0</em> steckt in der gemeinsamen Anzeige <em>Unknown's Collective</em> in der oberen Ecke, neben den anderen Mods dieser Familie.</p><p>Testversionen haben vierteilige Versionsnummern (X.Y.Z.W); ein Full Release fasst die Testversionen davor zusammen. Alle in einer Lobby brauchen genau dieselbe Version, Testversionen eingeschlossen.</p>"
          }
        }
      ]
    }
  ]
};

/* ============================================================================
 * HOST TOOLS
 * ==========================================================================*/
const HOSTTOOLS = {
  key: "hosttools",
  name: "Host Tools",
  fullName: { en: "TOR - Host Tools", de: "TOR - Host Tools" },
  version: "1.1.3",
  allClients: false,
  repo: "https://github.com/DaUnknown-0/TOR-Host-Fix",
  download: "https://github.com/DaUnknown-0/TOR-Host-Fix/releases/latest",
  tagline: {
    en: "Host-only repairs for TOR plus a toolbox: presets, start check, settings log, evening plan, player notes, statistics and a connection light.",
    de: "Reparaturen für TOR, die nur der Host braucht, plus ein Werkzeugkasten: Presets, Startcheck, Settings-Protokoll, Abendplan, Spielernotizen, Statistik und eine Verbindungsampel."
  },
  intro: {
    en: "TOR - Host Tools (formerly TOR - Hostfix) is for the host only: nobody else needs the mod. The GUID, the DLL <code>HostFixPlugin.dll</code> and the repository stayed the same, so updates run in place. It fixes four host-side problems of TOR and brings the host tools that used to live in Forgotten Fixes, plus six new ones.",
    de: "TOR - Host Tools (früher TOR - Hostfix) ist nur für den Host: niemand sonst braucht die Mod. GUID, DLL <code>HostFixPlugin.dll</code> und Repository blieben gleich, Updates laufen also in place. Sie behebt vier host-seitige Probleme von TOR und bringt die Host-Werkzeuge mit, die früher in Forgotten Fixes lagen, dazu sechs neue."
  },
  install: {
    en: "<ol><li>Install <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> into your Among Us BepInEx setup.</li><li>Download the latest <code>HostFixPlugin.dll</code> from the releases page.</li><li>Copy it into <code>&lt;Among Us&gt;/BepInEx/plugins/</code> (host only).</li><li>Start the game.</li></ol><p>An in-game auto-updater checks GitHub on the main menu and offers an update button. The version is shown at the top, for the host only.</p>",
    de: "<ol><li>Installiere <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> in dein Among-Us-BepInEx-Setup.</li><li>Lade die neueste <code>HostFixPlugin.dll</code> von der Releases-Seite.</li><li>Kopiere sie nach <code>&lt;Among Us&gt;/BepInEx/plugins/</code> (nur Host).</li><li>Starte das Spiel.</li></ol><p>Ein In-Game-Auto-Updater prüft GitHub im Hauptmenü und bietet einen Update-Button an. Die Version steht oben, nur für den Host.</p>"
  },
  deps: {
    en: "<ul><li><strong>The Other Roles 4.8.0</strong> (hard dependency)</li><li><strong>TOR - Forgotten Fixes</strong> (optional): with it the entries appear in its lobby menu, without it Host Tools brings its own menu tile in the bottom-left corner. Only the connection light needs it.</li></ul><p class='note'>With the old Forgotten Fixes 1.7.5 the tools stay off (it still has presets itself), but the fixes run anyway. From Forgotten Fixes 1.7.6 on they run.</p>",
    de: "<ul><li><strong>The Other Roles 4.8.0</strong> (harte Abhängigkeit)</li><li><strong>TOR - Forgotten Fixes</strong> (optional): mit ihm stehen die Einträge in dessen Lobby-Menü, ohne ihn bringt Host Tools eine eigene Menü-Kachel unten links mit. Nur die Verbindungsampel braucht es.</li></ul><p class='note'>Mit dem alten Forgotten Fixes 1.7.5 bleiben die Werkzeuge aus (es hat Presets noch selbst), die Fixes laufen trotzdem. Ab Forgotten Fixes 1.7.6 laufen sie.</p>"
  },
  sections: [
    {
      id: "fixes",
      title: { en: "Fixes", de: "Fixes" },
      intro: {
        en: "Five host-side repairs that run quietly in the background. They need no setup.",
        de: "Fünf host-seitige Reparaturen, die still im Hintergrund laufen. Sie brauchen keine Einrichtung."
      },
      entries: [
        {
          id: "cooldown-freeze",
          title: { en: "Host cooldown freeze", de: "Host-Cooldown-Freeze" },
          summary: {
            en: "Resets a Role Draft flag that got stuck.",
            de: "Setzt ein hängengebliebenes Role-Draft-Flag zurück."
          },
          body: {
            en: "<p>When <code>RoleDraft.isRunning</code> stays set after the draft is over, the host's cooldowns stay frozen. Host Tools resets the flag when it gets stuck.</p>",
            de: "<p>Bleibt <code>RoleDraft.isRunning</code> nach dem Draft gesetzt, bleiben die Cooldowns des Hosts eingefroren. Host Tools setzt das Flag zurück, wenn es hängen bleibt.</p>"
          }
        },
        {
          id: "assign-crashes",
          title: { en: "Crashes during assignment", de: "Abstürze bei der Vergabe" },
          summary: {
            en: "Errors while the host hands out roles, modifiers or targets are caught.",
            de: "Fehler bei der host-seitigen Vergabe von Rollen, Modifiern und Zielen werden abgefangen."
          },
          body: {
            en: "<p>Crashes during the host-side assignment of roles, modifiers and targets (Guesser mode, Lawyer target, modifiers) are caught. The draft does not stay stuck afterwards.</p><p><strong>Forced Jackal/Thief guesser (1.1.2).</strong> If the forced Jackal or Thief was not counted as neutral by TOR (an add-on role listed first, or the player had left), the whole guesser assignment crashed and nobody got the guesser. The forced pick is now skipped, the neutral guessers are handed out at random, and the log line <code>[GuesserForceGuard]</code> names the player.</p>",
            de: "<p>Abstürze bei der host-seitigen Vergabe von Rollen, Modifiern und Zielen (Guesser-Modus, Lawyer-Ziel, Modifier) werden abgefangen. Der Draft bleibt danach nicht hängen.</p><p><strong>Erzwungener Jackal/Thief-Guesser (1.1.2).</strong> Zählte TOR den erzwungenen Jackal oder Thief nicht als Neutralen (eine Zusatzrolle stand vorne, oder der Spieler war weg), stürzte die ganze Guesser-Vergabe ab, und niemand bekam den Guesser. Die erzwungene Wahl wird jetzt übersprungen, die neutralen Guesser werden zufällig vergeben, und die Logzeile <code>[GuesserForceGuard]</code> nennt den Spieler.</p>"
          }
        },
        {
          id: "draft-safety-net",
          title: { en: "Draft safety net", de: "Draft-Sicherheitsnetz" },
          summary: {
            en: "A stuck draft with an empty pick order is reset.",
            de: "Ein hängender Draft mit leerer Pick-Reihenfolge wird zurückgesetzt."
          },
          body: {
            en: "<p>A stuck draft with an empty pick order is reset. Players who disconnected are removed from the order, and the corrected order is sent to everyone again.</p><p><strong>Hanging pick (1.1.2).</strong> Only the current picker's game sends the pick. If it never arrives (their draft crashed, the message got lost, their game froze), the host now picks a stand-in role for that player after \"Time For Selection\" plus 6 seconds (Crewmate, or plain Impostor for an impostor), so the draft goes on. Log line: <code>[DraftStallGuard]</code>.</p>",
            de: "<p>Ein hängender Draft mit leerer Pick-Reihenfolge wird zurückgesetzt. Getrennte Spieler werden aus der Reihenfolge entfernt, und die korrigierte Reihenfolge wird allen neu geschickt.</p><p><strong>Hängende Wahl (1.1.2).</strong> Nur das Spiel des aktuell Wählenden schickt die Wahl. Kommt sie nie an (sein Draft stürzte ab, die Nachricht ging verloren, sein Spiel fror ein), wählt der Host jetzt nach \"Time For Selection\" plus 6 Sekunden eine Ersatzrolle für ihn (Crewmate, bei einem Impostor einfacher Impostor), und der Draft geht weiter. Logzeile: <code>[DraftStallGuard]</code>.</p>"
          }
        },
        {
          id: "snitch-host-room",
          title: { en: "Snitch and an evil host", de: "Snitch und böser Host" },
          summary: {
            en: "An evil host was missing from the Snitch list in the meeting.",
            de: "Ein böser Host fehlte in der Snitch-Liste im Meeting."
          },
          body: {
            en: "<p>An evil host was missing from the Snitch list in the meeting, because the host's room reached every client before TOR's reset. The host now sends the room again after the meeting starts. Config: <code>[Fixes] SnitchHostRoom</code> (on by default).</p>",
            de: "<p>Ein böser Host fehlte in der Snitch-Liste im Meeting, weil sein Raum bei jedem Client vor TORs Reset ankam. Der Host schickt seinen Raum jetzt nach dem Meeting-Start erneut. Config: <code>[Fixes] SnitchHostRoom</code> (standardmäßig an).</p>"
          }
        },
        {
          id: "settings-resync",
          title: { en: "Settings sync on start", de: "Einstellungen beim Start abgleichen" },
          summary: {
            en: "When Start is pressed, the host sends every setting to all players once more.",
            de: "Beim Druck auf Start sendet der Host alle Einstellungen noch einmal an alle."
          },
          body: {
            en: "<p>The Other Roles shares all options only when a player joins and afterwards just single changes. A player who missed a packet in a wave of joins kept wrong values and played the round with other settings than the host. Since 1.1.3 the host sends everything once more during the start countdown.</p><ul><li><strong>Spread out:</strong> 200 options and 900 bytes per packet, 0.15 seconds apart. About 850 options take some 3 seconds, so nobody is flooded.</li><li><strong>Countdown waits:</strong> The countdown cannot end before the last packet is out, also when it is skipped or shortened.</li><li><strong>With Forgotten Fixes:</strong> Its paced queue sends the sync. Without it Host Tools paces it the same way. The vanilla options go along.</li></ul><p>Config: <code>[HostTools] Resync Settings On Start</code> (on by default).</p><p class='note'>It cannot repair a guest who lacks one of the host's mods: TOR's receiver stops at the first option it does not know.</p>",
            de: "<p>The Other Roles teilt alle Optionen nur, wenn ein Spieler beitritt, danach nur noch einzelne Änderungen. Wer in einer Beitrittswelle ein Paket verpasst hat, behielt falsche Werte und spielte die Runde mit anderen Einstellungen als der Host. Seit 1.1.3 sendet der Host im Start-Countdown alles noch einmal.</p><ul><li><strong>Verteilt:</strong> 200 Optionen und 900 Bytes je Paket, 0,15 Sekunden Abstand. Rund 850 Optionen brauchen etwa 3 Sekunden, niemand wird überflutet.</li><li><strong>Countdown wartet:</strong> Der Countdown kann nicht enden, bevor das letzte Paket draußen ist, auch wenn er übersprungen oder verkürzt wird.</li><li><strong>Mit Forgotten Fixes:</strong> Dessen getaktete Warteschlange übernimmt den Abgleich. Ohne taktet Host Tools genauso selbst. Die Vanilla-Optionen gehen mit.</li></ul><p>Config: <code>[HostTools] Resync Settings On Start</code> (standardmäßig an).</p><p class='note'>Einen Gast, dem eine Mod des Hosts fehlt, repariert das nicht: TORs Empfänger bricht bei der ersten unbekannten Option ab.</p>"
          }
        }
      ]
    },
    {
      id: "moved-tools",
      title: { en: "Tools from Forgotten Fixes", de: "Werkzeuge aus Forgotten Fixes" },
      intro: {
        en: "These four tools used to live in Forgotten Fixes and now come with Host Tools.",
        de: "Diese vier Werkzeuge lagen früher in Forgotten Fixes und kommen jetzt mit Host Tools."
      },
      entries: [
        {
          id: "ht-presets",
          title: { en: "Settings presets", de: "Settings-Presets" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "As many presets as you like, each with its own range of lobby sizes.",
            de: "Beliebig viele Presets, jedes mit einem eigenen Bereich an Lobbygrößen."
          },
          body: {
            en: "<p>Save as many presets as you like, covering all mod options and the Among Us settings. Each preset gets a range of lobby sizes, and Host Tools suggests it when the lobby fits. The presets are files in <code>BepInEx/config/UTS-Presets</code>.</p>",
            de: "<p>Speichere beliebig viele Presets, die alle Mod-Optionen und die Among-Us-Settings umfassen. Jedes Preset bekommt einen Bereich an Lobbygrößen, und Host Tools schlägt es vor, wenn die Lobby passt. Die Presets liegen als Dateien in <code>BepInEx/config/UTS-Presets</code>.</p>"
          }
        },
        {
          id: "ht-export",
          title: { en: "Settings export and import", de: "Settings-Export und -Import" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "File export, plus an import picker next to TOR's copy/paste string.",
            de: "Datei-Export und eine Import-Auswahl zu TORs Copy/Paste-String."
          },
          body: {
            en: "<p>Export your settings to a file and import them again with an import picker. It works alongside TOR's own copy/paste string.</p>",
            de: "<p>Exportiere deine Settings in eine Datei und importiere sie über eine Import-Auswahl wieder. Das funktioniert neben TORs eigenem Copy/Paste-String.</p>"
          }
        },
        {
          id: "ht-webconfig",
          title: { en: "Web settings page", de: "Web-Settings-Seite" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "The local browser page on 127.0.0.1; its config section now lives in the Host Tools config.",
            de: "Die lokale Browser-Seite auf 127.0.0.1; ihr Config-Abschnitt liegt jetzt in der Host-Tools-Config."
          },
          body: {
            en: "<p>The local settings page in your browser, served on <code>127.0.0.1</code>. Its <code>[WebConfig]</code> config section is now part of the Host Tools config.</p>",
            de: "<p>Die lokale Einstellungs-Seite im Browser, ausgeliefert auf <code>127.0.0.1</code>. Ihr Config-Abschnitt <code>[WebConfig]</code> steht jetzt in der Host-Tools-Config.</p>"
          }
        },
        {
          id: "ht-lobby-size",
          title: { en: "Lobby over 15", de: "Lobby über 15" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "Option 1378, /size up to 25 (experimental).",
            de: "Option 1378, /size bis 25 (experimentell)."
          },
          body: {
            en: "<p>The option <em>Maximum Lobby Size (/size)</em> (ID 1378) raises the limit, and <code>/size</code> then goes up to 25. This is experimental.</p><p>Since 1.1.2 the Create Game screen works again after a size above 15: it only knows 4 to 15 players, so it starts from 15 again, and <code>/size</code> raises the limit in the lobby as before.</p>",
            de: "<p>Die Option <em>Maximum Lobby Size (/size)</em> (ID 1378) hebt das Limit, danach geht <code>/size</code> bis 25. Das ist experimentell.</p><p>Seit 1.1.2 funktioniert der Create-Game-Bildschirm nach einer Größe über 15 wieder: Er kennt nur 4 bis 15 Spieler, startet deshalb wieder bei 15, und <code>/size</code> hebt das Limit in der Lobby wie bisher an.</p>"
          }
        }
      ]
    },
    {
      id: "new-tools",
      title: { en: "New tools", de: "Neue Werkzeuge" },
      intro: {
        en: "Six new host tools. Their files live in <code>BepInEx/config/HostTools</code>.",
        de: "Sechs neue Host-Werkzeuge. Ihre Dateien liegen in <code>BepInEx/config/HostTools</code>."
      },
      entries: [
        {
          id: "start-check",
          title: { en: "Start check", de: "Startcheck" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "One list of everything that stands in the way of a start.",
            de: "Eine Liste von allem, was einem Start im Weg steht."
          },
          body: {
            en: "<p>One list of everything that would stand in the way of starting the round.</p>",
            de: "<p>Eine Liste von allem, was einem Start der Runde im Weg steht.</p>"
          }
        },
        {
          id: "settings-log",
          title: { en: "Settings log", de: "Settings-Protokoll" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "What changed since the last round, and the last ten rounds to go back to.",
            de: "Was sich seit der letzten Runde geändert hat, und die letzten zehn Runden zum Zurückgehen."
          },
          body: {
            en: "<p>Shows what changed since the last round. The last ten rounds are kept so you can go back to one of them.</p>",
            de: "<p>Zeigt, was sich seit der letzten Runde geändert hat. Die letzten zehn Runden bleiben erhalten, damit du zu einer davon zurückgehen kannst.</p>"
          }
        },
        {
          id: "evening-plan",
          title: { en: "Evening plan", de: "Abendplan" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "Presets with a number of rounds; the next one is suggested, nothing loads by itself.",
            de: "Presets mit Rundenzahl; das nächste wird vorgeschlagen, nichts lädt von selbst."
          },
          body: {
            en: "<p>Line up presets, each with a number of rounds. The next one is suggested when it is due, but nothing loads by itself.</p>",
            de: "<p>Reihe Presets mit jeweils einer Rundenzahl auf. Das nächste wird vorgeschlagen, wenn es dran ist, aber nichts lädt von selbst.</p>"
          }
        },
        {
          id: "player-notes",
          title: { en: "Player notes", de: "Spielernotizen" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "Private notes, shown when the player joins.",
            de: "Private Notizen, die beim Beitritt des Spielers angezeigt werden."
          },
          body: {
            en: "<p>Private notes about players. A note is shown to you when that player joins the lobby.</p>",
            de: "<p>Private Notizen zu Spielern. Eine Notiz wird dir angezeigt, sobald der Spieler der Lobby beitritt.</p>"
          }
        },
        {
          id: "settings-rescue",
          title: { en: "Settings rescue", de: "Settings-Rettung" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "When you host again, the last hosted settings are offered if they differ.",
            de: "Beim erneuten Hosten werden die zuletzt gehosteten Settings angeboten, wenn sie abweichen."
          },
          body: {
            en: "<p>When you host again, the settings of your last hosted lobby are offered if they differ from the current ones.</p>",
            de: "<p>Beim erneuten Hosten werden die Settings deiner zuletzt gehosteten Lobby angeboten, wenn sie von den aktuellen abweichen.</p>"
          }
        },
        {
          id: "lobby-guard",
          title: { en: "Lobby guard", de: "Lobby-Wächter" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "Your own block list, and a hint when someone without Forgotten Fixes sits in the lobby.",
            de: "Eine eigene Sperrliste und ein Hinweis, wenn jemand ohne Forgotten Fixes in der Lobby sitzt."
          },
          body: {
            en: "<p>Keeps your own block list and warns you when someone without Forgotten Fixes sits in the lobby.</p>",
            de: "<p>Führt deine eigene Sperrliste und warnt dich, wenn jemand ohne Forgotten Fixes in der Lobby sitzt.</p>"
          }
        }
      ]
    },
    {
      id: "stats-connections",
      title: { en: "Statistics and connections", de: "Statistik und Verbindungen" },
      intro: {
        en: "A permanent record of every round you host, and a connection light per player.",
        de: "Eine dauerhafte Aufzeichnung jeder gehosteten Runde und eine Verbindungsampel je Spieler."
      },
      entries: [
        {
          id: "stats-tab",
          title: { en: "Statistics tab", de: "Statistik-Reiter" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "Every hosted round is stored for good, with one row per map.",
            de: "Jede gehostete Runde wird dauerhaft gespeichert, eine Zeile je Karte."
          },
          body: {
            en: "<p>Every round you host is stored for good in <code>BepInEx/config/HostTools/stats.tsv</code>. Per player the tab shows:</p><ul><li>rounds (of which as Impostor)</li><li><strong>early deaths</strong>: killed by someone else before the first meeting, counted over rounds as Crew or Neutral; rated from three such rounds on (yellow from 15 %, red from 30 %)</li><li>how often first victim</li><li>average time of death (game time without meetings)</li><li>survival, wins and kills</li></ul><p>There is one row per map. The period is today (from 6 am), 7 days, 30 days or everything, and you can sort by early deaths, rounds, wins or kills.</p>",
            de: "<p>Jede Runde, die du hostest, wird dauerhaft in <code>BepInEx/config/HostTools/stats.tsv</code> gespeichert. Pro Spieler zeigt der Reiter:</p><ul><li>Runden (davon als Impostor)</li><li><strong>Frühtode</strong>: vor dem ersten Meeting von jemand anderem getötet, gezählt über Runden als Crew oder Neutral; bewertet ab drei solchen Runden (gelb ab 15 %, rot ab 30 %)</li><li>wie oft erstes Opfer</li><li>durchschnittlicher Todeszeitpunkt (Spielzeit ohne Meetings)</li><li>Überleben, Siege und Kills</li></ul><p>Es gibt eine Zeile je Karte. Der Zeitraum ist heute (ab 6 Uhr), 7 Tage, 30 Tage oder alles, sortieren kannst du nach Frühtoden, Runden, Siegen oder Kills.</p>"
          }
        },
        {
          id: "connections",
          title: { en: "Connection light", de: "Verbindungsampel" },
          badges: [{ en: "Host only", de: "Nur Host" }],
          summary: {
            en: "A light per player from measured round-trips and the evening's drops (needs Forgotten Fixes).",
            de: "Eine Ampel je Spieler aus gemessenen Round-Trips und den Abbrüchen des Abends (braucht Forgotten Fixes)."
          },
          body: {
            en: "<p>Each player gets a traffic light, based on measured round-trips and the drops of the evening. As soon as a player turns red, a hint appears in the notification field (at most every 3 minutes per player).</p><p class='note'>Only this tool needs Forgotten Fixes, because every player has to answer the host's ping.</p>",
            de: "<p>Jeder Spieler bekommt eine Ampel, berechnet aus gemessenen Round-Trips und den Abbrüchen des Abends. Sobald ein Spieler rot wird, erscheint ein Hinweis im Benachrichtigungsfeld (höchstens alle 3 Minuten je Spieler).</p><p class='note'>Nur dieses Werkzeug braucht Forgotten Fixes, weil jeder Spieler das Ping des Hosts beantworten muss.</p>"
          }
        },
        {
          id: "window-look",
          title: { en: "Window look", de: "Fenster-Look" },
          summary: {
            en: "All windows use the game's menu look.",
            de: "Alle Fenster im Menü-Look des Spiels."
          },
          body: {
            en: "<p>All windows use the menu look of the game. An open window locks the game buttons behind it, and your character stands still.</p>",
            de: "<p>Alle Fenster erscheinen im Menü-Look des Spiels. Ein offenes Fenster sperrt die Spielknöpfe dahinter, und die Figur steht still.</p>"
          }
        }
      ]
    }
  ]
};

/* ============================================================================
 * UNKNOWN'S SMOKESCREEN
 * ==========================================================================*/
const SMOKESCREEN = {
  key: "smokescreen",
  name: "Unknown's Smokescreen",
  fullName: { en: "Unknown's Smokescreen: stream protection for TOR", de: "Unknown's Smokescreen: Stream-Schutz für TOR" },
  version: "1.0.0",
  allClients: false,
  repo: "https://github.com/DaUnknown-0/UnknownsSmokescreen",
  download: "https://github.com/DaUnknown-0/UnknownsSmokescreen/releases/latest",
  tagline: {
    en: "Local stream protection: in a protected round your stream only ever sees a normal Crewmate, while a capture-excluded overlay shows you your real role and HUD exactly where they always are.",
    de: "Lokaler Stream-Schutz: In einer geschützten Runde sieht dein Stream immer nur einen normalen Crewmate, während ein von der Aufnahme ausgenommenes Overlay dir deine echte Rolle und dein HUD genau dort zeigt, wo sie immer sind."
  },
  intro: {
    en: "Unknown's Smokescreen is for players who stream or record The Other Roles. In a protected round the game window, and with it OBS, always shows a <strong>Crewmate</strong>: role text, intro, task list and ghost info. Your real role and HUD appear in a second, click-through window that Windows keeps out of every capture. Only you need the mod: it sends no network messages of its own, other players notice nothing, and the Mod-Check of Forgotten Fixes ignores it. By default it protects only while the Among Us <strong>Streamer Mode</strong> is on.",
    de: "Unknown's Smokescreen ist für Spieler, die The Other Roles streamen oder aufnehmen. In einer geschützten Runde zeigt das Spielfenster, und damit OBS, immer einen <strong>Crewmate</strong>: Rollentext, Intro, Aufgabenliste und Geister-Info. Deine echte Rolle und dein HUD erscheinen in einem zweiten, klickdurchlässigen Fenster, das Windows aus jeder Aufnahme heraushält. Nur du brauchst die Mod: Sie sendet keine eigenen Netzwerknachrichten, die anderen Spieler merken nichts, und der Mod-Check von Forgotten Fixes ignoriert sie. Standardmäßig schützt sie nur, solange der <strong>Streamer-Modus</strong> von Among Us an ist."
  },
  install: {
    en: "<ol><li>Install <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> into your Among Us BepInEx setup.</li><li>Download <code>UnknownsSmokescreen.dll</code> from the latest release, or install it with the Mod Manager of <a href='useful.html'>Forgotten Fixes</a>, which also keeps it up to date.</li><li>Copy it into <code>&lt;Among Us&gt;/BepInEx/plugins/</code>. Only you need it.</li><li>Start the game, open <strong>Smokescreen...</strong> in the options (or press <strong>F3</strong>) and run the capture self test under <strong>Capture</strong> before your first stream.</li></ol><p>The settings are saved in <code>BepInEx/config/com.daunknown.smokescreen.cfg</code>.</p>",
    de: "<ol><li>Installiere <a href='https://github.com/TheOtherRolesAU/TheOtherRoles'>The Other Roles</a> in dein Among-Us-BepInEx-Setup.</li><li>Lade <code>UnknownsSmokescreen.dll</code> aus dem neuesten Release oder installiere sie über den Mod Manager von <a href='useful.html'>Forgotten Fixes</a>, der sie auch aktuell hält.</li><li>Kopiere sie nach <code>&lt;Among Us&gt;/BepInEx/plugins/</code>. Nur du brauchst sie.</li><li>Starte das Spiel, öffne <strong>Smokescreen...</strong> in den Optionen (oder drücke <strong>F3</strong>) und lass vor dem ersten Stream den Aufnahme-Selbsttest unter <strong>Aufnahme</strong> laufen.</li></ol><p>Die Einstellungen liegen in <code>BepInEx/config/com.daunknown.smokescreen.cfg</code>.</p>"
  },
  deps: {
    en: "<ul><li><strong>The Other Roles 4.8.0</strong> (hard dependency) with BepInEx IL2CPP</li><li><strong>Windows 10 version 2004 or newer</strong> with desktop composition: the private window relies on <code>WDA_EXCLUDEFROMCAPTURE</code>. Wine/Proton, Remote Desktop and virtual machines may not support it; then the private HUD stays off and the menu says why.</li><li><strong>TOR - Forgotten Fixes</strong> (optional): installs and updates Smokescreen through its Mod Manager.</li><li>Only the local player needs the mod.</li></ul>",
    de: "<ul><li><strong>The Other Roles 4.8.0</strong> (harte Abhängigkeit) mit BepInEx IL2CPP</li><li><strong>Windows 10 ab Version 2004</strong> mit Desktop-Komposition: Das private Fenster braucht <code>WDA_EXCLUDEFROMCAPTURE</code>. Wine/Proton, Remote Desktop und virtuelle Maschinen können das nicht immer; dann bleibt das private HUD aus, und das Menü sagt, warum.</li><li><strong>TOR - Forgotten Fixes</strong> (optional): installiert und aktualisiert Smokescreen über seinen Mod Manager.</li><li>Nur der lokale Spieler braucht die Mod.</li></ul>"
  },
  sections: [
    {
      id: "camera",
      title: { en: "Camera and private HUD", de: "Kamera und privates HUD" },
      intro: {
        en: "The camera gets a steady Crewmate, you get the real game. Protected are Classic and Guesser rounds of TOR.",
        de: "Die Kamera bekommt einen festen Crewmate, du bekommst das echte Spiel. Geschützt werden Classic- und Guesser-Runden von TOR."
      },
      entries: [
        {
          id: "fixed-crewmate",
          title: { en: "A fixed Crewmate for the camera", de: "Ein fester Crewmate für die Kamera" },
          summary: {
            en: "Role text, intro, task list and ghost info always show Crewmate. No random fake roles: a steady Crewmate gives viewers nothing to read.",
            de: "Rollentext, Intro, Aufgabenliste und Geister-Info zeigen immer Crewmate. Keine zufälligen Scheinrollen: Ein fester Crewmate gibt Zuschauern nichts zu deuten."
          },
          body: {
            en: "<p>The public role display stays on Crewmate: the text above your head, the task list, role information as a ghost and the whole intro from its first frame (Crewmate colour, description and sound, and a neutral line-up). Role colours and descriptions of other teams never show there. Public names stay white with no team markers, whatever your role. Kill, sabotage, vent and ability buttons are invisible on stream but keep working (<em>Hide role buttons</em>), and coloured screen flashes of role abilities are hidden from the camera (<em>Hide role flashes</em>).</p><p><strong>End screen:</strong> it shows the real winner text, colours and the unchanged TOR role summary, also to the camera.</p>",
            de: "<p>Die öffentliche Rollenanzeige bleibt auf Crewmate: der Text über dem Kopf, die Aufgabenliste, Rolleninformationen als Geist und das ganze Intro ab dem ersten Bild (Crewmate-Farbe, -Beschreibung und -Klang und eine neutrale Aufstellung). Rollenfarben und Beschreibungen anderer Teams erscheinen dort nie. Öffentliche Namen bleiben weiß und ohne Teamzeichen, egal welche Rolle du hast. Kill-, Sabotage-, Vent- und Fähigkeitsknöpfe sind im Stream unsichtbar, funktionieren aber weiter (<em>Rollenknöpfe verbergen</em>), und farbige Bildschirmblitze von Rollenfähigkeiten bleiben der Kamera verborgen (<em>Rollenblitze verbergen</em>).</p><p><strong>Endbildschirm:</strong> Er zeigt den echten Siegertext, die echten Farben und die unveränderte Rollenübersicht von TOR, auch der Kamera.</p>"
          }
        },
        {
          id: "private-hud",
          title: { en: "Private HUD: two full pictures per frame", de: "Privates HUD: zwei volle Bilder pro Frame" },
          summary: {
            en: "Every frame is rendered twice: the Crewmate version into the game window, the real view with your HUD into the protected window. F8 hides or shows it.",
            de: "Jedes Bild wird zweimal gerendert: die Crewmate-Fassung ins Spielfenster, die echte Sicht mit deinem HUD ins geschützte Fenster. F8 blendet es aus und ein."
          },
          body: {
            en: "<p>Every visible game frame is rendered twice between the same game updates, at the same resolution: the Crewmate version into the game window and the full real view with your private HUD into the protected window. The measured cost of the latest change is about 0.16 ms per frame. Click areas and ability hotkeys are unchanged.</p><ul><li><strong>F8</strong> hides or shows the private HUD. Under <strong>HUD</strong> you can switch the key to <strong>Hold</strong>: the HUD is visible only while the key is held and disappears on release, focus loss or when the chat opens.</li><li>Teams and relations in the private view come from TOR and loaded extensions, including the name adapters of Unknown's Collection.</li><li>Name tags that are switched off or changed by a disguise are respected.</li></ul>",
            de: "<p>Jedes sichtbare Spielbild wird zweimal zwischen denselben Spielupdates gerendert, in derselben Auflösung: die Crewmate-Fassung ins Spielfenster und die vollständige echte Sicht mit deinem privaten HUD ins geschützte Fenster. Gemessen kostet der letzte Umbau etwa 0,16 ms pro Bild. Klickflächen und Fähigkeitstasten bleiben unverändert.</p><ul><li><strong>F8</strong> blendet das private HUD aus und ein. Unter <strong>HUD</strong> lässt sich die Taste auf <strong>Halten</strong> stellen: Das HUD ist nur bei gedrückter Taste sichtbar und verschwindet beim Loslassen, bei Fokusverlust oder wenn der Chat aufgeht.</li><li>Teams und Beziehungen im privaten Bild kommen aus TOR und geladenen Erweiterungen, auch aus den Namensadaptern von Unknown's Collection.</li><li>Ausgeschaltete oder durch Verkleidung geänderte Namensschilder werden respektiert.</li></ul>"
          }
        },
        {
          id: "privacy",
          title: { en: "Vision, chat and sounds", de: "Sicht, Chat und Klänge" },
          summary: {
            en: "The Privacy page decides whether viewers see your real vision radius, the chat and the role sounds.",
            de: "Die Seite Privatsphäre entscheidet, ob Zuschauer deinen echten Sichtradius, den Chat und die Rollenklänge mitbekommen."
          },
          body: {
            en: "<ul><li><strong>Vision:</strong> by default you and your viewers see your original vision radius. <strong>Vision: Crew</strong> gives both the crew radius, including lights out and Trickster effects; role logic and the optional recording feed keep the original radius.</li><li><strong>Chat:</strong> private by default (button, notification, input and history), so role messages stay hidden even when they land in the normal meeting chat; viewers then do not see the meeting chat either. <strong>Chat: Public</strong> shows everything, including role logs and team chats.</li><li><strong>Private meetings</strong> (default on): the Guesser selection, the Swapper controls and the Mayor switch are only shown privately; the vote rows stay visible for viewers.</li><li><strong>Role sounds: Muted</strong> (default) silences known TOR ability sounds for the local audio output, so you do not hear them either. Public bomb sounds and alarms stay.</li><li><strong>Leak watch</strong> (default on) samples visible masked text for role words and role colours and reports hits privately. A confirmed exception stores a checksum of the exact text.</li></ul>",
            de: "<ul><li><strong>Sicht:</strong> Standardmäßig sehen du und deine Zuschauer deinen Originalradius. <strong>Sicht: Crew</strong> gibt beiden den Crew-Radius, einschließlich Lichtausfall und Trickster-Effekten; Rollenlogik und der optionale Aufnahme-Feed behalten den Originalradius.</li><li><strong>Chat:</strong> standardmäßig privat (Knopf, Benachrichtigung, Eingabe und Verlauf), Rollenmeldungen bleiben also verborgen, auch wenn sie im normalen Meeting-Chat landen; Zuschauer sehen dann auch den Meeting-Chat nicht. <strong>Chat: Öffentlich</strong> zeigt alles, auch Rollenlogs und Teamchats.</li><li><strong>Meeting privat</strong> (Standard an): Guesser-Auswahl, Swapper-Bedienung und der Mayor-Schalter erscheinen nur privat; die Abstimmungszeilen bleiben für Zuschauer sichtbar.</li><li><strong>Rollentöne: Stumm</strong> (Standard) schaltet bekannte TOR-Fähigkeitstöne für die lokale Tonausgabe stumm, du hörst sie also auch nicht. Öffentliche Bombentöne und Alarme bleiben.</li><li>Der <strong>Leckwächter</strong> (Standard an) prüft sichtbare maskierte Texte auf Rollenwörter und Rollenfarben und meldet Treffer privat. Eine bestätigte Ausnahme speichert eine Prüfsumme des exakten Texts.</li></ul>"
          }
        }
      ]
    },
    {
      id: "capture",
      title: { en: "Window and capture protection", de: "Fenster und Aufnahmeschutz" },
      intro: {
        en: "The private window only appears once Windows confirms it is excluded from capture. Check your own OBS setup before the first stream.",
        de: "Das private Fenster erscheint erst, wenn Windows bestätigt, dass es von der Aufnahme ausgenommen ist. Prüf vor dem ersten Stream dein eigenes OBS-Setup."
      },
      entries: [
        {
          id: "verified-protection",
          title: { en: "Verified protection", de: "Geprüfter Schutz" },
          summary: {
            en: "The window shows only after WDA_EXCLUDEFROMCAPTURE is set and confirmed; on failure it stays off and the menu names the cause.",
            de: "Das Fenster erscheint erst, wenn WDA_EXCLUDEFROMCAPTURE gesetzt und bestätigt ist; bei einem Fehler bleibt es aus, und das Menü nennt den Grund."
          },
          body: {
            en: "<p>The private window is click-through, follows the game's client area in physical pixels (Per-Monitor DPI Awareness V2) and only appears while the game is in the foreground. Windowed and borderless work; exclusive fullscreen switches to borderless while the private HUD is active and is restored afterwards.</p><p>The window only appears after Windows has set <code>WDA_EXCLUDEFROMCAPTURE</code> and <code>GetWindowDisplayAffinity</code> confirms it. If that fails or protection is lost later, it stays off, and the menu names the cause and a next step. <strong>Capture, Retry private HUD</strong> recreates the window without a restart.</p>",
            de: "<p>Das private Fenster ist klickdurchlässig, folgt dem Client-Bereich des Spiels in physischen Pixeln (Per-Monitor DPI Awareness V2) und erscheint nur, solange das Spiel im Vordergrund ist. Fenster und randloses Vollbild gehen; exklusives Vollbild wechselt bei aktivem privatem HUD zu randlos und wird danach wiederhergestellt.</p><p>Das Fenster erscheint erst, wenn Windows <code>WDA_EXCLUDEFROMCAPTURE</code> gesetzt hat und <code>GetWindowDisplayAffinity</code> das bestätigt. Scheitert das oder geht der Schutz später verloren, bleibt es aus, und das Menü nennt den Grund und einen nächsten Schritt. <strong>Aufnahme, Erneut versuchen</strong> legt das Fenster ohne Neustart neu an.</p>"
          }
        },
        {
          id: "self-test",
          title: { en: "Capture self test", de: "Aufnahme-Selbsttest" },
          summary: {
            en: "Three capture paths are checked with synthetic pixels; at least two must pass, and any visible private sample blocks the HUD.",
            de: "Drei Aufnahmewege werden mit künstlichen Pixeln geprüft; mindestens zwei müssen bestehen, und jede sichtbare private Probe sperrt das HUD."
          },
          body: {
            en: "<p>Under <strong>Capture</strong> in the main menu you start the test by hand, one try per key press. Three capture paths are checked with synthetic pixels only: green means the path captured the open control before and during the private sample, red means the private sample was visible, grey means no clear result. At least two paths must pass, and any red result blocks the private HUD. The result is stored per layout, and no images are saved.</p><p class='note'>Before your first stream, also check your real OBS scene locally: game capture, window capture and display capture separately. The private overlay must be visible on your monitor and absent from every live source. A change of monitor, source or driver can change the result.</p>",
            de: "<p>Unter <strong>Aufnahme</strong> im Hauptmenü startest du den Test von Hand, ein Versuch pro Tastendruck. Drei Aufnahmewege werden nur mit künstlichen Pixeln geprüft: Grün heißt, der Weg hat die offene Kontrolle vor und während der privaten Probe erfasst, Rot heißt, die private Probe war sichtbar, Grau heißt, kein eindeutiges Ergebnis. Mindestens zwei Wege müssen bestehen, und jedes rote Ergebnis sperrt das private HUD. Das Ergebnis wird je Layout gespeichert, Bilder werden keine gespeichert.</p><p class='note'>Prüf vor dem ersten Stream auch deine echte OBS-Szene lokal: Spielaufnahme, Fensteraufnahme und Bildschirmaufnahme einzeln. Das private Overlay muss auf deinem Monitor sichtbar sein und in jeder Live-Quelle fehlen. Ein Wechsel von Monitor, Quelle oder Treiber kann das Ergebnis ändern.</p>"
          }
        },
        {
          id: "obs-watch",
          title: { en: "OBS watcher", de: "OBS-Wächter" },
          summary: {
            en: "Every three seconds it looks for OBS, Streamlabs and XSplit and warns privately if protection is expected to fail or the feed is released.",
            de: "Alle drei Sekunden sucht er nach OBS, Streamlabs und XSplit und warnt privat, wenn der Schutz voraussichtlich versagt oder der Feed freigegeben ist."
          },
          body: {
            en: "<p>The OBS watcher (<code>Capture / ObsWatch</code>, default on) looks for known process names every three seconds, among them OBS, Streamlabs and XSplit. If a protection problem is expected or the recording feed is released, a separate, capture-protected window warns you over the game. Finding a process says nothing about whether you are live or which scene is active. Overlays of other mods drawn with IMGUI are not covered by the private HUD; hide it with F8 to use such menus.</p>",
            de: "<p>Der OBS-Wächter (<code>Capture / ObsWatch</code>, Standard an) sucht alle drei Sekunden nach bekannten Prozessnamen, darunter OBS, Streamlabs und XSplit. Ist ein Schutzproblem zu erwarten oder der Aufnahme-Feed freigegeben, warnt dich ein eigenes, aufnahmegeschütztes Fenster über dem Spiel. Ein gefundener Prozess sagt nichts darüber, ob du live bist oder welche Szene läuft. Overlays anderer Mods, die mit IMGUI gezeichnet werden, deckt das private HUD nicht ab; für solche Menüs blendest du es mit F8 aus.</p>"
          }
        }
      ]
    },
    {
      id: "recording",
      title: { en: "Separate local recording", de: "Getrennte lokale Aufnahme" },
      intro: {
        en: "For a separate local recording of the real picture. Off by default, and never meant for a live scene.",
        de: "Für eine getrennte lokale Aufnahme des echten Bilds. Standardmäßig aus und nie für eine Live-Szene gedacht."
      },
      entries: [
        {
          id: "recording-feed",
          title: { en: "Recording feed", de: "Aufnahme-Feed" },
          summary: {
            en: "An optional window with the real picture. Every game start begins locked; it needs Allow feed and a click on Unlock feed.",
            de: "Ein optionales Fenster mit dem echten Bild. Jeder Spielstart beginnt gesperrt; es braucht Feed erlauben und einen Klick auf Feed freigeben."
          },
          body: {
            en: "<p><strong>Allow feed</strong> (<code>Overlay / RecordingFeed</code>, default off) permits a manual unlock under <strong>Capture, Unlock feed</strong>. Every new game instance starts locked. Only the unlock opens a capturable window with the real camera picture; it starts minimised, keeps the aspect ratio and runs at 5 to 30 fps (default 15). <strong>Lock feed</strong> or switching the permission off closes it, and every profile switch locks it again.</p><p class='note'>Use it only for a separate local recording. The window must never be part of the live scene and must stay off the streamed screen.</p>",
            de: "<p><strong>Feed erlauben</strong> (<code>Overlay / RecordingFeed</code>, Standard aus) ermöglicht die manuelle Freigabe unter <strong>Aufnahme, Feed freigeben</strong>. Jede neue Spielinstanz startet gesperrt. Erst die Freigabe öffnet ein aufnehmbares Fenster mit dem echten Kamerabild; es startet minimiert, hält das Seitenverhältnis und läuft mit 5 bis 30 Bildern pro Sekunde (Standard 15). <strong>Feed sperren</strong> oder das Abschalten der Erlaubnis schließt es, und jeder Profilwechsel sperrt es wieder.</p><p class='note'>Nur für eine getrennte lokale Aufnahme verwenden. Das Fenster gehört niemals in die Live-Szene und muss vom gestreamten Bildschirm fernbleiben.</p>"
          }
        },
        {
          id: "replay-buffer",
          title: { en: "Replay buffer", de: "Rückblick-Puffer" },
          summary: {
            en: "Up to 30 seconds of the real view in memory, saved as an image sequence with a player page after the round.",
            de: "Bis zu 30 Sekunden echte Sicht im Speicher, nach der Runde als Bildfolge mit Abspielseite gespeichert."
          },
          body: {
            en: "<p><code>Capture / DelayedReplay</code> (default off) keeps up to 30 seconds of the original view without sound in memory during protected rounds: at most 3 frames per second at up to 480 x 270, about 45 MiB. After the result, <strong>Save replay as image sequence</strong> writes the pictures and <code>Wiederholung.html</code> to <code>BepInEx/SmokescreenReplays</code>. A new round or an abort discards the buffer. The files contain your real view, including visible names and private HUD elements.</p>",
            de: "<p><code>Capture / DelayedReplay</code> (Standard aus) hält in geschützten Runden bis zu 30 Sekunden Originalsicht ohne Ton im Speicher: höchstens 3 Bilder pro Sekunde mit bis zu 480 x 270, etwa 45 MiB. Nach dem Ergebnis schreibt <strong>Rückblick als Bildfolge speichern</strong> die Bilder und <code>Wiederholung.html</code> nach <code>BepInEx/SmokescreenReplays</code>. Eine neue Runde oder ein Abbruch verwirft den Puffer. Die Dateien enthalten deine echte Sicht, samt sichtbarer Namen und privater HUD-Elemente.</p>"
          }
        }
      ]
    },
    {
      id: "viewers",
      title: { en: "Viewers", de: "Zuschauer" },
      intro: {
        en: "Optional extras for the audience: a results page for OBS and a short explanation in the game window.",
        de: "Optionale Extras fürs Publikum: eine Ergebnisseite für OBS und eine kurze Erklärung im Spielfenster."
      },
      entries: [
        {
          id: "browser-page",
          title: { en: "OBS browser page", de: "OBS-Browserseite" },
          summary: {
            en: "A local page that stays empty during the round and shows names and real roles after the end screen.",
            de: "Eine lokale Seite, die während der Runde leer bleibt und nach dem Endbildschirm Namen und echte Rollen zeigt."
          },
          body: {
            en: "<p>Under <strong>Viewers</strong> you can switch on a local <strong>OBS browser page</strong> (<code>Viewers / BrowserSource</code>, default off). Add the address shown in the menu, by default <code>http://127.0.0.1:18765/</code> (it also answers on <code>localhost</code>), as a browser source in OBS. During the round it stays empty; after the end screen it shows the player names and real TOR roles of the finished round until the next round starts. The page follows the game language (English or German), listens only on the local machine and uses no external resources. If the port is taken, pick another in the menu.</p>",
            de: "<p>Unter <strong>Zuschauer</strong> lässt sich eine lokale <strong>OBS-Browserseite</strong> einschalten (<code>Viewers / BrowserSource</code>, Standard aus). Die im Menü gezeigte Adresse, standardmäßig <code>http://127.0.0.1:18765/</code> (sie antwortet auch auf <code>localhost</code>), kommt als Browserquelle in OBS. Während der Runde bleibt sie leer; nach dem Endbildschirm zeigt sie die Spielernamen und echten TOR-Rollen der beendeten Runde, bis die nächste beginnt. Die Seite folgt der Spielsprache (Englisch oder Deutsch), lauscht nur auf dem eigenen Rechner und nutzt keine externen Quellen. Ist der Port belegt, wählst du im Menü einen anderen.</p>"
          }
        },
        {
          id: "viewer-hint",
          title: { en: "Viewer hint", de: "Zuschauerhinweis" },
          summary: {
            en: "A short text in the game window that explains the fixed Crewmate and the missing ability buttons, the same for every role.",
            de: "Ein kurzer Text im Spielfenster, der den festen Crewmate und die fehlenden Fähigkeitsknöpfe erklärt, gleich für jede Rolle."
          },
          body: {
            en: "<p><code>Viewers / Explanation</code> (default off) shows a role-free explanation at the top or bottom of the game window (<code>ExplanationPosition</code>). The text is the same for every role, so it gives nothing away. It disappears in minigames and at the end of the round.</p>",
            de: "<p><code>Viewers / Explanation</code> (Standard aus) zeigt eine rollenfreie Erklärung oben oder unten im Spielfenster (<code>ExplanationPosition</code>). Der Text ist für jede Rolle gleich, verrät also nichts. In Minispielen und am Rundenende verschwindet er.</p>"
          }
        }
      ]
    },
    {
      id: "settings",
      title: { en: "Settings and profiles", de: "Einstellungen und Profile" },
      intro: {
        en: "Everything can be changed in the game: the Smokescreen... button in the Among Us options or F3.",
        de: "Alles lässt sich im Spiel ändern: der Knopf Smokescreen... in den Optionen von Among Us oder F3."
      },
      entries: [
        {
          id: "menu",
          title: { en: "The menu and output profiles", de: "Das Menü und die Ausgabeprofile" },
          summary: {
            en: "Open it from the options (main menu, lobby, Esc menu) or with F3; F5 switches the output profile and locks a released feed.",
            de: "Öffnen über die Optionen (Hauptmenü, Lobby, Esc-Menü) oder mit F3; F5 wechselt das Ausgabeprofil und sperrt einen freigegebenen Feed."
          },
          body: {
            en: "<p>The menu uses the look of the game's options, is operated with the mouse and closes with Esc. Changes apply at once and are saved. To bind a key, click its button and press the key (Esc cancels). The menu is normal game UI and visible on stream, but it only shows settings and neutral states (\"Protection: active\", \"Private HUD: capture-protected\"), never your role or team.</p>" + tbl(["Profile", "Optional outputs allowed"], [
              ["Custom", "Feed, replay and viewer outputs as configured. Default."],
              ["Live", "Replay and the configured viewer outputs; feed locked."],
              ["Recording only", "Manually released feed and the configured replay; viewer outputs off."],
              ["Private play", "Only the private, capture-protected HUD; feed, replay and viewer outputs off."]
            ]) + "<p>Role mask, public mask, the Streamer Mode binding and the manual mask switches apply in every profile.</p>",
            de: "<p>Das Menü übernimmt den Look der Spieloptionen, wird mit der Maus bedient und mit Esc geschlossen. Änderungen wirken sofort und werden gespeichert. Eine Taste belegst du, indem du auf ihren Knopf klickst und die Taste drückst (Esc bricht ab). Das Menü ist normales Spiel-UI und im Stream sichtbar, zeigt aber nur Einstellungen und neutrale Zustände (\"Schutz: aktiv\", \"Privates HUD: aufnahmegeschützt\"), nie Rolle oder Team.</p>" + tbl(["Profil", "Erlaubte optionale Ausgaben"], [
              ["Eigene Einstellungen (Custom)", "Feed, Rückblick und Zuschauerausgaben wie eingestellt. Standard."],
              ["Live", "Rückblick und die eingestellten Zuschauerausgaben; Feed gesperrt."],
              ["Nur Aufnahme (Recording)", "Manuell freigegebener Feed und der eingestellte Rückblick; Zuschauerausgaben aus."],
              ["Privat spielen (Private)", "Nur das private, aufnahmegeschützte HUD; Feed, Rückblick und Zuschauerausgaben aus."]
            ]) + "<p>Rollenmaske, öffentliche Maske, die Bindung an den Streamer-Modus und die manuellen Maskenschalter gelten in jedem Profil.</p>"
          }
        },
        {
          id: "config",
          title: { en: "Config file", de: "Config-Datei" },
          summary: {
            en: "All settings in BepInEx/config/com.daunknown.smokescreen.cfg, with their defaults.",
            de: "Alle Einstellungen in BepInEx/config/com.daunknown.smokescreen.cfg, mit ihren Standardwerten."
          },
          body: {
            en: tbl(["Setting", "Default", "What it does"], [
              ["General / Enabled", "true", "Turns protection on."],
              ["General / OnlyInStreamerMode", "true", "Protect only while the Among Us Streamer Mode is on."],
              ["General / MenuKey", "F3", "Opens and closes the menu."],
              ["Profiles / Active", "Custom", "Active output profile."],
              ["Profiles / SwitchKey", "F5", "Switches to the next output profile."],
              ["Mask / HideRoleButtons", "true", "Hides role buttons from the camera."],
              ["Mask / HideRoleFlashes", "true", "Shows role flashes only privately."],
              ["Overlay / PrivateOverlay", "true", "Shows the private real HUD."],
              ["Overlay / ToggleKey", "F8", "Shows or hides the private HUD."],
              ["Overlay / HoldKey", "false", "Shows the HUD only while the key is held."],
              ["Overlay / FramesPerSecond", "15", "Target rate of the released recording feed."],
              ["Overlay / RecordingFeed", "false", "Permission for the manual unlock of the capturable feed window."],
              ["Capture / ObsWatch", "true", "Private warning on capture programs and protection problems."],
              ["Capture / DelayedReplay", "false", "Buffers the real view for a later image export."],
              ["Viewers / BrowserSource", "false", "Local OBS browser page with the roles after the round."],
              ["Viewers / Port", "18765", "Port on 127.0.0.1."],
              ["Viewers / Explanation", "false", "Role-free viewer hint in the game window."],
              ["Viewers / ExplanationPosition", "Top", "Hint at the top or the bottom."]
            ]),
            de: tbl(["Einstellung", "Standard", "Funktion"], [
              ["General / Enabled", "true", "Schaltet den Schutz ein."],
              ["General / OnlyInStreamerMode", "true", "Nur schützen, solange der Streamer-Modus von Among Us an ist."],
              ["General / MenuKey", "F3", "Öffnet und schließt das Menü."],
              ["Profiles / Active", "Custom", "Aktives Ausgabeprofil."],
              ["Profiles / SwitchKey", "F5", "Wechselt zum nächsten Ausgabeprofil."],
              ["Mask / HideRoleButtons", "true", "Verbirgt Rollenknöpfe vor der Kamera."],
              ["Mask / HideRoleFlashes", "true", "Zeigt Rollenblitze nur privat."],
              ["Overlay / PrivateOverlay", "true", "Zeigt das private echte HUD."],
              ["Overlay / ToggleKey", "F8", "Blendet das private HUD ein und aus."],
              ["Overlay / HoldKey", "false", "Zeigt das HUD nur bei gedrückter Taste."],
              ["Overlay / FramesPerSecond", "15", "Zielrate des freigegebenen Aufnahme-Feeds."],
              ["Overlay / RecordingFeed", "false", "Erlaubnis zur manuellen Freigabe des aufnehmbaren Feed-Fensters."],
              ["Capture / ObsWatch", "true", "Privater Hinweis bei Aufnahmeprogrammen und Schutzproblemen."],
              ["Capture / DelayedReplay", "false", "Puffert die echte Sicht für einen späteren Bildexport."],
              ["Viewers / BrowserSource", "false", "Lokale OBS-Browserseite mit den Rollen nach der Runde."],
              ["Viewers / Port", "18765", "Port auf 127.0.0.1."],
              ["Viewers / Explanation", "false", "Rollenfreier Zuschauerhinweis im Spielfenster."],
              ["Viewers / ExplanationPosition", "Top", "Hinweis oben oder unten."]
            ])
          }
        },
        {
          id: "limits",
          title: { en: "Limits", de: "Grenzen" },
          summary: {
            en: "Visible actions stay visible, IMGUI menus of other mods are missing from the private picture, and new role objects of other mods are not covered automatically.",
            de: "Sichtbare Handlungen bleiben sichtbar, IMGUI-Menüs anderer Mods fehlen im privaten Bild, und neue Rollenobjekte anderer Mods sind nicht automatisch abgedeckt."
          },
          body: {
            en: "<ul><li>Visible actions such as killing, transforming, movement and publicly visible effects can still give your role away. The fixed public role does not change your real role.</li><li>IMGUI menus of other mods are drawn outside the camera stack and are missing from the private picture; hide the private window with F8 to use them.</li><li>Camera components and command buffers of other mods can be missing from the private picture, and new role objects of other mod versions are not covered automatically. Mods can register their own objects through the public <code>UnknownsSmokescreen.PrivateVisuals</code> API (version 1): <code>RegisterRenderer</code>, <code>RegisterTree</code>, <code>RegisterText</code> and <code>Unregister</code>.</li><li>The first opening of the capture watcher can take about 57 ms.</li></ul>",
            de: "<ul><li>Sichtbare Handlungen wie Töten, Verwandeln, Bewegung und öffentlich sichtbare Effekte können deine Rolle weiter verraten. Die feste öffentliche Rolle ändert deine echte Rolle nicht.</li><li>IMGUI-Menüs anderer Mods werden außerhalb des Kamerastapels gezeichnet und fehlen im privaten Bild; für sie blendest du das private Fenster mit F8 aus.</li><li>Kamerakomponenten und CommandBuffer anderer Mods können im privaten Bild fehlen, und neue Rollenobjekte anderer Mod-Versionen sind nicht automatisch abgedeckt. Mods können eigene Objekte über die öffentliche Schnittstelle <code>UnknownsSmokescreen.PrivateVisuals</code> (Version 1) anmelden: <code>RegisterRenderer</code>, <code>RegisterTree</code>, <code>RegisterText</code> und <code>Unregister</code>.</li><li>Das erste Öffnen des Aufnahme-Wächters kann etwa 57 ms dauern.</li></ul>"
          }
        }
      ]
    }
  ]
};

const MODS = { chance: CHANCE, hosttools: HOSTTOOLS, useful: USEFUL, unknowns: UNKNOWNS, nightfall: NIGHTFALL, atlas: ATLAS, halloween: HALLOWEEN, smokescreen: SMOKESCREEN };
