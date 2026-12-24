// Clipboard access may be disabled or require a user gesture after fetching.
export async function copyContext(text, status) {
    try {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Markdown copied.';
    }
    catch {
        const field = document.createElement('textarea');
        field.readOnly = true;
        field.setAttribute('aria-label', 'Markdown for manual copying');
        field.value = text;
        status.replaceChildren('Select and copy the Markdown manually.', field);
        field.focus();
        field.select();
    }
}
const copy = document.querySelector('#copy-context');
if (copy) {
    const status = document.getElementById('context-status');
    copy.hidden = false;
    const load = async () => {
        copy.disabled = true;
        status.textContent = 'Loading Markdown…';
        try {
            const response = await fetch(document.querySelector('#view-markdown').href);
            if (!response.ok)
                throw Error();
            const text = await response.text();
            if (!text.startsWith('# '))
                throw Error();
            await copyContext(text, status);
        }
        catch {
            status.textContent = 'Could not load Markdown. Open View Markdown to retry.';
        }
        finally {
            copy.disabled = false;
        }
    };
    copy.addEventListener('click', () => {
        load().catch(console.error);
    });
}
