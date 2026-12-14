export * from './core.js';
export * from './localizations/index.js';
export * from './presets.js';

// Main function to get keyboard layouts
import {getKeyboardLocalizationById} from './localizations/index.js';
import type {KeyboardLayout} from './types.js';

export function getKeyboardLayout(id: string): KeyboardLayout | undefined {
  return getKeyboardLocalizationById(id);
}
