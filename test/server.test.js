import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const client = new Client({ name: 'test', version: '1' });
before(async () => {
  await client.connect(new StdioClientTransport({
    command: process.execPath,
    args: ['--import', './fixtures/api.js', 'build/index.js'],
  }));
  const { tools } = await client.listTools();
  assert.ok(tools.some(tool => tool.name === 'jaspar_data'));
});
after(() => client.close());

async function call(method, args) {
  const result = await client.callTool({ name: 'jaspar_data', arguments: { method, ...args } });
  const text = result.content[0].text;
  if (result.isError) throw new Error(text);
  return JSON.parse(text);
}

test('reports page boundaries for both list endpoints', async () => {
  const args = { page: 2, limit: 1 };
  const species = await call('list_species', args);
  assert.equal(species.page, 2);
  assert.equal(species.has_more, true);
  const result = await call('search_matrices', { ...args, species: '9606' });
  assert.equal(result.has_more, false);
  assert.equal(result.results[0].name, 'example');
});

test('rejects invalid pages and limits', async () => {
  await assert.rejects(call('list_species', { page: 0 }), /page/);
  await assert.rejects(call('search_matrices', { limit: 0 }), /limit/);
});

test('rejects an incomplete first page', async () => {
  await assert.rejects(call('search_matrices', { tf_name: 'incomplete' }), /Incomplete JASPAR/i);
});
