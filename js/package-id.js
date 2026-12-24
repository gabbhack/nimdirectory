export const validName = (name) => typeof name === 'string' && /^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,199}$/.test(name);
export function validId(id) {
    if (typeof id !== 'string')
        return false;
    const [scope, owner, name, extra] = id.split('~');
    return owner === undefined
        ? validName(scope)
        : scope === 'nimony' && extra === undefined && validName(owner) && validName(name);
}
export const identifier = (name = '') => name.toLowerCase().replaceAll('_', '');
// Symbols and examples repeat the same package. Only distinct IDs make the fallback ambiguous.
export function resolvePackageId(value, rows) {
    const key = identifier(value);
    let match;
    for (const row of rows) {
        const { id, label = id, aliases } = 'package' in row ? { id: row.package } : row;
        if (id === value || label === value || aliases?.includes(value))
            return id;
        if (identifier(label) === key || aliases?.some((name) => identifier(name) === key)) {
            if (match === undefined)
                match = id;
            else if (match !== id)
                match = null;
        }
    }
    return match ?? undefined;
}
