// Every fact the pages share, in one place. Change it here and each page follows.
// A value left empty is either left out of the sentence that uses it (price) or shown as
// a marked blank on the legal pages, and the build prints which blanks are still open.
export default {
  name: 'A Chat Room',
  // The line that goes with the name, in its two halves: the home page sets one each side
  // of the door, and the page title and link preview join them.
  tagline: ['For two.', 'For now.'],
  description: 'An iPhone messenger for two people who have met in person. Open a private room when you want to talk; when one of you leaves, or after an hour, every message is gone.',

  // Where the app is in its release: 'coming-soon', 'testflight' or 'released'.
  // Every button and sentence about getting the app follows this one value.
  status: 'coming-soon',
  appStoreUrl: '',   // needed once status is 'released'
  testflightUrl: '', // needed while status is 'testflight'

  // A one-time purchase; the amount is not final. Example: '€4.99'.
  price: '',

  contact: 'me@konjevicante.com',
  // Where this site is published (see README.md). No trailing slash.
  websiteUrl: 'https://achatroom.interesting-projects.com',
  repoUrl: 'https://github.com/antekonjevic/achatroom-server',
  // The relay the app talks to. It serves the app only; it is not offered for testing.
  relayHost: 'achatroom-relay.interesting-projects.com',

  // Limits of the protocol, as the pages word them.
  limits: {
    room: 'one hour',
    join: '5 minutes',
  },

  // The provider's details: only what the Croatian e-commerce act (ZEK, art. 6) requires
  // of a website and app: name, seat (sjedište obrta), register and number, email, and a VAT
  // number only if the provider is in the VAT system. It does not ask for the OIB. These appear
  // on the legal notice only; the privacy policy and terms give the name and link there.
  legal: {
    entity: 'SD IT, obrt za računalne usluge, vl. Ante Konjević', // [legal entity name], [legal entity]: the obrt's name as registered, without its address
    address: 'Zagreb',  // the obrt's seat
    vatId: '',          // only if registered for VAT ('HR' + OIB); left empty, the line is not shown
    register: 'Obrtni registar, MBO 99323303',
    effectiveDate: '23 December 2026', // [date]: the date the legal text last changed
  },
};
