# EthikLab – Lernvideos

Vier HyperFrames-Filme (1280×720, 16:9, deutsche ElevenLabs-Stimme):

| Folge | Film | Länge |
| --- | --- | --- |
| 01 | Was ist Ethik? | 1:39 |
| 02 | Das Heinz-Dilemma | 1:40 |
| 03 | Kants kategorischer Imperativ | 1:32 |
| 04 | Das Trolley-Problem | 1:30 |

## Neu rendern

```bash
# aus dem EthikLab-Hauptordner
node video-build/scripts/generate-voice.mjs      # Audio (überspringt vorhandene Dateien)
node video-build/scripts/generate-durations.mjs  # ffprobe -> audio-durations.json
node video-build/scripts/generate-videos.mjs     # index.html je Film

cd video-build/was-ist-ethik
npx hyperframes@0.10.25 render
```

Das fertige MP4 liegt unter `video-build/<id>/renders/` und wird nach
`assets/videos/<id>.mp4` kopiert. Das Poster entsteht mit:

```bash
ffmpeg -ss 3 -i assets/videos/<id>.mp4 -frames:v 1 -q:v 2 assets/videos/<id>.jpg
```

Die Sprechertexte stehen in `voice-script.json`, die Szenen in
`scripts/ethik-videos.mjs`.

## Hinweis

Die Filme nutzen dieselbe Technik wie die DeutschLab-Videos: HTML/CSS/GSAP,
gerendert mit HyperFrames. Keine externen Player, keine Tracker.
