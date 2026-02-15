const { Client } = require('@elastic/elasticsearch');

const client = new Client({ node: 'http://localhost:9200' });

async function indexDocument(index, document) {
  await client.index({
    index,
    body: document,
  });
}

module.exports = {
  client,
  indexDocument,
};
