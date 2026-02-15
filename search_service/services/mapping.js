const client7 = require('../config/configelastichsearch');

const mapping = {
    mappings: {
        properties: {
            user: {
                type: 'nested',
                properties: {
                    id: { type: 'keyword' },
                    name: { type: 'text' },
                    email: { type: 'keyword' },
                    roles: {
                        type: 'nested',
                        properties: {
                            role_id: { type: 'keyword' },
                            role_name: { type: 'text' },
                            permissions: {
                                type: 'nested',
                                properties: {
                                    permission_id: { type: 'keyword' },
                                    permission_name: { type: 'text' }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
};


const createIndex = async () => {
    try {
        await client7.indices.create({
            index: 'user',
            body: mapping
        });

        // await client7.indices.create({
        //     index: 'roles',
        //     body: mapping
        // });

        console.log(`Index created successfully`);
    } catch (err) {
        console.error(`Error creating index :`, err);
    }
}


module.exports = {createIndex };