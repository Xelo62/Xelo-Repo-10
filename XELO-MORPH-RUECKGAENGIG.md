# XELO MORPH: so geht es zurück auf den Stand vor dem Bild-Update

**Alter Stand (sicher markiert):**
- Gesicherter Branch auf GitHub: `archiv/xelo-morph-vor-bild-update` (nicht verändern, nicht löschen)
- Commit: `5964de1`
- Netlify-Deploy dieses Stands: `6b0ef5e37b11e6f9aa8ed9f2`

Das ist die Version mit Effekt-Mischen, Beat-Pumpen, automatischem Speichern,
Video-Export in 480p/720p/1080p, aber noch ohne Bilder und ohne Reiter.

## Zurückgehen
Sag Claude einfach:

> Bitte setze XELO MORPH auf den Stand vor dem Bild-Update zurück und deploye ihn.

Claude holt dann die Datei aus dem gesicherten Branch und stellt sie wieder online.

Wer es selbst machen will (im Ordner des Repos):

```bash
git fetch origin archiv/xelo-morph-vor-bild-update
git checkout origin/archiv/xelo-morph-vor-bild-update -- xelo-morph/index.html
git commit -m "XELO MORPH: zurueck auf Stand vor dem Bild-Update"
git push origin claude/fervent-clarke-ghr4me
```

Danach die Seite wie gewohnt auf Netlify deployen.

## Gespeicherte Einstellungen im Browser
Die alte Version versteht die neuen Bild-Einstellungen nicht, ignoriert sie aber
einfach. Es geht nichts kaputt. Mit dem Knopf »Neu« wird alles gelöscht.
