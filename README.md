# Ordo Missæ - Tridentinische Messe

Eine schön formatierte Webseite des Ordo Missæ der traditionellen lateinischen Messe im FSSP-Stil.

## 🎯 Features

- **FSSP-ähnliches Design**: Traditionelle liturgische Formatierung mit liturgischen Farben
- **Kapitel-Navigation**: Sidebar mit Sprunglinks zu allen Kapiteln
- **Scroll-Spy**: Aktuelle Position wird in Navigation und Indikator angezeigt
- **Dialog-Formatierung**: ℣ (Priester) und ℟ (Volk) automatisch farblich hervorgehoben
- **Interaktive Erklärungen**: Button zum Ein-/Ausblenden aller Erklärungen (Blockquotes)
- **Responsive Design**: Optimiert für Desktop, Tablet und Smartphone  
- **Druckfreundlich**: Spezielle Print-Styles für sauberen Ausdruck
- **Zweisprachig**: Lateinischer Text mit deutscher Übersetzung in Tabellen
- **Barrierefreundlich**: Keyboard-Navigation und Screen-Reader-Unterstützung

## 🛠️ Installation & Build

### Voraussetzungen

1. **Pandoc installieren**: https://pandoc.org/installing.html
   - Windows: `winget install pandoc` oder Download von der Website
   - Ubuntu/Debian: `sudo apt install pandoc`
   - macOS: `brew install pandoc`

### Website generieren

```bash
# Build-Script ausführen
./build.sh
```

Das generiert eine `index.html` Datei, die du in jedem Browser öffnen kannst.

## 📁 Projektstruktur

```
ordo-missae/
├── Ordo Missæ.md     # Hauptdatei mit dem liturgischen Text
├── style.css         # FSSP-Stil CSS
├── script.js         # JavaScript für Toggle-Funktionalität  
├── build.sh          # Build-Script
├── index.html        # Generierte Website (nach dem Build)
└── README.md         # Diese Datei
```

## 🎨 Design-Features

- **Liturgische Farben**: Dunkles Rot (#8B0000) wie FSSP
- **Goldene Akzente**: Für Rahmen und Hervorhebungen
- **Elegante Typografie**: Times New Roman für traditionellen Look
- **Beige Erklärungskästen**: Für liturgische Anmerkungen
- **Hover-Effekte**: Interaktive Tabellen und Buttons

## 🔧 Anpassungen

### CSS anpassen
Bearbeite `style.css` um Farben, Schriftarten oder Layout zu ändern:

```css
:root {
    --primary-color: #8B0000;  /* FSSP Rot */
    --border-color: #D4AF37;   /* Gold */
    --blockquote-bg: #F5F5DC;  /* Beige für Erklärungen */
}
```

### JavaScript-Features
Das `script.js` bietet:
- Toggle-Button für alle Erklärungen
- Keyboard-Shortcuts (Ctrl+E oder Alt+E)
- LocalStorage für Benutzereinstellungen
- Fade-In/Out Animationen

## 🚀 Deployment auf GitHub Pages

1. Repository auf GitHub erstellen
2. Dateien committen und pushen:
   ```bash
   git add .
   git commit -m "Add Ordo Missae website"
   git push origin main
   ```
3. In GitHub: Settings → Pages → Deploy from branch → main
4. GitHub generiert automatisch die URL

## 🖱️ Bedienung

### Navigation
- **☰ Button**: Oben links für Kapitel-Navigation
- **Hierarchisch**: Hauptkapitel (H2) und Unterkapitel (H3)
- **Ausklappbar**: Unterkapitel nur sichtbar wenn Hauptkapitel aktiv
- **Scroll-Spy**: Aktuelle Sektion wird automatisch hervorgehoben und ausgeklappt
- **Keyboard**: `Ctrl+N` oder `Alt+N` für Navigation, `Escape` zum Schließen

### Erklärungen
- **📖 Button**: Oben rechts zum Ein-/Ausblenden der Erklärungen
- **Keyboard**: `Ctrl+E` oder `Alt+E` für Toggle

### Dialog-Hervorhebung
- **℣ (Versicle)**: Priester-Symbole in goldenem Braun (beide Spalten)
- **℟ (Response)**: Volk-Symbole in dezentem Blau (beide Spalten)
- **Einheitliche Tabellen**: Alle Spalten exakt 50% Breite für ordentliche Ausrichtung
- **Subtile Hinterlegung**: Sehr dezente Färbung der gesamten Dialogzeilen

### Weitere Features
- **Mobile**: Buttons werden für Touch optimiert angezeigt
- **Print**: Automatisch optimiert für Ausdruck
- **Indikator**: Unten zeigt aktuelles Kapitel beim Scrollen

*Ad Majorem Dei Gloriam* ✠

## 📖 Quelle

 Ordo Missae. Die Ordnung der heiligen Messe nach der außerordentlichen Form des Römischen Ritus
 Herausgegeben von P. Martin Ramm FSSP
 Priesterbruderschaft St. Petrus, Thalwil 2021
 ISBN: 978-3-96316-040-0