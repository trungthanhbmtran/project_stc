const client7 = require('../config/configelastichsearch');


function buildQuery(filters) {
  if (!filters || Object.keys(filters).length === 0) {
    return { match_all: {} };
  }

  const must = Object.keys(filters).map(key => ({
    match: { [key]: filters[key] }
  }));

  return { bool: { must } };
}

// Implement the search service
async function search(call, callback) {
  const { query, index, sortFields = [], filters} = call.request;
  try {
    const page = call.request.page || 1; // Default page to 1 if not provided
    const size = call.request.size || 2; // Default size to 2 if not provided

    console.log("filters",call.request)

    // const filtersArray = [
    //   // { field: 'isActive', values: ['false',''] },
    //   { values: ['false'], field: 'isActive' },
    //   { values: ['thanh5593@gmail.com'], field: 'username' }
    // ] 

    const filtersArray = Array.isArray(filters) ? filters : [];


    const must = query ? [
      {
        multi_match: {
          query: query,
          // fields: ['username', 'name', 'password'] // Change these to your fields
          fields: ["*"] // Change these to your fields
        }
      }
    ] : [];

    const filterQueries = filtersArray.map(filter => ({
      terms: { [filter.field]: filter.values }
    }));


    const sort = sortFields.map(sortField => ({
      [sortField.field]: {
        order: sortField.order
      }
    }));

    const { body } = await client7.search({
      index,
      body: {
        query: {
          bool: {
            must,
            filter: filterQueries
          }
        },
        sort: sort,
        from: (page - 1) * size,
        size: size
      }
    })


    const totalItems = body.hits.total.value;
    const totalPages = Math.ceil(totalItems / size);
    const itemsFrom = (page - 1) * size + 1;
    const itemsEnd = Math.min(page * size, totalItems);


    console.log('respone body',body)

    const result = {
      ...body,
      page,
      size,
      totalPages,
      itemsFrom,
      itemsEnd,
      totalItems: body.hits.total.value,
      hits: body.hits.hits.map(hit => ({
        id: hit._id,
        source: hit._source,
        type: hit._type,
        index: hit._index,
        score: hit._score
      }))
    };

    // console.log("result", result)
    callback(null, result);
  } catch (error) {
    console.error('Error creating employee:', error);
    callback(error);
  }
}



async function getAllDocuments(call, callback) {
  let allDocuments = [];
  const index = call.request.index;
  const page = call.request.page || 1;
  const pageSize = call.request.pageSize || 1000;
  let from = (page - 1) * pageSize;
  const filters = call.request.filters;

  try {
    const response = await client7.search({
      index: index,
      body: {
        query: buildQuery(filters),
        from: from,
        size: pageSize
      }
    });

    const totalHits = response.body.hits.total.value;
    const hits = response.body.hits.hits;
    // console.log("hits",hits[0]._source)
    // allDocuments = hits.map(hit => ({
    //   id: hit._id,
    //   source: hit._source
    // }));

    const totalPages = Math.ceil(totalHits / pageSize);
    const itemsFrom = from + 1;
    const itemsTo = from + hits.length;

    // console.log('allDocuments',allDocuments[0])
    const result = {
      currentPage: page,
      totalPages: totalPages,
      totalItems: totalHits,
      itemsFrom: itemsFrom,
      itemsTo: itemsTo,
      pageSize: pageSize,
      data: hits
    };
    console.log("result", result)

    callback(null, result);
  } catch (error) {
    console.error('Error searching documents:', error);
    callback(error, null);
  }
}

// async function handleMessage(content) {
//   const parsedContent = JSON.parse(content); // Parse the content to JSON

//   // console.log(`Processing message: ${content}`);
//   // console.log(`Processing message index: ${content.index}`);

//   try {
//     const result = await client7.index({
//       index: parsedContent.index,
//       id: parsedContent.message.id,
//       body: parsedContent.message
//     });
//     callback(null, result);
//     // console.log('Document inserted successfully:', content);
//   } catch (error) {
//     console.error('Error inserting document:', error);
//     callback(error, null);
//   }

//   // Add your message processing logic here
// }

// async function createDocument(index,doucment) {
//   try {

//     const response = await client7.index({
//       index: index,
//       id: doucment.id,
//       body: document
//     });
//     return response;

//   } catch (error) {
//     console.error('Error searching documents:', error);
//     return error
//   }

// }

module.exports = {
  search,
  getAllDocuments,
  // handleMessage
  // createDocument
};
