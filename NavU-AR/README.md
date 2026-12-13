# NavU · NavAR walkthrough

## Use the edit in Figma

- **NavAR-floor.mp4** contains the campus footage and tracked arrows. Use this version if your prototype already has navigation controls. Remove any earlier floating arrow layers.
- **NavAR-controls.svg** contains the separate interface, grouped by function. You can edit it or keep your own controls. **NavAR-controls.png** is a transparent, flattened copy for a pixel-matched overlay.
- **NavAR-complete.mp4** shows the finished composition with controls. Use it on its own for playback or presentations.

Both movies are silent, 1170 × 2532 px, 30 fps and 6.77 seconds. Use the same scale and position for the video and overlay. For the 440 × 956 NavU frame, center both layers at 956 px high, preserve their aspect ratios and clip the small amount of horizontal overflow. Use your own interactive buttons for a clickable prototype.

## What the edit shows

The direction markers follow the pavement in a prerecorded walk. The floor transform uses plaque corners at six keyframes and optical flow between them. The arrows grow with perspective and fade before reaching the controls. Nearby faces are blurred. The footage shows a straight approach, so the right turn remains a separate map step. The room labels come from the supplied NavU design. This clip demonstrates the intended interaction and does not calculate a live route or measure the remaining distance.

## Optional source edits

The render uses the original uncut `IMG_8229 (1).MOV`. Its floor transforms and face masks are specific to the 203 frames of this take. The original recording stays outside this kit. Use Python with NumPy, SciPy and opencv-python-headless, plus FFmpeg with zscale and libx264. From this folder, run the following in PowerShell to recreate the working clip and preview.

```powershell
python source/prepare.py "$HOME\Downloads\IMG_8229 (1).MOV"
python source/render.py --preview
```

The preview sheet is in `../tmp/navu/samples.jpg`. Adjust `LANE`, `PITCH`, `OFFSET` and `SIZE` in `source/render.py` to change the ground markers. The saved transforms in `source/floor.npy` are ready to use. Run `python source/track.py` only if the floor annotations change. Export any redesigned controls to `NavAR-controls.png` at exactly 1170 × 2532 with transparency.

Running `python source/render.py` without the preview flag replaces both MP4s in this folder. The website has a separately compressed copy in `public/media/navu/05-ar.mp4`.
