import kleur from 'kleur';

export function printHeader() {
  console.log(kleur.bold('\n🚀 mn-scaffold') + kleur.dim(' — Scaffold Midnight templates\n'));
}

export function printFooter(projectName) {
  console.log(kleur.cyan('\n✨ Successfully scaffolded project to ') + kleur.bold(projectName));
  console.log(kleur.dim('   Run the following commands to get started:'));
  console.log(kleur.bold(`   cd ${projectName}`));
  console.log(kleur.bold('   npm install\n'));
}
