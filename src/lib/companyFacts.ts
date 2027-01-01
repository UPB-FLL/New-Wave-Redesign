// What a page says about New Wave IT itself, once, as labelled facts. Each is
// a row of docs/geo/fact-sheet.md and was a sentence of the paragraph every
// service and city page carried ("New Wave IT is a managed service provider
// founded in 2022, with a team of …"). Pure data.

import type { Fact } from './brief.js';

export const OFFICE_ADDRESS = '710 NW 5th Ave, Suite 1072, Fort Lauderdale, FL 33311';
export const COUNTIES_SERVED = 'Broward, Miami-Dade and Palm Beach counties';

export const COMPANY_FACTS: readonly Fact[] = [
  { label: 'Founded', value: '2022' },
  { label: 'Team', value: '5 to 10 people: certified engineers and a dedicated account manager' },
  // "Staffed" is the pages' own word for it, and a fact-sheet row: a real office, not a mailing address.
  { label: 'Office', value: `Staffed office at ${OFFICE_ADDRESS}` },
  { label: 'Serves', value: `${COUNTIES_SERVED}, by remote support and on-site visits` },
  { label: 'Hours', value: 'Monday to Friday, 8am to 6pm, with a 24/7 emergency line' },
  { label: 'Partner', value: 'Microsoft and Cisco' },
];
