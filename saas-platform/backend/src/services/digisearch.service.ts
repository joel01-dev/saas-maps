import axios from 'axios';

export const digisearchService = {
  async verifyWebsite(name: string, address: string) {
    const query = `"${name}" "${address}" site:.com OR site:.com.br`;
    
    try {
      const response = await axios.get('https://duckduckgo.com/html/', {
        params: { q: query },
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      
      const results = (response.data.match(/href="([^"]+)"/g) || [])
        .map((m: string) => m.match(/href="([^"]+)"/)?.[1])
        .filter(Boolean)
        .filter((url: string | null) => url?.includes(name.replace(/\s+/g, '')));
      
      return {
        exists: results.length > 0,
        url: results[0] || null
      };
    } catch {
      return { exists: false, url: null };
    }
  },
  
  async verifySocialProfiles(name: string) {
    const platforms = ['facebook.com', 'instagram.com', 'linkedin.com', 'twitter.com'];
    const handles: Record<string, string> = {};
    
    for (const platform of platforms) {
      try {
        const response = await axios.get('https://duckduckgo.com/html/', {
          params: { q: `${name} site:${platform}` },
          headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        
        const match = response.data.match(new RegExp(platform + '/([a-zA-Z0-9._-]+)'));
        if (match) {
          handles[platform] = match[1];
        }
      } catch {
        // ignore
      }
    }
    
    return {
      platforms: Object.keys(handles),
      handles
    };
  }
};