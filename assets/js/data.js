/* =========================================================
   EthikLab – Inhalte für Klasse 9 (G9)
   Denkräume: Grundlagen · Ich & Freiheit · Gesellschaft · Zukunft
   Alle Texte sind für den Unterricht aufbereitet.
   ========================================================= */

window.ETHIK = {

  meta: {
    title: "EthikLab",
    grade: "Klasse 9 · G9",
    tagline: "Denken, prüfen, abwägen.",
    version: "1.0"
  },

  eras: {
    grundlagen: {
      name: "Grundlagen",
      span: "Antike bis heute",
      color: "#2f6b5e",
      soft: "#e4efe9",
      desc: "Was ist Ethik? Moral, Werte, Gewissen – und die Kunst, gute Gründe zu finden."
    },
    selbst: {
      name: "Ich & Freiheit",
      span: "Glück · Freiheit · Verantwortung",
      color: "#b0782a",
      soft: "#f6ecd8",
      desc: "Was will ich? Was kann ich? Wofür bin ich verantwortlich?"
    },
    gesellschaft: {
      name: "Gesellschaft",
      span: "Würde · Gerechtigkeit · Frieden",
      color: "#3b5a8c",
      soft: "#e6ebf5",
      desc: "Wie wollen wir zusammenleben – und was schulden wir einander?"
    },
    zukunft: {
      name: "Zukunft",
      span: "Natur · Medizin · Technik",
      color: "#7a4b3a",
      soft: "#f4e6df",
      desc: "Neue Möglichkeiten, neue Fragen: Klima, Gesundheit, künstliche Intelligenz."
    }
  },

  topics: [

    /* =====================================================
       1. WAS IST ETHIK?
       ===================================================== */
    {
      id: "was-ist-ethik",
      title: "Was ist Ethik?",
      short: "Warum streiten Menschen über richtig und falsch – und wie kommt man dabei zu guten Gründen?",
      era: "grundlagen",
      years: "Antike–heute",
      icon: "compass",
      level: 1,
      minutes: 30,
      intro: "Jeden Tag entscheiden wir, was wir tun sollen: helfen oder wegsehen, ehrlich sein oder schweigen, teilen oder behalten. Meistens tun wir das ohne groß nachzudenken. Ethik beginnt dort, wo wir innehalten und fragen: Warum eigentlich? Und lässt sich diese Antwort begründen?",
      goals: [
        "Moral und Ethik voneinander unterscheiden",
        "Werte, Normen und Gewissen erklären",
        "ein Argument in Prämisse und Schlussfolgerung zerlegen",
        "eine moralische Frage mit Gründen statt mit Bauchgefühl beurteilen"
      ],
      sections: [
        {
          h: "Ein Morgen voller Entscheidungen",
          p: [
            "Du stehst auf, liest eine Nachricht, in der jemand ausgegrenzt wird, und überlegst, ob du antwortest. In der Bahn siehst du eine Person, die Hilfe braucht. In der Schule sollst du eine Note weitergeben, die du für unfair hältst. Nichts davon ist ein großes Drama – und doch steckt in jeder Situation die Frage: Was soll ich tun?",
            "Solche Fragen sind moralische Fragen. Sie betreffen nicht nur, was klug oder nützlich ist, sondern was richtig ist – gegenüber anderen und gegenüber mir selbst. Philosophieren heißt, bei diesen Fragen nicht sofort eine Antwort zu haben, sondern zu prüfen, welche Antwort sich begründen lässt."
          ],
          term: { t: "Philosophie", d: "Von griechisch philosophía – Liebe zur Weisheit. Sie versucht, grundlegende Fragen mit Vernunft und Argumenten zu beantworten, statt sich auf Autoritäten oder Gefühle zu verlassen." }
        },
        {
          h: "Moral, Ethik, Werte, Normen",
          p: [
            "Moral nennt man die tatsächlich gelebten Regeln und Überzeugungen einer Gesellschaft: Man hilft, man lügt nicht, man hält Versprechen. Ethik dagegen ist die wissenschaftliche Reflexion über diese Moral. Sie fragt nicht nur, was Menschen für richtig halten, sondern ob es auch begründet richtig ist.",
            "Werte sind grundlegende Vorstellungen davon, was wertvoll ist – Freiheit, Gerechtigkeit, Ehrlichkeit, Sicherheit. Normen sind konkrete Handlungsregeln, die daraus folgen: „Du sollst nicht lügen.“ Werte können miteinander in Konflikt geraten. Genau dann braucht man Ethik: um abzuwägen, welcher Wert in dieser Situation schwerer wiegt."
          ],
          term: { t: "Ethik", d: "Die systematische Untersuchung moralischer Fragen. Sie prüft Begriffe, Begründungen und Prinzipien – und fragt, was wir tun sollen und warum." }
        },
        {
          h: "Das Gewissen – leise, aber nicht unfehlbar",
          p: [
            "Viele Menschen beschreiben das Gewissen als innere Stimme, die sich meldet, wenn man etwas Unrechtes tut. Kant sah im Gewissen eine Instanz, vor der man sich rechtfertigen muss. Freud erklärte es psychologisch als Über-Ich, also als verinnerlichte Erwartungen von Eltern und Gesellschaft.",
            "Beides ist wichtig: Das Gewissen ist keine göttliche Stimme, sondern entsteht durch Erziehung, Erfahrung und Nachdenken. Deshalb kann es fehlgeleitet sein. Wer in einer gewalttätigen Umgebung aufwächst, kann Dinge für normal halten, die andere verurteilen. Ein gutes Gewissen ist also kein Beweis für moralische Richtigkeit – aber ein schlechtes Gewissen ist ein Anlass, genauer hinzuschauen."
          ],
          quote: {
            t: "Das ungeprüfte Leben ist nicht lebenswert.",
            s: "Sokrates, nach Platons Apologie 38a (übersetzt)"
          }
        },
        {
          h: "Wie man gute Gründe prüft",
          p: [
            "Ein Argument besteht aus Prämissen und einer Schlussfolgerung. Beispiel: „Lügen zerstört Vertrauen. Vertrauen ist für Zusammenarbeit nötig. Also soll man nicht lügen.“ Ein Argument ist gültig, wenn die Schlussfolgerung wirklich aus den Prämissen folgt. Es ist überzeugend, wenn zusätzlich die Prämissen stimmen.",
            "Gute ethische Argumente prüfen außerdem Gegenbeispiele, Folgen und die Frage, ob man das eigene Prinzip auch auf sich selbst anwenden würde. Wer moralisch argumentiert, sollte nicht mit Nebelkerzen arbeiten – etwa mit Angriffen auf die Person statt auf ihre Argumente. Genau diese Prüfung macht aus Meinungen begründete Urteile."
          ],
          list: [
            "Behauptung: Was soll gelten?",
            "Begründung: Welche Prämissen stützen sie?",
            "Prüfung: Gibt es Gegenbeispiele oder widersprüchliche Folgen?",
            "Abwägung: Welche Argumente wiegen schwerer – und warum?"
          ]
        }
      ],
      merksatz: "Ethik ist kein fertiges Regelbuch. Sie ist die Arbeit, aus Meinungen begründete Urteile zu machen – und dabei die eigenen Überzeugungen infrage stellen zu lassen.",
      source: {
        t: "Sokrates vor Gericht",
        text: "Denn nichts anderes tue ich, als dass ich umhergehe und die Jungen und die Älteren überzeuge, euch nicht um den Leib und um das Geld, sondern zuerst und am meisten um die Seele zu sorgen, damit sie möglichst gut werde. Ich sage nämlich: Nicht aus dem Reichtum entsteht Tugend, sondern aus der Tugend entsteht Reichtum und alles andere Gute, für den Einzelnen wie für den Staat.",
        cite: "Platon, Apologie 30a–b (übersetzt und gekürzt)",
        q: "Welches Ziel verfolgt Sokrates nach eigener Aussage – und warum bringt ihn das in Konflikt mit der Stadt?",
        a: "Sokrates will die Bürger dazu bringen, sich um ihr inneres Leben und ihre Tugend zu kümmern, statt nur nach Geld und Ansehen zu streben. Er stellt die Selbstverständlichkeiten der Athener infrage und gewinnt dadurch Feinde, die ihn wegen Gottlosigkeit und Verführung der Jugend anklagen."
      },
      quiz: [
        {
          q: "Worin unterscheidet sich Ethik von Moral am treffendsten?",
          options: ["Ethik ist die gelebte Moral einer Gesellschaft, Moral ist ihre wissenschaftliche Prüfung.", "Moral beschreibt gelebte Regeln, Ethik prüft sie mit Gründen.", "Ethik gilt nur für Philosophen, Moral für alle Menschen.", "Moral ist immer religiös, Ethik immer weltlich."],
          a: 1,
          e: "Moral ist das tatsächlich gelebte Normensystem. Ethik ist die Reflexion darüber: Sie fragt, ob diese Normen begründet sind."
        },
        {
          q: "Was ist ein Wert?",
          options: ["Eine konkrete Handlungsregel wie „Du sollst nicht stehlen“.", "Eine grundlegende Vorstellung davon, was wertvoll ist, z. B. Gerechtigkeit.", "Ein Gesetz, das der Staat erlässt.", "Eine wissenschaftliche Messgröße."],
          a: 1,
          e: "Werte sind Grundvorstellungen wie Freiheit, Gerechtigkeit oder Ehrlichkeit. Normen sind daraus abgeleitete konkrete Regeln."
        },
        {
          q: "Welche Aussage über das Gewissen ist philosophisch am besten begründet?",
          options: ["Das Gewissen ist immer richtig, weil es von Natur aus in uns liegt.", "Das Gewissen ist eine innere Instanz, die durch Erziehung und Erfahrung geprägt wird und irren kann.", "Das Gewissen ist dasselbe wie die Meinung der Mehrheit.", "Menschen ohne schlechtes Gewissen haben kein moralisches Problem."],
          a: 1,
          e: "Das Gewissen entsteht in sozialen Prozessen und kann fehlgeleitet sein. Es ist ein wichtiger Anlass zum Nachdenken, aber kein unfehlbarer Maßstab."
        },
        {
          q: "Was gehört zu einem vollständigen Argument?",
          options: ["Eine Behauptung und eine möglichst starke Meinung.", "Prämissen, aus denen eine Schlussfolgerung folgt.", "Ein Zitat einer bekannten Person.", "Ein Gefühl, das alle nachvollziehen können."],
          a: 1,
          e: "Ein Argument besteht aus Prämissen (Gründen) und einer Schlussfolgerung. Erst dadurch lässt sich prüfen, ob die Behauptung begründet ist."
        },
        {
          q: "Jemand sagt: „Andere Kulturen haben andere Moralvorstellungen, also ist keine Moral besser als eine andere.“ Was ist daran problematisch?",
          options: ["Nichts, das ist der einzige logische Schluss.", "Aus der Tatsache, dass Menschen Verschiedenes glauben, folgt nicht automatisch, dass alles gleich gut begründet ist.", "Der Satz ist falsch, weil alle Kulturen dieselben Regeln haben.", "Moral hat mit Kultur nichts zu tun."],
          a: 1,
          e: "Der Schluss vom „So ist es“ auf „So soll es sein“ ist ein naturalistischer Fehlschluss. Unterschiedliche Überzeugungen sagen noch nichts darüber, welche sich besser begründen lassen."
        },
        {
          q: "Wozu dient ein Gedankenexperiment in der Ethik?",
          options: ["Um eine Meinung ohne Diskussion durchzusetzen.", "Um durch eine erfundene, klare Situation ein moralisches Prinzip auf die Probe zu stellen.", "Um historische Fakten zu beweisen.", "Um Gefühle zu ersetzen."],
          a: 1,
          e: "Gedankenexperimente isolieren ein Problem von Nebengeräuschen. So lässt sich prüfen, ob ein Prinzip in einer klaren Situation überzeugt – oder zu absurden Folgen führt."
        }
      ]
    },

    /* =====================================================
       2. GLÜCK UND GUTES LEBEN
       ===================================================== */
    {
      id: "glueck",
      title: "Glück und gutes Leben",
      short: "Was macht ein gutes Leben aus – Glücksmomente, Erfolg, Sinn oder etwas ganz anderes?",
      era: "selbst",
      years: "Antike–heute",
      icon: "sun",
      level: 1,
      minutes: 32,
      intro: "Glück ist ein Lieblingswort der Werbung – und zugleich eine der ältesten Fragen der Philosophie. Reicht es, sich gut zu fühlen? Oder gehört zu einem guten Leben mehr: Freundschaft, Sinn, Selbstachtung, vielleicht auch Anstrengung?",
      goals: [
        "Glücksgefühl und gelingendes Leben unterscheiden",
        "Aristoteles' Konzept der Eudaimonie erklären",
        "Hedonismus und Utilitarismus vergleichen",
        "Konsumversprechen und Sinnfragen kritisch beurteilen"
      ],
      sections: [
        {
          h: "Zwei Arten von Glück",
          p: [
            "Wenn wir „Glück“ sagen, meinen wir oft einen Moment: ein gutes Essen, ein Lachen mit Freunden, ein Erfolgserlebnis. Dieses Glück ist ein Gefühl und vergeht. Daneben gibt es eine zweite Bedeutung: ein gelingendes Leben im Ganzen – die Frage, ob ich am Ende sagen kann, dass mein Leben gut war.",
            "Beide Bedeutungen hängen zusammen, sind aber nicht identisch. Ein Mensch kann viele angenehme Momente haben und trotzdem unzufrieden sein. Umgekehrt kann ein Leben mit Anstrengung und Verzicht als sinnvoll erlebt werden. Ethik interessiert sich vor allem für die zweite Frage: Was macht ein Leben gut – nicht nur angenehm?"
          ],
          term: { t: "Glück", d: "Im Deutschen doppeldeutig: einmal als angenehmes Gefühl (Glücksmoment), einmal als gelingendes Leben (Glückseligkeit, Eudaimonie)." }
        },
        {
          h: "Aristoteles: Eudaimonie",
          p: [
            "Aristoteles nennt das höchste Gut eudaimonía – oft mit „Glückseligkeit“ übersetzt. Damit meint er nicht ein Gefühl, sondern ein Leben, das seine eigenen Möglichkeiten verwirklicht. Der Mensch sei von Natur aus auf ein gutes Leben ausgerichtet; dieses Ziel erreiche er durch Tugend, also durch eine gute, eingeübte Haltung.",
            "Tugend liegt für Aristoteles in der Mitte zwischen zwei Extremen: Mut zwischen Feigheit und Tollkühnheit, Großzügigkeit zwischen Geiz und Verschwendung. Entscheidend ist die kluge Einschätzung der konkreten Situation. Freundschaft, Gesundheit und ein Mindestmaß an äußeren Gütern gehören für ihn dazu – Glück ist also nicht allein Willenssache."
          ],
          quote: {
            t: "Das Glück ist die Tätigkeit der Seele gemäß der Tugend.",
            s: "Aristoteles, Nikomachische Ethik I, 13 (übersetzt und gekürzt)"
          }
        },
        {
          h: "Hedonismus und Utilitarismus",
          p: [
            "Der Hedonismus setzt Lust beziehungsweise Unlustvermeidung als Maßstab des guten Lebens. Epikur wird oft missverstanden: Ihm ging es nicht um ständigen Genuss, sondern um ein ruhiges, schmerzfreies Leben mit klugen Entscheidungen und Freundschaft. Kurzfristige Lust, die später Leid bringt, lehnte er ab.",
            "Der Utilitarismus von Bentham und Mill verschiebt die Frage vom eigenen Leben auf die Folgen für alle: Richtig ist, was das Wohl aller Betroffenen insgesamt maximiert. Mill unterscheidet dabei höhere und niedere Freuden und betont die Freiheit des Individuums. Kritiker fragen, ob man so einzelne Menschen für das Glück der Mehrheit opfern dürfte."
          ],
          term: { t: "Utilitarismus", d: "Ethik der Folgen: Eine Handlung ist richtig, wenn ihre Folgen das Wohl aller Betroffenen insgesamt maximieren." }
        },
        {
          h: "Sinn, Konsum und Vergleiche",
          p: [
            "Die Glücksforschung zeigt: Beziehungen, Gesundheit, sinnvolle Tätigkeit und das Gefühl, gebraucht zu werden, hängen stärker mit Lebenszufriedenheit zusammen als Einkommen oder Besitz. Geld ist wichtig, solange es existenzielle Sorgen löst; danach nimmt sein Beitrag zum Glück deutlich ab.",
            "Konsum verspricht oft kurzfristige Glücksgefühle, die schnell verblassen – man spricht von der hedonic treadmill: Man gewöhnt sich an Neues und will mehr. Soziale Vergleiche, besonders in sozialen Medien, verstärken das. Ein gutes Leben zu führen heißt deshalb auch, bewusst zu wählen: Wofür will ich meine Zeit, meine Aufmerksamkeit und meine Beziehungen einsetzen?"
          ],
          list: [
            "Was kann ich selbst beeinflussen – und was nicht?",
            "Welche Bedürfnisse sind kurzfristig, welche dauerhaft wichtig?",
            "Vergleiche ich mich mit realistischen Maßstäben oder mit einer Inszenierung?",
            "Wofür würde ich Zeit opfern, ohne dass es etwas einbringt?"
          ]
        }
      ],
      merksatz: "Glück ist mehr als ein Gefühl. Ein gutes Leben entsteht aus guten Entscheidungen, tragfähigen Beziehungen und der Frage, wofür ich meine Zeit verwende.",
      source: {
        t: "Das höchste Gut",
        text: "Das höchste Gut ist das Glück. Das Glück aber ist die Tätigkeit der Seele gemäß der Tugend. Da es mehrere Tugenden gibt, gemäß der besten und vollkommensten. Es ist aber auch ein vollkommenes Leben, denn eine Schwalbe macht noch keinen Frühling, und ein einziger schöner Tag macht keinen glücklichen Menschen.",
        cite: "Aristoteles, Nikomachische Ethik I, 7–9 (übersetzt und gekürzt)",
        q: "Warum betont Aristoteles, dass ein einzelner schöner Tag noch kein glückliches Leben ausmacht?",
        a: "Glück ist für ihn kein Moment, sondern eine Tätigkeit über ein ganzes Leben hinweg. Es braucht Dauer, Übung und eine tragfähige Haltung – nicht nur einzelne angenehme Erlebnisse."
      },
      quiz: [
        {
          q: "Was meint Aristoteles mit Eudaimonie?",
          options: ["Ein besonders intensives Glücksgefühl.", "Ein gelingendes Leben, das die eigenen Möglichkeiten durch Tugend verwirklicht.", "Möglichst viel Besitz und Ansehen.", "Ein Leben ohne jede Anstrengung."],
          a: 1,
          e: "Eudaimonie ist kein Gefühl, sondern ein Leben, das gut geführt wird – durch tugendhaftes, vernünftiges Handeln über die Zeit."
        },
        {
          q: "Was bedeutet die „goldene Mitte“ bei Aristoteles?",
          options: ["Immer genau die durchschnittliche Meinung vertreten.", "Die Tugend liegt zwischen zwei Extremen und wird mit klugem Urteil in der Situation bestimmt.", "Sich aus allen Konflikten heraushalten.", "Genau gleich viel geben und nehmen."],
          a: 1,
          e: "Tugend ist nicht mathematische Mitte, sondern die angemessene Haltung zwischen Fehlformen – etwa Mut zwischen Feigheit und Tollkühnheit."
        },
        {
          q: "Was kennzeichnet den Utilitarismus?",
          options: ["Er fragt nur nach der Absicht, nie nach den Folgen.", "Er bewertet Handlungen nach ihren Folgen für das Wohl aller Betroffenen.", "Er hält Glück für unwichtig.", "Er gilt nur für den Einzelnen, nicht für die Gesellschaft."],
          a: 1,
          e: "Der Utilitarismus ist eine Konsequenzethik: Entscheidend ist, ob eine Handlung insgesamt mehr Wohl und weniger Leid erzeugt."
        },
        {
          q: "Was ist mit der „hedonic treadmill“ gemeint?",
          options: ["Sportgerät für Glückstrainings.", "Die Gewöhnung an Konsum, sodass man ständig mehr braucht, um denselben Effekt zu spüren.", "Ein Gesetz über Werbung.", "Die Fähigkeit, Glück zu messen."],
          a: 1,
          e: "Der Glückslaufband-Effekt beschreibt, dass sich der Effekt neuer Dinge schnell abnutzt. Man läuft also, kommt aber gefühlt nicht voran."
        },
        {
          q: "Welche Aussage über Geld und Glück ist nach der Glücksforschung am plausibelsten?",
          options: ["Geld macht grundsätzlich unglücklich.", "Geld macht bis zur Lösung existenzielle Sorgen viel aus, danach deutlich weniger.", "Nur Geld beeinflusst Glück.", "Glück und Einkommen hängen überhaupt nicht zusammen."],
          a: 1,
          e: "Materielle Sicherheit ist wichtig, aber der zusätzliche Glücksgewinn sinkt ab einem bestimmten Punkt. Beziehungen und Sinn werden dann wichtiger."
        },
        {
          q: "Was ist ein häufiger Einwand gegen den klassischen Utilitarismus?",
          options: ["Er berücksichtigt nur den Einzelnen.", "Er könnte die Opferung Einzelner für das Glück der Mehrheit rechtfertigen.", "Er lehnt Folgen vollständig ab.", "Er behauptet, Glück sei nicht messbar."],
          a: 1,
          e: "Der Einwand lautet: Wenn nur die Summe des Wohls zählt, könnten die Rechte Einzelner untergehen. Utilitaristen entgegnen mit Regel- und Präferenzutilitarismus."
        }
      ]
    },

    /* =====================================================
       3. FREIHEIT UND VERANTWORTUNG
       ===================================================== */
    {
      id: "freiheit",
      title: "Freiheit und Verantwortung",
      short: "Kann ich wirklich anders handeln – und was folgt daraus für Schuld, Lohn und Verantwortung?",
      era: "selbst",
      years: "Antike–heute",
      icon: "unlock",
      level: 2,
      minutes: 34,
      intro: "Wir erleben uns als frei: Ich hätte auch anders handeln können. Gleichzeitig sagen Naturwissenschaften, dass unser Verhalten von Gehirn, Genen und Umwelt beeinflusst wird. Wenn das stimmt, kann man uns dann noch verantwortlich machen?",
      goals: [
        "negative und positive Freiheit unterscheiden",
        "Determinismus, Indeterminismus und Kompatibilismus erklären",
        "Sartres Freiheitsbegriff verstehen",
        "Verantwortung begründet zuschreiben und abgrenzen"
      ],
      sections: [
        {
          h: "Freiheit hat viele Gesichter",
          p: [
            "Freiheit kann bedeuten, dass niemand mich zwingt – keine Mauer, kein Gesetz, kein drohender Schaden. Das nennt man negative Freiheit: frei von etwas sein. Positive Freiheit meint dagegen die Möglichkeit, bewusst nach eigenen Zielen zu handeln: frei zu etwas sein.",
            "Beides ist nicht dasselbe. Ein Mensch kann ohne äußere Zwänge leben und trotzdem Entscheidungen treffen, die er später bereut – weil er durch Angst, Gewohnheit oder Manipulation gelenkt wurde. Innere Freiheit bedeutet, Abstand zu den eigenen Impulsen zu gewinnen und sich bewusst zu entscheiden."
          ],
          term: { t: "Willensfreiheit", d: "Die Fähigkeit, sich zwischen Möglichkeiten zu entscheiden und in einem relevanten Sinn „anders handeln zu können.“" }
        },
        {
          h: "Kann ich anders handeln?",
          p: [
            "Der Determinismus behauptet, dass alle Ereignisse – auch Entscheidungen – durch vorherige Ursachen festgelegt sind. Wenn das vollständig gilt, scheint Freiheit eine Illusion zu sein. Der Indeterminismus lässt echte Zufälle zu; doch Zufall macht eine Entscheidung nicht automatisch frei.",
            "Der Kompatibilismus versucht einen Mittelweg: Frei sei eine Handlung, wenn sie aus den eigenen Überzeugungen und Wünschen folgt und nicht durch äußeren Zwang behindert wird. Auch wer durch Gene und Erfahrungen geprägt ist, könne danach frei handeln, solange er sich mit seinen Zielen identifiziert. Die Debatte ist nicht abgeschlossen – neuroscience experiments wie die von Libet werden oft überschätzt."
          ],
          list: [
            "Libertarischer Ansatz: Freiheit braucht eine selbst gesetzte Entscheidung.",
            "Harter Determinismus: Alles ist festgelegt, also gibt es keine Freiheit.",
            "Kompatibilismus: Determinismus und Verantwortung können zusammen bestehen.",
            "Empirische Forschung: prägt das Verständnis, ersetzt aber die philosophische Frage nicht."
          ]
        },
        {
          h: "Sartre: zur Freiheit verurteilt",
          p: [
            "Jean-Paul Sartre behauptet: Beim Menschen komme es nicht zuerst auf ein festgelegtes Wesen an, sondern auf die Existenz. „Die Existenz geht der Essenz voraus.“ Erst durch Entscheidungen definiere sich der Mensch. Es gibt keine fertige Natur, die bestimmt, wer ich bin.",
            "Diese Freiheit ist nicht nur angenehm. Sartre spricht von Angst, weil wir für jede Wahl verantwortlich sind – und uns nicht hinter Ausreden verstecken können. Wer behauptet, er habe gar keine Wahl gehabt, lebt nach Sartre in „unauthentischer“ Selbsttäuschung. Freilich räumt auch er ein, dass äußere Umstände die Möglichkeiten einschränken."
          ],
          quote: {
            t: "Der Mensch ist zur Freiheit verurteilt.",
            s: "Jean-Paul Sartre, Der Existenzialismus ist ein Humanismus (1946)"
          }
        },
        {
          h: "Verantwortung übernehmen",
          p: [
            "Verantwortung bedeutet, dass eine Person für ihr Handeln und dessen Folgen einstehen muss. Sie hat drei Seiten: Wer ist verantwortlich? Wofür? Und vor wem wird Rechenschaft abgelegt? Wer Verantwortung trägt, braucht Informationen, Handlungsmöglichkeiten und die Fähigkeit, Folgen abzuschätzen.",
            "Deshalb ist Verantwortung nicht grenzenlos. Niemand kann für alles haftbar sein, was um ihn herum geschieht. Aber wer nur auf äußere Umstände verweist, macht sich unfrei. Ein reifer Umgang mit Freiheit heißt: Fehler zugeben, Folgen tragen, aus ihnen lernen – und anderen dieselbe Möglichkeit zugestehen."
          ],
          term: { t: "Verantwortung", d: "Die Pflicht, für das eigene Handeln und seine Folgen einzustehen und Rechenschaft abzulegen – gegenüber anderen und sich selbst." }
        }
      ],
      merksatz: "Freiheit ist keine grenzenlose Beliebigkeit. Sie ist die Fähigkeit, zu prüfen, zu wählen und für die Folgen einzustehen.",
      source: {
        t: "Die Existenz vor dem Wesen",
        text: "Was heißt hier, dass die Existenz der Essenz vorausgeht? Es heißt, dass der Mensch zuerst existiert, sich dann begegnet, in der Welt auftaucht und sich erst danach definiert. Der Mensch ist nichts anderes als das, was er aus sich macht. Das ist das erste Prinzip des Existenzialismus.",
        cite: "Jean-Paul Sartre, Der Existenzialismus ist ein Humanismus (1946, übersetzt und gekürzt)",
        q: "Welche Konsequenz hat Sartres Satz für die Frage, ob ein Mensch sich auf seine Umstände berufen kann?",
        a: "Sartre zufolge ist der Mensch für sein Handeln verantwortlich, auch wenn die Umstände schwierig sind. Er kann sich nicht vollständig mit Verweis auf seine Herkunft oder Natur entlasten – zugleich sind die konkreten Möglichkeiten sozial ungleich verteilt."
      },
      quiz: [
        {
          q: "Was ist negative Freiheit?",
          options: ["Freiheit von äußeren Zwängen.", "Die Fähigkeit, immer Nein zu sagen.", "Freiheit, die sich gegen andere richtet.", "Ein Leben ohne Verantwortung."],
          a: 0,
          e: "Negative Freiheit meint die Abwesenheit von Zwang oder Hindernissen. Positive Freiheit meint dagegen die Möglichkeit, selbst gesetzte Ziele zu verwirklichen."
        },
        {
          q: "Was behauptet der harte Determinismus?",
          options: ["Alles Handeln ist durch vorherige Ursachen festgelegt.", "Der Mensch ist immer frei.", "Nur Gefühle sind determiniert.", "Freiheit entsteht durch Zufall."],
          a: 0,
          e: "Der harte Determinismus nimmt an, dass jede Entscheidung vollständig durch vorherige Ursachen bestimmt ist – Freiheit im starken Sinn gibt es dann nicht."
        },
        {
          q: "Wie versucht der Kompatibilismus Freiheit und Determinismus zu vereinbaren?",
          options: ["Indem er Freiheit als Abwesenheit äußeren Zwangs und Handeln aus eigenen Überzeugungen versteht.", "Indem er den Determinismus leugnet.", "Indem er Verantwortung abschafft.", "Indem er Freiheit nur für Naturwissenschaftler zulässt."],
          a: 0,
          e: "Kompatibilisten definieren Freiheit so, dass sie mit Determination vereinbar bleibt: frei ist, wer nach seinen eigenen Wünschen handelt, ohne äußeren Zwang."
        },
        {
          q: "Was meint Sartre mit „zur Freiheit verurteilt“?",
          options: ["Menschen haben keine Wahl und müssen leiden.", "Menschen können sich nicht nicht entscheiden und tragen für ihre Wahl Verantwortung.", "Freiheit ist eine Strafe Gottes.", "Nur Künstler sind frei."],
          a: 1,
          e: "Sartre zufolge entkommt niemand der Notwendigkeit, sich zu entscheiden. Auch Nicht-Entscheiden ist eine Entscheidung – und dafür trägt man Verantwortung."
        },
        {
          q: "Wann kann man jemandem moralische Verantwortung sinnvoll zuschreiben?",
          options: ["Immer, egal unter welchen Bedingungen.", "Wenn die Person handeln konnte, die Folgen abschätzen konnte und nicht völlig fremdgesteuert war.", "Nur wenn die Person sich freiwillig meldet.", "Nur bei juristisch strafbaren Handlungen."],
          a: 1,
          e: "Verantwortung setzt Handlungsmöglichkeit, Urteilsfähigkeit und Freiwilligkeit voraus. Ohne diese Bedingungen wäre Zuschreibung willkürlich."
        },
        {
          q: "Welche Aussage ist eine typische Ausrede, die Sartre kritisiert?",
          options: ["„Ich habe die Folgen nicht bedacht, ich trage die Verantwortung.“", "„Ich konnte nicht anders, meine Umstände haben mich dazu gemacht.“", "„Ich hätte anders handeln können, habe es aber nicht getan.“", "„Ich entscheide mich bewusst für diesen Weg.“"],
          a: 1,
          e: "Sartre nennt es unauthentisch, die eigene Freiheit vollständig an die Umstände abzugeben. Das entbindet allerdings nicht davon, strukturelle Grenzen ernst zu nehmen."
        }
      ]
    },

    /* =====================================================
       4. MENSCHENWÜRDE UND MENSCHENRECHTE
       ===================================================== */
    {
      id: "menschenwuerde",
      title: "Menschenwürde und Menschenrechte",
      short: "Warum hat jeder Mensch einen unverlierbaren Wert – und was folgt daraus für Staat und Gesellschaft?",
      era: "gesellschaft",
      years: "1789–heute",
      icon: "shield",
      level: 2,
      minutes: 36,
      intro: "Die Menschenwürde ist der Grundstein moderner Verfassungen. Sie besagt: Jeder Mensch hat einen Wert, der nicht von Leistung, Herkunft oder Nutzen abhängt. Aus dieser Idee folgen Rechte – und Pflichten für den Staat.",
      goals: [
        "den Begriff der Menschenwürde erklären",
        "die Allgemeine Erklärung der Menschenrechte einordnen",
        "Artikel 1 des Grundgesetzes deuten",
        "Konflikte zwischen Würde, Sicherheit und Freiheit abwägen"
      ],
      sections: [
        {
          h: "Der Wert eines Menschen",
          p: [
            "Im Alltag bewerten wir Menschen ständig nach Leistung, Aussehen oder Nützlichkeit. Die Idee der Menschenwürde widerspricht dem: Ein Mensch ist nicht mehr oder weniger wert, weil er etwas kann oder nicht kann. Seine Würde ist unverlierbar – sie kann nicht verdient und nicht aberkannt werden.",
            "Kant formulierte den Gedanken so: Menschen seien Zwecke an sich selbst, niemals nur Mittel zum Zweck. Wer einen Menschen ausschließlich als Werkzeug benutzt, verletzt seine Würde. Das gilt für Sklaverei genauso wie für Folter oder für eine Werbung, die Menschen entwürdigend darstellt."
          ],
          term: { t: "Menschenwürde", d: "Der unverlierbare Wert jedes Menschen, unabhängig von Leistung, Herkunft, Gesundheit oder Nutzen. Sie ist Grundlage der Menschenrechte." }
        },
        {
          h: "1948: Die Allgemeine Erklärung der Menschenrechte",
          p: [
            "Nach den Verbrechen des Zweiten Weltkriegs verabschiedete die Generalversammlung der Vereinten Nationen 1948 die Allgemeine Erklärung der Menschenrechte. Sie nennt bürgerliche und politische Rechte – etwa Meinungsfreiheit und ein faires Verfahren – ebenso wie wirtschaftliche, soziale und kulturelle Rechte, zum Beispiel Bildung und Gesundheit.",
            "Die Erklärung ist völkerrechtlich nicht unmittelbar bindend, aber sie wurde zur Grundlage zahlreicher Verträge und Verfassungen. Ihr Anspruch ist universal: Sie gilt für alle Menschen, nicht nur für Staatsbürger eines bestimmten Landes. Genau darin liegt ihre Sprengkraft – und ihr Streitpunkt, wenn Staaten sich auf kulturelle Besonderheiten berufen."
          ],
          quote: {
            t: "Alle Menschen sind frei und gleich an Würde und Rechten geboren.",
            s: "Allgemeine Erklärung der Menschenrechte, Artikel 1 (1948)"
          }
        },
        {
          h: "Artikel 1 des Grundgesetzes",
          p: [
            "Das Grundgesetz beginnt nicht mit der Staatsgewalt, sondern mit dem Menschen: „Die Würde des Menschen ist unantastbar. Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt.“ Daraus folgen zwei Aufgaben: Der Staat darf die Würde nicht verletzen – und er muss Menschen vor Eingriffen Dritter schützen.",
            "Die Menschenwürde ist nach Artikel 79 Absatz 3 sogar unveränderbar; sie gehört zur „Ewigkeitsgarantie“. Das bedeutet nicht, dass alle Einzelfragen einfach wären. Bei Folterverbot, Überwachung, Asyl oder Sterbehilfe geht es oft darum, wie weit der Schutz reicht und wie er mit anderen Rechten abzuwägen ist."
          ],
          term: { t: "Ewigkeitsgarantie", d: "Artikel 79 Absatz 3 GG erklärt die Menschenwürde und die demokratischen Grundprinzipien für unveränderbar – auch durch eine Verfassungsänderung." }
        },
        {
          h: "Würde in der Praxis",
          p: [
            "Menschenwürde ist kein abstraktes Ideal. Sie zeigt sich in konkreten Fragen: Darf ein Staat Geflüchtete an einer sicheren Grenze abweisen? Wie viel Überwachung ist mit der Privatsphäre vereinbar? Reicht ein Existenzminimum, damit Menschen in Würde leben können? Wie werden Menschen mit Behinderung unterstützt?",
            "Dabei geraten Rechte oft in Spannung: Sicherheit gegen Freiheit, Schutz gegen Selbstbestimmung, Gleichheit gegen Eigentum. Ethik hilft, solche Konflikte nicht mit einem Schlagwort zu beenden, sondern die betroffenen Güter zu benennen, Argumente zu prüfen und nach einer Lösung zu suchen, die die Würde aller Beteiligten respektiert."
          ],
          list: [
            "Wessen Würde ist betroffen?",
            "Welche Rechte stehen in Konflikt?",
            "Gibt es eine Lösung, die beide Güter möglichst schützt?",
            "Wer entscheidet – und wer wird nicht gefragt?"
          ]
        }
      ],
      merksatz: "Menschenwürde heißt: Kein Mensch ist nur Mittel zum Zweck. Sie ist unverlierbar – und verpflichtet den Staat, sie zu achten und zu schützen.",
      source: {
        t: "Die Würde des Menschen",
        text: "Artikel 1: Alle Menschen sind frei und gleich an Würde und Rechten geboren. Sie sind mit Vernunft und Gewissen begabt und sollen einander im Geist der Brüderlichkeit begegnen. Artikel 3: Jeder hat das Recht auf Leben, Freiheit und Sicherheit der Person. Artikel 5: Niemand darf der Folter oder grausamer, unmenschlicher oder erniedrigender Behandlung oder Strafe unterworfen werden.",
        cite: "Allgemeine Erklärung der Menschenrechte, Artikel 1, 3 und 5 (1948, übersetzt)",
        q: "Welche drei Grundgedanken verbinden die Artikel 1, 3 und 5?",
        a: "Artikel 1 begründet gleiche Würde und Gleichheit aller Menschen. Artikel 3 sichert Leben, Freiheit und Sicherheit. Artikel 5 verbietet Folter und erniedrigende Behandlung. Zusammen sagen sie: Der Staat darf die körperliche und seelische Integrität jedes Menschen nicht antasten."
      },
      quiz: [
        {
          q: "Was bedeutet Menschenwürde?",
          options: ["Der Wert eines Menschen hängt von seiner Leistung ab.", "Jeder Mensch hat einen unverlierbaren Wert, unabhängig von Leistung und Nutzen.", "Würde muss man sich durch gutes Verhalten verdienen.", "Nur Staatsbürger haben Würde."],
          a: 1,
          e: "Menschenwürde ist unverlierbar und kommt jedem Menschen zu – unabhängig von Herkunft, Fähigkeiten, Gesundheit oder Nutzen für andere."
        },
        {
          q: "Wie formulierte Kant den Gedanken der Menschenwürde?",
          options: ["Menschen sind Mittel zum Zweck.", "Menschen sind Zwecke an sich selbst und dürfen nie nur als Mittel behandelt werden.", "Menschen sind von Natur aus ungleich.", "Würde entsteht durch Eigentum."],
          a: 1,
          e: "Kants kategorischer Imperativ verlangt, die Menschheit in jeder Person immer auch als Zweck, nie bloß als Mittel zu behandeln."
        },
        {
          q: "Wann wurde die Allgemeine Erklärung der Menschenrechte verabschiedet?",
          options: ["1789", "1919", "1948", "1989"],
          a: 2,
          e: "Die UN-Generalversammlung verabschiedete die Erklärung am 10. Dezember 1948 – als Reaktion auf die Verbrechen des Zweiten Weltkriegs."
        },
        {
          q: "Was besagt Artikel 1 Absatz 1 des Grundgesetzes?",
          options: ["Die Würde des Menschen ist unantastbar; der Staat muss sie achten und schützen.", "Der Staat darf die Würde bei Gefahr einschränken.", "Nur deutsche Staatsbürger haben Würde.", "Die Würde wird vom Parlament verliehen."],
          a: 0,
          e: "Artikel 1 verpflichtet alle staatliche Gewalt, die Menschenwürde zu achten und zu schützen. Sie ist nicht disponibel."
        },
        {
          q: "Was bedeutet die Ewigkeitsgarantie in Artikel 79 Absatz 3 GG?",
          options: ["Gesetze gelten für immer.", "Die Menschenwürde und die demokratischen Grundprinzipien können nicht abgeschafft werden.", "Der Bundespräsident regiert auf Lebenszeit.", "Grundrechte gelten nur im Notfall."],
          a: 1,
          e: "Bestimmte Verfassungsprinzipien – darunter die Menschenwürde – sind auch durch eine verfassungsändernde Mehrheit nicht abschaffbar."
        },
        {
          q: "Welche Situation berührt die Menschenwürde am unmittelbarsten?",
          options: ["Ein Schüler bekommt eine schlechte Note.", "Ein Gefangener wird gefoltert, um ein Geständnis zu erpressen.", "Ein Verein erhöht seinen Mitgliedsbeitrag.", "Ein Unternehmen macht Verlust."],
          a: 1,
          e: "Folter verletzt die körperliche und seelische Integrität und macht den Menschen zum bloßen Mittel staatlicher Zwecke – ein klarer Fall von Würdeverletzung."
        }
      ]
    },

    /* =====================================================
       5. GERECHTIGKEIT
       ===================================================== */
    {
      id: "gerechtigkeit",
      title: "Gerechtigkeit",
      short: "Was ist gerecht – gleiche Teile für alle, mehr für die Fleißigen oder besondere Rücksicht auf die Schwachen?",
      era: "gesellschaft",
      years: "Antike–heute",
      icon: "scale",
      level: 2,
      minutes: 34,
      intro: "Gerechtigkeit ist eines der stärksten moralischen Wörter. Fast alle berufen sich darauf – und meinen oft Verschiedenes. Wer gerecht verteilen will, muss entscheiden, welches Prinzip gilt: Gleichheit, Leistung oder Bedarf.",
      goals: [
        "Verteilungs-, Tausch- und Verfahrensgerechtigkeit unterscheiden",
        "Leistungs-, Bedarfs- und Gleichheitsprinzip vergleichen",
        "Rawls' Schleier des Nichtwissens erklären",
        "Gerechtigkeitsfragen in Schule und Gesellschaft beurteilen"
      ],
      sections: [
        {
          h: "Gerechtigkeit ist mehr als Gleichheit",
          p: [
            "Gerechtigkeit hat mehrere Formen. Verteilungsgerechtigkeit fragt, wie Güter, Chancen und Lasten aufgeteilt werden. Tauschgerechtigkeit fragt, ob eine Gegenleistung angemessen ist – etwa Lohn für Arbeit. Wiedergutmachungsgerechtigkeit fragt, wie ein Schaden ausgeglichen wird. Verfahrensgerechtigkeit fragt, ob eine Entscheidung fair zustande kommt.",
            "Diese Formen können auseinanderfallen. Eine Entscheidung kann nach einem fairen Verfahren getroffen werden und trotzdem ungerecht wirken, weil die Ausgangsbedingungen ungleich waren. Gerechtigkeit braucht deshalb sowohl gute Regeln als auch einen Blick auf die tatsächlichen Verhältnisse."
          ],
          term: { t: "Verteilungsgerechtigkeit", d: "Die Frage, nach welchem Prinzip Güter, Rechte, Pflichten und Chancen auf Menschen verteilt werden sollen." }
        },
        {
          h: "Drei Prinzipien: Leistung, Bedarf, Gleichheit",
          p: [
            "Das Leistungsprinzip verteilt nach Anstrengung oder Ergebnis: Wer mehr arbeitet oder mehr kann, bekommt mehr. Das Bedarfsprinzip verteilt nach Notwendigkeit: Wer mehr braucht, bekommt mehr Unterstützung. Das Gleichheitsprinzip verteilt gleiche Anteile, unabhängig von Leistung und Bedarf.",
            "Jedes Prinzip hat Stärken und Grenzen. Leistung motiviert, übersieht aber ungleiche Startbedingungen. Bedarf hilft Schwächeren, kann aber Anreize schwächen. Gleichheit ist klar und würdevoll, passt aber nicht immer zu unterschiedlichen Bedürfnissen. In der Praxis werden die Prinzipien meist kombiniert – etwa beim Steuersystem oder bei der Vergabe von Studienplätzen."
          ],
          list: [
            "Leistung: „Wer mehr leistet, soll mehr erhalten.“",
            "Bedarf: „Wer mehr braucht, soll mehr Unterstützung bekommen.“",
            "Gleichheit: „Alle sollen denselben Anteil erhalten.“",
            "Chancengleichheit: „Alle sollen dieselben Startchancen haben.“"
          ]
        },
        {
          h: "Rawls: Gerechtigkeit als Fairness",
          p: [
            "John Rawls entwickelte ein Gedankenexperiment: Wie würden Menschen eine Gesellschaft gestalten, wenn sie hinter einem „Schleier des Nichtwissens“ nicht wüssten, ob sie reich oder arm, gesund oder krank, begabt oder weniger begabt geboren werden? Sie würden vorsichtig wählen – weil jede Position sie selbst treffen könnte.",
            "Rawls zufolge würden sie zwei Prinzipien zustimmen: gleiche Grundfreiheiten für alle und soziale Ungleichheiten nur dann, wenn sie auch den am schlechtesten Gestellten nutzen (Differenzprinzip). Außerdem müssen Ämter und Positionen für alle offen sein. Gerechtigkeit ist damit nicht das Ergebnis von Verhandlungsmacht, sondern von Fairness."
          ],
          quote: {
            t: "Gerechtigkeit ist die erste Tugend sozialer Institutionen, wie Wahrheit die erste Tugend von Gedankensystemen ist.",
            s: "John Rawls, Eine Theorie der Gerechtigkeit (1971)"
          }
        },
        {
          h: "Gerechtigkeit in der Schule",
          p: [
            "Schule ist ein Labor der Gerechtigkeit. Sind Noten gerecht, wenn manche zu Hause Nachhilfe bekommen und andere nicht? Ist es gerecht, alle gleich zu behandeln, obwohl sie unterschiedliche Voraussetzungen haben? Sollte eine Universität Bewerber aus benachteiligten Familien bevorzugen?",
            "Solche Fragen lassen sich nicht mit einem Satz beantworten. Wichtig ist, die Kriterien offenzulegen: Geht es um gleiche Behandlung, gleiche Chancen oder gleiche Ergebnisse? Wer von einer Regel profitiert, hat oft keinen Anlass, sie infrage zu stellen. Gerechtigkeit verlangt deshalb, auch aus der Perspektive der Benachteiligten zu denken."
          ],
          term: { t: "Chancengleichheit", d: "Die Idee, dass Herkunft, Geschlecht oder Vermögen den Bildungserfolg nicht bestimmen sollen – alle sollen faire Startbedingungen haben." }
        }
      ],
      merksatz: "Gerechtigkeit heißt nicht, allen dasselbe zu geben. Sie heißt, Verteilungsprinzipien offenzulegen und die Perspektive der Benachteiligten mitzudenken.",
      source: {
        t: "Der Schleier des Nichtwissens",
        text: "Ich nehme an, dass die Parteien hinter einem Schleier des Nichtwissens stehen. Sie kennen ihre Klasse, ihren Status, ihr Vermögen und ihre natürlichen Gaben nicht. Die Grundsätze der Gerechtigkeit werden dann diejenigen sein, die vernünftige Menschen wählen würden, wenn sie ihre eigene Lage nicht kennen.",
        cite: "John Rawls, Eine Theorie der Gerechtigkeit (1971, übersetzt und gekürzt)",
        q: "Warum sollte jemand hinter dem Schleier des Nichtwissens besonders auf die Lage der Schwächsten achten?",
        a: "Weil niemand weiß, ob er selbst zu den Schwächsten gehören wird. Wer die Möglichkeit ernst nimmt, selbst benachteiligt zu sein, wählt Regeln, die auch im schlechtesten Fall erträglich sind."
      },
      quiz: [
        {
          q: "Was fragt Verteilungsgerechtigkeit?",
          options: ["Wie ein Gerichtsverfahren abläuft.", "Nach welchem Prinzip Güter, Chancen und Lasten verteilt werden.", "Wie hoch eine Strafe sein darf.", "Wie man Verträge kündigt."],
          a: 1,
          e: "Verteilungsgerechtigkeit betrifft die Aufteilung von Gütern, Rechten, Pflichten und Chancen in einer Gesellschaft."
        },
        {
          q: "Welches Prinzip liegt beim BAföG oder bei Sozialhilfe vor allem zugrunde?",
          options: ["Leistungsprinzip", "Bedarfsprinzip", "Gleichheitsprinzip", "Losverfahren"],
          a: 1,
          e: "Sozialleistungen orientieren sich am Bedarf: Wer wenig hat oder Unterstützung braucht, erhält mehr – nicht alle erhalten denselben Betrag."
        },
        {
          q: "Was besagt Rawls' Schleier des Nichtwissens?",
          options: ["Menschen sollen ihre Herkunft vergessen.", "Menschen wählen Gerechtigkeitsprinzipien, ohne ihre eigene gesellschaftliche Position zu kennen.", "Niemand darf über Gerechtigkeit sprechen.", "Der Staat entscheidet ohne Bürgerbeteiligung."],
          a: 1,
          e: "Der Schleier ist ein Gedankenexperiment: Ohne Wissen um die eigene Position wählt man fairere Regeln, weil jede Regel einen selbst treffen könnte."
        },
        {
          q: "Was ist Rawls' Differenzprinzip?",
          options: ["Alle müssen gleich viel verdienen.", "Soziale Ungleichheiten sind nur gerecht, wenn sie den am schlechtesten Gestellten nutzen.", "Der Staat darf Unterschiede verbieten.", "Wer mehr leistet, darf alles behalten."],
          a: 1,
          e: "Das Differenzprinzip erlaubt Ungleichheit nur, wenn sie auch die Lage der Schwächsten verbessert – nicht, wenn sie nur den Reichen nützt."
        },
        {
          q: "Warum ist Chancengleichheit in der Schule schwer zu verwirklichen?",
          options: ["Weil alle Schüler dieselben Noten bekommen.", "Weil Herkunft, Einkommen und Unterstützung zu Hause die Startbedingungen beeinflussen.", "Weil es keine Schulen gibt.", "Weil Noten nichts mit Leistung zu tun haben."],
          a: 1,
          e: "Formale Gleichbehandlung reicht nicht, wenn die Voraussetzungen ungleich sind. Nachhilfe, Sprachumfeld und Zeit der Eltern beeinflussen Bildungschancen."
        },
        {
          q: "Was ist ein typischer Einwand gegen das reine Leistungsprinzip?",
          options: ["Es motiviert niemanden.", "Es übersieht, dass Leistung auch von Talent und Startbedingungen abhängt.", "Es ist zu bürokratisch.", "Es gilt nur in der Wirtschaft."],
          a: 1,
          e: "Wer mehr leistet, verdient Anerkennung – aber Talent, Gesundheit und Familie sind nicht selbst gewählt. Gerechtigkeit muss diesen Unterschied berücksichtigen."
        }
      ]
    },

    /* =====================================================
       6. RELIGIONEN UND TOLERANZ
       ===================================================== */
    {
      id: "religionen",
      title: "Religionen und Toleranz",
      short: "Was geben Religionen Menschen – und wie können unterschiedliche Überzeugungen friedlich zusammenleben?",
      era: "gesellschaft",
      years: "Antike–heute",
      icon: "hands",
      level: 2,
      minutes: 32,
      intro: "Religionen deuten die Welt, stiften Gemeinschaft und geben Orientierung. Zugleich waren und sind sie Schauplatz von Konflikten. Toleranz ist deshalb keine Nebensache, sondern eine Grundbedingung pluralistischer Demokratie.",
      goals: [
        "Funktionen von Religionen beschreiben",
        "Toleranz von Gleichgültigkeit und Beliebigkeit unterscheiden",
        "Religionsfreiheit und staatliche Neutralität erklären",
        "Vorurteile und Radikalisierung erkennen und ansprechen"
      ],
      sections: [
        {
          h: "Was Religionen leisten",
          p: [
            "Religionen beantworten Fragen, die sich nicht einfach empirisch klären lassen: Woher kommen wir? Was kommt nach dem Tod? Wie sollen wir leben? Sie bieten Rituale, Gemeinschaft, moralische Orientierung und Trost. Für viele Menschen ist der Glaube ein wichtiger Teil ihrer Identität.",
            "Zugleich sind Religionen keine einheitlichen Blöcke. Innerhalb jeder Religion gibt es unterschiedliche Strömungen, Interpretationen und Grade der Religiosität. Wer vom „Islam“ oder „Christentum“ spricht, meint oft sehr verschiedene Praktiken und Überzeugungen. Genau diese Differenzierung ist die Grundlage eines fairen Urteils."
          ],
          term: { t: "Religionsfreiheit", d: "Das Grundrecht, seinen Glauben frei zu wählen, auszuüben oder auch keinen Glauben zu haben. In Deutschland garantiert durch Artikel 4 GG." }
        },
        {
          h: "Toleranz ist nicht Gleichgültigkeit",
          p: [
            "Toleranz bedeutet nicht, alles gut zu finden. Wer alles gleichgültig hinnimmt, toleriert nichts – er interessiert sich nicht. Echte Toleranz heißt: Ich halte eine Überzeugung oder Lebensweise für falsch oder fremd, erkenne aber das Recht der anderen an, sie zu leben, solange niemandem geschadet wird.",
            "Damit hat Toleranz Grenzen. Sie endet dort, wo Menschenrechte verletzt, Gewalt gerechtfertigt oder andere unterdrückt werden. Das „Toleranzparadox“ beschreibt die Schwierigkeit: Eine offene Gesellschaft muss intolerante Bestrebungen aushalten – aber nicht, wenn diese die Offenheit selbst zerstören wollen."
          ],
          quote: {
            t: "Es ist doch möglich, dass ein Ring, der seine Kraft verliert, die Kraft verliert, geliebt und geschätzt zu werden.",
            s: "Gotthold Ephraim Lessing, Nathan der Weise (1779)"
          }
        },
        {
          h: "Religionsfreiheit und staatliche Neutralität",
          p: [
            "Artikel 4 des Grundgesetzes schützt die Freiheit des Glaubens, des Gewissens und die ungestörte Religionsausübung. Der Staat darf keinen Glauben vorschreiben und keine Religion bevorzugen. Er muss aber allen Religionsgemeinschaften die gleichen Möglichkeiten geben, ihre Überzeugungen zu leben.",
            "In der Praxis führt das zu Diskussionen: Darf eine Lehrerin ein Kopftuch tragen? Dürfen Kreuze in Klassenzimmern hängen? Wie viel religiöser Einfluss ist in Schulen erlaubt? Solche Fragen müssen die Rechte der Gläubigen, die Neutralität des Staates und die Freiheit der Kinder gegeneinander abwägen."
          ],
          term: { t: "Laizismus", d: "Ein Modell der strikten Trennung von Staat und Religion, besonders in Frankreich. Der Staat bleibt weltanschaulich neutral; Religion gehört in den privaten Bereich." }
        },
        {
          h: "Vorurteile, Antisemitismus, Islamfeindlichkeit",
          p: [
            "Vorurteile entstehen oft aus Vereinfachung: Eine Gruppe wird mit einem Merkmal verbunden, das dann für alle gelten soll. Aus Vorurteilen werden Stereotype, aus Stereotypen können Diskriminierung und Gewalt werden. Antisemitismus und Muslimfeindlichkeit sind keine Meinungen, sondern reale Bedrohungen für Menschen.",
            "Radikalisierung beginnt häufig mit einer einfachen Erzählung: „Die anderen sind schuld.“ Sie braucht Distanz, Verschwörungsglauben und den Verlust von Alternativen. Dagegen helfen nicht Verbote allein, sondern Bildung, Begegnung und eine Streitkultur, in der man Widerspruch aushält, ohne den anderen zum Feind zu machen."
          ],
          list: [
            "Differenzieren statt verallgemeinern.",
            "Betroffene ernst nehmen, nicht über sie sprechen.",
            "Widersprechen, aber die Person nicht mit ihrer Meinung gleichsetzen.",
            "Nach Motiven fragen: Was macht diese Erzählung für jemanden attraktiv?"
          ]
        }
      ],
      merksatz: "Toleranz heißt nicht, alles gut zu finden. Sie heißt, Andersdenkende zu achten, ohne die eigenen Grenzen – die Menschenrechte – aufzugeben.",
      source: {
        t: "Die Ringparabel",
        text: "Vor vielen Jahren lebte ein Mann im Osten, der einen Ring von unschätzbarem Wert besaß. Wer ihn trug, wurde von Gott und den Menschen geliebt. Er bestimmte, dass der Ring immer an den geliebtesten Sohn weitergegeben werden sollte. Als der Vater starb, waren drei Söhne da, und er liebte alle drei gleich. Er ließ zwei weitere Ringe machen, die dem echten täuschend ähnlich waren, und gab jedem Sohn einen.",
        cite: "Gotthold Ephraim Lessing, Nathan der Weise, 3. Aufzug, 7. Auftritt (gekürzt und übertragen)",
        q: "Was will Lessing mit der Ringparabel über den Streit zwischen den Religionen sagen?",
        a: "Der echte Ring ist nicht mehr eindeutig zu erkennen. Deshalb kann keine Religion mit Sicherheit behaupten, allein im Besitz der Wahrheit zu sein. Entscheidend ist nicht der Streit um den Beweis, sondern ob der Glaube sich in Liebe und guten Taten zeigt."
      },
      quiz: [
        {
          q: "Was bedeutet Toleranz im ethischen Sinn?",
          options: ["Alles gut zu finden, was andere tun.", "Andersdenkende zu achten, auch wenn man ihre Überzeugung ablehnt.", "Sich für Religionen nicht zu interessieren.", "Jede Meinung unwidersprochen stehen zu lassen."],
          a: 1,
          e: "Toleranz ist nicht Gleichgültigkeit. Sie respektiert das Recht des anderen, anders zu denken, ohne die eigene kritische Haltung aufzugeben."
        },
        {
          q: "Wo hat Toleranz ihre Grenze?",
          options: ["Bei jeder Kritik an der eigenen Meinung.", "Wenn Menschenrechte verletzt oder Gewalt gerechtfertigt wird.", "Wenn jemand eine andere Sprache spricht.", "Wenn eine Religion vielen Anhängern hat."],
          a: 1,
          e: "Toleranz endet, wo die Gleichheit und Würde anderer Menschen infrage gestellt werden. Eine offene Gesellschaft muss sich gegen ihre Feinde schützen können."
        },
        {
          q: "Was garantiert Artikel 4 des Grundgesetzes?",
          options: ["Die Staatskirche.", "Die Freiheit des Glaubens, des Gewissens und der Religionsausübung.", "Ein Verbot von Religionen.", "Die Finanzierung aller Religionen durch den Staat."],
          a: 1,
          e: "Artikel 4 schützt die individuelle Glaubens- und Gewissensfreiheit sowie die ungestörte Religionsausübung."
        },
        {
          q: "Was kennzeichnet den Laizismus?",
          options: ["Der Staat bevorzugt eine Religion.", "Staat und Religion sind strikt getrennt; der Staat ist weltanschaulich neutral.", "Nur religiöse Menschen dürfen wählen.", "Religion ist verboten."],
          a: 1,
          e: "Laizismus bedeutet die klare Trennung von Staat und Religion. Frankreich ist das bekannteste Beispiel; der Staat bleibt neutral, Religion ist Privatsache."
        },
        {
          q: "Wie entsteht ein Vorurteil?",
          options: ["Durch gründliche Prüfung aller Fakten.", "Durch Verallgemeinerung eines Merkmals auf eine ganze Gruppe.", "Ausschließlich durch böse Absicht.", "Nur durch eigene Erfahrung."],
          a: 1,
          e: "Vorurteile entstehen durch Vereinfachung und Verallgemeinerung. Sie sind oft erlernt und werden durch Medien, Umfeld und Wiederholung verstärkt."
        },
        {
          q: "Was ist eine sinnvolle Reaktion auf menschenfeindliche Parolen?",
          options: ["Schweigen, um Konflikte zu vermeiden.", "Widersprechen, differenzieren und Betroffene unterstützen.", "Die Person beleidigen und ausgrenzen.", "Die Parole weitererzählen."],
          a: 1,
          e: "Zivilcourage heißt, nicht wegzusehen: widersprechen, Fakten nennen, Betroffene schützen und das Gespräch suchen, ohne selbst gewalttätig zu werden."
        }
      ]
    },

    /* =====================================================
       7. NATUR UND TIERETHIK
       ===================================================== */
    {
      id: "natur",
      title: "Natur und Tierethik",
      short: "Hat die Natur nur Wert für uns – und dürfen Menschen Tiere für ihre Zwecke benutzen?",
      era: "zukunft",
      years: "1970–heute",
      icon: "leaf",
      level: 2,
      minutes: 34,
      intro: "Der Klimawandel, das Artensterben und die Massentierhaltung stellen alte Selbstverständlichkeiten infrage. Die Frage ist nicht nur, was wir tun können, sondern was wir tun dürfen – gegenüber Tieren, Pflanzen und künftigen Generationen.",
      goals: [
        "anthropozentrische und physiozentrische Perspektiven unterscheiden",
        "den Begriff des Speziesismus erklären",
        "Klimagerechtigkeit und historische Verantwortung beurteilen",
        "eigene Konsum- und Handlungsentscheidungen begründen"
      ],
      sections: [
        {
          h: "Natur als Mittel oder Zweck?",
          p: [
            "In der westlichen Tradition galt die Natur lange als Ressource für den Menschen. Der Mensch steht im Zentrum, die Natur dient ihm – das nennt man Anthropozentrismus. Diese Sicht hat Technik und Wohlstand ermöglicht, aber auch Ausbeutung und Zerstörung begünstigt.",
            "Gegenpositionen fragen, ob die Natur einen eigenen Wert hat, unabhängig von ihrem Nutzen für uns. Ein Biozentrismus erkennt allen Lebewesen einen Eigenwert zu; ein ökozentrischer Ansatz betrachtet ganze Ökosysteme als schützenswert. Die praktische Frage bleibt: Wie weit reicht unsere Verantwortung – und wie begründen wir sie?"
          ],
          term: { t: "Anthropozentrismus", d: "Die Auffassung, dass der Mensch im Zentrum steht und die Natur vor allem nach ihrem Nutzen für Menschen bewertet wird." }
        },
        {
          h: "Tiere: Leidensfähigkeit zählt",
          p: [
            "Peter Singer argumentiert, entscheidend sei nicht, ob ein Wesen denken oder sprechen kann, sondern ob es leiden kann. Leidensfähigkeit sei die Voraussetzung dafür, dass moralische Rücksicht überhaupt sinnvoll ist. Wer Leid ignoriere, nur weil es ein Tier erleidet, handele nach dem Prinzip des Speziesismus – einer willkürlichen Bevorzugung der eigenen Art.",
            "Viele Ethiker unterscheiden zwischen dem Töten und dem Leiden von Tieren. In der Nutztierhaltung sind Schmerzen, Stress und enge Haltung oft vermeidbar. Gleichzeitig diskutieren Gesellschaften, ob Jagd, Tierversuche oder Zoos gerechtfertigt sind. Die Antwort hängt davon ab, welche Interessen man Tieren zuschreibt und wie man sie gegen menschliche Interessen abwägt."
          ],
          quote: {
            t: "Alle Tiere sind gleich.",
            s: "Peter Singer, Animal Liberation (1975), Kapiteltitel"
          }
        },
        {
          h: "Klimagerechtigkeit",
          p: [
            "Der Klimawandel trifft nicht alle gleich. Länder, die historisch wenig CO₂ ausgestoßen haben, leiden oft stärker unter Dürren, Überschwemmungen und Ernteausfällen. Das wirft die Frage nach historischer Verantwortung auf: Wer hat den Schaden verursacht – und wer soll ihn bezahlen?",
            "Hinzu kommt die Verantwortung gegenüber künftigen Generationen. Sie können nicht mitreden, aber sie tragen die Folgen. Der Grundsatz der Nachhaltigkeit verlangt, ihre Möglichkeiten zu erhalten. Klimapolitik ist damit nicht nur eine technische, sondern eine ethische Frage: Wie verteilen wir Lasten zwischen Reich und Arm, heute und morgen?"
          ],
          term: { t: "Intergenerationelle Gerechtigkeit", d: "Gerechtigkeit zwischen Generationen: Gegenwärtige Entscheidungen sollen die Lebensmöglichkeiten künftiger Menschen nicht zerstören." }
        },
        {
          h: "Was kann ich tun?",
          p: [
            "Individuelle Entscheidungen – weniger Fleisch, Flugreisen vermeiden, Secondhand kaufen – sind wirksam, aber sie allein lösen strukturelle Probleme nicht. Einzelne können nicht die Stromversorgung umbauen oder globale Lieferketten regulieren. Deshalb braucht es beides: persönliches Handeln und politische Veränderung.",
            "Wer handelt, gerät leicht in eine Falle: Perfektionismus lähmt, Zynismus entlastet. Sinnvoller ist, den eigenen Einflussbereich realistisch einzuschätzen und dort anzusetzen, wo Wirkung entsteht – im Alltag, in der Schule, im Verein oder durch politisches Engagement. Moralische Verantwortung ist kein Wettbewerb um den perfekten Lebensstil."
          ],
          list: [
            "Welche Entscheidungen habe ich tatsächlich in der Hand?",
            "Welche strukturellen Veränderungen wären wirksamer?",
            "Wo kann ich mit anderen zusammen mehr erreichen?",
            "Wie gehe ich mit Widersprüchen zwischen Wissen und Handeln um?"
          ]
        }
      ],
      merksatz: "Natur- und Tierethik fragen, ob Leidensfähigkeit und Eigenwert zählen – nicht nur der Nutzen für den Menschen. Verantwortung entsteht aus Wissen und Handlungsmacht.",
      source: {
        t: "Leiden kennt keine Artgrenze",
        text: "Wenn ein Wesen leidet, kann es keinen moralisch relevanten Grund geben, dieses Leiden zu ignorieren. Die Hautfarbe ist kein Grund, die Interessen eines Menschen geringer zu achten. Ebenso wenig ist die Anzahl der Beine oder die Beschaffenheit der Haut ein Grund, die Interessen eines Lebewesens zu missachten.",
        cite: "Peter Singer, Animal Liberation (1975, übersetzt und gekürzt)",
        q: "Mit welchem Vergleich begründet Singer, dass die Artzugehörigkeit kein moralisches Kriterium sein darf?",
        a: "Singer vergleicht die Missachtung von Tierleid mit Rassismus und Sexismus: In allen Fällen wird ein willkürliches Merkmal – Hautfarbe, Geschlecht oder Art – benutzt, um die Interessen anderer herabzusetzen. Entscheidend ist die Leidensfähigkeit."
      },
      quiz: [
        {
          q: "Was bedeutet Anthropozentrismus?",
          options: ["Die Natur hat einen eigenen, absoluten Wert.", "Der Mensch steht im Zentrum; die Natur wird nach ihrem Nutzen für Menschen bewertet.", "Tiere sind dem Menschen gleichgestellt.", "Nur Ökosysteme zählen moralisch."],
          a: 1,
          e: "Anthropozentrismus setzt den Menschen ins Zentrum. Natur hat danach vor allem instrumentellen Wert – als Ressource für menschliche Bedürfnisse."
        },
        {
          q: "Was ist Speziesismus nach Singer?",
          options: ["Die Liebe zu bestimmten Tierarten.", "Die willkürliche Bevorzugung der eigenen Art gegenüber anderen leidensfähigen Wesen.", "Ein Gesetz zum Artenschutz.", "Die Idee, dass alle Arten gleich viel Platz brauchen."],
          a: 1,
          e: "Speziesismus bezeichnet die Diskriminierung aufgrund der Artzugehörigkeit – analog zu Rassismus oder Sexismus, wenn gleiche Interessen ungleich behandelt werden."
        },
        {
          q: "Warum ist Klimagerechtigkeit eine ethische Frage?",
          options: ["Weil das Wetter unberechenbar ist.", "Weil Lasten und Folgen des Klimawandels ungleich verteilt sind – zwischen Ländern und Generationen.", "Weil Klimapolitik nur Technik betrifft.", "Weil niemand für CO₂ verantwortlich ist."],
          a: 1,
          e: "Klimagerechtigkeit fragt, wer den Schaden verursacht hat, wer ihn trägt und wie Lasten fair verteilt werden – auch gegenüber künftigen Generationen."
        },
        {
          q: "Was meint intergenerationelle Gerechtigkeit?",
          options: ["Gerechtigkeit zwischen Eltern und Kindern in einer Familie.", "Gerechtigkeit zwischen heute lebenden und künftigen Generationen.", "Gerechtigkeit zwischen Staaten.", "Die Gleichheit aller Altersgruppen im Rentensystem."],
          a: 1,
          e: "Sie fragt, ob heutige Entscheidungen die Lebensmöglichkeiten künftiger Menschen erhalten – etwa beim Klima, bei Ressourcen und bei Schulden."
        },
        {
          q: "Welche Aussage über individuelles Umweltverhalten ist am ausgewogensten?",
          options: ["Nur der persönliche Lebensstil zählt.", "Persönliches Handeln ist sinnvoll, reicht aber ohne politische und strukturelle Veränderungen nicht aus.", "Individuelles Handeln ist völlig wirkungslos.", "Nur der Staat ist verantwortlich, jeder Einzelne kann nichts tun."],
          a: 1,
          e: "Beides gehört zusammen: Der eigene Beitrag hat Wirkung und Signalcharakter, aber große Probleme brauchen auch Regeln, Infrastruktur und politische Entscheidungen."
        },
        {
          q: "Was ist ein Argument gegen Tierversuche?",
          options: ["Tiere können keine Verträge schließen.", "Tiere sind leidensfähig, und ihr Leid muss moralisch berücksichtigt werden.", "Tierversuche sind immer verboten.", "Tiere haben keine Organe."],
          a: 1,
          e: "Die Leidensfähigkeit begründet moralische Rücksicht. Ob ein Tierversuch gerechtfertigt ist, hängt dann von Nutzen, Alternativen und der Schwere des Leids ab."
        }
      ]
    },

    /* =====================================================
       8. MEDIZINETHIK
       ===================================================== */
    {
      id: "medizinethik",
      title: "Medizinethik",
      short: "Wer entscheidet über Anfang und Ende des Lebens – und wie weit darf Medizin gehen?",
      era: "zukunft",
      years: "1947–heute",
      icon: "heart",
      level: 3,
      minutes: 36,
      intro: "Medizin kann Leben retten, Leiden lindern – und neue Dilemmata schaffen. Zwischen Selbstbestimmung, Fürsorge und Gerechtigkeit müssen Ärzte, Patientinnen und Gesellschaften immer wieder neu abwägen.",
      goals: [
        "die vier Prinzipien der Medizinethik anwenden",
        "Konflikte am Anfang des Lebens analysieren",
        "Sterbehilfe und Palliativmedizin unterscheiden",
        "Regeln der Organspende ethisch beurteilen"
      ],
      sections: [
        {
          h: "Vier Prinzipien",
          p: [
            "Die Medizinethik arbeitet häufig mit vier Prinzipien: Autonomie (die Patientin entscheidet mit), Fürsorge (dem Patienten helfen), Nichtschaden (Schaden vermeiden) und Gerechtigkeit (Mittel fair verteilen). Keines der Prinzipien ist automatisch wichtiger als die anderen.",
            "In der Praxis können sie kollidieren. Ein Patient lehnt eine lebensrettende Behandlung ab – dann steht Autonomie gegen Fürsorge. Ein teures Medikament hilft einem, könnte aber vielen anderen helfen – dann geht es um Gerechtigkeit. Ethische Entscheidungen verlangen deshalb, die Situation, die Betroffenen und die Folgen genau zu betrachten."
          ],
          term: { t: "Autonomie", d: "Selbstbestimmung: Das Recht, über den eigenen Körper und die eigene Behandlung informiert und frei zu entscheiden." }
        },
        {
          h: "Am Anfang des Lebens",
          p: [
            "Schwangerschaftsabbruch, Pränataldiagnostik und Forschung an embryonalen Stammzellen werfen die Frage auf, wann menschliches Leben welchen Schutz verdient. In Deutschland ist der Abbruch grundsätzlich rechtswidrig, bleibt aber unter bestimmten Bedingungen straffrei – ein Kompromiss zwischen Lebensschutz und Selbstbestimmung.",
            "Pränataldiagnostik kann Eltern Sicherheit geben, aber auch Entscheidungen unter Druck setzen: Soll ein Kind mit einer Behinderung geboren werden? Hier zeigt sich ein Spannungsfeld zwischen dem Recht der Eltern auf Information und der Würde von Menschen mit Behinderung. Wichtig ist, nicht vorschnell zu urteilen, sondern die Perspektiven aller Beteiligten zu hören."
          ],
          quote: {
            t: "Der Wille des Patienten ist Maßstab für die Behandlung – nicht das, was andere für ihn für richtig halten.",
            s: "Leitgedanke der Patientenrechte (paraphrasiert)"
          }
        },
        {
          h: "Am Ende des Lebens",
          p: [
            "Palliativmedizin lindert Schmerzen und verbessert die Lebensqualität, ohne den Tod aktiv herbeizuführen. Sterbehilfe meint dagegen unterschiedliche Dinge: Beihilfe zur Selbsttötung, aktive Tötung auf Verlangen oder das Unterlassen lebensverlängernder Maßnahmen. Diese Unterscheidungen sind rechtlich und ethisch bedeutsam.",
            "Das Bundesverfassungsgericht stärkte 2020 das Recht auf selbstbestimmtes Sterben und erklärte das Verbot der geschäftsmäßigen Förderung der Selbsttötung für verfassungswidrig. Zugleich bleibt der Schutz vulnerabler Menschen wichtig: Wer unter Druck steht, soll nicht zum Sterben gedrängt werden. Palliativversorgung und Suizidprävention sind deshalb zentrale Gegenkräfte."
          ],
          term: { t: "Palliativmedizin", d: "Behandlung, die Schmerzen und Beschwerden lindert und die Lebensqualität in der letzten Lebensphase verbessert – ohne den Tod herbeizuführen." }
        },
        {
          h: "Organspende",
          p: [
            "Organspende kann Leben retten, braucht aber eine klare ethische Grundlage: den Tod des Spenders, die Einwilligung und die faire Verteilung der Organe. In Deutschland gilt die Zustimmungslösung: Nur wer zu Lebzeiten eingewilligt hat oder wessen Angehörige im Sinne des Verstorbenen entscheiden, kommt als Spender infrage.",
            "Die Widerspruchslösung würde dagegen jede Person als Spender betrachten, die nicht widersprochen hat. Befürworter erhoffen sich mehr Organe und weniger Leid; Kritiker sehen die Selbstbestimmung gefährdet. Beide Seiten berufen sich auf wichtige Güter – ein klassisches Beispiel dafür, dass Ethik nicht einfach „die eine richtige“ Antwort liefert."
          ],
          list: [
            "Wer entscheidet – der Spender, die Angehörigen oder der Staat?",
            "Wie sicher ist der Hirntod als Todeskriterium?",
            "Wie werden Organe fair verteilt?",
            "Wie schützt man Menschen, die unter Druck stehen?"
          ]
        }
      ],
      merksatz: "Medizinethik balanciert Selbstbestimmung, Fürsorge, Nichtschaden und Gerechtigkeit. Gute Entscheidungen hören die Betroffenen und benennen die Konflikte offen.",
      source: {
        t: "Rechte und Würde in der Pflege",
        text: "Jeder hilfe- und pflegebedürftige Mensch hat das Recht auf Achtung seiner Würde und seiner Individualität. Er hat das Recht auf eine umfassende Information über seine Gesundheit und die geplante Pflege. Seine Wünsche und seine Selbstbestimmung sind zu respektieren, auch wenn er auf Unterstützung angewiesen ist.",
        cite: "Charta der Rechte hilfe- und pflegebedürftiger Menschen, Artikel 1–3 (gekürzt)",
        q: "Warum ist Selbstbestimmung gerade bei pflegebedürftigen Menschen besonders wichtig – und besonders gefährdet?",
        a: "Pflegebedürftige Menschen sind auf Hilfe angewiesen und können dadurch leichter übergangen werden. Gerade deshalb muss ihre Selbstbestimmung aktiv geschützt werden: durch Information, Beteiligung und Respekt vor ihren Wünschen."
      },
      quiz: [
        {
          q: "Welche vier Prinzipien prägen die moderne Medizinethik?",
          options: ["Autonomie, Fürsorge, Nichtschaden, Gerechtigkeit", "Gehorsam, Sparsamkeit, Leistung, Ordnung", "Freiheit, Gleichheit, Brüderlichkeit, Eigentum", "Wahrheit, Schönheit, Glück, Tugend"],
          a: 0,
          e: "Die vier Prinzipien nach Beauchamp und Childress sind Autonomie, Fürsorge, Nichtschaden und Gerechtigkeit. Sie müssen in konkreten Fällen gegeneinander abgewogen werden."
        },
        {
          q: "Was bedeutet Autonomie in der Medizin?",
          options: ["Der Arzt entscheidet allein.", "Die Patientin entscheidet nach umfassender Information über ihre Behandlung mit.", "Der Staat legt die Behandlung fest.", "Nur die Familie entscheidet."],
          a: 1,
          e: "Autonomie heißt informierte Selbstbestimmung: Der Patient muss verstehen, welche Optionen es gibt, und frei entscheiden können."
        },
        {
          q: "Worin unterscheidet sich Palliativmedizin von Sterbehilfe?",
          options: ["Palliativmedizin lindert Leiden, ohne den Tod aktiv herbeizuführen.", "Palliativmedizin tötet den Patienten.", "Sterbehilfe ist immer verboten.", "Beide sind dasselbe."],
          a: 0,
          e: "Palliativmedizin verbessert die Lebensqualität und lindert Schmerzen. Sterbehilfe zielt dagegen auf die Beendigung des Lebens – rechtlich und ethisch ein anderer Sachverhalt."
        },
        {
          q: "Was kennzeichnet die deutsche Zustimmungslösung bei der Organspende?",
          options: ["Jeder ist automatisch Spender.", "Nur wer zu Lebzeiten zugestimmt hat oder wessen Angehörige entsprechend entscheiden, kommt infrage.", "Der Staat entscheidet ohne Rücksprache.", "Nur Verwandte dürfen spenden."],
          a: 1,
          e: "Bei der Zustimmungslösung muss eine ausdrückliche Einwilligung vorliegen oder von den Angehörigen im Sinne des Verstorbenen erklärt werden."
        },
        {
          q: "Warum ist die Widerspruchslösung umstritten?",
          options: ["Sie verbietet Organspenden.", "Sie könnte mehr Organe bringen, wird aber als Eingriff in die Selbstbestimmung gesehen.", "Sie gilt nur für Kinder.", "Sie ist in allen Ländern identisch."],
          a: 1,
          e: "Befürworter hoffen auf mehr lebensrettende Organe. Kritiker bezweifeln, dass Schweigen als Zustimmung gewertet werden darf, und fürchten Druck auf vulnerable Menschen."
        },
        {
          q: "Was ist bei einer Behandlung gegen den erklärten Willen eines entscheidungsfähigen Patienten ethisch problematisch?",
          options: ["Nichts, der Arzt weiß es besser.", "Die Verletzung der Autonomie und der Menschenwürde.", "Nur die Dokumentation.", "Nur die Kosten."],
          a: 1,
          e: "Ein entscheidungsfähiger Patient muss frei über seine Behandlung bestimmen können. Zwangbehandlung verletzt seine Selbstbestimmung und Würde."
        }
      ]
    },

    /* =====================================================
       9. TECHNIK, MEDIEN UND KI
       ===================================================== */
    {
      id: "technik",
      title: "Technik, Medien und KI",
      short: "Sind Algorithmen neutral – und wer trägt Verantwortung, wenn Maschinen Entscheidungen treffen?",
      era: "zukunft",
      years: "1990–heute",
      icon: "cpu",
      level: 3,
      minutes: 36,
      intro: "Technik ist aus unserem Leben nicht wegzudenken. Sie erweitert unsere Möglichkeiten – und verändert, wie wir denken, kommunizieren und entscheiden. Je mächtiger die Werkzeuge, desto wichtiger wird die Frage, wer sie kontrolliert.",
      goals: [
        "Technik als wertgebundene Gestaltung verstehen",
        "Datenschutz und algorithmische Profilbildung beurteilen",
        "Fake News und Filterblasen einordnen",
        "Verantwortung für KI-Systeme diskutieren"
      ],
      sections: [
        {
          h: "Technik ist nicht neutral",
          p: [
            "Ein Hammer ist ein Werkzeug – er kann ein Haus bauen oder einen Menschen verletzen. Technik ist nie nur neutrales Mittel: Sie ermöglicht bestimmte Handlungen und macht andere schwerer. Eine App, die Aufmerksamkeit belohnt, formt Verhalten. Eine Plattform, die Reichweite belohnt, verändert, was öffentlich sichtbar wird.",
            "Wer Technik gestaltet, trifft also Entscheidungen mit moralischen Folgen. Das gilt für Datenerhebung, Standardeinstellungen und Empfehlungsalgorithmen. Deshalb reicht es nicht, auf die Erfindung zu schauen; man muss auch fragen, welche Werte in sie eingebaut wurden und wem sie nützt."
          ],
          term: { t: "Technikethik", d: "Die Untersuchung, wie technische Systeme menschliches Handeln prägen und welche Verantwortung Entwickler, Nutzer und Politik tragen." }
        },
        {
          h: "Daten und Algorithmen",
          p: [
            "Algorithmen sind Schritt-für-Schritt-Anweisungen, mit denen Computer Aufgaben lösen. Sie sind nicht automatisch objektiv: Sie lernen aus Daten, und Daten enthalten oft die Vorurteile ihrer Entstehung. Ein Bewerbungssystem, das aus früheren Einstellungen lernt, kann bestehende Nachteile verstärken.",
            "Hinzu kommt die Frage nach Privatsphäre. Wer weiß, was ich kaufe, wo ich bin und mit wem ich schreibe, kann mein Verhalten vorhersagen und beeinflussen. Datenschutz ist deshalb nicht nur ein technisches Problem, sondern eine Bedingung für Autonomie: Ich brauche einen geschützten Raum, in dem ich mich ausprobieren kann, ohne ständig bewertet zu werden."
          ],
          term: { t: "Algorithmus", d: "Eine eindeutige Abfolge von Schritten zur Lösung eines Problems. Im Alltag meist Programme, die Daten auswerten und Entscheidungen vorbereiten oder treffen." }
        },
        {
          h: "Fake News und Filterblasen",
          p: [
            "Fake News sind falsche oder irreführende Informationen, die absichtlich verbreitet werden, um zu täuschen. Sie funktionieren besonders gut, wenn sie an bestehende Überzeugungen anknüpfen und starke Gefühle auslösen. Wer sie teilt, will oft nicht täuschen – aber Aufmerksamkeit gewinnt.",
            "Filterblasen entstehen, wenn Empfehlungssysteme vor allem Inhalte zeigen, die zu früheren Klicks passen. Das kann bestätigen, aber auch verengen. Medienkompetenz heißt nicht, alles zu misstrauen, sondern Quellen zu prüfen, Interessen zu erkennen und die eigene Informationsblase bewusst zu verlassen."
          ],
          list: [
            "Wer hat den Inhalt erstellt – und mit welchem Interesse?",
            "Welche Quelle wird genannt? Lässt sie sich prüfen?",
            "Welche Gefühle löst der Beitrag aus – und warum?",
            "Gibt es seriöse Berichte, die dasselbe anders darstellen?"
          ]
        },
        {
          h: "KI: Wer haftet?",
          p: [
            "Künstliche Intelligenz kann Texte schreiben, Bilder erzeugen, Diagnosen unterstützen und Entscheidungen vorbereiten. Sie ist leistungsfähig, aber nicht allwissend: Sie macht Fehler, reproduziert Verzerrungen und kann nicht verantworten, was sie tut. Verantwortung bleibt bei Menschen – bei Entwicklern, Betreibern und politischen Regulierern.",
            "Die Europäische Union verabschiedete 2024 den AI Act, der KI-Systeme nach Risiko klassifiziert und besonders riskante Anwendungen strenger reguliert. Ethische Leitlinien fordern menschliche Aufsicht, Transparenz und den Schutz von Grundrechten. Gleichzeitig bleibt die Frage, wie viel Kontrolle möglich ist, wenn Systeme immer komplexer werden."
          ],
          term: { t: "Künstliche Intelligenz", d: "Systeme, die Aufgaben lösen, für die normalerweise menschliche Intelligenz nötig ist – z. B. Muster erkennen, Sprache verstehen oder Entscheidungen vorschlagen." }
        }
      ],
      merksatz: "Technik entscheidet nicht moralisch – Menschen tun es. Wer Systeme baut, einsetzt oder reguliert, trägt Verantwortung für ihre Folgen.",
      source: {
        t: "Vertrauenswürdige KI",
        text: "Vertrauenswürdige KI muss rechtmäßig, ethisch und technisch robust sein. Sie soll die Grundrechte achten, menschliche Autonomie ermöglichen und transparent machen, wie Entscheidungen zustande kommen. Besonders schutzbedürftige Gruppen dürfen nicht benachteiligt werden. Menschliche Aufsicht muss dort möglich bleiben, wo Grundrechte betroffen sind.",
        cite: "Ethik-Leitlinien für eine vertrauenswürdige KI, Europäische Kommission (2019, gekürzt)",
        q: "Warum fordert der Text menschliche Aufsicht besonders dort, wo Grundrechte betroffen sind?",
        a: "Weil automatisierte Entscheidungen Menschen treffen können, ohne dass sie verstanden oder angefochten werden. Menschliche Aufsicht soll sicherstellen, dass Grundrechte, Fairness und Widerspruchsmöglichkeiten gewahrt bleiben."
      },
      quiz: [
        {
          q: "Warum ist Technik nicht neutral?",
          options: ["Weil sie immer kaputtgeht.", "Weil in ihre Gestaltung Werte und Annahmen einfließen, die Handeln ermöglichen oder verhindern.", "Weil nur Menschen sie benutzen.", "Weil sie aus Materie besteht."],
          a: 1,
          e: "Technische Systeme sind gestaltet: Standards, Voreinstellungen und Algorithmen enthalten Entscheidungen, die bestimmte Verhaltensweisen nahelegen und andere erschweren."
        },
        {
          q: "Wie können Algorithmen diskriminieren?",
          options: ["Sie haben absichtlich Vorurteile.", "Sie lernen aus Daten, die bestehende Benachteiligungen enthalten, und verstärken sie.", "Sie können keine Daten verarbeiten.", "Sie werden immer von Menschen korrigiert."],
          a: 1,
          e: "Algorithmen übernehmen Muster aus Trainingsdaten. Wenn in den Daten etwa Frauen oder Minderheiten benachteiligt wurden, kann das System diese Verzerrung reproduzieren."
        },
        {
          q: "Was ist eine Filterblase?",
          options: ["Ein technischer Fehler im Bildschirm.", "Eine verengte Informationsumgebung durch personalisierte Empfehlungen.", "Ein Gesetz gegen Fake News.", "Ein Datenschutzsiegel."],
          a: 1,
          e: "Filterblasen entstehen, wenn Systeme vor allem Inhalte zeigen, die den bisherigen Interessen entsprechen. Andere Perspektiven werden dadurch seltener sichtbar."
        },
        {
          q: "Wie erkennt man Fake News am ehesten?",
          options: ["An der Schriftart.", "Durch Prüfen von Quelle, Autor, Datum und Gegenberichten.", "Durch die Anzahl der Likes.", "Durch die Länge des Textes."],
          a: 1,
          e: "Seriöse Prüfung braucht Quellenkritik: Wer spricht? Wann? Mit welchem Interesse? Und berichten vertrauenswürdige Medien dasselbe?"
        },
        {
          q: "Wer trägt Verantwortung, wenn ein KI-System Menschen benachteiligt?",
          options: ["Niemand, KI ist ein Ding.", "Nur die Nutzerin.", "Menschen, die das System entwickeln, betreiben und regulieren – Verantwortung wird nicht an die Maschine abgegeben.", "Ausschließlich der Staat."],
          a: 2,
          e: "KI kann keine moralische Verantwortung übernehmen. Verantwortung bleibt bei den Menschen, die Systeme entwerfen, einsetzen, überwachen und regulieren."
        },
        {
          q: "Was fordert der EU AI Act vor allem?",
          options: ["Ein Verbot aller KI.", "Risikobasierte Regeln und mehr Schutz bei besonders riskanten Anwendungen.", "Die Abschaffung des Datenschutzes.", "Dass nur Konzerne KI entwickeln dürfen."],
          a: 1,
          e: "Der AI Act stuft KI nach Risiko ein. Hochrisiko-Anwendungen unterliegen strengeren Pflichten – etwa bei Transparenz, Dokumentation und menschlicher Aufsicht."
        }
      ]
    },

    /* =====================================================
       10. FRIEDEN UND ZIVILCOURAGE
       ===================================================== */
    {
      id: "frieden",
      title: "Frieden und Zivilcourage",
      short: "Was ist Frieden – und was kann der Einzelne tun, wenn Unrecht geschieht?",
      era: "gesellschaft",
      years: "Antike–heute",
      icon: "dove",
      level: 3,
      minutes: 34,
      intro: "Frieden ist mehr als die Abwesenheit von Krieg. Er beginnt dort, wo Konflikte ohne Gewalt ausgetragen werden – und wo Menschen nicht wegsehen, wenn andere bedroht werden.",
      goals: [
        "negativen und positiven Frieden unterscheiden",
        "pazifistische und gerechtigkeitsorientierte Positionen vergleichen",
        "Zivilcourage und ihre Grenzen erklären",
        "Radikalisierung und demokratische Streitkultur analysieren"
      ],
      sections: [
        {
          h: "Frieden ist mehr als Waffenstillstand",
          p: [
            "Negativer Frieden meint die Abwesenheit von Krieg und unmittelbarer Gewalt. Positiver Frieden meint mehr: eine Gesellschaft, in der Konflikte gerecht und gewaltfrei gelöst werden, in der Menschen vor Armut, Diskriminierung und Willkür geschützt sind.",
            "Der Begriff der strukturellen Gewalt beschreibt Verhältnisse, die Menschen systematisch benachteiligen – etwa wenn Bildung, Gesundheitsversorgung oder politische Mitsprache ungleich verteilt sind. Solche Gewalt tötet nicht immer sofort, aber sie verkürzt Leben und verhindert Entfaltung. Friedensarbeit muss deshalb auch soziale Gerechtigkeit im Blick haben."
          ],
          term: { t: "Positiver Frieden", d: "Ein Zustand, in dem Konflikte gewaltfrei und fair gelöst werden und strukturelle Ungerechtigkeit überwunden ist – nicht nur das Fehlen von Krieg." }
        },
        {
          h: "Gerechter Krieg und Pazifismus",
          p: [
            "Die Theorie des gerechten Krieges fragt, wann militärische Gewalt erlaubt sein könnte. Sie verlangt einen gerechten Grund, eine legitime Autorität, die richtige Absicht, Verhältnismäßigkeit und die Aussicht auf Erfolg. Auch im Krieg sollen Zivilisten geschont und Gefangene menschlich behandelt werden.",
            "Der Pazifismus lehnt Krieg grundsätzlich ab und setzt auf gewaltfreien Widerstand, Diplomatie und zivile Konfliktlösung. Kritiker fragen, ob man bei Völkermord tatenlos zusehen darf. Pazifisten entgegnen, dass Gewalt neue Gewalt erzeugt und dass es wirksame Alternativen gibt. Die Debatte lässt sich nicht mit einem Schlagwort entscheiden."
          ],
          quote: {
            t: "Zum ewigen Frieden: Es soll kein Krieg sein.",
            s: "Immanuel Kant, Zum ewigen Frieden (1795), Grundsatz"
          }
        },
        {
          h: "Zivilcourage",
          p: [
            "Zivilcourage heißt, für andere oder für demokratische Werte einzutreten, auch wenn es unangenehm oder riskant ist. Sie beginnt im Kleinen: eine rassistische Parole nicht unwidersprochen lassen, eine Person in Bedrängnis ansprechen, Hilfe holen. Sie muss nicht heroisch sein – sie muss verantwortlich sein.",
            "Der Bystander-Effekt beschreibt, dass Menschen seltener helfen, wenn viele andere anwesend sind. Jeder hofft, ein anderer werde eingreifen. Dagegen hilft, konkrete Personen anzusprechen, Hilfe zu organisieren und die eigene Sicherheit nicht zu vergessen. Zivilcourage ist kein Freibrief für Gewalt."
          ],
          term: { t: "Zivilcourage", d: "Der Mut, sich für andere oder für demokratische Werte einzusetzen – auch gegen Widerstand und ohne Aussicht auf Belohnung." }
        },
        {
          h: "Streitkultur statt Feindbild",
          p: [
            "Demokratie lebt von Konflikt. Wer nie streitet, verwechselt Harmonie mit Gerechtigkeit. Entscheidend ist, wie gestritten wird: Argumente statt Feindbilder, Kritik an Positionen statt Vernichtung von Personen, die Möglichkeit, Meinungen zu ändern.",
            "Radikalisierung beginnt oft mit einer klaren Schuldzuweisung und dem Gefühl, selbst nichts zu gelten. Dagegen hilft, Menschen nicht auf ihre schlechteste Äußerung zu reduzieren, aber klar Grenzen zu ziehen, wo Rechte verletzt werden. Eine gute Streitkultur ist anstrengend – und genau deshalb eine zentrale demokratische Fähigkeit."
          ],
          list: [
            "Kritisiere die Aussage, nicht die Person.",
            "Frage nach Gründen und Belegen.",
            "Lass Widerspruch zu – auch gegen dich.",
            "Ziehe Grenzen, wo Menschen bedroht oder erniedrigt werden."
          ]
        }
      ],
      merksatz: "Frieden beginnt nicht erst beim Waffenstillstand. Er wächst aus Gerechtigkeit, gewaltfreier Konfliktlösung und dem Mut, nicht wegzusehen.",
      source: {
        t: "Der Friede als Aufgabe",
        text: "Es soll kein Krieg sein, weder zwischen Staaten noch innerhalb eines Staates. Friede ist nicht der Zustand, in dem Feinde schweigen, sondern die Aufgabe, das Zusammenleben so zu ordnen, dass Konflikte ohne Gewalt ausgetragen werden können. Dazu gehört, dass Menschen ihre Rechte einfordern können, ohne Angst vor Repression.",
        cite: "Nach Immanuel Kant, Zum ewigen Frieden (1795), übertragen und ergänzt",
        q: "Warum ist Frieden nach diesem Text nicht einfach das Schweigen der Waffen?",
        a: "Weil ein bloßes Ende der Kämpfe noch keine gerechte Ordnung schafft. Frieden braucht Institutionen, Rechte und Verfahren, in denen Konflikte offen und gewaltfrei ausgetragen werden können."
      },
      quiz: [
        {
          q: "Was ist negativer Frieden?",
          options: ["Die Abwesenheit von Krieg und unmittelbarer Gewalt.", "Ein Zustand vollkommener Harmonie ohne Konflikte.", "Die Unterdrückung von Meinungen.", "Ein wirtschaftlicher Aufschwung."],
          a: 0,
          e: "Negativer Frieden meint zunächst nur, dass nicht gekämpft wird. Positiver Frieden geht weiter und schließt Gerechtigkeit und gewaltfreie Konfliktlösung ein."
        },
        {
          q: "Was beschreibt strukturelle Gewalt?",
          options: ["Schläge auf offener Straße.", "Verhältnisse, die Menschen systematisch benachteiligen und ihre Entfaltung verhindern.", "Gewalt in Filmen.", "Ein militärisches Bündnis."],
          a: 1,
          e: "Strukturelle Gewalt liegt in Institutionen und Verhältnissen – etwa ungleichen Bildungschancen oder fehlender Gesundheitsversorgung – und wirkt oft unsichtbar."
        },
        {
          q: "Welche Bedingung gehört nicht zur klassischen Theorie des gerechten Krieges?",
          options: ["Gerechter Grund", "Verhältnismäßigkeit", "Aussicht auf Erfolg", "Möglichst viele zivile Opfer"],
          a: 3,
          e: "Zivile Opfer zu vermeiden ist gerade ein zentrales Gebot. Die Theorie verlangt Verhältnismäßigkeit und die Schonung von Nichtkämpfern."
        },
        {
          q: "Was ist ein pazifistisches Argument?",
          options: ["Krieg ist immer das beste Mittel.", "Gewalt erzeugt neue Gewalt; es gibt wirksame gewaltfreie Alternativen.", "Nur starke Staaten dürfen Krieg führen.", "Frieden ist unmöglich."],
          a: 1,
          e: "Pazifisten setzen auf gewaltfreien Widerstand und zivile Konfliktlösung, weil Gewalt oft neue Gewalt und Leid hervorbringt."
        },
        {
          q: "Was besagt der Bystander-Effekt?",
          options: ["Menschen helfen in Gruppen immer schneller.", "Menschen helfen seltener, wenn viele andere anwesend sind.", "Nur Freunde helfen.", "Zivilcourage ist angeboren."],
          a: 1,
          e: "Bei vielen Anwesenden verteilt sich die gefühlte Verantwortung. Deshalb ist es wichtig, konkrete Menschen anzusprechen und Hilfe zu organisieren."
        },
        {
          q: "Was gehört zu einer demokratischen Streitkultur?",
          options: ["Gegner möglichst laut beleidigen.", "Positionen kritisieren, Gründe austauschen und Widerspruch aushalten.", "Konflikte grundsätzlich vermeiden.", "Nur die eigene Meinung zulassen."],
          a: 1,
          e: "Demokratie braucht Streit – aber mit Argumenten, Respekt und der Möglichkeit, die eigene Position zu ändern. Feindbilder zerstören diese Kultur."
        }
      ]
    }

    /* =====================================================
       ZEITSTRAHL – Ideengeschichte
       ===================================================== */
  ],

  videos: [
    {
      id: "was-ist-ethik",
      no: "01",
      title: "Was ist Ethik?",
      sub: "Moral, Werte, Gewissen – und wie man aus Meinungen begründete Urteile macht.",
      dur: "1:39",
      poster: "assets/videos/was-ist-ethik.jpg",
      src: "assets/videos/was-ist-ethik.mp4",
      topic: "was-ist-ethik",
      tags: ["Grundlagen", "Sokrates", "Argument"]
    },
    {
      id: "heinz-dilemma",
      no: "02",
      title: "Das Heinz-Dilemma",
      sub: "Ein Leben gegen eine Regel: Wie vier ethische Perspektiven dieselbe Situation lesen.",
      dur: "1:40",
      poster: "assets/videos/heinz-dilemma.jpg",
      src: "assets/videos/heinz-dilemma.mp4",
      topic: "gerechtigkeit",
      tags: ["Dilemma", "Gerechtigkeit", "Abwägen"]
    },
    {
      id: "kategorischer-imperativ",
      no: "03",
      title: "Kants kategorischer Imperativ",
      sub: "Eine Regel, die für alle gelten soll – und was das für Lüge, Hilfe und Würde bedeutet.",
      dur: "1:32",
      poster: "assets/videos/kategorischer-imperativ.jpg",
      src: "assets/videos/kategorischer-imperativ.mp4",
      topic: "menschenwuerde",
      tags: ["Kant", "Pflichtethik", "Würde"]
    },
    {
      id: "trolley",
      no: "04",
      title: "Das Trolley-Problem",
      sub: "Fünf Leben, ein Hebel, keine saubere Antwort – ein Gedankenexperiment über Prinzipien.",
      dur: "1:30",
      poster: "assets/videos/trolley.jpg",
      src: "assets/videos/trolley.mp4",
      topic: "freiheit",
      tags: ["Gedankenexperiment", "Folgen", "Verantwortung"]
    }
  ],

  timeline: [
    { y: "470 v. Chr.", d: "Antike", t: "Sokrates wird geboren", x: "Sokrates gilt als Wendepunkt der Philosophie: Statt über die Natur zu spekulieren, fragt er nach dem guten Leben und dem richtigen Handeln. Er schreibt nichts auf – wir kennen ihn vor allem aus Platons Dialogen.", tag: "Philosophie", era: "grundlagen", topic: "was-ist-ethik" },
    { y: "399 v. Chr.", d: "Antike", t: "Prozess und Tod des Sokrates", x: "Sokrates wird wegen Gottlosigkeit und Verführung der Jugend angeklagt und zum Tode verurteilt. Er lehnt eine Flucht ab und trinkt den Schierlingsbecher. Sein Tod wird zum Symbol für den Mut, nach Wahrheit zu fragen.", tag: "Ereignis", era: "grundlagen", topic: "was-ist-ethik" },
    { y: "387 v. Chr.", d: "Antike", t: "Platon gründet die Akademie", x: "Platon richtet in Athen eine Schule ein, in der Philosophie, Mathematik und Politik gelehrt werden. Seine Ideenlehre und seine Fragen nach Gerechtigkeit prägen das abendländische Denken bis heute.", tag: "Institution", era: "grundlagen", topic: "gerechtigkeit" },
    { y: "335 v. Chr.", d: "Antike", t: "Aristoteles gründet das Lykeion", x: "Aristoteles lehrt in Athen und entwickelt eine Ethik des gelingenden Lebens. Tugend, Freundschaft und die Verwirklichung der eigenen Möglichkeiten stehen im Zentrum seiner Nikomachischen Ethik.", tag: "Werk", era: "selbst", topic: "glueck" },
    { y: "306 v. Chr.", d: "Antike", t: "Epikur gründet seinen Garten", x: "Epikur lehrt, dass ein gutes Leben nicht in maßlosem Genuss besteht, sondern in Ruhe, Freundschaft und der klugen Vermeidung von Schmerz. Seine Schule wird zum Inbegriff des Hedonismus – oft zu Unrecht.", tag: "Schule", era: "selbst", topic: "glueck" },
    { y: "301 v. Chr.", d: "Antike", t: "Zenon gründet die Stoa", x: "Die Stoa lehrt, dass Glück in der inneren Haltung liegt: Wer seine Leidenschaften beherrscht und im Einklang mit der Vernunft lebt, bleibt auch in schwierigen Umständen frei.", tag: "Schule", era: "selbst", topic: "freiheit" },
    { y: "44 v. Chr.", d: "Antike", t: "Cicero schreibt „De officiis“", x: "Cicero verbindet griechische Philosophie mit römischer Praxis. Sein Werk über Pflichten fragt, wie Macht, Freundschaft und Gemeinwohl zusammengehen – ein früher Beitrag zur politischen Ethik.", tag: "Werk", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "1215", d: "Mittelalter", t: "Die Magna Carta", x: "Englische Barone erzwingen vom König die Anerkennung von Rechten und Verfahren. Die Magna Carta begrenzt erstmals die Willkür der Krone – ein Vorläufer moderner Grundrechte.", tag: "Recht", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "1516", d: "Renaissance", t: "Thomas Morus: „Utopia“", x: "Morus entwirft eine erfundene Gesellschaft, in der Güter geteilt und Arbeit gerecht verteilt werden. Die „Utopie“ wird zum Denkmodell: Wie könnte eine gerechte Gesellschaft aussehen?", tag: "Werk", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "1651", d: "Frühe Neuzeit", t: "Hobbes: „Leviathan“", x: "Nach dem englischen Bürgerkrieg beschreibt Hobbes den Naturzustand als Krieg aller gegen alle. Menschen schließen einen Vertrag und geben Macht an einen Souverän ab, um Frieden und Sicherheit zu gewinnen.", tag: "Werk", era: "gesellschaft", topic: "frieden" },
    { y: "1689", d: "Aufklärung", t: "Locke: „Brief über die Toleranz“", x: "John Locke fordert, dass der Staat Glaubensfragen nicht mit Gewalt regelt. Toleranz wird damit zu einer politischen Tugend – allerdings mit Grenzen gegenüber Positionen, die die Gesellschaft gefährden.", tag: "Werk", era: "gesellschaft", topic: "religionen" },
    { y: "1759", d: "Aufklärung", t: "Adam Smith: „Theorie der moralischen Gefühle“", x: "Smith untersucht, warum Menschen Mitgefühl empfinden und wie moralische Urteile entstehen. Sein Bild vom „unparteiischen Beobachter“ fragt, wie wir uns selbst aus der Perspektive anderer sehen.", tag: "Werk", era: "selbst", topic: "glueck" },
    { y: "1776", d: "Aufklärung", t: "Amerikanische Unabhängigkeitserklärung", x: "Die Erklärung proklamiert, dass alle Menschen gleich geschaffen seien und unveräußerliche Rechte besitzen. Sie wird zum Vorbild für Menschenrechtserklärungen – obwohl Sklaverei zunächst weiterbesteht.", tag: "Politik", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "1785", d: "Aufklärung", t: "Kant: „Grundlegung zur Metaphysik der Sitten“", x: "Kant formuliert den kategorischen Imperativ: Handle so, dass die Maxime deines Willens als allgemeines Gesetz gelten kann. Moral soll nicht von Folgen oder Neigungen abhängen, sondern von der Vernunft.", tag: "Werk", era: "grundlagen", topic: "was-ist-ethik" },
    { y: "1789", d: "Revolution", t: "Erklärung der Menschen- und Bürgerrechte", x: "Die Französische Nationalversammlung erklärt Freiheit, Gleichheit und Volkssouveränität zu Grundprinzipien. Die Rechte sind universal formuliert, gelten aber zunächst nicht für Frauen und Sklaven.", tag: "Politik", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "1795", d: "Aufklärung", t: "Kant: „Zum ewigen Frieden“", x: "Kant entwirft Bedingungen für einen dauerhaften Frieden: republikanische Verfassungen, ein Völkerbund und Gastrecht. Frieden ist für ihn eine Aufgabe der Vernunft, nicht nur ein Waffenstillstand.", tag: "Werk", era: "gesellschaft", topic: "frieden" },
    { y: "1804", d: "Aufklärung", t: "Immanuel Kant stirbt", x: "Kant hinterlässt ein Werk, das Ethik, Erkenntnistheorie und Politik neu ordnet. Sein kategorischer Imperativ und seine Idee der Menschenwürde prägen bis heute Verfassungen und Debatten.", tag: "Person", era: "grundlagen", topic: "was-ist-ethik" },
    { y: "1848", d: "Industrialisierung", t: "„Manifest der Kommunistischen Partei“", x: "Marx und Engels beschreiben die Klassengesellschaft und fordern die Aufhebung des Privateigentums an Produktionsmitteln. Ihr Werk wird zur Grundlage sozialistischer Bewegungen – und zu einem Streitfall der Ethik.", tag: "Werk", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "1861", d: "19. Jahrhundert", t: "Mill: „Utilitarismus“", x: "John Stuart Mill begründet den Utilitarismus als Ethik des größten Glücks der größten Zahl. Zugleich betont er die Freiheit des Individuums und unterscheidet höhere und niedere Freuden.", tag: "Werk", era: "selbst", topic: "glueck" },
    { y: "1869", d: "19. Jahrhundert", t: "Mill: „Die Hörigkeit der Frau“", x: "Mill argumentiert, die Unterdrückung von Frauen beruhe auf Gewohnheit, nicht auf Natur. Er fordert gleiche Rechte und gleiche Bildungschancen – ein früher Text der feministischen Ethik.", tag: "Werk", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "1948", d: "Nachkriegszeit", t: "Allgemeine Erklärung der Menschenrechte", x: "Die Vereinten Nationen verabschieden 30 Artikel, die Würde, Freiheit und Gleichheit aller Menschen sichern sollen. Die Erklärung reagiert auf die Verbrechen des Zweiten Weltkriegs und wird zum globalen Referenztext.", tag: "Menschenrechte", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "1949", d: "Nachkriegszeit", t: "Das Grundgesetz tritt in Kraft", x: "Das Grundgesetz stellt die Menschenwürde an die erste Stelle und bindet alle staatliche Gewalt an die Grundrechte. Artikel 1 und die Ewigkeitsgarantie machen den Schutz besonders stark.", tag: "Recht", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "1963", d: "Bürgerrechtsbewegung", t: "Martin Luther King: „I Have a Dream“", x: "King fordert die Gleichheit der Afroamerikaner und verbindet christliche Ethik mit gewaltfreiem Widerstand. Seine Rede wird zum Symbol dafür, dass Rechte nicht nur auf Papier stehen dürfen.", tag: "Rede", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "1966", d: "Menschenrechte", t: "UN-Zivilpakt und Sozialpakt", x: "Zwei völkerrechtliche Verträge machen die Menschenrechte verbindlich: der Pakt über bürgerliche und politische Rechte und der Pakt über wirtschaftliche, soziale und kulturelle Rechte.", tag: "Recht", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "1971", d: "Gegenwart", t: "Rawls: „Eine Theorie der Gerechtigkeit“", x: "John Rawls entwirft eine Gerechtigkeitstheorie, die von fairen Bedingungen ausgeht. Sein Schleier des Nichtwissens und das Differenzprinzip prägen die politische Philosophie bis heute.", tag: "Werk", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "1975", d: "Gegenwart", t: "Singer: „Animal Liberation“", x: "Peter Singer argumentiert, dass Leidensfähigkeit und nicht die Artzugehörigkeit moralisch zählt. Sein Buch wird zur Gründungsurkunde der modernen Tierrechtsbewegung.", tag: "Werk", era: "zukunft", topic: "natur" },
    { y: "1978", d: "Gegenwart", t: "Die vier Prinzipien der Medizinethik", x: "Beauchamp und Childress veröffentlichen ein einflussreiches Lehrbuch zur biomedizinischen Ethik. Autonomie, Fürsorge, Nichtschaden und Gerechtigkeit werden zum Standardwerkzeug klinischer Entscheidungen.", tag: "Werk", era: "zukunft", topic: "medizinethik" },
    { y: "1979", d: "Gegenwart", t: "UN-Frauenrechtskonvention", x: "Die CEDAW verpflichtet Staaten, Diskriminierung von Frauen zu bekämpfen und gleiche Rechte durchzusetzen. Sie ist ein zentraler Baustein der internationalen Menschenrechtspolitik.", tag: "Menschenrechte", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "1989", d: "Gegenwart", t: "UN-Kinderrechtskonvention", x: "Die Konvention erkennt Kinder als eigenständige Rechtsträger an: Schutz, Förderung und Beteiligung. Sie verändert das Bild vom Kind als bloßem Objekt der Erziehung.", tag: "Menschenrechte", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "1992", d: "Gegenwart", t: "Erdgipfel in Rio de Janeiro", x: "Die Konferenz verbindet Umwelt- und Entwicklungspolitik. Nachhaltigkeit wird zum Leitbegriff: Heutige Bedürfnisse sollen befriedigt werden, ohne künftigen Generationen die Grundlage zu entziehen.", tag: "Umwelt", era: "zukunft", topic: "natur" },
    { y: "1997", d: "Gegenwart", t: "Kyoto-Protokoll", x: "Industrialisierte Staaten verpflichten sich erstmals völkerrechtlich zu verbindlichen Klimazielen. Die Wirksamkeit bleibt begrenzt, weil wichtige Länder nicht mitmachen.", tag: "Klima", era: "zukunft", topic: "natur" },
    { y: "2000", d: "Gegenwart", t: "UN-Millenniumsziele", x: "Die Staatengemeinschaft formuliert acht Ziele gegen Armut, Hunger und Krankheit. Sie zeigen, wie Menschenrechte und Entwicklungspolitik zusammengedacht werden.", tag: "Politik", era: "gesellschaft", topic: "gerechtigkeit" },
    { y: "2005", d: "Gegenwart", t: "UNESCO-Erklärung zur Bioethik", x: "Die Erklärung verbindet Menschenwürde mit medizinischer Forschung und Gesundheitsversorgung. Sie betont Selbstbestimmung, Vertraulichkeit und den Schutz vulnerabler Gruppen.", tag: "Bioethik", era: "zukunft", topic: "medizinethik" },
    { y: "2006", d: "Gegenwart", t: "UN-Behindertenrechtskonvention", x: "Behinderung wird nicht mehr nur als medizinisches Problem, sondern als Ergebnis gesellschaftlicher Barrieren verstanden. Staaten verpflichten sich zu Inklusion und gleichberechtigter Teilhabe.", tag: "Menschenrechte", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "2007", d: "Gegenwart", t: "UN-Erklärung zu Indigenenrechten", x: "Die Erklärung sichert indigenen Völkern Landrechte, Selbstbestimmung und den Schutz ihrer Kultur. Sie ist ein Beispiel dafür, wie Menschenrechte mit kolonialer Geschichte konfrontiert werden.", tag: "Menschenrechte", era: "gesellschaft", topic: "menschenwuerde" },
    { y: "2015", d: "Gegenwart", t: "Pariser Klimaabkommen", x: "Fast alle Staaten verpflichten sich, die Erderwärmung deutlich unter zwei Grad zu halten. Die freiwilligen Zusagen werfen die Frage auf, wie verbindlich globale Gerechtigkeit sein kann.", tag: "Klima", era: "zukunft", topic: "natur" },
    { y: "2016", d: "Gegenwart", t: "Datenschutz-Grundverordnung", x: "Die EU stärkt Rechte an personenbezogenen Daten: Auskunft, Löschung und Einwilligung. Datenschutz wird damit ausdrücklich als Schutz der Privatsphäre und der Autonomie verstanden.", tag: "Digital", era: "zukunft", topic: "technik" },
    { y: "2018", d: "Gegenwart", t: "Cambridge-Analytica-Skandal", x: "Daten von Millionen Nutzern wurden ohne klare Einwilligung ausgewertet und für politische Werbung genutzt. Der Fall macht sichtbar, wie eng Datenschutz, Meinungsbildung und Demokratie zusammenhängen.", tag: "Digital", era: "zukunft", topic: "technik" },
    { y: "2019", d: "Gegenwart", t: "Fridays for Future", x: "Schülerinnen und Schüler streiken weltweit für mehr Klimaschutz. Die Bewegung verschiebt die Debatte von individueller Schuld zu politischer Verantwortung und generationeller Gerechtigkeit.", tag: "Bewegung", era: "zukunft", topic: "natur" },
    { y: "2020", d: "Gegenwart", t: "Bundesverfassungsgericht zur Sterbehilfe", x: "Das Gericht stärkt das Recht auf selbstbestimmtes Sterben und erklärt das Verbot der geschäftsmäßigen Suizidhilfe für verfassungswidrig. Zugleich betont es den Schutz vulnerabler Menschen.", tag: "Recht", era: "zukunft", topic: "medizinethik" },
    { y: "2021", d: "Gegenwart", t: "Vorschlag für den EU AI Act", x: "Die Europäische Kommission legt einen Rechtsrahmen für künstliche Intelligenz vor. KI-Systeme werden nach Risiko klassifiziert und sollen Grundrechte, Transparenz und menschliche Aufsicht sichern.", tag: "Digital", era: "zukunft", topic: "technik" },
    { y: "2022", d: "Gegenwart", t: "ChatGPT wird veröffentlicht", x: "Große Sprachmodelle werden für die Öffentlichkeit zugänglich. Sie verändern Lernen, Arbeiten und Kommunikation – und werfen Fragen nach Wahrheit, Urheberschaft und Verantwortung auf.", tag: "Digital", era: "zukunft", topic: "technik" },
    { y: "2024", d: "Gegenwart", t: "Der EU AI Act tritt in Kraft", x: "Die EU verabschiedet das weltweit erste umfassende KI-Gesetz. Hochrisiko-Anwendungen unterliegen strengen Pflichten; bestimmte Praktiken wie soziale Scoring-Systeme werden verboten.", tag: "Digital", era: "zukunft", topic: "technik" },
    { y: "2024", d: "Gegenwart", t: "UN-Zukunftspakt", x: "Die Vereinten Nationen verabschieden einen Pakt für internationale Zusammenarbeit, Frieden und nachhaltige Entwicklung. Er bleibt hinter den Erwartungen vieler zurück – ein Beispiel für die Lücke zwischen Anspruch und Umsetzung.", tag: "Politik", era: "gesellschaft", topic: "frieden" }
  ],

  /* =====================================================
     QUELLENLABOR
     ===================================================== */
  sources: [
    {
      id: "sokrates-apologie",
      type: "Philosophischer Dialog",
      title: "Sokrates: Das ungeprüfte Leben",
      intro: "Sokrates verteidigt sich vor Gericht – und erklärt, warum er lieber stirbt, als sein Fragen aufzugeben.",
      year: "399 v. Chr.",
      era: "grundlagen",
      text: "Vielleicht könnte jemand sagen: „Schämst du dich nicht, Sokrates, dass du dich mit solchen Dingen beschäftigst, die dich in Lebensgefahr bringen?“ Dem würde ich antworten: Du redest schlecht, wenn du meinst, ein Mensch solle die Gefahr des Todes in Betracht ziehen, statt zu prüfen, ob er recht oder unrecht handelt. Das ungeprüfte Leben ist nicht lebenswert.",
      cite: "Platon, Apologie 38a (übersetzt und gekürzt)",
      tasks: [
        { q: "Welche Haltung vertritt Sokrates gegenüber der Gefahr für sein Leben?", h: "Achte auf den Gegensatz zwischen Lebensgefahr und der Frage nach Recht und Unrecht.", a: "Sokrates stellt die Frage nach dem richtigen Handeln über die Angst vor dem Tod. Für ihn ist ein Leben ohne Prüfung der eigenen Überzeugungen nicht lebenswert – auch wenn das Fragen gefährlich ist." },
        { q: "Was bedeutet „das ungeprüfte Leben ist nicht lebenswert“ – und was bedeutet es nicht?", h: "Überlege, ob Sokrates damit sagt, dass nur Philosophen ein gutes Leben führen.", a: "Er meint, dass ein Leben ohne kritisches Nachdenken über Werte und Entscheidungen seine Qualität verliert. Es bedeutet nicht, dass nur Akademiker glücklich werden können – sondern dass Selbstprüfung zum guten Leben gehört." },
        { q: "Warum ist diese Haltung für eine Demokratie wichtig?", h: "Demokratie braucht Bürger, die Autoritäten und Mehrheiten hinterfragen können.", a: "Eine Demokratie lebt von mündigen Bürgern, die nicht blind Mehrheiten oder Autoritäten folgen. Sokrates' Fragen sind unbequem, aber sie schützen vor Selbstgefälligkeit und Machtmissbrauch." }
      ]
    },
    {
      id: "aristoteles-glueck",
      type: "Tugendethik",
      title: "Aristoteles: Das Glück als Tätigkeit",
      intro: "Aristoteles bestimmt das höchste Gut – und erklärt, warum Glück mehr ist als ein angenehmer Moment.",
      year: "ca. 340 v. Chr.",
      era: "selbst",
      text: "Das höchste Gut ist das Glück. Das Glück aber ist die Tätigkeit der Seele gemäß der Tugend. Da es mehrere Tugenden gibt, gemäß der besten und vollkommensten. Es ist aber auch ein vollkommenes Leben. Denn eine Schwalbe macht noch keinen Frühling, und ein einziger schöner Tag macht keinen glücklichen Menschen.",
      cite: "Aristoteles, Nikomachische Ethik I, 7–9 (übersetzt und gekürzt)",
      tasks: [
        { q: "Warum definiert Aristoteles Glück als Tätigkeit und nicht als Gefühl?", h: "Denke an den Unterschied zwischen einem Glücksmoment und einem gelingenden Leben.", a: "Ein Gefühl vergeht, eine Tätigkeit kann über die Zeit eingeübt werden. Glück ist für Aristoteles die dauerhafte Verwirklichung der eigenen Möglichkeiten durch tugendhaftes Handeln." },
        { q: "Was sagt das Bild von Schwalbe und Frühling über die Zeitdimension des Glücks?", h: "Ein einzelner Tag reicht nicht aus.", a: "Glück braucht Dauer. Es entsteht aus einem Leben, das über viele Jahre hinweg gut geführt wird – nicht aus einem einzelnen Erfolg oder Glücksmoment." },
        { q: "Welche Rolle spielen äußere Güter bei Aristoteles?", h: "Er sagt nicht, dass nur die innere Haltung zählt.", a: "Freundschaft, Gesundheit und ein Mindestmaß an materiellen Gütern gehören dazu. Ohne sie sind viele Möglichkeiten nicht verwirklichbar. Glück ist also nicht allein Willenssache." }
      ]
    },
    {
      id: "kant-imperativ",
      type: "Pflichtethik",
      title: "Kant: Der kategorische Imperativ",
      intro: "Kant sucht ein moralisches Prinzip, das unabhängig von Neigungen und Folgen gilt.",
      year: "1785",
      era: "grundlagen",
      text: "Handle so, dass die Maxime deines Willens jederzeit als Prinzip einer allgemeinen Gesetzgebung gelten könne. Handle so, dass du die Menschheit, sowohl in deiner Person als auch in der Person eines jeden anderen, jederzeit zugleich als Zweck, niemals bloß als Mittel brauchst.",
      cite: "Immanuel Kant, Grundlegung zur Metaphysik der Sitten (1785, gekürzt)",
      tasks: [
        { q: "Was bedeutet der erste Satz des kategorischen Imperativs in eigenen Worten?", h: "Überlege, ob du wollen könntest, dass alle Menschen nach deiner Regel handeln.", a: "Man soll nur nach einer Regel handeln, die man als allgemeines Gesetz für alle vernünftigerweise wollen könnte. Lügen wäre zum Beispiel nicht verallgemeinerbar, weil dann Versprechen ihre Funktion verlieren." },
        { q: "Was heißt es, einen Menschen „bloß als Mittel“ zu behandeln?", h: "Denke an Sklaverei, Folter oder rein instrumentelle Freundschaft.", a: "Es heißt, einen Menschen nur für eigene Zwecke zu benutzen, ohne seine eigenen Ziele und seine Zustimmung zu berücksichtigen. Kant erlaubt, andere als Mittel zu gebrauchen, aber nie ausschließlich." },
        { q: "Welche Stärke und welche Schwäche hat Kants Ansatz?", h: "Er bietet klare Prinzipien, kann aber in Konflikten starr wirken.", a: "Stärke: Er schützt die Würde jedes Menschen unabhängig von Nützlichkeitserwägungen. Schwäche: In Dilemmata – etwa bei der Frage, ob man lügt, um jemanden zu retten – können starre Regeln zu problematischen Ergebnissen führen." }
      ]
    },
    {
      id: "mill-utilitarismus",
      type: "Folgenethik",
      title: "Mill: Das größte Glück der größten Zahl",
      intro: "Mill verteidigt den Utilitarismus – und zugleich die Freiheit des Einzelnen.",
      year: "1861",
      era: "selbst",
      text: "Die Nützlichkeit oder das Prinzip des größten Glücks besagt, dass Handlungen in dem Maße richtig sind, in dem sie dazu neigen, das Glück zu befördern, und in dem Maße falsch, in dem sie das Gegenteil des Glücks bewirken. Mit Glück ist Lust und die Abwesenheit von Schmerz gemeint; mit Unglück Schmerz und die Beraubung von Lust.",
      cite: "John Stuart Mill, Utilitarismus (1861, übersetzt und gekürzt)",
      tasks: [
        { q: "Nach welchem Kriterium bewertet Mill eine Handlung?", h: "Achte auf das Wort „Folgen“ und auf „alle Betroffenen“.", a: "Eine Handlung ist richtig, wenn ihre Folgen insgesamt das Glück aller Betroffenen maximieren. Nicht die Absicht allein zählt, sondern das tatsächliche Wohl und Leid, das entsteht." },
        { q: "Warum ist der Utilitarismus nicht einfach Egoismus?", h: "Wessen Glück ist gemeint?", a: "Es geht nicht um das eigene Glück, sondern um das Glück aller Betroffenen. Der Utilitarismus verlangt, die Folgen für andere genauso einzubeziehen wie die für sich selbst." },
        { q: "Welche Schwierigkeit entsteht bei der Anwendung?", h: "Kann man Glück zuverlässig messen und vergleichen?", a: "Folgen sind oft schwer vorherzusagen, und Glück lässt sich nicht exakt messen. Zudem kann die Maximierung des Gesamtwohls die Rechte Einzelner gefährden – ein zentraler Streitpunkt der Ethik." }
      ]
    },
    {
      id: "un-menschenrechte",
      type: "Rechtsdokument",
      title: "Die Allgemeine Erklärung der Menschenrechte",
      intro: "Nach 1945 sollte nie wieder geschehen, was geschehen war. Die UN-Erklärung formuliert Rechte für alle Menschen.",
      year: "1948",
      era: "gesellschaft",
      text: "Alle Menschen sind frei und gleich an Würde und Rechten geboren. Sie sind mit Vernunft und Gewissen begabt und sollen einander im Geist der Brüderlichkeit begegnen. Jeder hat das Recht auf Leben, Freiheit und Sicherheit der Person. Niemand darf der Folter oder grausamer, unmenschlicher oder erniedrigender Behandlung unterworfen werden. Jeder hat das Recht auf Gedanken-, Gewissens- und Religionsfreiheit.",
      cite: "Allgemeine Erklärung der Menschenrechte, Artikel 1, 3, 5 und 18 (übersetzt)",
      tasks: [
        { q: "Welches Menschenbild steckt hinter Artikel 1?", h: "Achte auf die Wörter „frei“, „gleich“, „Vernunft“ und „Gewissen“.", a: "Der Text geht davon aus, dass alle Menschen gleich an Würde sind und die Fähigkeit zu Vernunft und moralischem Urteil besitzen. Daraus folgt ein Anspruch auf gleiche Achtung – unabhängig von Herkunft, Geschlecht oder Status." },
        { q: "Warum ist die Erklärung rechtlich nicht dasselbe wie ein bindendes Gesetz?", h: "Sie ist eine Erklärung der Generalversammlung, kein Vertrag.", a: "Die Erklärung selbst ist völkerrechtlich nicht unmittelbar bindend. Sie wurde aber zur Grundlage verbindlicher Verträge und Verfassungen und wirkt als moralischer und politischer Maßstab." },
        { q: "Was bedeutet es, dass Menschenrechte „unteilbar“ sind?", h: "Denke an das Verhältnis von Meinungsfreiheit und sozialen Rechten.", a: "Bürgerliche, politische, wirtschaftliche und soziale Rechte hängen zusammen. Ohne Existenzsicherung ist Meinungsfreiheit oft wertlos; ohne Freiheit nützt Wohlstand wenig. Sie sollen nicht gegeneinander ausgespielt werden." }
      ]
    },
    {
      id: "rawls-gerechtigkeit",
      type: "Politische Philosophie",
      title: "Rawls: Gerechtigkeit als Fairness",
      intro: "Rawls fragt, welchen Regeln Menschen zustimmen würden, wenn sie ihre eigene gesellschaftliche Position nicht kennen.",
      year: "1971",
      era: "gesellschaft",
      text: "Ich nehme an, dass die Parteien hinter einem Schleier des Nichtwissens stehen. Sie kennen ihre Klasse, ihren Status, ihr Vermögen und ihre natürlichen Gaben nicht. Die Grundsätze der Gerechtigkeit werden dann diejenigen sein, die vernünftige Menschen wählen würden, wenn sie ihre eigene Lage nicht kennen. Sie würden gleiche Grundfreiheiten und soziale Ungleichheiten nur zulassen, wenn diese auch den am schlechtesten Gestellten nutzen.",
      cite: "John Rawls, Eine Theorie der Gerechtigkeit (1971, übersetzt und gekürzt)",
      tasks: [
        { q: "Warum wählt man hinter dem Schleier des Nichtwissens vorsichtigere Regeln?", h: "Stell dir vor, du könntest selbst der Schwächste sein.", a: "Weil niemand weiß, welche Position er einnehmen wird, wählt man Regeln, die auch im ungünstigsten Fall fair und erträglich sind. Das Eigeninteresse wird so zum Schutz der Schwachen." },
        { q: "Was unterscheidet das Differenzprinzip von reiner Gleichheit?", h: "Es erlaubt Ungleichheit – unter einer Bedingung.", a: "Reine Gleichheit verteilt alles gleich. Das Differenzprinzip erlaubt Ungleichheit, wenn sie auch den Schlechtestgestellten nützt. Ungleichheit ist also nicht automatisch ungerecht, aber sie braucht eine Rechtfertigung." },
        { q: "Wo stößt Rawls' Modell an Grenzen?", h: "Denke an Menschen, die nicht an der Gesellschaft teilnehmen können, oder an globale Ungleichheit.", a: "Das Modell fragt nach den Institutionen einer Gesellschaft, nicht nach globaler Gerechtigkeit. Auch die Frage, wer überhaupt als Mitglied zählt, und ob Menschen hinter dem Schleier wirklich rational wählen, bleibt umstritten." }
      ]
    },
    {
      id: "singer-tierbefreiung",
      type: "Tierethik",
      title: "Singer: Alle Tiere sind gleich",
      intro: "Singer fordert, Leidensfähigkeit ernst zu nehmen – unabhängig von der Art, zu der ein Wesen gehört.",
      year: "1975",
      era: "zukunft",
      text: "Wenn ein Wesen leidet, kann es keinen moralisch relevanten Grund geben, dieses Leiden zu ignorieren. Die Hautfarbe ist kein Grund, die Interessen eines Menschen geringer zu achten. Ebenso wenig ist die Anzahl der Beine oder die Beschaffenheit der Haut ein Grund, die Interessen eines Lebewesens zu missachten. Leidensfähigkeit ist die Voraussetzung dafür, überhaupt Interessen zu haben.",
      cite: "Peter Singer, Animal Liberation (1975, übersetzt und gekürzt)",
      tasks: [
        { q: "Welches Kriterium macht für Singer ein Wesen moralisch relevant?", h: "Es ist nicht Intelligenz und nicht Sprache.", a: "Die Leidensfähigkeit. Wer leiden kann, hat ein Interesse daran, nicht zu leiden – und dieses Interesse muss moralisch berücksichtigt werden." },
        { q: "Warum nennt Singer Hautfarbe und Beinanzahl in einem Atemzug?", h: "Beides sind willkürliche Merkmale.", a: "Er will zeigen, dass die Zugehörigkeit zu einer Gruppe – ob Rasse oder Art – kein Grund ist, gleiche Interessen ungleich zu behandeln. Das eine ist Rassismus, das andere Speziesismus." },
        { q: "Folgt aus Singers Text, dass man keine Tiere mehr essen darf?", h: "Der Text begründet starke Rücksicht, aber die praktische Konsequenz ist Gegenstand der Diskussion.", a: "Singer argumentiert, dass viele Formen der Tierhaltung unverantwortliches Leid verursachen. Ob daraus vollständiger Vegetarismus folgt, hängt davon ab, wie man Leid, Alternativen und kulturelle Praktiken abwägt – der Text liefert das Prinzip, nicht jedes Detail." }
      ]
    },
    {
      id: "ki-ethik",
      type: "Ethik-Leitlinie",
      title: "Vertrauenswürdige künstliche Intelligenz",
      intro: "Die EU formuliert Bedingungen, unter denen KI dem Menschen dienen soll – statt ihn zu übervorteilen.",
      year: "2019",
      era: "zukunft",
      text: "Vertrauenswürdige KI muss rechtmäßig, ethisch und technisch robust sein. Sie soll die Grundrechte achten, menschliche Autonomie ermöglichen und transparent machen, wie Entscheidungen zustande kommen. Besonders schutzbedürftige Gruppen dürfen nicht benachteiligt werden. Menschliche Aufsicht muss dort möglich bleiben, wo Grundrechte betroffen sind.",
      cite: "Ethik-Leitlinien für eine vertrauenswürdige KI, Europäische Kommission (2019, gekürzt)",
      tasks: [
        { q: "Welche drei Dimensionen nennt der Text für vertrauenswürdige KI?", h: "Suche nach drei Adjektiven bzw. Bereichen.", a: "Rechtmäßigkeit, ethische Vertretbarkeit und technische Robustheit. Ein System ist also nicht schon dann gut, wenn es funktioniert – es muss auch rechtlich und moralisch verantwortbar sein." },
        { q: "Warum ist Transparenz für die Autonomie der Nutzer wichtig?", h: "Wenn ich nicht weiß, wie eine Entscheidung entsteht, kann ich sie nicht hinterfragen.", a: "Transparenz ermöglicht es, Entscheidungen zu verstehen, zu prüfen und Widerspruch einzulegen. Ohne sie werden Menschen zu Objekten eines Systems, dessen Logik sie nicht kontrollieren können." },
        { q: "Was bedeutet menschliche Aufsicht konkret?", h: "Denke an Bewerbungen, Kredite oder medizinische Diagnosen.", a: "Ein Mensch muss eingreifen, korrigieren oder eine Entscheidung aussetzen können. Bei Grundrechtseingriffen darf die letzte Verantwortung nicht bei einem automatisierten System liegen." }
      ]
    }
  ],

  /* =====================================================
     DILEMMALABOR
     ===================================================== */
  dilemmas: [
    {
      id: "heinz",
      title: "Das Heinz-Dilemma",
      tag: "Klassiker",
      era: "gesellschaft",
      topic: "gerechtigkeit",
      setup: "Heinz' Frau ist schwer krank. Das einzige Medikament, das sie retten könnte, kostet mehr, als Heinz aufbringen kann. Der Apotheker weigert sich, den Preis zu senken oder Ratenzahlung zu erlauben. In derselben Nacht könnte Heinz in die Apotheke einbrechen und das Medikament stehlen.",
      question: "Soll Heinz das Medikament stehlen?",
      options: [
        { t: "Ja, ein Menschenleben wiegt schwerer als Eigentum.", d: "Das Leben der Frau ist akut bedroht; der Eigentumsschaden wäre vergleichsweise gering." },
        { t: "Nein, Diebstahl bleibt Unrecht – auch in Not.", d: "Wer einmal Ausnahmen zulässt, untergräbt die Regel, die alle schützt." },
        { t: "Nur wenn alle anderen Wege wirklich ausgeschöpft sind.", d: "Erst Hilfe, Behörden, Spenden und Verhandlungen versuchen; Stehlen bleibt letzte Option." }
      ],
      lenses: [
        { name: "Folgenethik", text: "Der Utilitarismus fragt, welche Handlung insgesamt mehr Leid verhindert. Der Tod der Frau wiegt schwerer als der finanzielle Verlust des Apothekers – also eher stehlen." },
        { name: "Pflichtethik", text: "Kant würde fragen, ob Diebstahl als allgemeines Gesetz denkbar ist. Wenn alle in Not stehlen dürften, verlöre Eigentum seine Bedeutung. Die Pflicht, nicht zu stehlen, bleibt bestehen." },
        { name: "Tugendethik", text: "Aristoteles fragt, welche Haltung ein kluger, gerechter Mensch zeigen würde: Mut, Fürsorge und Klugheit – nicht nur Regelgehorsam, aber auch nicht reine Notfalllogik." },
        { name: "Care-Ethik", text: "Im Zentrum stehen Beziehungen und Verantwortung. Heinz ist für seine Frau verantwortlich; zugleich darf er die Beziehung zum Apotheker und zur Gemeinschaft nicht zerstören." }
      ],
      follow: [
        "Würde sich deine Antwort ändern, wenn es sich um ein fremdes Kind handelte?",
        "Welche Rolle spielt es, dass der Apotheker selbst unmoralisch handelt?"
      ]
    },
    {
      id: "trolley",
      title: "Das Trolley-Problem",
      tag: "Gedankenexperiment",
      era: "selbst",
      topic: "freiheit",
      setup: "Eine außer Kontrolle geratene Straßenbahn rollt auf fünf Menschen zu, die auf den Gleisen stehen. Du stehst an einer Weiche und könntest sie umleiten. Dann würde die Bahn allerdings eine andere Person treffen, die auf dem Nebengleis steht.",
      question: "Darfst du die Weiche stellen – und damit den Tod eines Menschen verursachen, um fünf zu retten?",
      options: [
        { t: "Ja, fünf Leben sind mehr wert als eines.", d: "Eine folgenorientierte Entscheidung: möglichst viele retten." },
        { t: "Nein, ich darf nicht aktiv in das Geschehen eingreifen.", d: "Ohne mein Eingreifen sterben fünf; mit ihm einer. Die Unterscheidung zwischen Tun und Unterlassen zählt." },
        { t: "Ich könnte mich nicht entscheiden – die Situation ist konstruiert.", d: "Das Gedankenexperiment ist künstlich, prüft aber Prinzipien, die auch in echten Dilemmata wirken." }
      ],
      lenses: [
        { name: "Folgenethik", text: "Fünf gerettete Leben gegen eines: Der Utilitarismus kommt fast zwingend zum Weichenstellen. Entscheidend ist die Summe der Folgen." },
        { name: "Pflichtethik", text: "Kant würde das aktive Töten eines Menschen problematisch finden, auch wenn es andere rettet. Menschen dürfen nicht bloß als Mittel benutzt werden." },
        { name: "Doppelwirkung", text: "Die Lehre von der doppelten Wirkung unterscheidet zwischen beabsichtigter und bloß in Kauf genommener Folge. Der Tod des einen wird nicht gewollt, sondern hingenommen." },
        { name: "Tugendethik", text: "Gefragt ist praktische Klugheit: Was würde eine besonnene, mutige Person in dieser Extremsituation tun – und wie geht sie mit der Schuld um?" }
      ],
      follow: [
        "Würdest du anders entscheiden, wenn du die eine Person selbst auf das Gleis schubsen müsstest?",
        "Warum fühlt sich aktives Eingreifen oft schwerer an als Nichtstun?"
      ]
    },
    {
      id: "klimaflug",
      title: "Der Klimaflug",
      tag: "Alltag",
      era: "zukunft",
      topic: "natur",
      setup: "Deine Großmutter lebt weit entfernt und wird 80. Ein Flug wäre die einzige realistische Möglichkeit, dabei zu sein. Du weißt, dass Fliegen das Klima stark belastet – und dass dein Verzicht allein das Klima nicht rettet.",
      question: "Fliegst du?",
      options: [
        { t: "Ja, Beziehungen und familiäre Ereignisse sind es wert.", d: "Moralische Verantwortung umfasst auch Nähe, Fürsorge und unersetzliche Momente." },
        { t: "Nein, ich verzichte und suche eine Alternative.", d: "Wer die Folgen kennt, sollte konsistent handeln – auch wenn der eigene Beitrag klein ist." },
        { t: "Ja, aber ich engagiere mich politisch für bessere Alternativen.", d: "Individueller Verzicht und strukturelle Veränderung werden verbunden." }
      ],
      lenses: [
        { name: "Folgenethik", text: "Ein einzelner Flug verändert das Weltklima kaum. Aber wenn Millionen so argumentieren, entsteht der Schaden. Die Frage ist, ob man sich als Teil eines kollektiven Musters versteht." },
        { name: "Tugendethik", text: "Welche Haltung will ich leben? Eine, die Beziehungen pflegt und Verantwortung ernst nimmt – beides kann in Spannung stehen." },
        { name: "Care-Ethik", text: "Die Beziehung zur Großmutter hat moralisches Gewicht. Care-Ethik fragt nicht nur nach CO₂, sondern auch nach Nähe, Trauer und Verlässlichkeit." },
        { name: "Politische Ethik", text: "Individuelle Entscheidungen sind wichtig, aber Infrastruktur, Preise und Gesetze bestimmen die Möglichkeiten. Verantwortung ist deshalb auch politisch." }
      ],
      follow: [
        "Ändert es deine Antwort, wenn du die Flugreise kompensierst?",
        "Wer trägt mehr Verantwortung: der Einzelne oder die Politik?"
      ]
    },
    {
      id: "whistleblower",
      title: "Die Whistleblowerin",
      tag: "Digital",
      era: "zukunft",
      topic: "technik",
      setup: "Eine Mitarbeiterin eines Tech-Konzerns entdeckt, dass ihr Unternehmen Daten von Minderjährigen ohne ausreichende Einwilligung auswertet und an Werbekunden verkauft. Intern wird sie vertröstet. Wenn sie an die Öffentlichkeit geht, riskiert sie ihren Job – aber die Praxis könnte gestoppt werden.",
      question: "Soll sie die Informationen veröffentlichen?",
      options: [
        { t: "Ja, das öffentliche Interesse wiegt schwerer.", d: "Missstände, die viele betreffen, brauchen Öffentlichkeit – sonst ändert sich nichts." },
        { t: "Nein, zuerst müssen alle internen Wege ausgeschöpft sein.", d: "Loyalität und Verfahren haben Wert; ein Skandal kann auch unverhältnismäßig sein." },
        { t: "Ja, aber nur mit geprüften, anonymisierten Daten.", d: "Öffentlichkeit ja, aber verantwortungsvoll: keine unnötigen personenbezogenen Daten preisgeben." }
      ],
      lenses: [
        { name: "Folgenethik", text: "Welche Folgen hat Schweigen für Millionen Nutzer – und welche hat die Veröffentlichung für Kollegen und das Unternehmen? Beide Seiten müssen abgewogen werden." },
        { name: "Pflichtethik", text: "Gibt es eine Pflicht zur Loyalität gegenüber dem Arbeitgeber – und eine höhere Pflicht, Menschen vor Schaden zu bewahren? Kant würde nach verallgemeinerbaren Maximen fragen." },
        { name: "Tugendethik", text: "Zivilcourage, Ehrlichkeit und Klugheit sind gefragt. Eine tugendhafte Person handelt nicht aus Rache, sondern aus Verantwortung – und wählt Mittel, die verhältnismäßig sind." },
        { name: "Recht und Ethik", text: "Whistleblowing ist rechtlich nicht überall gleich geschützt. Die ethische Frage bleibt: Wie viel Schutz verdient jemand, der Missstände aufdeckt?" }
      ],
      follow: [
        "Würde deine Antwort anders aussehen, wenn es um Sicherheitslücken statt um Werbung ginge?",
        "Wie kann man Whistleblower vor Rache schützen?"
      ]
    },
    {
      id: "organspende",
      title: "Die Organspende",
      tag: "Medizin",
      era: "zukunft",
      topic: "medizinethik",
      setup: "Ein 14-Jähriger braucht dringend ein Spenderherz. Gleichzeitig diskutiert die Gesellschaft über die Widerspruchslösung: Danach gilt jeder als Spender, der zu Lebzeiten nicht widersprochen hat. Die Familie des möglichen Spenders ist überfordert und weiß nicht, was er gewollt hätte.",
      question: "Welche Regel wäre ethisch am besten?",
      options: [
        { t: "Zustimmungslösung: Nur wer ausdrücklich zustimmt, spendet.", d: "Selbstbestimmung hat Vorrang; Schweigen darf nicht als Zustimmung gelten." },
        { t: "Widerspruchslösung: Wer nicht widerspricht, gilt als Spender.", d: "Mehr Menschen können gerettet werden; wer ablehnt, kann sich klar äußern." },
        { t: "Entscheidung durch die Angehörigen im mutmaßlichen Willen.", d: "Die Familie kennt den Menschen oft am besten – aber sie ist in einer Ausnahmesituation." }
      ],
      lenses: [
        { name: "Autonomie", text: "Der eigene Körper gehört zur Person. Eine Zustimmungslösung schützt das Recht, selbst zu entscheiden – auch wenn dadurch weniger Organe zur Verfügung stehen." },
        { name: "Folgenethik", text: "Die Widerspruchslösung könnte mehr Leben retten. Utilitaristisch zählt vor allem, wie viele Menschen insgesamt geholfen wird." },
        { name: "Gerechtigkeit", text: "Organe sind knapp. Wer bekommt sie – nach Dringlichkeit, Erfolgsaussicht oder Wartezeit? Eine faire Verteilung braucht klare, überprüfbare Kriterien." },
        { name: "Care-Ethik", text: "Angehörige tragen enormen Druck. Eine Regel muss auch die Trauernden schützen und ihnen Zeit und Unterstützung geben." }
      ],
      follow: [
        "Würdest du selbst Organspender sein? Warum?",
        "Wie kann man sicherstellen, dass Schweigen wirklich freiwillig ist?"
      ]
    },
    {
      id: "toleranzgrenze",
      title: "Die Grenze der Toleranz",
      tag: "Zusammenleben",
      era: "gesellschaft",
      topic: "religionen",
      setup: "In deiner Klasse verbreitet ein Mitschüler eine Verschwörungserzählung, die eine religiöse Minderheit für angebliche Probleme verantwortlich macht. Einige lachen, andere fühlen sich bedroht. Der Mitschüler sagt, er dürfe seine Meinung frei äußern.",
      question: "Wie reagierst du?",
      options: [
        { t: "Ich widerspreche sofort vor der Klasse und fordere Konsequenzen.", d: "Klarer Widerspruch setzt ein Zeichen – kann aber die Fronten verhärten." },
        { t: "Ich suche das Gespräch unter vier Augen und informiere die Lehrkraft.", d: "Die Person wird nicht öffentlich vorgeführt; zugleich wird die Grenze deutlich gemacht." },
        { t: "Ich ignoriere es, solange niemand körperlich angegriffen wird.", d: "Meinungsfreiheit schützt auch unangenehme Ansichten – aber was ist mit der Würde der Betroffenen?" }
      ],
      lenses: [
        { name: "Meinungsfreiheit", text: "Artikel 5 GG schützt auch provokante Meinungen. Aber Hetze und die Verletzung der Menschenwürde sind keine normale Meinungsäußerung." },
        { name: "Toleranz", text: "Toleranz bedeutet, Andersdenkende zu achten – nicht, menschenfeindliche Erzählungen unwidersprochen zu lassen. Die Grenze liegt bei der Würde anderer." },
        { name: "Zivilcourage", text: "Nicht wegsehen ist wichtiger als die perfekte Reaktion. Betroffene schützen, klar widersprechen und Hilfe holen sind konkrete Schritte." },
        { name: "Pädagogik", text: "Menschen ändern ihre Überzeugungen selten durch Beschämung. Ein Gespräch, das nach Motiven fragt und Fakten prüft, kann langfristig mehr bewirken." }
      ],
      follow: [
        "Wo verläuft für dich die Grenze zwischen provokanter Meinung und Menschenfeindlichkeit?",
        "Wie kannst du Betroffene unterstützen, ohne selbst die Kontrolle zu verlieren?"
      ]
    }
  ],

  /* =====================================================
     GLOSSAR
     ===================================================== */
  glossary: [
    { t: "Ethik", d: "Die systematische Untersuchung moralischer Fragen: Was sollen wir tun – und wie lässt sich das begründen?", era: "grundlagen" },
    { t: "Moral", d: "Die tatsächlich gelebten Normen und Werte einer Gesellschaft oder Gruppe – nicht automatisch dasselbe wie begründete Ethik.", era: "grundlagen" },
    { t: "Wert", d: "Eine grundlegende Vorstellung davon, was wertvoll ist, z. B. Freiheit, Gerechtigkeit oder Ehrlichkeit.", era: "grundlagen" },
    { t: "Norm", d: "Eine konkrete Handlungsregel, die aus Werten folgt, z. B. „Du sollst nicht lügen“.", era: "grundlagen" },
    { t: "Gewissen", d: "Die innere Instanz, die Handlungen moralisch bewertet. Sie ist durch Erziehung und Erfahrung geprägt und kann irren.", era: "grundlagen" },
    { t: "Tugend", d: "Eine eingeübte gute Haltung, etwa Mut, Mäßigung oder Gerechtigkeit. In der Tugendethik entscheidend für ein gutes Leben.", era: "grundlagen" },
    { t: "Deontologie", d: "Pflichtethik: Handlungen werden nach Regeln und Pflichten bewertet, nicht nur nach ihren Folgen.", era: "grundlagen" },
    { t: "Kategorischer Imperativ", d: "Kants moralisches Grundprinzip: Handle nur nach einer Maxime, die als allgemeines Gesetz gelten könnte.", era: "grundlagen" },
    { t: "Menschenbild", d: "Die Vorstellung davon, was der Mensch ist und was ihn auszeichnet – sie prägt ethische und politische Theorien.", era: "grundlagen" },
    { t: "Empathie", d: "Die Fähigkeit, die Gefühle und Perspektiven anderer nachzuvollziehen. Wichtig für moralisches Urteilen, aber kein Ersatz für Argumente.", era: "grundlagen" },
    { t: "Eudaimonie", d: "Aristoteles' Begriff für das gelingende Leben: die Verwirklichung der eigenen Möglichkeiten durch tugendhaftes Handeln.", era: "selbst" },
    { t: "Hedonismus", d: "Die Auffassung, dass Lust bzw. die Vermeidung von Leid der Maßstab des guten Lebens ist.", era: "selbst" },
    { t: "Utilitarismus", d: "Folgenethik: Richtig ist, was das Wohl aller Betroffenen insgesamt maximiert.", era: "selbst" },
    { t: "Konsequentialismus", d: "Sammelbegriff für Ethiken, die Handlungen allein nach ihren Folgen beurteilen.", era: "selbst" },
    { t: "Autonomie", d: "Selbstbestimmung: Das Recht und die Fähigkeit, nach eigenen, geprüften Gründen zu handeln.", era: "selbst" },
    { t: "Willensfreiheit", d: "Die Fähigkeit, sich zwischen Möglichkeiten zu entscheiden und anders handeln zu können.", era: "selbst" },
    { t: "Determinismus", d: "Die Auffassung, dass alle Ereignisse – auch Entscheidungen – durch vorherige Ursachen festgelegt sind.", era: "selbst" },
    { t: "Kompatibilismus", d: "Position, die Determinismus und moralische Verantwortung für vereinbar hält.", era: "selbst" },
    { t: "Existenzialismus", d: "Philosophische Richtung, für die der Mensch erst durch seine Entscheidungen existiert und sich selbst definiert.", era: "selbst" },
    { t: "Verantwortung", d: "Die Pflicht, für das eigene Handeln und seine Folgen einzustehen und Rechenschaft abzulegen.", era: "selbst" },
    { t: "Glück", d: "Doppeldeutig: angenehmes Gefühl oder gelingendes Leben im Ganzen (Eudaimonie).", era: "selbst" },
    { t: "Sinn", d: "Die Bedeutung, die jemand seinem Leben oder einer Tätigkeit zuschreibt – oft unabhängig von kurzfristiger Lust.", era: "selbst" },
    { t: "Menschenwürde", d: "Der unverlierbare Wert jedes Menschen, unabhängig von Leistung, Herkunft oder Nutzen.", era: "gesellschaft" },
    { t: "Menschenrechte", d: "Rechte, die allen Menschen allein aufgrund ihres Menschseins zustehen – universell und unteilbar.", era: "gesellschaft" },
    { t: "Grundrechte", d: "Verfassungsrechtlich garantierte Rechte der Bürger gegenüber dem Staat, z. B. Meinungsfreiheit oder Schutz der Person.", era: "gesellschaft" },
    { t: "Gleichheit", d: "Die Forderung, Menschen in relevanten Hinsichten gleich zu behandeln – rechtlich, politisch oder sozial.", era: "gesellschaft" },
    { t: "Gerechtigkeit", d: "Die Tugend, Menschen das Ihre zukommen zu lassen – in Verteilung, Tausch, Strafe und Verfahren.", era: "gesellschaft" },
    { t: "Verteilungsgerechtigkeit", d: "Die Frage, nach welchem Prinzip Güter, Chancen und Lasten aufgeteilt werden sollen.", era: "gesellschaft" },
    { t: "Leistungsprinzip", d: "Verteilungsprinzip, nach dem erhalten soll, wer mehr leistet oder mehr erreicht.", era: "gesellschaft" },
    { t: "Bedarfsprinzip", d: "Verteilungsprinzip, nach dem erhalten soll, wer mehr Unterstützung braucht.", era: "gesellschaft" },
    { t: "Schleier des Nichtwissens", d: "Rawls' Gedankenexperiment: Man wählt Gerechtigkeitsregeln, ohne die eigene gesellschaftliche Position zu kennen.", era: "gesellschaft" },
    { t: "Differenzprinzip", d: "Rawls: Soziale Ungleichheiten sind nur gerecht, wenn sie auch den am schlechtesten Gestellten nutzen.", era: "gesellschaft" },
    { t: "Chancengleichheit", d: "Die Idee, dass Herkunft, Geschlecht oder Vermögen den Erfolg nicht bestimmen sollen; alle brauchen faire Startbedingungen.", era: "gesellschaft" },
    { t: "Toleranz", d: "Die Achtung Andersdenkender, auch wenn man ihre Überzeugung ablehnt – begrenzt durch die Menschenrechte.", era: "gesellschaft" },
    { t: "Religionsfreiheit", d: "Das Recht, seinen Glauben frei zu wählen, auszuüben oder keinen Glauben zu haben (Artikel 4 GG).", era: "gesellschaft" },
    { t: "Säkularisierung", d: "Die zunehmende Trennung von Religion und anderen gesellschaftlichen Bereichen wie Staat, Wissenschaft und Bildung.", era: "gesellschaft" },
    { t: "Laizismus", d: "Strikte Trennung von Staat und Religion; der Staat bleibt weltanschaulich neutral.", era: "gesellschaft" },
    { t: "Antisemitismus", d: "Feindschaft gegenüber Jüdinnen und Juden als Gruppe – eine alte, in Verschwörungserzählungen oft aktualisierte Ideologie.", era: "gesellschaft" },
    { t: "Rassismus", d: "Die Abwertung von Menschen aufgrund zugeschriebener Herkunft oder Hautfarbe, verbunden mit Macht und Ausgrenzung.", era: "gesellschaft" },
    { t: "Diskriminierung", d: "Die ungleiche, nachteilige Behandlung von Menschen aufgrund eines Merkmals wie Geschlecht, Herkunft, Religion oder Behinderung.", era: "gesellschaft" },
    { t: "Vorurteil", d: "Eine vorschnelle, oft nicht geprüfte Meinung über Menschen oder Gruppen.", era: "gesellschaft" },
    { t: "Stereotyp", d: "Eine vereinfachte, verallgemeinerte Vorstellung von einer Gruppe, die individuelle Unterschiede übersieht.", era: "gesellschaft" },
    { t: "Solidarität", d: "Die Bereitschaft, für andere einzustehen und Lasten gemeinsam zu tragen – besonders mit Schwächeren.", era: "gesellschaft" },
    { t: "Zivilcourage", d: "Der Mut, sich für andere oder für demokratische Werte einzusetzen, auch gegen Widerstand.", era: "gesellschaft" },
    { t: "Pazifismus", d: "Die grundsätzliche Ablehnung von Krieg und militärischer Gewalt; setzt auf gewaltfreie Konfliktlösung.", era: "gesellschaft" },
    { t: "Gerechter Krieg", d: "Theorie, die militärische Gewalt unter bestimmten Bedingungen – etwa gerechter Grund und Verhältnismäßigkeit – für erlaubt hält.", era: "gesellschaft" },
    { t: "Strukturelle Gewalt", d: "Gewalt, die in gesellschaftlichen Verhältnissen und Institutionen liegt und Menschen systematisch benachteiligt.", era: "gesellschaft" },
    { t: "Radikalisierung", d: "Ein Prozess, in dem Menschen zunehmend extreme, oft menschenfeindliche Überzeugungen übernehmen und Gewalt befürworten.", era: "gesellschaft" },
    { t: "Extremismus", d: "Bestrebungen, die die grundlegenden Werte und Regeln der freiheitlichen Demokratie ablehnen oder beseitigen wollen.", era: "gesellschaft" },
    { t: "Anthropozentrismus", d: "Die Auffassung, dass der Mensch im Zentrum steht und die Natur vor allem nach ihrem Nutzen für Menschen bewertet wird.", era: "zukunft" },
    { t: "Pathozentrismus", d: "Ethik, die leidensfähige Wesen – Menschen und Tiere – in den Mittelpunkt der moralischen Rücksicht stellt.", era: "zukunft" },
    { t: "Biozentrismus", d: "Position, die allen Lebewesen einen eigenen moralischen Wert zuschreibt, unabhängig von ihrem Nutzen für Menschen.", era: "zukunft" },
    { t: "Speziesismus", d: "Die willkürliche Bevorzugung der eigenen Art gegenüber anderen leidensfähigen Wesen.", era: "zukunft" },
    { t: "Nachhaltigkeit", d: "Das Prinzip, heutige Bedürfnisse zu erfüllen, ohne künftigen Generationen ihre Lebensgrundlagen zu nehmen.", era: "zukunft" },
    { t: "Klimagerechtigkeit", d: "Die faire Verteilung von Lasten und Folgen des Klimawandels – zwischen Ländern, Gruppen und Generationen.", era: "zukunft" },
    { t: "Intergenerationelle Gerechtigkeit", d: "Gerechtigkeit zwischen heute lebenden und künftigen Menschen; ihre Lebensmöglichkeiten sollen erhalten bleiben.", era: "zukunft" },
    { t: "Informed Consent", d: "Die informierte Einwilligung eines Patienten nach Aufklärung über Chancen, Risiken und Alternativen.", era: "zukunft" },
    { t: "Palliativmedizin", d: "Behandlung, die Schmerzen lindert und Lebensqualität in der letzten Lebensphase verbessert, ohne den Tod herbeizuführen.", era: "zukunft" },
    { t: "Sterbehilfe", d: "Unterschiedliche Formen der Hilfe am Lebensende – von der Beihilfe zur Selbsttötung bis zur passiven Behandlungseinstellung.", era: "zukunft" },
    { t: "Organspende", d: "Die Übertragung eines Organs von einem Spender auf einen Menschen mit Organversagen.", era: "zukunft" },
    { t: "Algorithmus", d: "Eine eindeutige Abfolge von Schritten zur Lösung eines Problems, meist als Computerprogramm.", era: "zukunft" },
    { t: "Filterblase", d: "Eine verengte Informationsumgebung, entstanden durch personalisierte Empfehlungen und selektive Wahrnehmung.", era: "zukunft" },
    { t: "Fake News", d: "Falsche oder irreführende Informationen, die absichtlich verbreitet werden, um zu täuschen.", era: "zukunft" },
    { t: "Datenschutz", d: "Regeln und Rechte zum Schutz personenbezogener Daten und der Privatsphäre.", era: "zukunft" },
    { t: "Künstliche Intelligenz", d: "Systeme, die Aufgaben lösen, für die normalerweise menschliche Intelligenz nötig ist – etwa Muster erkennen oder Sprache verstehen.", era: "zukunft" },
    { t: "Digitale Souveränität", d: "Die Fähigkeit von Menschen und Staaten, digitale Technik selbstbestimmt und sicher zu nutzen und mitzugestalten.", era: "zukunft" }
  ],

  /* =====================================================
     ZITATE
     ===================================================== */
  quotes: [
    { t: "Das ungeprüfte Leben ist nicht lebenswert.", s: "Sokrates, Apologie 38a" },
    { t: "Das Glück ist die Tätigkeit der Seele gemäß der Tugend.", s: "Aristoteles, Nikomachische Ethik" },
    { t: "Nicht die Trinkgelage und Gelage machen das angenehme Leben aus, sondern nüchternes Denken und die Erkenntnis der Gründe für alles Handeln.", s: "Epikur, Brief an Menoikeus" },
    { t: "Handle so, dass die Maxime deines Willens jederzeit als Prinzip einer allgemeinen Gesetzgebung gelten könne.", s: "Immanuel Kant" },
    { t: "Habe Mut, dich deines eigenen Verstandes zu bedienen.", s: "Immanuel Kant, Was ist Aufklärung?" },
    { t: "Die einzige Freiheit, die diesen Namen verdient, ist die, unser eigenes Wohl auf unsere eigene Weise zu verfolgen.", s: "John Stuart Mill, Über die Freiheit" },
    { t: "Der Mensch ist zur Freiheit verurteilt.", s: "Jean-Paul Sartre" },
    { t: "Gerechtigkeit ist die erste Tugend sozialer Institutionen.", s: "John Rawls" },
    { t: "Alle Tiere sind gleich.", s: "Peter Singer, Animal Liberation" },
    { t: "Alle Menschen sind frei und gleich an Würde und Rechten geboren.", s: "Allgemeine Erklärung der Menschenrechte, Artikel 1" },
    { t: "Es ist doch möglich, dass ein Ring, der seine Kraft verliert, die Kraft verliert, geliebt und geschätzt zu werden.", s: "Gotthold Ephraim Lessing, Nathan der Weise" },
    { t: "Handle so, dass die Wirkungen deiner Handlung verträglich sind mit der Permanenz echten menschlichen Lebens auf Erden.", s: "Hans Jonas, Das Prinzip Verantwortung" }
  ]
};
