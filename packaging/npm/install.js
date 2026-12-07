'use strict';

const { ensureBinary } = require('./lib');

// A failed download must not break `npm install` for people who depend on this
// package offline or behind a proxy: bin/kobana.js tries again on first run.
// A checksum mismatch is different: that one stops the install.
ensureBinary().catch((err) => {
  if (/SHA-256 mismatch/.test(err.message)) {
    console.error(`kobana-cli: ${err.message}`);
    process.exit(1);
  }
  console.warn(`kobana-cli: could not download the binary now (${err.message}); it will be fetched on first run`);
});
