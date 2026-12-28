# tuhotelaldia.com · relanzamiento

- Web nueva: https://tuhotel.retuertographicdesign.com/
- `metricas/`: medición de la web publicada (`publicada.json`, mediana de 3 pases) y accesibilidad (`axe-publicada.json`).
  La web original no se pudo medir desde el entorno de trabajo (tuhotelaldia.com bloquea el acceso).
- `capturas/`: capturas de la web nueva.
- `informe/`: `informe.json` → PDF y PPTX (Google Slides).

Regenerar el informe (skill web-relanzamiento-rgd):

```bash
cd docs/research/tuhotelaldia/informe
python3 <skill>/scripts/build_report.py informe.json
node <skill>/scripts/export_report.cjs informe.html Informe-web-TuHotelAlDia.pdf png
python3 <skill>/scripts/build_slides.py informe.json
```
