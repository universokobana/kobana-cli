#!/usr/bin/env node
'use strict';

const { spawnSync } = require('node:child_process');
const { ensureBinary } = require('../lib');

ensureBinary()
  .then((bin) => {
    const result = spawnSync(bin, process.argv.slice(2), { stdio: 'inherit' });
    if (result.error) throw result.error;
    // status is null when the child was killed by a signal
    process.exit(result.status ?? 1);
  })
  .catch((err) => {
    console.error(`kobana: ${err.message}`);
    process.exit(1);
  });
