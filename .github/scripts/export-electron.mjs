import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        args[key] = next;
        i++;
      } else {
        args[key] = true;
      }
    }
  }
  return args;
}

function normalizeVersion(rawVersion) {
  const cleaned = String(rawVersion || '').trim().replace(/^[vV]/, '');
  if (/^\d+\.\d+\.\d+([-.][0-9A-Za-z.-]+)?$/.test(cleaned)) {
    return cleaned;
  }
  const twoPart = cleaned.match(/^(\d+)\.(\d+)$/);
  if (twoPart) return `${twoPart[1]}.${twoPart[2]}.0`;
  const onePart = cleaned.match(/^(\d+)$/);
  if (onePart) return `${onePart[1]}.0.0`;
  const embedded = cleaned.match(/(\d+\.\d+\.\d+([-.][0-9A-Za-z.-]+)?)/);
  if (embedded) return embedded[1];
  return '1.0.0';
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const repoRoot = process.cwd();

  const projectPath = path.resolve(repoRoot, args.project || 'arcade diva.json');
  const outDir = path.resolve(repoRoot, args.out || path.join('build', 'electron-src'));
  const gdcorePath = args.gdcore
    ? path.resolve(repoRoot, args.gdcore)
    : path.resolve(repoRoot, 'node_modules', 'gdcore-tools', 'src', 'index.mjs');
  const normalizedVersion = normalizeVersion(args.version || process.env.RELEASE_VERSION || '1.0.0');

  if (!fs.existsSync(projectPath)) {
    throw new Error(`Project file not found: ${projectPath}`);
  }
  if (!fs.existsSync(gdcorePath)) {
    throw new Error(`gdcore-tools entrypoint not found: ${gdcorePath}`);
  }

  console.log(`Project: ${projectPath}`);
  console.log(`Output:  ${outDir}`);
  console.log(`GDCore:  ${gdcorePath}`);
  console.log(`Version: ${normalizedVersion}`);

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const { loadProject, exportProject, gd_internal_logs } = await import(pathToFileURL(gdcorePath).href);

  console.log('Loading project into GDCore...');
  const project = await loadProject(projectPath);
  try {
    console.log(`Exporting "${project.getName()}" for Electron...`);
    exportProject(project, outDir, 'electron');
  } finally {
    project.delete();
  }

  // Ensure desktop icon exists in buildResources/icon.png
  const iconDst = path.join(outDir, 'buildResources', 'icon.png');
  if (!fs.existsSync(iconDst)) {
    const fallbackIcon = path.join(path.dirname(projectPath), 'assets', 'images', 'icons', 'desktop-icon-512.png');
    if (fs.existsSync(fallbackIcon)) {
      fs.mkdirSync(path.dirname(iconDst), { recursive: true });
      fs.copyFileSync(fallbackIcon, iconDst);
      console.log(`Copied fallback icon: ${fallbackIcon} -> ${iconDst}`);
    }
  }

  // Patch package.json with clean metadata and cross-platform electron-builder config
  const pkgPath = path.join(outDir, 'package.json');
  if (!fs.existsSync(pkgPath)) {
    throw new Error(`Expected exported package.json missing. GDCore logs:\n${String(gd_internal_logs || '').slice(-3000)}`);
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.name = 'arcade-diva';
  pkg.productName = 'Arcade Diva';
  pkg.version = normalizedVersion;
  pkg.author = pkg.author || 'kokigee';
  pkg.description = pkg.description || 'Arcade Diva - 2D arcade platformer, minigame collection, Tower Sprint, and level editor';
  pkg.build = {
    ...(pkg.build || {}),
    appId: 'be.kokigee.arcadediva',
    productName: 'Arcade Diva',
    extraFiles: ['LICENSE.GDevelop.txt'],
    directories: {
      buildResources: 'buildResources',
    },
    win: {
      icon: 'buildResources/icon.png',
      target: [
        { target: 'nsis', arch: ['x64'] },
        { target: 'portable', arch: ['x64'] },
      ],
    },
    nsis: {
      oneClick: false,
      allowToChangeInstallationDirectory: true,
      artifactName: 'Arcade-Diva-${version}-win-${arch}-setup.${ext}',
    },
    portable: {
      artifactName: 'Arcade-Diva-${version}-win-${arch}-portable.${ext}',
    },
    mac: {
      icon: 'buildResources/icon.png',
      category: 'public.app-category.arcade-games',
      identity: null,
      target: [
        { target: 'dmg', arch: ['universal'] },
      ],
      artifactName: 'Arcade-Diva-${version}-mac-${arch}.${ext}',
    },
    linux: {
      icon: 'buildResources/icon.png',
      category: 'Game',
      target: [
        { target: 'AppImage', arch: ['x64'] },
        { target: 'tar.gz', arch: ['x64'] },
      ],
      artifactName: 'Arcade-Diva-${version}-linux-${arch}.${ext}',
    },
  };

  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');

  // Verify critical exported files exist
  const requiredFiles = [
    'package.json',
    'main.js',
    'LICENSE.GDevelop.txt',
    'buildResources/icon.png',
    'app/index.html',
    'app/data.js',
    'app/code0.js',
    'app/code64.js',
    'app/gdjs-evtsext__fps__onscenepostevents-func.js',
    'app/Extensions/SaveState/SaveStateTools.js',
    'app/present.png',
    'app/christmas-tree.png',
  ];

  const missing = requiredFiles.filter(rel => !fs.existsSync(path.join(outDir, rel)));
  if (missing.length > 0) {
    const logTail = String(gd_internal_logs || '').slice(-4000);
    throw new Error(`Export missing required files: ${missing.join(', ')}\nGDCore logs tail:\n${logTail}`);
  }

  console.log(`Export verified successfully (${requiredFiles.length}/${requiredFiles.length} required files present).`);
}

main().catch(err => {
  console.error('EXPORT FAILED:', err);
  process.exit(1);
});
