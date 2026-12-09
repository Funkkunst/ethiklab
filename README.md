# EthikLab

Der Ethik-Stoff der **Klasse 9 (G9)** als interaktive Lernseite – kostenlos, ohne Anmeldung, ohne Server.

## Inhalt

- **10 Themen** – Was ist Ethik?, Glück und gutes Leben, Freiheit und Verantwortung, Menschenwürde, Gerechtigkeit, Religionen und Toleranz, Natur- und Tierethik, Medizinethik, Technik und KI, Frieden und Zivilcourage
- **60 Quizfragen** mit Begründung, XP, Kombos und Themenfortschritt
- **Zeitstrahl** mit 44 Stationen von Sokrates bis zum EU AI Act, filterbar und durchsuchbar
- **Quellenlabor** mit 8 philosophischen Texten und der Methode Klären–Prüfen–Abwägen
- **Dilemmalabor** mit 6 Fällen (Heinz, Trolley, Klimaflug, Whistleblowing, Organspende, Toleranzgrenze) und vier ethischen Perspektiven
- **66 Fachbegriffe** als durchsuchbare Liste und Karteikartenmodus
- **Training** mit Schnellrunde, Denkraum-Training und Klausursimulation (20 Fragen, 15 Minuten, Note)
- **4 Lernvideos** – Was ist Ethik?, Heinz-Dilemma, Kants kategorischer Imperativ, Trolley-Problem (zusammen ca. 6 Minuten)
- **Fortschritt** lokal im Browser (localStorage), Abzeichen und Serie

## Struktur

```
index.html
assets/css/style.css
assets/js/data.js       # Themen, Quiz, Zeitstrahl, Quellen, Dilemmata, Glossar, Videos
assets/js/app.js        # Router, Quiz-Engine, Quellen, Dilemma, Videos, Karteikarten
assets/js/labs.js       # gemeinsamer Lab-Netzwerk-Umschalter
assets/videos/          # 4 Lernvideos (MP4) + Poster
videos/index.html       # kurze Weiterleitung auf /#/videos
video-build/            # HyperFrames-Quellen und Sprechertexte der Filme
serve.mjs               # lokaler Server
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5507
```

## Didaktischer Hinweis

Die Themenauswahl orientiert sich am G9-Lehrplan der Klasse 9 und deckt Grundlagen der Ethik, Fragen des guten Lebens, angewandte Ethik und politische Ethik ab. Je nach Bundesland können Schwerpunkte abweichen. Die Quellen sind gekürzt, sprachlich angepasst und als Unterrichtsmaterial ausgewiesen. Bei kontroversen Themen (Schwangerschaftsabbruch, Sterbehilfe, Organspende) werden unterschiedliche Positionen dargestellt, ohne eine Meinung vorzuschreiben.

## Technik

Reines Vanilla-JS, keine Build-Tools, keine externen Dienste. Der Fortschritt bleibt ausschließlich im Browser der Nutzerin oder des Nutzers. Die Seite ist für GitHub Pages ausgelegt.
