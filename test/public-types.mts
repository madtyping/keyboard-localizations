import {getKeyboardLayout, keyboardLocalizations} from '@madtyping/keyboard-localizations';
import {jisMacPhysicalLayout, type KeyboardLayout} from '@madtyping/keyboard-localizations/core';
import {loadKeyboardPreset} from '@madtyping/keyboard-localizations/presets';

const mac: KeyboardLayout | undefined = getKeyboardLayout('ja-jp-jis-mac');
const dutch: KeyboardLayout | undefined = await loadKeyboardPreset('nl-nl-ansi-windows');
const result: string | undefined = dutch?.compositions?.["'"]?.e;
const templates = keyboardLocalizations.filter(layout => layout.physical === jisMacPhysicalLayout);

export {mac, result, templates};
