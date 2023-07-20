const path = require('path');

module.exports = {
  mode:'production',
  // entry: "./lib/index.js",
  entry: "./index.js",
  output: {
    libraryTarget: 'esm',
    libraryExport: 'mammoth' ,
    path: path.resolve(__dirname, 'dist'),
    filename: 'mammoth.js'
  },
};