import { createContext } from 'react';

export const details = {
  d1: { name: 'Pine', icons: 'solid', citation: 'venue' },
  d2: { name: 'Index', icons: 'line', citation: 'column' },
  d3: { name: 'Book', icons: 'solid', citation: 'byline' },
  d4: { name: 'Ink', icons: 'line', citation: 'inline' },
};

export const DetailContext = createContext(details.d1);
