import axios from 'axios';

axios.defaults.adapter = async config => {
  if (config.params?.name === 'incomplete') return { config, data: { count: 15, results: [] } };
  const { url, params } = config;
  if (params.page !== 2 || params.page_size !== 1) throw new Error('Incorrect page');
  if (url === '/matrix/' && params.tax_id !== '9606') throw new Error('Missing taxonomy filter');
  if (url === '/matrix/') return { data: { count: 2, next: null, results: [{ name: 'example' }] } };
  return { data: { count: 3, next: 'page3', results: [{ species: 'example' }] } };
};
