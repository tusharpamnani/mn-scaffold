import degit from 'degit';
import kleur from 'kleur';

export async function scaffoldTemplate(template, targetDir) {
  const src = `${template.repo}/${template.subdir}#${template.branch}`;

  const emitter = degit(src, {
    cache: false,
    force: true,
  });

  try {
    console.log(kleur.dim(`\n📥 Fetching template from ${src}...`));
    await emitter.clone(targetDir);
  } catch (err) {
    console.error(kleur.red('✖ Error during scaffolding: ') + err.message);
    process.exit(1);
  }
}
