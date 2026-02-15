const { Client: Client7 } = require('es7');

const client7 = new Client7({ node: 'http://host.docker.internal:9200' });

module.exports = client7;