import { describe, it, expect } from 'vitest'
import htaccess from '../../public/.htaccess?raw'

// Production is served by Apache/LiteSpeed. Without this rewrite, loading
// /credits, /gear, etc. directly (refresh, shared link) returns 404.
describe('public/.htaccess', () => {
  it('falls back to index.html for client-side routes', () => {
    expect(htaccess).toMatch(/RewriteEngine On/)
    expect(htaccess).toMatch(/RewriteCond %\{REQUEST_FILENAME\} !-f/)
    expect(htaccess).toMatch(/RewriteRule \. \/index\.html \[L\]/)
  })

  it('redirects HTTP to HTTPS before the SPA fallback', () => {
    const httpsRedirect = htaccess.indexOf('RewriteRule ^ https://travishuff.com')
    const spaFallback = htaccess.indexOf('RewriteRule . /index.html')
    expect(httpsRedirect).toBeGreaterThan(-1)
    expect(httpsRedirect).toBeLessThan(spaFallback)
  })

  it('does not enable password protection', () => {
    expect(htaccess).not.toMatch(/Auth(Name|Type|UserFile)/)
  })
})
