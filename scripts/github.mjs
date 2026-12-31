export async function github(query, variables) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('Missing GitHub token');
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw new Error('GitHub API status ' + response.status);
  const { data, errors } = await response.json();
  if (errors?.length || !data) throw new Error(errors?.[0]?.message ?? 'Missing GraphQL data');
  return data;
}
