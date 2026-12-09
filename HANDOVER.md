# Übergabe: Xelo Trend-Atelier (für Claude Code auf dem Mac Mini)

Stand: 2026-12-09. Branch: `claude/nifty-albattani-540rkw` (alles committet und gepusht).

## Was existiert
**Xelo Trend-Atelier** ist ein Ein-Datei-Web-App (`linkedin-studio/index.html`, ca. 170 KB mit eingebetteten Schriften), veröffentlicht als claude.ai-Artifact:
- URL: https://claude.ai/artifact/2UUdKMuEvuD525HHnqFUBz
- Slug: `0bef3ee4-1e9e-4bc2-ad93-12af9bed0d99` (veröffentlichen mit `publish_files`, `base_version` = live Version, vorher `get_artifact`)
- Zweck: LinkedIn-Wachstum für den Design-Kanal "Open Spirits Design" (Markenbranding für Inhaber/Gründer). Posts auf Englisch, in der Stimme des Nutzers.
- Ablauf: sechs Format-Slots (Trend-Riding, News-Jacking, Brand-Jacking, Name-Jacking, Hot Take, Meme), je eigene vidIQ-X-Suche (5 Credits pro Suche, ca. 85 Credits übrig, Reset 4.1.2027). Post bauen, Bild wählen, Vorschau, "Freigeben und planen" (Metricool).
- Bild: wird als SVG im Browser erzeugt (7 Vorlagen), PNG 1080x1350. Beim Planen wird es automatisch über Google Drive hochgeladen und per Link an Metricool übergeben (getestet, läuft). Schlägt der Upload fehl, wird nichts an Metricool gesendet.
- Planen: Metricool, Marke "Open Spirits Design" (blogId 7742858), Zeitzone America/Santo_Domingo, Modus Push, Auto oder Entwurf.
- Blog: Knopf "Als Blog ausbauen" baut aus dem Post einen Artikel (700 bis 1000 Wörter, Englisch) und lädt `<slug>.md` + `<slug>.png`. Format: siehe `blog-export/README.md`.
- Daten: pro Nutzer in der Artifact-DB, Dokument `data/users/<uid>/studio`.

## Wichtige technische Lehren (nicht wieder darüber stolpern)
- DB-Snapshot-Daten sind eingefroren: immer tief klonen (`JSON.parse(JSON.stringify(snap.data()))`). Nach `await` das Draft neu per id suchen.
- `[hidden]{display:none!important}` wird gebraucht.
- Modell-/Connector-Text immer mit `esc()` ausgeben. Links nur wenn `https://`.
- Das Artifact deklariert die Connectors: vidIQ (`vidiq_x_trending_post_search`), Metricool (getBrandSettings, getBestTimeToPostByNetwork, createScheduledPost), Google Drive (create_file, share_file). Neue Connector-Tools: erst `declare_capabilities`, dann veröffentlichen.
- Tests: Playwright mit gestubbtem `window.claude` (Beispiele nicht im Repo).

## Design-Regeln (vom Nutzer entschieden)
- UI: Hintergrund Schwarz #000103, Karten Dunkelgrün #08252A mit dünnem Teal-Rand #17474D, aktive Karte nur dünner Orange-Rand. Lesetext Roboto Light 300, 13 px, Zeilenabstand 22,5 px. Titel/Labels in Economica und Chakra Petch, Zahlen in Turret Road, nur kurze Elemente. Keine fetten Schriften im Lesetext. Alles ruhig, wenig Farbe.
- Grafiken: siehe `.claude/skills/open-spirits-visual-style/SKILL.md` (Palette, Formen, Schriften, Verbote).
- Posts: siehe `.claude/skills/linkedin-growth-posts/SKILL.md`.

## Nächste Aufgabe: Blog automatisch auf die Website
Ziel des Nutzers: Ein Klick im Cockpit, der Blogartikel steht danach automatisch auf der Website, im Design der Website. Kein Hin und Her, keine Dateien von Hand verschieben.
- Die Website liegt bei **Namecheap** (nicht Netlify). Typ noch zu klären: WordPress, selbst gebaut (HTML) oder Baukasten.
- Vorschlag: Cockpit legt `.md` + `.png` in einen Drive-Ordner (Upload funktioniert schon). Ein Automat (Make) übernimmt:
  - WordPress: Make-Modul legt den Beitrag direkt an (Anwendungspasswort nötig).
  - Selbst gebaut: Make legt die Dateien in ein GitHub-Repo, eine GitHub Action baut die Blogseiten im Website-Design und lädt sie per FTP nach Namecheap (FTP-Daten als GitHub-Secrets, nie im Chat).
  - Alternative ohne Make: Das Cockpit ruft direkt eine Schnittstelle auf, wenn eine passende Connector-Tür existiert.
- Vor dem Veröffentlichen immer Vorschau und Freigabe durch den Nutzer.
- Der Nutzer hat wenig Tokens und mag keine Rückfragen und kein Hin und Her. Kurze, klare, kopierbare Antworten auf Deutsch. Ehrlich antworten.

## Offene Kleinigkeiten
- Profil: X-Namen für Name-Jacking eintragen (Feld "Namen, denen dein Wunschkunde auf X folgt"). Der Nutzer sucht Namen.
- Planer zeigt für den ersten Juice-Post noch die alte Zeit (nur Anzeige).
- Metricool: Testentwurf "TEST Bildübergabe, bitte ignorieren" (20.1.2027) von Hand löschen.
