const api = '/api';
const v1 = 'v1';
const version = 'v1';
const tasksRoot = 'tasks';
const authRoot = 'auth';

export const routesV1 = {
  version: v1,
  root: `${api}/${version}`,
  tasks: {
    root: `${api}/${version}/${tasksRoot}`,
    get: '/:id',
    delete: '/:id',
    update: '/:id',
  },
  auth: {
    root: `${api}/${version}/${authRoot}`,
    login: '/login',
  },
};
