const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for more file extensions
config.resolver.assetExts.push('db', 'mp3', 'ttf', 'obj', 'png', 'jpg', 'jpeg', 'gif', 'webp');

// Improve Android compatibility
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Add support for symlinks (better for development)
config.resolver.enableSymlinks = true;

// Fix metro compatibility issues
config.resolver.unstable_enableSymlinks = true;

module.exports = config;
