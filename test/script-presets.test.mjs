import assert from 'node:assert/strict';
import test from 'node:test';
import {createRequire} from 'node:module';
import {loadKeyboardPreset} from '@madtyping/keyboard-localizations/presets';

function output(layout, code, modifiers = []) {
  return layout.logical[code].chars.find(mapping => !mapping.sequence && mapping.modifiers.some(path =>
    path.length === modifiers.length && modifiers.every(modifier => path.includes(modifier))))?.char;
}

test('Arabic 101 retains Latin secondary legends and the two-letter lam-alif output', async () => {
  const layout = await loadKeyboardPreset('ar-sa-ansi-windows');
  assert.equal(layout.physical.definition.find(key => key.code === 'KeyB').secondaryLabel, 'B');
  assert.equal(output(layout, 'KeyB'), 'لا');
  assert.equal(output(layout, 'KeyB', ['CapsLock']), 'لا');
  assert.equal(output(layout, 'KeyS', ['AltGraph']), '\u20c1');
  assert.equal(output(layout, 'Slash', ['ShiftLeft']), '؟');
});

test('Hindi INSCRIPT retains consonant clusters and the level-three digits', async () => {
  const layout = await loadKeyboardPreset('hi-in-ansi-windows');
  assert.equal(output(layout, 'Digit7', ['ShiftRight']), 'क्ष');
  assert.equal(output(layout, 'Digit1', ['AltRight']), '१');
  assert.equal(output(layout, 'Digit4', ['ControlLeft', 'ShiftRight']), '₹');
  assert.equal(output(layout, 'KeyK', ['CapsLock']), 'क');
});

test('loads the same regional map through the CommonJS presets entry point', async () => {
  const cjs = createRequire(import.meta.url)('@madtyping/keyboard-localizations/presets');
  assert.deepEqual(await cjs.loadKeyboardPreset('ar-sa-ansi-windows'), await loadKeyboardPreset('ar-sa-ansi-windows'));
});
