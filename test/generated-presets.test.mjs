import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import test from 'node:test';
import * as catalog from '@madtyping/keyboard-localizations';
import * as core from '@madtyping/keyboard-localizations/core';
import * as lazy from '@madtyping/keyboard-localizations/presets';

const require = createRequire(import.meta.url);
const cjs = require('@madtyping/keyboard-localizations');
const cjsLazy = require('@madtyping/keyboard-localizations/presets');
const {getKeyboardLayout: get, keyboardLocalizations: all} = catalog;
const maps = ['src/localizations/', 'src/localizations/generated/'].flatMap(folder =>
  readdirSync(folder).filter(name => name.endsWith('.json')).map(name => ({
    id: name.slice(0, -5), path: folder + name,
  })));

function stroke(layout, code, ...modifiers) {
  return layout.logical[code]?.chars.find(mapping => !mapping.sequence && mapping.modifiers.some(path =>
    path.length === modifiers.length && modifiers.every(modifier => path.includes(modifier))));
}

function output(layout, code, ...modifiers) {
  return stroke(layout, code, ...modifiers)?.char;
}

function key(layout, code) {
  return layout.physical.definition.find(k => k.code === code);
}

test('all packaged declarations and public entry points work with NodeNext', () => {
  const declarations = readdirSync('dist', {recursive: true})
    .filter(name => name.endsWith('.d.ts')).map(name => 'dist/' + name);
  execFileSync(process.execPath, [
    'node_modules/typescript/bin/tsc', '--ignoreConfig', '--noEmit', '--strict',
    '--module', 'nodenext', '--target', 'es2022', 'test/public-types.mts', ...declarations,
  ], {stdio: 'inherit'});
});

test('every eager ID and lazy import works in ESM and CommonJS', async () => {
  assert.equal(maps.length, 51);
  assert.equal(all.length, 60);
  assert.equal(new Set(all.map(layout => layout.id)).size, all.length);
  assert.deepEqual(Object.keys(lazy), ['loadKeyboardPreset']);
  assert.equal(core.keyboardLocalizations, undefined);
  assert.deepEqual(require('@madtyping/keyboard-localizations/core').physicalLayouts, core.physicalLayouts);
  for (const layout of all) {
    for (const api of [catalog, cjs]) {
      assert.deepEqual(api.getKeyboardLayout(layout.id), layout);
      assert.deepEqual(api.getKeyboardLocalizationById(layout.id), layout);
    }
    for (const api of [lazy, cjsLazy, catalog, cjs]) {
      assert.deepEqual(await api.loadKeyboardPreset(layout.id), layout);
    }
  }
  for (const id of ['missing', 'constructor', '__proto__']) {
    assert.equal(get(id), undefined);
    assert.equal(await lazy.loadKeyboardPreset(id), undefined);
    assert.equal(await cjsLazy.loadKeyboardPreset(id), undefined);
  }
});

test('all presets use declared keys and have unambiguous direct modifier paths', () => {
  for (const {id, physical, logical} of all) {
    const codes = new Set(physical.definition.map(k => k.code));
    assert.equal(codes.size, physical.definition.length);
    for (const [code, {chars}] of Object.entries(logical)) {
      assert.ok(codes.has(code), id + ' ' + code);
      const direct = new Set();
      for (const entry of chars) {
        if (entry.sequence) continue;
        for (const path of entry.modifiers) {
          const combination = [...path].sort().join('+');
          assert.ok(!direct.has(combination), [id, code, combination].join(' '));
          direct.add(combination);
        }
      }
    }
  }
});

test('static maps round-trip as JSON with unique entries and physical modifier paths', () => {
  for (const {id, path} of maps) {
    const layout = get(id);
    const data = JSON.parse(readFileSync(path, 'utf8'));
    assert.deepEqual(data.logical, layout.logical);
    assert.deepEqual(data.compositions, layout.compositions);
    assert.ok(layout.label.includes(layout.os === 'mac' ? 'macOS' : 'Windows'));
    const codes = new Set(layout.physical.definition.map(k => k.code));
    assert.equal(output(layout, 'Space'), ' ');
    for (const code of Object.keys(layout.bindings ?? {})) assert.ok(codes.has(code));
    for (const [code, {chars}] of Object.entries(layout.logical)) {
      const where = id + ' ' + code;
      assert.equal(new Set(chars.map(c => c.char)).size, chars.length, where);
      if (stroke(layout, code)) assert.equal(chars[0], stroke(layout, code), where);
      for (const entry of chars) {
        assert.ok(entry.char.length && entry.modifiers.length, where);
        for (const path of entry.modifiers) {
          assert.equal(new Set(path).size, path.length, where);
          assert.ok(path.every(m => codes.has(m) || m === 'AltGraph'), where);
        }
      }
    }
  }
});

test('all static JSON sequences agree with pair tables and final key modifiers', () => {
  const count = {windows: 0, mac: 0};
  for (const {id} of maps) {
    const layout = get(id);
    const inputs = new Set();
    for (const [code, {chars}] of Object.entries(layout.logical)) {
      for (const entry of chars) {
        if (entry.isDead) assert.ok(layout.compositions[entry.char][' '], id);
        if (!entry.sequence) {
          inputs.add(entry.char);
          continue;
        }
        const path = entry.sequence.split('+');
        assert.equal(path.pop(), code);
        const first = path.pop();
        const prefix = output(layout, first, ...path);
        for (const modifiers of entry.modifiers) {
          const suffix = output(layout, code, ...modifiers);
          assert.equal(layout.compositions[prefix][suffix], entry.char, id + ' ' + entry.sequence);
        }
      }
    }
    for (const [mark, pairs] of Object.entries(layout.compositions ?? {})) {
      assert.ok(inputs.has(mark), id);
      for (const [suffix, result] of Object.entries(pairs)) {
        assert.ok(inputs.has(suffix) && result.length > 0, id);
        count[layout.os]++;
      }
    }
  }
  assert.deepEqual(count, {windows: 701, mac: 939});
});

test('Windows ISO dead keys and direct letters use distinct physical positions', () => {
  const fr = get('azerty-fr-iso-windows');
  const es = get('es-es-iso-windows');
  const cs = get('cs-cz-iso-windows');
  const de = get('de-de-iso-windows');
  const altGr = ['ControlLeft', 'AltRight'];
  for (const [layout, code, symbol] of [
    [fr, 'Digit2', '~'], [fr, 'Digit7', '`'], [es, 'Digit4', '~'],
    [cs, 'Digit4', '˘'], [cs, 'Digit5', '°'],
  ]) {
    const entry = stroke(layout, code, ...altGr);
    assert.equal(entry.char, symbol);
    assert.equal(entry.isDead, true);
  }
  assert.equal(output(fr, 'Digit3', ...altGr), '#');
  assert.equal(output(fr, 'Digit8', ...altGr), '\\');
  assert.equal(output(fr, 'BracketLeft', 'ShiftLeft'), '\u0308');
  assert.equal(output(es, 'Digit5', ...altGr), '€');
  assert.equal(output(es, 'Backslash'), 'ç');
  assert.equal(output(es, 'Backslash', 'ShiftLeft'), 'Ç');
  assert.equal(output(de, 'BracketLeft'), 'ü');
  assert.equal(output(de, 'Quote'), 'ä');
  assert.equal(output(de, 'Semicolon'), 'ö');
});

test('base key metadata covers the templates and supports aliases', () => {
  assert.equal(core.baseKeyByCode.size, core.baseKeyCodes.length);
  for (const layout of core.physicalLayouts) {
    for (const {code} of layout.definition) assert.ok(core.baseKeyByCode.has(code), code);
  }
  assert.equal(core.searchKeyCodes('abnt c1')[0].code, 'IntlRo');
  assert.equal(core.searchKeyCodes('virgula')[0].code, 'Comma');
  assert.equal(core.searchKeyCodes('Eisu')[0].code, 'Lang2');
});

test('Brazilian ABNT2 includes the extra keys and spacing accent paths', () => {
  const br = get('pt-br-abnt2-windows');
  assert.equal(br.physical.definition.length, 107);
  assert.equal(output(br, 'IntlRo'), '/');
  assert.equal(output(br, 'IntlRo', 'AltGraph'), '°');
  assert.equal(output(br, 'NumpadComma'), '.');
  assert.equal(output(br, 'NumpadDecimal'), ',');
  assert.equal(output(br, 'Semicolon', 'CapsLock', 'ShiftRight'), 'ç');
  assert.equal(br.compositions['~'].a, 'ã');
  assert.equal(br.compositions['~'][' '], '~');
  assert.equal(br.logical.Space.chars.find(c => c.char === '~').sequence, 'Quote+Space');
});

// Locale, Windows/Mac geometry, position, Windows and Mac base symbols.
const samples = [
  ['ru-ru', 'ansi', 'iso', 'Backquote', 'ё', ']'],
  ['it-it', 'iso', 'iso', 'KeyW', 'w', 'w'],
  ['pl-pl', 'ansi', 'iso', 'KeyZ', 'z', 'z'],
  ['tr-tr', 'iso', 'iso', 'KeyI', 'ı', 'i'],
  ['fa-ir', 'ansi', 'ansi', 'Backquote', '÷', 'پ'],
  ['bn-bd', 'ansi', 'ansi', 'Digit1', '1', '১'],
  ['ur-pk', 'ansi', 'ansi', 'KeyQ', 'ط', 'ق'],
  ['th-th', 'ansi', 'ansi', 'Digit3', '-', '_'],
  ['te-in', 'ansi', 'ansi', 'Digit1', '1', '౧'],
  ['nl-nl', 'ansi', 'iso', 'Quote', "'", "'"],
  ['uk-ua', 'iso', 'iso', 'Backslash', '\\', 'ґ'],
  ['ro-ro', 'iso', 'iso', 'Quote', 'ț', 'ț'],
  ['el-gr', 'iso', 'iso', 'KeyW', 'ς', 'ς'],
  ['hu-hu', 'iso', 'iso', 'IntlBackslash', 'í', '0'],
  ['sv-se', 'iso', 'iso', 'BracketLeft', 'å', 'å'],
  ['bg-bg', 'iso', 'iso', 'Backslash', '„', '('],
  ['sk-sk', 'iso', 'iso', 'Digit2', 'ľ', 'ľ'],
  ['da-dk', 'iso', 'iso', 'Quote', 'ø', 'ø'],
  ['nb-no', 'iso', 'iso', 'Quote', 'æ', 'æ'],
  ['pt-pt', 'iso', 'iso', 'BracketLeft', '+', 'º'],
];

test('the 20 regional pairs use the intended locale, geometry and native positions', () => {
  for (const [locale, win, mac, code, w, m] of samples) {
    for (const [os, shape, expected] of [['windows', win, w], ['mac', mac, m]]) {
      const layout = get([locale, shape, os].join('-'));
      assert.equal(layout.os, os);
      assert.equal(layout.languageCode, locale);
      assert.equal(layout.physical.id, shape + (os === 'mac' ? '-mac' : ''));
      assert.equal(layout.physical, core.physicalLayouts.find(p => p.id === layout.physical.id));
      assert.equal(output(layout, code), expected, layout.id);
    }
  }
  assert.equal(get('pt-br-abnt2-windows').physical.id, 'abnt2');
  const italian = get('it-it-iso-mac');
  assert.match(italian.label, /Italian - Pro/);
  assert.equal(key(italian, 'IntlBackslash').row, 0);
  assert.equal(output(italian, 'IntlBackslash'), '\\');
  assert.equal(key(italian, 'Backquote').row, 3);
  assert.equal(output(italian, 'Backquote'), '<');
  assert.equal(output(italian, 'Backslash'), 'ù');
  assert.equal(output(get('ru-ru-iso-mac'), 'Backslash'), 'ё');
});

test('Windows Caps corrections and independent AltGr case rules', () => {
  const us = get('nl-nl-ansi-windows');
  const bg = get('bg-bg-iso-windows');
  assert.equal(output(us, 'Comma', 'CapsLock'), ',');
  assert.equal(output(us, 'Comma', 'CapsLock', 'ShiftRight'), '<');
  assert.equal(output(us, 'Comma', 'AltGraph', 'CapsLock'), 'Ç');
  assert.equal(output(bg, 'KeyQ', 'CapsLock'), ',');
  assert.equal(output(bg, 'KeyQ', 'ShiftLeft'), 'ы');
  assert.equal(output(bg, 'KeyQ', 'ShiftLeft', 'CapsLock'), 'Ы');
  assert.equal(output(get('tr-tr-iso-windows'), 'KeyI', 'AltRight', 'CapsLock'), 'İ');
  assert.equal(output(get('ro-ro-iso-windows'), 'KeyD', 'AltRight', 'CapsLock'), 'Đ');
  assert.equal(output(get('th-th-ansi-windows'), 'KeyA', 'CapsLock'), 'ฤ');
  assert.equal(output(get('th-th-ansi-windows'), 'KeyA', 'CapsLock', 'ShiftRight'), 'ฟ');
  const polish = get('pl-pl-ansi-windows');
  for (const path of [['AltRight'], ['AltGraph'], ['ControlRight', 'AltLeft'], ['ControlLeft', 'AltRight']]) {
    assert.equal(output(polish, 'KeyZ', ...path), 'ż');
    assert.equal(output(polish, 'KeyZ', ...path, 'CapsLock'), 'Ż');
    assert.equal(output(polish, 'KeyZ', ...path, 'ShiftRight', 'CapsLock'), 'ż');
  }
});

test('direct, dead, spacing and alternate sequences can coexist', () => {
  const us = get('nl-nl-ansi-windows');
  assert.equal(stroke(us, 'Quote').isDead, true);
  assert.equal(us.compositions["'"][' '], "'");
  assert.equal(us.compositions["'"].e, output(us, 'KeyE', 'AltRight'));
  assert.equal(us.compositions["'"].e, 'é');
  assert.equal(us.compositions["'"].x, undefined);
  assert.equal(us.logical.KeyE.chars.find(c => c.char === 'ê').sequence, 'ShiftLeft+Digit6+KeyE');
  const pl = get('pl-pl-ansi-windows');
  assert.equal(pl.compositions['~'].a, output(pl, 'KeyA', 'AltGraph'));
  const pt = get('pt-pt-iso-mac');
  assert.equal(pt.compositions['ˆ'].o, 'ô');
  assert.equal(pt.compositions['^'].o, 'ô');
  const mac = get('it-it-iso-mac');
  const acute = stroke(mac, 'Digit8', 'AltRight');
  assert.equal(acute.isDead, true);
  assert.equal(mac.compositions[acute.char].e, 'é');
  assert.equal(output(mac, 'Digit8', 'AltLeft', 'CapsLock'), '´');
  assert.equal(stroke(mac, 'Digit8', 'AltLeft', 'CapsLock').isDead, undefined);
  assert.equal(get('el-gr-iso-windows').compositions['΄'].α, 'ά');
});

test('side-specific Mac layers and whole script outputs survive conversion', () => {
  assert.equal(output(get('pl-pl-iso-mac'), 'KeyL', 'AltRight'), 'ł');
  assert.equal(output(get('pl-pl-iso-mac'), 'KeyL', 'AltLeft', 'ShiftRight'), 'Ł');
  assert.equal(output(get('th-th-ansi-mac'), 'KeyQ', 'ShiftLeft'), '๐');
  assert.equal(output(get('th-th-ansi-mac'), 'KeyQ', 'ShiftRight'), 'Q');
  assert.equal(output(get('sk-sk-iso-mac'), 'KeyA', 'AltLeft', 'CapsLock'), 'Ą');
  assert.equal(output(get('sk-sk-iso-mac'), 'KeyA', 'AltRight', 'CapsLock'), 'ą');
  assert.equal(output(get('fa-ir-ansi-windows'), 'KeyR', 'ShiftLeft'), 'ريال');
  assert.equal(output(get('ur-pk-ansi-windows'), 'KeyH', 'ControlLeft', 'ShiftRight'), 'أ');
  assert.equal(output(get('bn-bd-ansi-windows'), 'Digit1', 'ShiftRight'), 'অ্যা');
  assert.equal(output(get('bn-bd-ansi-windows'), 'Digit1', 'AltRight'), '১');
  assert.equal(output(get('te-in-ansi-windows'), 'Digit7', 'ShiftLeft'), 'క్ష');
  assert.equal(output(get('te-in-ansi-windows'), 'Digit4', 'ControlRight', 'ShiftLeft'), '₹');
  const bn = get('bn-bd-ansi-mac');
  assert.equal(stroke(bn, 'KeyD').isDead, undefined);
  assert.equal(bn.compositions['্']['়'], '্\u200d');
  assert.equal(get('te-in-ansi-mac').compositions['్']['్'], '్\u200c');
});

test('Pinyin and Standard Zhuyin expose input codes on both ANSI boards', () => {
  for (const os of ['windows', 'mac']) {
    const pinyin = get('zh-cn-pinyin-ansi-' + os);
    const zhuyin = get('zh-tw-zhuyin-ansi-' + os);
    assert.equal(pinyin.languageCode, 'zh-cn');
    assert.equal(zhuyin.languageCode, 'zh-tw');
    assert.match(pinyin.label, /Simplified.*Pinyin/);
    assert.match(zhuyin.label, /Traditional.*Taiwan.*Zhuyin.*Bopomofo/);
    assert.equal(output(pinyin, 'KeyV'), 'v');
    assert.equal(output(pinyin, 'Quote'), "'");
    if (os === 'mac') assert.equal(key(pinyin, 'CapsLock').label, '中/英');
    assert.equal(key(zhuyin, 'KeyQ').secondaryLabel, 'Q');
    assert.equal(key(zhuyin, 'Digit6').secondaryLabel, '6');
    const printed = zhuyin.physical.definition.filter(k => k.secondaryLabel);
    assert.equal(printed.map(k => k.secondaryLabel).join(''), '1234567890-QWERTYUIOPASDFGHJKL;ZXCVBNM,./');
    assert.equal(printed.map(k => output(zhuyin, k.code)).join(''),
      'ㄅㄉˇˋㄓˊ˙ㄚㄞㄢㄦㄆㄊㄍㄐㄔㄗㄧㄛㄟㄣㄇㄋㄎㄑㄕㄘㄨㄜㄠㄤㄈㄌㄏㄒㄖㄙㄩㄝㄡㄥ');
    // Apple's input example for 繁體中文.
    const codes = ['KeyZ', 'Digit0', 'Digit6', 'KeyW', 'KeyU', 'Digit3', 'Digit5', 'KeyJ',
      'Slash', 'Space', 'KeyJ', 'KeyP', 'Digit6'];
    assert.equal(codes.map(code => output(zhuyin, code)).join(''), 'ㄈㄢˊㄊㄧˇㄓㄨㄥ ㄨㄣˊ');
    const symbols = Object.keys(zhuyin.logical).map(code => output(zhuyin, code));
    assert.equal(new Set(symbols.filter(s => /^[ㄅ-ㄩ]$/u.test(s))).size, 37);
    assert.equal(output(zhuyin, 'Digit4'), 'ˋ');
    assert.equal(output(zhuyin, 'Digit7'), '˙');
    assert.equal(output(zhuyin, 'Minus'), 'ㄦ');
    for (const layout of [pinyin, zhuyin]) assert.doesNotMatch(JSON.stringify(layout.logical), /\p{Script=Han}/u);
  }
});

test('JIS Latin and Kana presets preserve platform-specific keys and direct legends', () => {
  const win = get('ja-jp-jis-windows');
  assert.equal(win.physical.definition.length, 109);
  assert.equal(output(win, 'KeyA'), 'a');
  assert.equal(output(win, 'IntlYen'), '\\');
  const mac = get('ja-jp-jis-mac');
  assert.equal(mac.physical, core.jisMacPhysicalLayout);
  assert.equal(output(mac, 'KeyA'), 'a');
  assert.equal(output(mac, 'Digit2', 'ShiftLeft'), '"');
  assert.equal(output(mac, 'Digit0', 'ShiftRight'), '0');
  assert.equal(output(mac, 'IntlYen', 'ShiftLeft'), '|');
  assert.equal(output(mac, 'IntlYen'), '¥');
  assert.equal(output(mac, 'IntlYen', 'AltRight'), '\\');
  assert.equal(output(mac, 'IntlRo'), '_');
  for (const layout of [mac, get('ja-jp-kana-jis-mac')]) {
    assert.equal(key(layout, 'Lang2').label, '英数');
    assert.equal(key(layout, 'Lang1').label, 'かな');
    assert.equal(layout.bindings.Lang1.base.kind, 'action');
    assert.equal(key(layout, 'ControlLeft').row, 2);
    assert.equal(key(layout, 'CapsLock').row, 4);
    const bottom = layout.physical.definition.filter(k => k.row === 4);
    assert.deepEqual(bottom.slice(3, 6).map(k => k.code), ['Lang2', 'Space', 'Lang1']);
    assert.equal(bottom.reduce((width, k) => width + (k.widthFactor ?? 1), 0), 15);
    for (const code of ['Backquote', 'NonConvert', 'Convert', 'KanaMode']) assert.equal(key(layout, code), undefined);
  }
  for (const os of ['windows', 'mac']) {
    const kana = get('ja-jp-kana-jis-' + os);
    for (const {code, secondaryLabel} of win.physical.definition) {
      if (secondaryLabel?.length === 1) assert.equal(output(kana, code), secondaryLabel, code);
    }
    assert.equal(output(kana, 'Digit0', 'ShiftRight'), 'を');
    assert.equal(output(kana, 'KeyE', 'ShiftLeft'), 'ぃ');
    assert.equal(output(kana, 'KeyZ', 'ShiftRight'), 'っ');
    assert.equal(output(kana, 'Period', 'ShiftRight'), '。');
    assert.doesNotMatch(JSON.stringify(kana.logical), /\p{Script=Han}/u);
  }
  const kanaWin = get('ja-jp-kana-jis-windows');
  assert.deepEqual(kanaWin.bindings.Backquote, win.bindings.Backquote);
  assert.equal(kanaWin.bindings.Convert.base.code, 'Convert');
});
