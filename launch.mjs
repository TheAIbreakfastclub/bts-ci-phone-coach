const button = document.getElementById('launch');
const status = document.getElementById('launch-status');
let instructions = '';
async function prepare() {
  try {
    const response = await fetch('./practice-prompt.txt', {cache:'no-cache'});
    if (!response.ok) throw new Error('Instructions unavailable');
    instructions = (await response.text()).trim();
    if (!instructions.startsWith('BTS CI PHONE COACH') || instructions.length < 500) throw new Error('Invalid instructions');
    button.disabled = false;
    status.textContent = 'Ready. One click copies the instructions and opens ChatGPT.';
  } catch {
    status.textContent = 'Automatic launch unavailable. Use the manual launch below.';
  }
}
function legacyCopy(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.className = 'clipboard-helper';
  field.setAttribute('readonly', '');
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, field.value.length);
  try { return document.execCommand('copy'); }
  catch { return false; }
  finally { field.remove(); button.focus(); }
}
button.addEventListener('click', () => {
  if (!instructions) return;
  let copy;
  try {
    copy = navigator.clipboard?.writeText
      ? navigator.clipboard.writeText(instructions).then(() => true, () => false)
      : Promise.resolve(legacyCopy(instructions));
  } catch { copy = Promise.resolve(false); }
  // Open synchronously from the click so it is eligible for popup permission.
  window.open('https://chatgpt.com/', '_blank', 'noopener,noreferrer');
  copy.then(ok => {
    status.textContent = ok
      ? 'Copied! Paste and send in a new ChatGPT conversation. If no tab opened, use the manual link below.'
      : 'Copy was blocked. Return here and use the manual launch below.';
  });
});
prepare();
