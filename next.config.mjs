/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hemat resource di shared hosting kecil (RAM 512MB, disk 1GB):
  // gambar tidak dioptimasi server, semua halaman statis (SSG).
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
