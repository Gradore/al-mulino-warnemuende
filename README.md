# Ristorante al Mulino – Website

Statische, eigenständig auf GitHub Pages lauffähige Website für das Ristorante al Mulino in Rostock-Warnemünde. Die bestehende Restaurantseite bleibt bis zur gesonderten Umstellung unberührt.

## Dateien

- `index.html`, `styles.css`, `app.js`: direkt auslieferbare Website, ohne Framework und ohne Build-Abhängigkeiten.
- `assets/`: Original-Logo, ausgewählte vorhandene Restaurantfotos und die sieben Seiten der bisher veröffentlichten Speisekarte.
- `menu-data.mjs` und `build.mjs`: Speisekartendaten und HTML-Generator. Die generierte `index.html` wird eingecheckt, GitHub Pages braucht keinen Build.
- `DESIGN.md`: Gestaltungs- und Bewegungsentscheidungen.

## Inhalte ändern

Gerichte, Beschreibungen und Preise in `menu-data.mjs` ändern; bei Änderungen an anderen Seitentexten das Template in `build.mjs` ändern. Danach `node build.mjs` im Projektordner ausführen und die erzeugte `index.html` mit einchecken. Speisekartenbilder in `assets/menu/` ersetzen, wenn das Restaurant neue Originalseiten bereitstellt.

## Vor der Verwendung unter der offiziellen Domain

1. Öffnungszeiten, Preise, saisonale Empfehlungen und Allergene mit dem Restaurant abgleichen. Bisherige Website: So–Do 12–21 Uhr, Fr/Sa 12–22 Uhr; Reservierungsportal: täglich 11:30–22 Uhr. Bis zur Klärung werden keine Öffnungszeiten in strukturierten Daten ausgegeben.
2. `noindex, nofollow` aus dem HTML-Template entfernen; kanonische URL, Open-Graph-Bild, Sitemap und bestehende URLs auf die tatsächliche Domain abstimmen. Frühere Unterseiten auf passende neue Ziele weiterleiten.
3. Die verlinkten rechtlichen Angaben für den tatsächlichen Betrieb und Hosting prüfen. Die Vorschau verweist auf Impressum und Datenschutz der vorhandenen Seite und lädt keine Karte, Webfonts oder Tracking-Skripte von Drittanbietern ein. Reservierung und Bestellung öffnen die bestehenden externen Anbieter.
4. Aktuelle Bilder und Rechte zur Veröffentlichung sowie Reservierungs- und Bestellabläufe prüfen.

Quelle für Restaurantdaten und Karte: bisherige Website, Stand 2. Dezember 2026. Suchmaschinenoptimierung und strukturierte Daten sind vorbereitet; Sichtbarkeit oder Rankings wurden nicht gemessen.
