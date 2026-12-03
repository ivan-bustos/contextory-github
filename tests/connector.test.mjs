import assert from 'node:assert/strict';
import test from 'node:test';
import { connectorApiVersion, createSource, providerId } from '../dist/index.js';
import { extractAcceptanceCriteria } from '../dist/source.js';

test('GitHub connector exports API 1 and preserves bilingual Markdown checklists', async () => {
  assert.equal(connectorApiVersion, 1);
  assert.equal(providerId, 'github');
  assert.equal(extractAcceptanceCriteria('## Criterios de aceptación\n- [ ] Café\n## Notes\nNot criteria'), '- [ ] Café');
  await assert.rejects(createSource({
    config: { instance: 'fixture', repository: 'example/stories', credentialReference: 'env:ISOLATED' },
    environment: { CONTEXTORY_GITHUB_TOKEN: 'unused' },
    fetch: async () => assert.fail('Network call without scoped credentials'),
  }), /GitHub credentials are missing/);
});
