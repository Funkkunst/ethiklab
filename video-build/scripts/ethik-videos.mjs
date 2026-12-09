const hl = (text) => '<span class="hl"><i></i><b>' + text + "</b></span>";

const ART_ETHIK =
  '<div class="float-card fc-blue"><span>Moral</span><small>gelebte Regeln</small></div>' +
  '<div class="float-card fc-lime"><span>Ethik</span><small>prüft sie</small></div>' +
  '<div class="fc-q">φ</div>';

const ART_HEINZ =
  '<div class="float-card fc-blue"><span>krank</span><small>ein Leben</small></div>' +
  '<div class="float-card fc-coral"><span>1000 €</span><small>unbezahlbar</small></div>' +
  '<div class="fc-q">?</div>';

const ART_KANT =
  '<div class="float-card fc-blue"><span>Pflicht</span><small>aus Vernunft</small></div>' +
  '<div class="float-card fc-lime"><span>Neigung</span><small>nicht genug</small></div>' +
  '<div class="fc-q">K</div>';

const ART_TROLLEY =
  '<div class="float-card fc-blue"><span>5</span><small>auf Gleis A</small></div>' +
  '<div class="float-card fc-coral"><span>1</span><small>auf Gleis B</small></div>' +
  '<div class="fc-q">?</div>';

export const VIDEOS = [
  {
    id: "was-ist-ethik",
    no: "01",
    label: "GRUNDLAGEN · FOLGE 01",
    scenes: [
      {
        audio: "s1", type: "hero", theme: "cream",
        kicker: "GRUNDLAGEN · FOLGE 01",
        lines: ["Ethik ist kein", hl("Bauchgefühl.")],
        sub: "Wie aus Meinungen begründete Urteile werden.",
        tags: ["EthikLab Lernvideo", "16:9"],
        art: ART_ETHIK
      },
      {
        audio: "s2", type: "cards", theme: "cream",
        kicker: "MORAL",
        title: ["Was Menschen für richtig halten."],
        cards: [
          { tag: "Moral", title: "Man hilft.", text: "gelebte Regeln einer Gesellschaft" },
          { tag: "Moral", title: "Man lügt nicht.", text: "was im Alltag erwartet wird" },
          { tag: "Aber", title: "Warum eigentlich?", text: "Moral ist nicht automatisch begründet", tone: "lime" }
        ],
        footer: "Moral beschreibt. Ethik prüft."
      },
      {
        audio: "s3", type: "cards", theme: "blue",
        kicker: "ETHIK",
        title: ["Die Prüfung der Moral."],
        cards: [
          { tag: "Werte", title: "Freiheit, Gerechtigkeit", text: "Was ist wertvoll?" },
          { tag: "Normen", title: "Du sollst nicht lügen", text: "Was sollen wir tun?" },
          { tag: "Ethik", title: "Warum gilt das?", text: "Begründung statt Bauchgefühl", tone: "lime" }
        ],
        footer: "Werte → Normen → Begründung"
      },
      {
        audio: "s4", type: "split", theme: "cream",
        kicker: "SOKRATES",
        title: ["Fragen statt gehorchen."],
        panels: [
          { label: "Sokrates", big: "„Prüfe dein Leben.“", small: "Das ungeprüfte Leben ist nicht lebenswert.", tone: "blue" },
          { label: "Methode", big: "Warum?", small: "Was meinst du? Gilt das für alle? Was folgt daraus?", tone: "white" }
        ]
      },
      {
        audio: "s5", type: "flow", theme: "cream",
        kicker: "DAS ARGUMENT",
        title: ["Was trägt?"],
        question: "Lügen zerstört Vertrauen. Also: nicht lügen.",
        branches: [
          { label: "Prämisse", big: "Vertrauen", small: "ist für Zusammenarbeit nötig", tone: "ok" },
          { label: "Schluss", big: "Nicht lügen", small: "folgt das wirklich daraus?", tone: "no" }
        ]
      },
      {
        audio: "s6", type: "split", theme: "lime",
        kicker: "MEINUNG VS. ARGUMENT",
        title: ["Der Unterschied."],
        panels: [
          { label: "Meinung", big: "Ich finde", small: "kann ich einfach haben", tone: "white" },
          { label: "Argument", big: "Weil", small: "muss ich verteidigen", tone: "blue" }
        ]
      },
      {
        audio: "s7", type: "outro", theme: "ink",
        kicker: "ETHIKLAB",
        title: "Jetzt du.",
        sub: "10 Themen · 60 Fragen · 6 Dilemmata.",
        chips: ["Was ist Ethik?", "Dilemma", "Quellen"]
      }
    ]
  },
  {
    id: "heinz-dilemma",
    no: "02",
    label: "DILEMMA · FOLGE 02",
    scenes: [
      {
        audio: "s1", type: "hero", theme: "cream",
        kicker: "DILEMMA · FOLGE 02",
        lines: ["Ein Medikament.", hl("Ein Dilemma.")],
        sub: "Ein Leben gegen eine Regel.",
        tags: ["EthikLab Lernvideo", "16:9"],
        art: ART_HEINZ
      },
      {
        audio: "s2", type: "cards", theme: "cream",
        kicker: "DIE LAGE",
        title: ["Was ist passiert?"],
        cards: [
          { tag: "Krankheit", title: "Heinz' Frau", text: "schwer krank; das Medikament könnte sie retten" },
          { tag: "Preis", title: "Unbezahlbar", text: "der Apotheker senkt den Preis nicht" },
          { tag: "Nacht", title: "Die Möglichkeit", text: "einbrechen und stehlen", tone: "lime" }
        ],
        footer: "Ein Menschenleben gegen Eigentum."
      },
      {
        audio: "s3", type: "flow", theme: "cream",
        kicker: "DIE FRAGE",
        title: ["Soll Heinz stehlen?"],
        question: "Was wiegt schwerer?",
        branches: [
          { label: "Ja", big: "Leben", small: "ist mehr wert als Eigentum", tone: "ok" },
          { label: "Nein", big: "Regel", small: "Diebstahl bleibt Unrecht", tone: "no" }
        ]
      },
      {
        audio: "s4", type: "cards", theme: "blue",
        kicker: "VIER PERSPEKTIVEN",
        title: ["Niemand hat allein recht."],
        cards: [
          { tag: "Folgen", title: "Mehr Leid verhindern", text: "Was nützt?" },
          { tag: "Pflicht", title: "Wäre es allgemein denkbar?", text: "Was ist geboten?" },
          { tag: "Tugend", title: "Wie würde eine kluge Person handeln?", text: "Welche Haltung?" },
          { tag: "Care", title: "Wer trägt Verantwortung?", text: "Welche Beziehung zählt?" }
        ]
      },
      {
        audio: "s5", type: "split", theme: "cream",
        kicker: "DER STREIT",
        title: ["Zwei Einwände."],
        panels: [
          { label: "Gegen Stehlen", big: "Ausnahme", small: "Wer sie zulässt, untergräbt die Regel.", tone: "white" },
          { label: "Für Stehlen", big: "Notlage", small: "Wer nichts tut, lässt einen Menschen sterben.", tone: "blue" }
        ]
      },
      {
        audio: "s6", type: "cards", theme: "cream",
        kicker: "DAS ERGEBNIS",
        title: ["Keine perfekte Lösung."],
        cards: [
          { tag: "Aber", title: "Bessere Begründungen", text: "Wer Gründe nennt, kann kritisiert werden.", tone: "lime" },
          { tag: "Und", title: "Schlechtere Begründungen", text: "„Ist halt so“ reicht nicht." }
        ],
        footer: "Ethik ist die Arbeit an der Begründung."
      },
      {
        audio: "s7", type: "outro", theme: "ink",
        kicker: "ETHIKLAB",
        title: "Jetzt du.",
        sub: "Heinz · Trolley · Organspende · Klimaflug.",
        chips: ["Dilemma", "Gerechtigkeit", "Medizin"]
      }
    ]
  },
  {
    id: "kategorischer-imperativ",
    no: "03",
    label: "PFLICHTETHIK · FOLGE 03",
    scenes: [
      {
        audio: "s1", type: "hero", theme: "cream",
        kicker: "PFLICHTETHIK · FOLGE 03",
        lines: ["Kants", hl("kategorischer Imperativ.")],
        sub: "Eine Regel, die für alle gelten soll.",
        tags: ["EthikLab Lernvideo", "16:9"],
        art: ART_KANT
      },
      {
        audio: "s2", type: "cards", theme: "cream",
        kicker: "DER AUSGANGSPUNKT",
        title: ["Nicht die Folgen. Der Wille."],
        cards: [
          { tag: "Guter Wille", title: "Aus Pflicht", text: "nicht aus Angst vor Strafe" },
          { tag: "Neigung", title: "Ich mag es", text: "reicht Kant nicht als Moral" },
          { tag: "Test", title: "Verallgemeinern", text: "Könnten alle so handeln?", tone: "lime" }
        ]
      },
      {
        audio: "s3", type: "split", theme: "blue",
        kicker: "DIE FORMEL",
        title: ["Zwei Seiten."],
        panels: [
          { label: "Erste Formel", big: "Verallgemeinere!", small: "Handle nur nach einer Maxime, die als allgemeines Gesetz gelten könnte.", tone: "blue" },
          { label: "Zweite Formel", big: "Nie bloß Mittel", small: "Behandle die Menschheit immer auch als Zweck.", tone: "white" }
        ]
      },
      {
        audio: "s4", type: "mistake", theme: "cream",
        kicker: "BEISPIEL LÜGE",
        title: ["Funktioniert nicht."],
        wrong: "Ich lüge, wenn es mir nützt.",
        right: "Niemand könnte Versprechen glauben.",
        note: "Die Lüge zerstört ihre eigene Grundlage."
      },
      {
        audio: "s5", type: "cards", theme: "cream",
        kicker: "BEISPIEL HILFE",
        title: ["Warum helfen?"],
        cards: [
          { tag: "Nicht", title: "Weil es sich lohnt", text: "Nutzen ist kein moralischer Grund." },
          { tag: "Sondern", title: "Weil Not zählt", text: "Achtung vor der Person.", tone: "lime" },
          { tag: "Kant", title: "Würde", text: "Der Mensch ist Zweck an sich." }
        ]
      },
      {
        audio: "s6", type: "cards", theme: "blue",
        kicker: "DIE GRENZE",
        title: ["Wo Kant hart wird."],
        cards: [
          { tag: "Stärke", title: "Klare Prinzipien", text: "Schutz vor Nützlichkeitsdenken." },
          { tag: "Schwäche", title: "Darf ich lügen, um zu retten?", text: "Pflichtenkollision", tone: "lime" }
        ],
        footer: "Prinzipien treffen auf Wirklichkeit."
      },
      {
        audio: "s7", type: "outro", theme: "ink",
        kicker: "ETHIKLAB",
        title: "Jetzt du.",
        sub: "60 Fragen · 8 Quellen · 6 Dilemmata.",
        chips: ["Kant", "Menschenwürde", "Quellen"]
      }
    ]
  },
  {
    id: "trolley",
    no: "04",
    label: "GEDANKENEXPERIMENT · FOLGE 04",
    scenes: [
      {
        audio: "s1", type: "hero", theme: "cream",
        kicker: "GEDANKENEXPERIMENT · FOLGE 04",
        lines: ["Fünf Leben.", hl("Ein Hebel.")],
        sub: "Das Trolley-Problem.",
        tags: ["EthikLab Lernvideo", "16:9"],
        art: ART_TROLLEY
      },
      {
        audio: "s2", type: "cards", theme: "cream",
        kicker: "DIE SITUATION",
        title: ["Eine Bahn. Zwei Gleise."],
        cards: [
          { tag: "Gleis A", title: "Fünf Menschen", text: "die Bahn rast auf sie zu" },
          { tag: "Gleis B", title: "Eine Person", text: "du könntest umleiten" },
          { tag: "Du", title: "An der Weiche", text: "eine Entscheidung in Sekunden", tone: "lime" }
        ]
      },
      {
        audio: "s3", type: "flow", theme: "blue",
        kicker: "DIE FRAGE",
        title: ["Ziehst du?"],
        question: "Fünf gegen einen – was zählt?",
        branches: [
          { label: "Ja", big: "5 retten", small: "Folgenethik: mehr Wohl", tone: "ok" },
          { label: "Nein", big: "Nicht eingreifen", small: "Pflichtethik: nicht töten", tone: "no" }
        ]
      },
      {
        audio: "s4", type: "split", theme: "cream",
        kicker: "DIE VARIANTE",
        title: ["Weiche oder Brücke?"],
        panels: [
          { label: "Weiche", big: "umleiten", small: "Der Tod des einen ist Nebenfolge.", tone: "white" },
          { label: "Brücke", big: "stoßen", small: "Der Tod des einen ist Mittel zum Zweck.", tone: "blue" }
        ]
      },
      {
        audio: "s5", type: "cards", theme: "cream",
        kicker: "WAS ZÄHLT?",
        title: ["Drei Unterscheidungen."],
        cards: [
          { tag: "Tun", title: "Aktiv handeln", text: "Weiche stellen" },
          { tag: "Unterlassen", title: "Nichts tun", text: "Bahn laufen lassen" },
          { tag: "Doppelwirkung", title: "Beabsichtigt?", text: "Nebenfolge oder Mittel?", tone: "lime" }
        ]
      },
      {
        audio: "s6", type: "cards", theme: "blue",
        kicker: "DAS ERGEBNIS",
        title: ["Keine saubere Antwort."],
        cards: [
          { tag: "Aber", title: "Intuitionen prallen aufeinander", text: "Zahlen allein reichen nicht." },
          { tag: "Deshalb", title: "Prinzipien offenlegen", text: "Warum entscheidest du so?", tone: "lime" }
        ],
        footer: "Ethik zeigt den Konflikt – nicht nur das Gefühl."
      },
      {
        audio: "s7", type: "outro", theme: "ink",
        kicker: "ETHIKLAB",
        title: "Jetzt du.",
        sub: "Entscheide dich und vergleiche die Perspektiven.",
        chips: ["Trolley", "Freiheit", "Verantwortung"]
      }
    ]
  }
];
