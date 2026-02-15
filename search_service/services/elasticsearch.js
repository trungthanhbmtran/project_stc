function buildQuery(filters, query, sortFields) {
    const must = [
      {
        multi_match: {
          query: query,
          fields: ['user', 'lastname'],
          type: 'best_fields'
        }
      }
    ];
  
    Object.keys(filters).forEach((field) => {
      must.push({
        match: {
          [field]: filters[field]
        }
      });
    });
  
    const sort = sortFields.map(sortField => ({
      [sortField.field]: {
        order: sortField.order
      }
    }));
  
    return { query: { bool: { must } }, sort };
  }
  
  module.exports = {
    buildQuery,
  };
  