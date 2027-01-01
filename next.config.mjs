/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  serverExternalPackages:['pdfkit'],
  outputFileTracingIncludes:{'/api/admin/offers':['./assets/fonts/**/*']},
  async headers() {
    return ['/admin/:path*','/api/admin/:path*'].map(source=>({source,headers:[
      {key:'Cache-Control',value:'private, no-store, max-age=0'},
      {key:'X-Robots-Tag',value:'noindex, nofollow'},
      {key:'Referrer-Policy',value:'no-referrer'},
      {key:'X-Content-Type-Options',value:'nosniff'},
      {key:'X-Frame-Options',value:'DENY'},
    ]}));
  },
};
export default nextConfig;
