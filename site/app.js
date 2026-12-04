const FALLBACK_RELEASES = 'https://github.com/bantianyinshi647-cmd/CineArt-Studio-Releases/releases';

const $ = (id) => document.getElementById(id);

function formatSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function pickAsset(assets, re) {
  if (!Array.isArray(assets)) return null;
  return assets.find((a) => re.test(a.name || '')) || null;
}

function isWindows() {
  return /Windows/i.test(navigator.userAgent || '');
}

function render(manifest) {
  const version = manifest && manifest.version ? manifest.version : '';
  const date = formatDate(manifest && manifest.publishedAt);

  $('version-line').textContent = version
    ? `最新版本 V${version}${date ? ` · ${date}` : ''}`
    : '首个公开版本正在发布中';

  const setup = pickAsset(manifest && manifest.assets, /setup\.exe$/i);
  const portable = pickAsset(manifest && manifest.assets, /portable\.exe$/i);

  if (setup) {
    const el = $('download-setup');
    el.href = setup.downloadUrl || setup.url || FALLBACK_RELEASES;
    el.textContent = `下载 Windows 安装版${setup.size ? ` · ${formatSize(setup.size)}` : ''}`;
  }
  if (portable) {
    const el = $('download-portable');
    el.href = portable.downloadUrl || portable.url || FALLBACK_RELEASES;
    el.textContent = `便携版（免安装）${portable.size ? ` · ${formatSize(portable.size)}` : ''}`;
  }

  const meta = [];
  if (version) meta.push(`安装版支持自动更新`);
  if (portable) meta.push('便携版不自动更新');
  $('asset-meta').textContent = meta.join(' · ');

  const notes = (manifest && manifest.notes ? manifest.notes : '').trim();
  if (notes) {
    const box = $('release-notes');
    box.textContent = notes;
    const all = document.createElement('a');
    all.href = (manifest && manifest.releasesUrl) || FALLBACK_RELEASES;
    all.textContent = '查看全部版本 →';
    all.style.display = 'inline-block';
    all.style.marginTop = '12px';
    box.appendChild(document.createElement('br'));
    box.appendChild(all);
  }

  if (!isWindows()) {
    $('platform-note').hidden = false;
  }
}

async function main() {
  try {
    const res = await fetch(`./latest.json?ts=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    render(await res.json());
  } catch (err) {
    console.warn('[cineart] latest.json 读取失败，回退到 Releases 链接', err);
    render(null);
  }
}

main();
