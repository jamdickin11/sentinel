// GET /api/scan/:chain/:address — deterministic demo report.
// The shape matches /openapi.json; values are seeded from the address so a
// repeat call returns the same report. Swap in the live scanner at the same
// shape and nothing downstream changes.

const CHAINS = {
  ethereum: { label: 'Ethereum', family: 'evm' },
  bsc: { label: 'BNB Smart Chain', family: 'evm' },
  polygon: { label: 'Polygon PoS', family: 'evm' },
  arbitrum: { label: 'Arbitrum One', family: 'evm' },
  optimism: { label: 'OP Mainnet', family: 'evm' },
  base: { label: 'Base', family: 'evm' },
  avalanche: { label: 'Avalanche C-Chain', family: 'evm' },
  starknet: { label: 'Starknet', family: 'starknet' },
  tron: { label: 'Tron', family: 'tron' },
  solana: { label: 'Solana', family: 'solana' },
  bitcoin: { label: 'Bitcoin', family: 'bitcoin' },
  cosmos: { label: 'Cosmos Hub', family: 'cosmos' }
};

// id, label, severity, weight, fix, chains it can apply to
const FINDINGS = [
  { id: 'interaction-with-a-known-drainer', label: 'Interaction with a known drainer', sev: 'critical', weight: 30, fix: 'Revoke that spender in its own transaction before any batch.', chains: ['evm', 'solana', 'tron'] },
  { id: 'infinite-token-approvals-active', label: 'Infinite token approvals active', sev: 'critical', weight: 30, fix: 'Revoke to zero, or set a finite allowance the size of a normal trade.', chains: ['evm', 'solana', 'tron'] },
  { id: 'key-material-in-a-public-breach-set', label: 'Key material in a public breach set', sev: 'critical', weight: 30, fix: 'Rotate the address and the keys; revoking alone closes only current spenders.', chains: ['evm', 'solana', 'bitcoin', 'tron', 'cosmos', 'starknet'] },
  { id: 'unlimited-nft-operator-approval', label: 'Unlimited NFT operator approval', sev: 'high', weight: 20, fix: 'setApprovalForAll(false) for that collection.', chains: ['evm'] },
  { id: 'address-deanonymised-publicly', label: 'Address deanonymised publicly', sev: 'high', weight: 20, fix: 'Rotate for high-value flow and keep the linked address for public receipts.', chains: ['evm', 'solana', 'bitcoin', 'tron', 'cosmos', 'starknet'] },
  { id: 'seed-material-in-a-synced-folder', label: 'Seed material in a synced folder', sev: 'high', weight: 20, fix: 'Move the seed offline to paper or steel; keep the synced copy as backup only.', chains: ['evm', 'solana', 'bitcoin', 'tron', 'cosmos', 'starknet'] },
  { id: 'phishing-airdrops-received', label: 'Phishing airdrops received', sev: 'medium', weight: 12, fix: 'Do not interact; revoke any hook the token contract holds.', chains: ['evm', 'solana'] },
  { id: 'low-entropy-nonce-pattern', label: 'Low-entropy nonce pattern', sev: 'medium', weight: 12, fix: 'Sign from a hardware device with current firmware, or move to a fresh key.', chains: ['evm', 'solana', 'bitcoin', 'cosmos', 'starknet'] },
  { id: 'no-hardware-signer-detected', label: 'No hardware signer detected', sev: 'medium', weight: 12, fix: 'Move long-term holdings to a cold address and scan it quarterly.', chains: ['evm', 'solana', 'bitcoin'] },
  { id: 'stale-approvals-over-12-months', label: 'Stale approvals over 12 months', sev: 'medium', weight: 12, fix: 'Revoke the batch of expired approvals.', chains: ['evm', 'solana', 'tron'] },
  { id: 'heavy-address-reuse-across-dapps', label: 'Heavy address reuse across dApps', sev: 'low', weight: 6, fix: 'Compartmentalise addresses per purpose.', chains: ['evm', 'solana'] }
];

const REGISTRY_VERSION = '2026-12-04';
const METHODOLOGY = 'https://sentinel-wallet-risk.example.com/checks/';

const FORMATS = {
  evm: /^0x[0-9a-fA-F]{40}$/,
  starknet: /^0x[0-9a-fA-F]{1,64}$/,
  tron: /^T[1-9A-HJ-NP-Za-km-z]{33}$/,
  solana: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/,
  bitcoin: /^(bc1[a-z0-9]{11,71}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/,
  cosmos: /^[a-z]+1[0-9a-z]{38,58}$/
};

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function spenderFor(family, seed) {
  const hex = (n) => (seed >>> 0).toString(16).padStart(8, '0').repeat(5).slice(0, 40);
  if (family === 'evm') return '0x' + hex(seed);
  if (family === 'starknet') return '0x' + hex(seed).slice(0, 62);
  if (family === 'tron') return 'T' + hex(seed).toUpperCase().slice(0, 33);
  if (family === 'solana') return hex(seed).replace(/[0f]/g, (c) => (c === '0' ? '1' : 'g')).slice(0, 44);
  return null;
}

function report(chain, address) {
  const c = CHAINS[chain];
  const seed = hash(chain + ':' + address.toLowerCase());
  // Deterministic subset: walk the applicable list seeded by the address.
  const pool = FINDINGS.filter(f => f.chains.includes(c.family));
  const findings = [];
  let state = seed || 1;
  for (const f of pool) {
    state = Math.imul(state ^ (state >>> 13), 1274126177) >>> 0;
    // Criticals fire more often than low ones; four findings is the ceiling.
    const odds = { critical: 0.38, high: 0.3, medium: 0.25, low: 0.2 }[f.sev];
    if ((state % 1000) / 1000 < odds && findings.length < 4) findings.push(f);
  }
  if (!findings.length && pool.length) {
    findings.push(pool[state % pool.length]);
  }
  findings.sort((a, b) => b.weight - a.weight);
  const deducted = findings.reduce((n, f) => n + f.weight, 0);
  const score = Math.max(14, 100 - deducted);
  const band = score >= 80 ? 'low' : score >= 60 ? 'moderate' : score >= 40 ? 'high' : 'critical';
  return {
    address,
    chain,
    chain_label: c.label,
    score,
    band,
    findings: findings.map((f, i) => ({ id: f.id, label: f.label, severity: f.sev, weight: f.weight,
      spender: spenderFor(c.family, seed + i * 2654435761), fix: f.fix })),
    fixes: findings.map(f => f.fix),
    registry_version: REGISTRY_VERSION,
    methodology: METHODOLOGY,
    score_rule: '100 minus finding weights, floored at 14. A ranking, not a probability.',
    read_only: true,
    provisional: false,
    demo: true,
    generated_at: new Date().toISOString()
  };
}

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'accept');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD, OPTIONS');
    return res.status(405).json({ error: 'method-not-allowed', allow: ['GET', 'HEAD', 'OPTIONS'] });
  }

  let chain = String(req.query.chain || '').toLowerCase();
  let address = String(req.query.address || '').trim();
  try {
    // Vercel may hand the raw path as /api/scan/<chain>/<address>
    const parts = (req.url || '').split('?')[0].split('/').filter(Boolean);
    if (parts.length >= 2 && parts[0] === 'api' && parts[1] === 'scan') {
      chain = decodeURIComponent(parts[2] || chain).toLowerCase();
      address = decodeURIComponent(parts.slice(3).join('/') || address).trim();
    }
  } catch (_) { /* fall back to query values */ }

  if (!CHAINS[chain]) {
    return res.status(404).json({ error: 'unknown-chain', chains: Object.keys(CHAINS) });
  }
  const fmt = FORMATS[CHAINS[chain].family];
  if (!fmt.test(address)) {
    return res.status(422).json({ error: 'bad-address', chain, expected: fmt.source });
  }

  res.setHeader('Cache-Control', 'public, max-age=30, s-maxage=60');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const body = JSON.stringify(report(chain, address), null, 1);
  if (req.method === 'HEAD') return res.status(200).end();
  return res.status(200).send(body);
};
