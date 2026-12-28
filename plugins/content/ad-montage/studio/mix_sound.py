import argparse
from pathlib import Path

from voice_join import run, set_loudness

DUCK = "sidechaincompress=threshold=0.02:ratio=9:attack=15:release=350"


def effect_parts(effects, first_input):
    parts, names = [], ""
    for index, effect in enumerate(effects):
        path, moment = effect.rsplit("@", 1)
        delay = int(float(moment) * 1000)
        parts.append(f"[{first_input + index}:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay={delay}:all=1,volume=-6dB[e{index}]")
        names += f"[e{index}]"
    return parts, names


def mix_filter(music_level, has_voice, effects, first_effect):
    shape = "aformat=sample_rates=48000:channel_layouts=stereo"
    parts, names = effect_parts(effects, first_effect)
    if has_voice:
        parts += [f"[0:a]{shape},asplit[talk][key]", f"[1:a]{shape},volume={music_level}dB[bed]", f"[bed][key]{DUCK}[low]"]
        names = "[talk][low]" + names
    else:
        parts.append(f"[0:a]{shape}[bed]")
        names = "[bed]" + names
    parts.append(f"{names}amix=inputs={names.count('[')}:duration=first:normalize=0[out]")
    return ";".join(parts)


def main():
    parser = argparse.ArgumentParser(description="put music under the voice, add effects, deliver at -14 LUFS")
    parser.add_argument("--voice", type=Path)
    parser.add_argument("--music", type=Path, required=True)
    parser.add_argument("--effect", action="append", default=[], help="file.wav@seconds")
    parser.add_argument("--level", type=float, default=-9, help="music level in dB before ducking")
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    inputs = ([args.voice] if args.voice else []) + [args.music]
    files = inputs + [Path(effect.rsplit("@", 1)[0]) for effect in args.effect]
    command = ["ffmpeg", "-y"]
    for name in files:
        command += ["-i", str(name)]
    raw = args.out.with_name("mix-raw.wav")
    command += ["-filter_complex", mix_filter(args.level, bool(args.voice), args.effect, len(inputs)), "-map", "[out]", str(raw)]
    run(command)
    set_loudness(raw, args.out)
    raw.unlink()
    print(f"wrote {args.out}")


if __name__ == "__main__":
    main()
