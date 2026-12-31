import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const CLI = 'C:/Users/ramak/.claude/skills/hyperframes/scripts/plugin-cli.mjs';
const VOICE = 'af_heart';
const LENGTHS = {
  desktop: { 'kollywood-games': 27.6, 'invoice-system': 31.8, ironforge: 28.8, 'kari-motors': 29.6, urbanbites: 27.8 },
  mobile: { 'kollywood-games': 23, 'invoice-system': 31.8, ironforge: 20.4, 'kari-motors': 18.8, urbanbites: 22.2 },
};
process.env.HYPERFRAMES_PYTHON = path.join(here, '.venv', 'Scripts', 'python.exe');
fs.mkdirSync(path.join(here, 'voice'), { recursive: true });

const dur = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();
const make = (text, speed) => {
  const id = crypto.createHash('sha1').update(`${VOICE}|${speed}|${text}`).digest('hex').slice(0, 10);
  const raw = path.join(here, 'voice', `${id}-raw.wav`);
  const out = path.join(here, 'voice', `${id}.wav`);
  if (!fs.existsSync(out)) {
    execFileSync('node', [CLI, 'tts', text, '--voice', VOICE, '--speed', String(speed), '-o', raw, '--json'], { stdio: 'pipe' });
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse', out]);
    fs.rmSync(raw);
  }
  return { id, file: out, dur: dur(out) };
};

const only = process.argv[2];
for (const slug of Object.keys(LENGTHS.desktop)) {
  if (only && only !== slug) continue;
  const vj = path.join(here, 'projects', slug, 'voice.json');
  const v = JSON.parse(fs.readFileSync(vj, 'utf8'));
  for (const mode of Object.keys(v)) {
    const lines = v[mode];
    lines.forEach((ln, i) => {
      const end = i < lines.length - 1 ? lines[i + 1].at - 0.2 : LENGTHS[mode][slug] - 0.25;
      const room = end - ln.at;
      let speed = 1;
      let got = make(ln.text, speed);
      while (got.dur > room && speed < 1.15) {
        speed = Math.round((speed + 0.05) * 100) / 100;
        got = make(ln.text, speed);
      }
      ln.src = `assets/voice/${got.id}.wav`;
      ln.dur = Math.round(got.dur * 1000) / 1000;
      ln.speed = speed;
      ln.fits = got.dur <= room;
      console.log(`${slug} ${mode} @${ln.at} ${ln.dur}s/${room.toFixed(2)}s x${speed}${ln.fits ? '' : ' TOO LONG'} | ${ln.text}`);
    });
  }
  fs.writeFileSync(vj, JSON.stringify(v, null, 2));
}
