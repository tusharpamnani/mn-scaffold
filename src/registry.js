import kleur from 'kleur';

export async function fetchTemplates() {
  const REGISTRY_URL = 'https://midnight-club-zeta.vercel.app/templates.json';

  try {
    const response = await fetch(REGISTRY_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch registry: ${response.statusText}`);
    }
    return await response.json();
  } catch (err) {
    console.error(kleur.red('✖ Could not fetch template registry from Midnight Club. ') + err.message);
    process.exit(1);
  }
}
