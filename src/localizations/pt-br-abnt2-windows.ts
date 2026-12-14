import {abnt2PhysicalLayout} from '../physicalLayouts/abnt2';
import type {KeyboardLayout, LogicalLayout} from '../types.js';
import data from './pt-br-abnt2-windows.json';

export const ptBrAbnt2Windows: KeyboardLayout = {
  id: 'pt-br-abnt2-windows',
  label: 'Portuguese (Brazil) - ABNT2 (Windows)',
  languageCode: 'pt-br',
  language: 'Portuguese (Brazil)',
  os: 'windows',
  physical: abnt2PhysicalLayout,
  logical: data.logical as LogicalLayout,
  compositions: data.compositions,
};
