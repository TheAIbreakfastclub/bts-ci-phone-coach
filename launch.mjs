import {desktopEligible} from './device.mjs';

function eligible() {
  return desktopEligible({
    userAgent: navigator.userAgent,
    mobile: navigator.userAgentData?.mobile,
    maxTouchPoints: navigator.maxTouchPoints,
    finePointer: window.matchMedia('(pointer: fine) and (hover: hover)').matches
  });
}
function showLocal() {
  document.querySelectorAll('[data-desktop]').forEach(node => { node.hidden = true; });
  document.querySelectorAll('[data-local]').forEach(node => { node.hidden = false; });
}
const button = document.getElementById('launch');
const status = document.getElementById('launch-status');
let instructions = '';
async function prepare() {
  if (!eligible()) return showLocal();
  document.querySelectorAll('[data-desktop]').forEach(node => { node.hidden = false; });
  document.querySelectorAll('[data-local]').forEach(node => { node.hidden = true; });
  try {
    const response = await fetch('./practice-prompt.txt', {cache:'no-cache'});
    if (!response.ok) throw new Error('Instructions unavailable');
    instructions = (await response.text()).trim();
    if (!instructions.startsWith('BTS CI PHONE COACH') || instructions.length < 500) throw new Error('Invalid instructions');
    button.disabled = false;
    status.textContent = 'Ready. One click opens ChatGPT with prefilled instructions when supported.';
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
  if (!eligible()) { instructions = ''; showLocal(); return; }
  if (!instructions) return;
  let copy;
  try {
    copy = navigator.clipboard?.writeText
      ? navigator.clipboard.writeText(instructions).then(() => true, () => false)
      : Promise.resolve(legacyCopy(instructions));
  } catch { copy = Promise.resolve(false); }
  // Open synchronously from the click so it is eligible for popup permission.
  const destination = new URL('https://chatgpt.com/');
  destination.searchParams.set('q', instructions);
  window.open(destination.href, '_blank', 'noopener,noreferrer');
  copy.then(ok => {
    status.textContent = ok
      ? 'If the instructions appear in ChatGPT, just send them. If not, paste the copied instructions. If no tab opened, use the manual link below.'
      : 'If ChatGPT prefilled the instructions, just send them. If not, use the manual launch below.';
  });
});
prepare();
