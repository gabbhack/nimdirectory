export const validName = (name: unknown): name is string =>
  typeof name === 'string' && /^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,199}$/.test(name);

export function validId(id: unknown): id is string {
  if (typeof id !== 'string') return false;
  const [scope, owner, name, extra] = id.split('~');
  return owner === undefined
    ? validName(scope)
    : scope === 'nimony' && extra === undefined && validName(owner) && validName(name);
}
