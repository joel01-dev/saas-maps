const path = require('path');

module.exports = {
  entry: './src/index.ts',
  target: 'node',
  outDir: './dist',
  externals: {
    '@prisma/client': '@prisma/client'
  }
};