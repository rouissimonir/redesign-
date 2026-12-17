import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  filterAndSortProjects,
  filterBuilds,
  formatIsoDate,
  mergeGitHubRepos,
  normalizeRoute,
  validateContactForm,
} from './portfolioLogic';
import { BUILDS_CATALOG, CURATED_GITHUB_PROJECTS } from '../data/portfolioData';

test('normalizeRoute maps valid paths and falls back safely to /', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/projects'), '/projects');
  assert.equal(normalizeRoute('/projects/'), '/projects');
  assert.equal(normalizeRoute('/builds'), '/builds');
  assert.equal(normalizeRoute('/builds/'), '/builds');
  assert.equal(normalizeRoute('/unknown-page'), '/');
});

test('mergeGitHubRepos enriches curated entries and adds new non-fork repos', () => {
  const merged = mergeGitHubRepos(CURATED_GITHUB_PROJECTS, [
    {
      name: 'ledgerpilot',
      description: 'Updated description',
      language: 'Java',
      stargazers_count: 9,
      forks_count: 2,
      fork: false,
      pushed_at: '2026-12-14T12:00:00Z',
      default_branch: 'main',
    },
    {
      name: 'new-spring-gateway',
      description: 'Reactive API gateway with rate limiting',
      language: 'Java',
      stargazers_count: 3,
      forks_count: 0,
      fork: false,
      pushed_at: '2026-12-13T10:00:00Z',
      html_url: 'https://github.com/rouissimonir/new-spring-gateway',
    },
    {
      name: 'forked-tool',
      description: 'A fork that should not clutter original projects',
      language: 'Rust',
      fork: true,
    },
  ]);

  const ledger = merged.find((p) => p.name === 'ledgerpilot');
  assert.ok(ledger);
  assert.equal(ledger.stars, 9);
  assert.equal(ledger.forks, 2);
  // Curated featured description should stay intact
  assert.ok(ledger.description.includes('double-entry'));

  const added = merged.find((p) => p.name === 'new-spring-gateway');
  assert.ok(added);
  assert.equal(added.category, 'java-spring');
  assert.equal(added.displayName, 'New Spring Gateway');

  const forked = merged.find((p) => p.name === 'forked-tool');
  assert.equal(forked, undefined);
});

test('filterAndSortProjects filters by category, search, savedIds, and sorts accurately', () => {
  const javaOnly = filterAndSortProjects(CURATED_GITHUB_PROJECTS, {
    category: 'java-spring',
    query: '',
    sortBy: 'featured',
    savedOnly: false,
    savedIds: [],
  });
  assert.ok(javaOnly.length > 0);
  assert.ok(javaOnly.every((p) => p.category === 'java-spring'));

  const searchResult = filterAndSortProjects(CURATED_GITHUB_PROJECTS, {
    category: 'all',
    query: 'pgvector',
    sortBy: 'featured',
    savedOnly: false,
    savedIds: [],
  });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].name, 'smart-managment-system');

  const savedOnly = filterAndSortProjects(CURATED_GITHUB_PROJECTS, {
    category: 'all',
    query: '',
    sortBy: 'name',
    savedOnly: true,
    savedIds: ['rouissimonir/ledgerpilot', 'rouissimonir/Booky'],
  });
  assert.deepEqual(
    savedOnly.map((p) => p.name),
    ['Booky', 'ledgerpilot']
  );
});

test('filterBuilds filters by build category and search query', () => {
  const games = filterBuilds(BUILDS_CATALOG, {
    category: 'games',
    query: '',
    savedOnly: false,
    savedIds: [],
  });
  assert.ok(games.length >= 5);
  assert.ok(games.every((b) => b.category === 'games'));
  assert.ok(games.some((b) => b.slug === 'qahwa-majlis-merge'));
  assert.ok(games.some((b) => b.slug === 'gatebreaker-math-siege'));

  const qahwa = filterBuilds(BUILDS_CATALOG, {
    category: 'all',
    query: 'diriyah',
    savedOnly: false,
    savedIds: [],
  });
  assert.equal(qahwa.length, 1);
  assert.equal(qahwa[0].appStoreUrl, 'https://apps.apple.com/us/app/qahwa-majlis-merge/id6827965054');

  const gatebreaker = filterBuilds(BUILDS_CATALOG, {
    category: 'all',
    query: 'gatebreaker',
    savedOnly: false,
    savedIds: [],
  });
  assert.equal(gatebreaker.length, 1);
  assert.equal(gatebreaker[0].appStoreUrl, 'https://apps.apple.com/us/app/gatebreaker-math-siege/id6840941733');
});

test('validateContactForm rejects invalid inputs and builds valid mailto href', () => {
  const invalid = validateContactForm({
    name: '',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const validData = {
    name: 'Nadia Ben Ali',
    email: 'nadia@nordictech.no',
    subject: 'Senior Backend Engineer Role',
    message: 'We would love to discuss a remote Java and Spring Boot architecture role.',
  };
  const valid = validateContactForm(validData);
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const href = buildMailtoHref('monirrouissi@outlook.com', validData);
  assert.ok(href.startsWith('mailto:monirrouissi@outlook.com?'));
  assert.ok(href.includes('Senior+Backend+Engineer+Role'));
});

test('formatIsoDate formats UTC month and year cleanly', () => {
  assert.equal(formatIsoDate('2026-12-12T10:27:14Z'), 'Dec 2026');
  assert.equal(formatIsoDate('invalid'), '2026');
});
