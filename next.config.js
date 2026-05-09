/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Fix: MetaMask SDK pulls @react-native-async-storage in web env
    config.resolve.alias = {
      ...config.resolve.alias,
      '@react-native-async-storage/async-storage': require.resolve(
        './src/lib/asyncStorageShim.js'
      ),
    };
    // Fix: fallback for Node.js built-ins in browser
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    return config;
  },
};

module.exports = nextConfig;
