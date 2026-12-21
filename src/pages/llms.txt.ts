import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { PERSON_JOB_TITLE, SITE_HANDLE, SITE_TITLE, SOCIAL_LINKS } from '../consts';

export async function GET(context: APIContext) {
  const siteUrl = (context.site?.toString() ?? 'https://manuelzzz.dev.br').replace(/\/$/, '');

  const projects = (await getCollection('projects')).sort((a, b) => {
    const aActive = a.data.status === 'ativo';
    const bActive = b.data.status === 'ativo';
    if (aActive !== bActive) return aActive ? -1 : 1;
    return a.data.order - b.data.order;
  });

  const changelogEntries = (await getCollection('changelog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const nowEntries = await getCollection('now');
  const now = nowEntries[0];

  const externalLinks = SOCIAL_LINKS.filter((link) => !link.href.startsWith('/'));

  const lines: string[] = [
    `# ${SITE_TITLE} (${SITE_HANDLE})`,
    '',
    `> ${PERSON_JOB_TITLE} com visão de produto. Baseado em Natal/RN, Brasil; inglês fluente e aberto a trabalho remoto.`,
    '',
    '## Links',
    '',
    `- Site: ${siteUrl}`,
    ...externalLinks.map((link) => `- ${link.label}: ${link.href}`),
    `- Projetos: ${siteUrl}/projects/`,
    `- Changelog: ${siteUrl}/changelog/`,
    `- RSS do Changelog: ${siteUrl}/changelog/rss.xml`,
    `- Now: ${siteUrl}/now/`,
    '',
    '## Projetos',
    '',
  ];

  for (const project of projects) {
    const { title, status, description, stack, repoUrl, docsUrl, liveUrl } = project.data;
    lines.push(`### ${title} (${status})`);
    lines.push('');
    lines.push(description);
    lines.push('');
    lines.push(`- Stack: ${stack.join(', ')}`);
    if (repoUrl) lines.push(`- Repo: ${repoUrl}`);
    if (docsUrl) lines.push(`- Docs: ${docsUrl}`);
    if (liveUrl) lines.push(`- Live: ${liveUrl}`);
    lines.push('');
  }

  lines.push('## Changelog');
  lines.push('');

  for (const entry of changelogEntries) {
    const dateStr = entry.data.date.toISOString().slice(0, 10);
    const url = `${siteUrl}/changelog/${entry.id}/`;
    lines.push(`- [${dateStr}] [${entry.data.title}](${url}): ${entry.data.summary}`);
  }

  if (now) {
    const updatedAt = now.data.updatedAt.toISOString().slice(0, 10);
    lines.push('');
    lines.push(`## Now (atualizado em ${updatedAt})`);
    lines.push('');
    lines.push(`Página completa: ${siteUrl}/now/`);
    lines.push('');
    lines.push('### Fazendo agora');
    for (const item of now.data.currently) {
      lines.push(`- ${item}`);
    }
    lines.push('');
    lines.push('### Aprendendo');
    for (const item of now.data.learning) {
      lines.push(`- ${item}`);
    }
    lines.push('');
    lines.push('### Explorando');
    for (const item of now.data.exploring) {
      lines.push(`- ${item}`);
    }
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
