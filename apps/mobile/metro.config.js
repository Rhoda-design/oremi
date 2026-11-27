const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const config = getDefaultConfig(__dirname);
config.watchFolders = ['packages', 'rules', 'content'].map((d) => path.join(root, d));
module.exports = config;
