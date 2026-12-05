import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// `.github/scripts/package-abt-import.sh` packs the release asset the tap's
// formula installs, with the image pinned by digest (ADR 0008). Each test runs
// it against a tree shaped like the repo, so the real script's version never
// matters.
const script = fileURLToPath(
  new URL('../../.github/scripts/package-abt-import.sh', import.meta.url),
);

const digest = `sha256:${'a'.repeat(64)}`;
const imageLine =
  'image=${ABT_IMAGE:-ghcr.io/afrossard/actual-budget-transformer:$version}';

function tree(
  abtImage = `#!/usr/bin/env bash\nversion="1.2.3" # x-release-please-version\n${imageLine}\necho run\n`,
): {
  root: string;
  out: string;
} {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'abt-package-')));
  mkdirSync(join(root, 'scripts'));
  writeFileSync(join(root, 'scripts', 'abt-import'), abtImage);
  chmodSync(join(root, 'scripts', 'abt-import'), 0o755);
  writeFileSync(join(root, 'scripts', 'anonymize_camt.py'), '# not shipped\n');
  writeFileSync(join(root, 'LICENSE'), 'license\n');
  return { root, out: join(root, 'actual-budget-transformer-1.2.3.tar.gz') };
}

function pack(
  root: string,
  args: readonly string[],
): { status: number | null; stderr: string } {
  const result = spawnSync(script, args, { cwd: root, encoding: 'utf8' });
  return { status: result.status, stderr: result.stderr };
}

function unpack(out: string): string {
  const dir = mkdtempSync(join(tmpdir(), 'abt-unpacked-'));
  const tar = spawnSync('tar', ['-xzf', out, '-C', dir], { encoding: 'utf8' });
  assert.equal(tar.status, 0, tar.stderr);
  return dir;
}

test('pins the image to the digest under a versioned top-level directory', () => {
  const { root, out } = tree();

  const { status, stderr } = pack(root, ['1.2.3', digest, out]);

  assert.equal(status, 0, stderr);
  const packed = readFileSync(
    join(unpack(out), 'actual-budget-transformer-1.2.3', 'scripts', 'abt-import'),
    'utf8',
  );
  assert.equal(
    packed,
    '#!/usr/bin/env bash\nversion="1.2.3" # x-release-please-version\n' +
      `image=\${ABT_IMAGE:-ghcr.io/afrossard/actual-budget-transformer:$version@${digest}}\n` +
      'echo run\n',
  );
});

test('packs abt-import, executable, and the license, and nothing else', () => {
  const { root, out } = tree();

  const { status, stderr } = pack(root, ['1.2.3', digest, out]);

  assert.equal(status, 0, stderr);
  const listing = spawnSync('tar', ['-tzf', out], { encoding: 'utf8' });
  const packedFiles = listing.stdout
    .split('\n')
    .filter((entry) => entry !== '' && !entry.endsWith('/'))
    .sort();
  assert.deepEqual(packedFiles, [
    'actual-budget-transformer-1.2.3/LICENSE',
    'actual-budget-transformer-1.2.3/scripts/abt-import',
  ]);
  const top = join(unpack(out), 'actual-budget-transformer-1.2.3');
  assert.equal(statSync(join(top, 'scripts', 'abt-import')).mode & 0o111, 0o111);
  assert.equal(readFileSync(join(top, 'LICENSE'), 'utf8'), 'license\n');
});

test('refuses anything but a full sha256 digest', () => {
  const { root, out } = tree();

  for (const bad of ['sha256:abc', '', `${digest}}`, digest.toUpperCase()]) {
    const { status, stderr } = pack(root, ['1.2.3', bad, out]);

    assert.notEqual(status, 0, `accepted ${JSON.stringify(bad)}`);
    assert.match(stderr, /is not a sha256 digest/);
    assert.equal(existsSync(out), false);
  }
});

test('refuses a version abt-import does not carry, so a stale tree cannot ship', () => {
  const { root, out } = tree();

  const { status, stderr } = pack(root, ['1.2.4', digest, out]);

  assert.notEqual(status, 0);
  assert.match(stderr, /does not carry version 1\.2\.4/);
  assert.equal(existsSync(out), false);
});

test('refuses an abt-import whose image line it cannot pin, rather than ship it unpinned', () => {
  const version = 'version="1.2.3" # x-release-please-version';
  for (const body of [
    `${version}\nimage=somewhere-else\n`,
    `${version}\n${imageLine}\n${imageLine}\n`,
  ]) {
    const { root, out } = tree(`#!/usr/bin/env bash\n${body}`);

    const { status, stderr } = pack(root, ['1.2.3', digest, out]);

    assert.notEqual(status, 0);
    assert.match(stderr, /needs exactly one line/);
    assert.equal(existsSync(out), false);
  }
});

// The committed script names the image by tag only: release-please tags the
// release commit before the image exists, so only the asset can carry the
// digest. Packing it here catches an edit to its image line at review time
// rather than in the release run.
test('packs the committed abt-import, changing only its image line', () => {
  const repo = fileURLToPath(new URL('../..', import.meta.url));
  const manifest: unknown = JSON.parse(
    readFileSync(join(repo, '.release-please-manifest.json'), 'utf8'),
  );
  const released = (manifest as Record<string, string>)['.']!;
  const out = join(
    realpathSync(mkdtempSync(join(tmpdir(), 'abt-package-'))),
    `actual-budget-transformer-${released}.tar.gz`,
  );

  const { status, stderr } = pack(repo, [released, digest, out]);

  assert.equal(status, 0, stderr);
  const committed = readFileSync(join(repo, 'scripts', 'abt-import'), 'utf8');
  const packed = readFileSync(
    join(unpack(out), `actual-budget-transformer-${released}`, 'scripts', 'abt-import'),
    'utf8',
  );
  assert.deepEqual(
    committed.split('\n').filter((line) => line.startsWith('image=')),
    [imageLine],
  );
  assert.equal(
    packed,
    committed.replace(imageLine, imageLine.replace(/\}$/, `@${digest}}`)),
  );
  assert.notEqual(packed, committed);
});
