import type { NodePlopAPI } from 'plop';

export default function (plop: NodePlopAPI) {
  plop.setGenerator('app', {
    description: 'Create a new application',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'App name (e.g. cli, workers):',
      },
    ],
    actions: [
      {
        type: 'add',
        path: '../../apps/{{name}}/package.json',
        templateFile: 'templates/app/package.json.hbs',
      },
    ],
  });

  plop.setGenerator('module', {
    description: 'Create a new NestJS feature module',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Module name (e.g. orders):',
      },
    ],
    actions: [
      {
        type: 'add',
        path: '../../apps/api/src/modules/{{dashCase name}}/{{dashCase name}}.module.ts',
        templateFile: 'templates/module/module.ts.hbs',
      },
    ],
  });
}
