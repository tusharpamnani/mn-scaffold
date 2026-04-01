import prompts from 'prompts';
import kleur from 'kleur';
import { fetchTemplates } from './registry.js';
import { scaffoldTemplate } from './scaffold.js';
import { printHeader, printFooter } from './utils.js';

export async function run() {
  printHeader();

  const templates = await fetchTemplates();

  // Helper to exit gracefully
  const onCancel = () => {
    console.log(kleur.dim('\nOperation cancelled. Bye! 👋'));
    process.exit(0);
  };

  // 1. Select category
  const categories = [...new Set(templates.map((t) => t.category))];
  const { category } = await prompts({
    type: 'select',
    name: 'category',
    message: 'Select a template category:',
    choices: categories.map((cat) => ({ title: cat, value: cat })),
  }, { onCancel });

  // 2. Filter templates
  let filteredTemplates = templates.filter((t) => t.category === category);

  if (filteredTemplates.length === 0) {
    console.log(kleur.red('\nNo templates found for this criteria. ✖'));
    process.exit(0);
  }

  // 3. Select template
  const { template } = await prompts({
    type: 'select',
    name: 'template',
    message: 'Choose a template:',
    choices: filteredTemplates.map((t) => ({
      title: t.title,
      description: t.description,
      value: t,
    })),
  }, { onCancel });

  // 4. Input project name
  const { projectName } = await prompts({
    type: 'text',
    name: 'projectName',
    message: 'What is your project name?',
    initial: template.id,
    validate: (value) => (value.length > 0 ? true : 'Project name is required'),
  }, { onCancel });

  // 6. Scaffold
  await scaffoldTemplate(template, projectName);

  // 7. Finish
  printFooter(projectName);
  process.exit(0);
}
