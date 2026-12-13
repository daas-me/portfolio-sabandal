"""Recreate the silent, upright SDR working clip from the supplied original MOV."""
from pathlib import Path
import argparse
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument("original", type=Path)
args = parser.parse_args()
work = Path(__file__).resolve().parents[2] / "tmp" / "navu"
work.mkdir(parents=True, exist_ok=True)
filters = (
    "fps=30,scale=1440:2560:flags=lanczos,zscale=t=linear:npl=490,"
    "format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=mobius:param=0.35:desat=1.5,"
    "zscale=t=bt709:m=bt709:r=tv,format=yuv420p"
)
subprocess.run([
    "ffmpeg", "-v", "error", "-y", "-i", str(args.original), "-map", "0:v:0", "-an",
    "-vf", filters, "-map_metadata", "-1", "-c:v", "libx264", "-crf", "13",
    "-preset", "veryfast", "-threads", "6", "-color_trc", "bt709", "-color_primaries",
    "bt709", "-colorspace", "bt709", "-movflags", "faststart", str(work / "walk.mp4")
], check=True)
