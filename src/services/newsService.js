import axios from 'axios';

const NEWS_API_KEY = '3fc6b89421d84e1fbb6301452f34ed2c';
const BASE_URL = 'https://newsapi.org/v2';

// Enhanced country code mapping for better location coverage
const COUNTRY_MAPPINGS = {
  // Indian cities and states
  'bangalore': 'in', 'bengaluru': 'in', 'mumbai': 'in', 'delhi': 'in',
  'kolkata': 'in', 'chennai': 'in', 'hyderabad': 'in', 'pune': 'in',
  'ahmedabad': 'in', 'jaipur': 'in', 'lucknow': 'in', 'kanpur': 'in',
  'nagpur': 'in', 'indore': 'in', 'thane': 'in', 'bhopal': 'in',
  'visakhapatnam': 'in', 'patna': 'in', 'vadodara': 'in', 'ghaziabad': 'in',
  'ludhiana': 'in', 'agra': 'in', 'nashik': 'in', 'ranchi': 'in',
  'faridabad': 'in', 'meerut': 'in', 'rajkot': 'in', 'kalyan': 'in',
  'varanasi': 'in', 'srinagar': 'in', 'amritsar': 'in', 'dhanbad': 'in',
  'allahabad': 'in', 'coimbatore': 'in', 'jabalpur': 'in', 'gwalior': 'in',
  
  // Indian states
  'karnataka': 'in', 'maharashtra': 'in', 'tamil nadu': 'in', 'kerala': 'in',
  'andhra pradesh': 'in', 'telangana': 'in', 'west bengal': 'in', 'uttar pradesh': 'in',
  'punjab': 'in', 'gujarat': 'in', 'rajasthan': 'in', 'bihar': 'in',
  'madhya pradesh': 'in', 'odisha': 'in', 'assam': 'in', 'jharkhand': 'in',
  
  // Laos cities and country
  'vientiane': 'la', 'laos': 'la', 'luang prabang': 'la', 'savannakhet': 'la',
  'pakse': 'la', 'thakhek': 'la', 'muang xay': 'la', 'phonsavan': 'la',
  
  // Other countries
  'new york': 'us', 'london': 'gb', 'tokyo': 'jp', 'sydney': 'au',
  'toronto': 'ca', 'berlin': 'de', 'paris': 'fr', 'singapore': 'sg',
  'dubai': 'ae', 'bangkok': 'th', 'kuala lumpur': 'my', 'manila': 'ph',
  'seoul': 'kr', 'beijing': 'cn', 'shanghai': 'cn'
};

export const newsService = {
  async getNews(categories, weatherCondition, userLocation = 'bangalore') {
    try {
      console.log('📰 News Service - Starting news fetch');
      console.log('📍 User Location:', userLocation);
      console.log('📋 Categories:', categories);

      // Determine country code based on user location
      const countryCode = this.getCountryCode(userLocation);
      console.log('🇺🇳 Country Code:', countryCode);

      // Try location-specific news first
      console.log('🎯 Fetching location-specific news');
      const locationNews = await this.getLocationSpecificNews(categories, userLocation, countryCode);
      
      if (locationNews && locationNews.length > 0) {
        console.log(`✅ Found ${locationNews.length} location-specific articles`);
        return locationNews;
      }

      // Fallback to country-based news
      console.log('🔄 Falling back to country-based news');
      if (categories && categories.length > 0) {
        return await this.getNewsByCategories(categories, countryCode);
      } else {
        return await this.getTopHeadlines(['general'], countryCode);
      }

    } catch (error) {
      console.error('❌ News Service Error:', error);
      // Fallback to India news
      return this.getTopHeadlines(categories || ['general'], 'in');
    }
  },

  async getLocationSpecificNews(categories, location, countryCode) {
    try {
      console.log(`🔍 Searching for news about: ${location}`);
      
      // Try searching by location name
      const searchResponse = await axios.get(`${BASE_URL}/everything`, {
        params: {
          q: location,
          sortBy: 'relevancy',
          pageSize: 10,
          language: 'en',
          apiKey: NEWS_API_KEY
        }
      });

      if (searchResponse.data.articles && searchResponse.data.articles.length > 0) {
        console.log(`✅ Found ${searchResponse.data.articles.length} articles about ${location}`);
        
        const articles = searchResponse.data.articles.map((article, index) => {
          return {
            id: `location-${index}-${Date.now()}`,
            title: article.title || 'No title',
            description: article.description || 'No description',
            url: article.url || '',
            publishedAt: article.publishedAt || new Date().toISOString(),
            source: article.source?.name || 'Unknown source',
            category: 'local',
            country: countryCode,
            location: location
          };
        });

        return articles;
      }

      return null;
    } catch (error) {
      console.warn(`⚠️ Location-specific search failed for ${location}:`, error.message);
      return null;
    }
  },

  async getNewsByCategories(categories, countryCode = 'in') {
    try {
      console.log('📰 Fetching news by categories for country:', countryCode);
      console.log('📋 Categories to try:', categories);

      let allArticles = [];

      for (const category of categories) {
        try {
          console.log(`📡 Fetching ${category} news for ${countryCode}...`);
          
          const response = await axios.get(`${BASE_URL}/top-headlines`, {
            params: {
              category: category,
              country: countryCode,
              pageSize: 15,
              apiKey: NEWS_API_KEY
            }
          });

          console.log(`✅ ${category} news for ${countryCode}:`, response.data.articles?.length || 0, 'articles');

          if (response.data.articles && response.data.articles.length > 0) {
            const articles = response.data.articles.map((article, index) => {
              return {
                id: `${countryCode}-${category}-${index}-${Date.now()}`,
                title: article.title || 'No title',
                description: article.description || 'No description',
                url: article.url || '',
                publishedAt: article.publishedAt || new Date().toISOString(),
                source: article.source?.name || 'Unknown source',
                category: category,
                country: countryCode
              };
            });

            allArticles = [...allArticles, ...articles];
            
            // If we have enough articles, return them
            if (allArticles.length >= 10) {
              console.log(`✅ Collected ${allArticles.length} articles, returning early`);
              return allArticles.slice(0, 15);
            }
          }
        } catch (categoryError) {
          console.warn(`⚠️ Failed to fetch ${category} news for ${countryCode}:`, categoryError.message);
          continue; 
        }
      }

      // If we have some articles, return them
      if (allArticles.length > 0) {
        console.log(`✅ Returning ${allArticles.length} articles from categories for ${countryCode}`);
        return allArticles.slice(0, 15);
      }

      // If no articles found for this country, try broader search
      console.log(`🔄 No category news found for ${countryCode}, trying everything endpoint`);
      return await this.getEverythingNews(categories, countryCode);

    } catch (error) {
      console.error('❌ Error in getNewsByCategories:', error);
      return this.getEverythingNews(categories, countryCode);
    }
  },

  async getEverythingNews(categories, countryCode) {
    try {
      console.log(`🌐 Using everything endpoint for ${countryCode}`);
      
      // Create search query from categories
      const searchQuery = categories.join(' OR ') || 'news';
      
      const response = await axios.get(`${BASE_URL}/everything`, {
        params: {
          q: `${searchQuery} ${this.getCountryName(countryCode)}`,
          sortBy: 'publishedAt',
          pageSize: 15,
          language: 'en',
          apiKey: NEWS_API_KEY
        }
      });

      if (response.data.articles && response.data.articles.length > 0) {
        const articles = response.data.articles.map((article, index) => {
          return {
            id: `everything-${index}-${Date.now()}`,
            title: article.title || 'No title',
            description: article.description || 'No description',
            url: article.url || '',
            publishedAt: article.publishedAt || new Date().toISOString(),
            source: article.source?.name || 'Unknown source',
            category: categories[0] || 'general',
            country: countryCode
          };
        });

        console.log(`✅ Everything endpoint returned ${articles.length} articles`);
        return articles;
      }

      return [];
    } catch (error) {
      console.error('❌ Everything endpoint failed:', error);
      return [];
    }
  },

  async getTopHeadlines(categories, countryCode = 'in') {
    try {
      console.log('📰 Fetching top headlines for country:', countryCode);
      
      const category = categories[0] || 'general';
  
      const response = await axios.get(`${BASE_URL}/top-headlines`, {
        params: {
          category: category,
          country: countryCode,
          pageSize: 20,
          apiKey: NEWS_API_KEY
        }
      });

      console.log('📡 Top headlines response for', countryCode + ':', response.data.articles?.length || 0, 'articles');

      if (!response.data.articles || response.data.articles.length === 0) {
        console.warn(`⚠️ No articles found for ${countryCode}, trying everything endpoint`);
        return await this.getEverythingNews(categories, countryCode);
      }

      const articles = response.data.articles.map((article, index) => {
        return {
          id: `headline-${countryCode}-${index}-${Date.now()}`,
          title: article.title || 'No title',
          description: article.description || 'No description',
          url: article.url || '',
          publishedAt: article.publishedAt || new Date().toISOString(),
          source: article.source?.name || 'Unknown source',
          category: category,
          country: countryCode
        };
      });

      console.log('✅ Processed articles for', countryCode + ':', articles.length);
      return articles;

    } catch (error) {
      console.error('❌ Error in getTopHeadlines for', countryCode + ':', error);
      return await this.getEverythingNews(categories, countryCode);
    }
  },

  getCountryCode(location) {
    if (!location) return 'in'; // Default to India
    
    const locationLower = location.toLowerCase().trim();
    console.log('🔍 Mapping location to country code:', locationLower);
    
    // Check for exact matches first
    if (COUNTRY_MAPPINGS[locationLower]) {
      const code = COUNTRY_MAPPINGS[locationLower];
      console.log(`📍 Exact match: "${locationLower}" -> ${code}`);
      return code;
    }
    
    // Check for partial matches (location contains city name)
    for (const [city, code] of Object.entries(COUNTRY_MAPPINGS)) {
      if (locationLower.includes(city)) {
        console.log(`📍 Partial match: "${locationLower}" contains "${city}" -> ${code}`);
        return code;
      }
    }
    
    // Check if it's an Indian location by common patterns
    if (this.isIndianLocation(locationLower)) {
      console.log(`📍 Indian location detected: "${locationLower}" -> in`);
      return 'in';
    }
    
    // Default to India for safety
    console.log('📍 Using default country code: in');
    return 'in';
  },

  isIndianLocation(location) {
    const indianPatterns = [
      /(nagar|pur|abad|garh|wadi|pally|ganj|khurd|khurd)$/i,
      /^(mumbai|delhi|bangalore|chennai|kolkata|hyderabad|pune)/i,
      /(india|indian|bharat)/i
    ];
    
    return indianPatterns.some(pattern => pattern.test(location));
  },

  getCountryName(countryCode) {
    const countryNames = {
      'in': 'India',
      'us': 'United States',
      'gb': 'United Kingdom',
      'jp': 'Japan',
      'au': 'Australia',
      'ca': 'Canada',
      'de': 'Germany',
      'fr': 'France',
      'sg': 'Singapore',
      'ae': 'UAE',
      'la': 'Laos',
      'th': 'Thailand',
      'my': 'Malaysia',
      'ph': 'Philippines',
      'kr': 'South Korea',
      'cn': 'China'
    };
    
    return countryNames[countryCode] || countryCode;
  }
};