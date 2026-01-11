// TikTok Pixel Event Tracking Hook
// Usage: const { trackViewContent, trackAddToCart, ... } = useTikTokPixel();

declare global {
  interface Window {
    ttq: {
      identify: (data: TikTokIdentifyData) => void;
      track: (event: string, data?: object) => void;
      page: () => void;
    };
  }
}

interface TikTokIdentifyData {
  email?: string; // hashed with SHA-256
  phone_number?: string; // hashed with SHA-256
  external_id?: string; // hashed with SHA-256
}

interface TikTokContentBasic {
  content_id: string;
  content_type: 'product' | 'product_group';
  content_name: string;
}

interface TikTokContentFull extends TikTokContentBasic {
  content_category?: string;
  price?: number;
  num_items?: number;
  brand?: string;
}

interface TikTokEventDataBasic {
  contents: TikTokContentBasic[];
  value: number;
  currency: string;
}

interface TikTokEventDataFull {
  contents: TikTokContentFull[];
  value: number;
  currency: string;
  search_string?: string;
  description?: string;
  status?: string;
}

interface TikTokSearchData extends TikTokEventDataBasic {
  search_string: string;
}

// Helper function to hash data with SHA-256
async function hashSHA256(data: string): Promise<string> {
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data.toLowerCase().trim());
  const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export const useTikTokPixel = () => {
  const ttq = typeof window !== 'undefined' ? window.ttq : null;

  // Identify user with PII data (must be hashed)
  const identify = async (data: { email?: string; phone?: string; externalId?: string }) => {
    if (!ttq) return;

    const identifyData: TikTokIdentifyData = {};
    
    if (data.email) {
      identifyData.email = await hashSHA256(data.email);
    }
    if (data.phone) {
      identifyData.phone_number = await hashSHA256(data.phone);
    }
    if (data.externalId) {
      identifyData.external_id = await hashSHA256(data.externalId);
    }

    ttq.identify(identifyData);
  };

  // Track ViewContent event (full data with category, price, brand, etc.)
  const trackViewContent = (data: TikTokEventDataFull) => {
    if (!ttq) return;
    ttq.track('ViewContent', data);
  };

  // Track AddToWishlist event (basic data)
  const trackAddToWishlist = (data: TikTokEventDataBasic) => {
    if (!ttq) return;
    ttq.track('AddToWishlist', data);
  };

  // Track Search event
  const trackSearch = (data: TikTokSearchData) => {
    if (!ttq) return;
    ttq.track('Search', data);
  };

  // Track AddPaymentInfo event (basic data)
  const trackAddPaymentInfo = (data: TikTokEventDataBasic) => {
    if (!ttq) return;
    ttq.track('AddPaymentInfo', data);
  };

  // Track AddToCart event (basic data)
  const trackAddToCart = (data: TikTokEventDataBasic) => {
    if (!ttq) return;
    ttq.track('AddToCart', data);
  };

  // Track InitiateCheckout event (full data with category, price, brand, etc.)
  const trackInitiateCheckout = (data: TikTokEventDataFull) => {
    if (!ttq) return;
    ttq.track('InitiateCheckout', data);
  };

  // Track PlaceAnOrder event (basic data)
  const trackPlaceAnOrder = (data: TikTokEventDataBasic) => {
    if (!ttq) return;
    ttq.track('PlaceAnOrder', data);
  };

  // Track CompleteRegistration event (basic data)
  const trackCompleteRegistration = (data: TikTokEventDataBasic) => {
    if (!ttq) return;
    ttq.track('CompleteRegistration', data);
  };

  // Track Purchase event (full data with category, price, brand, etc.)
  const trackPurchase = (data: TikTokEventDataFull) => {
    if (!ttq) return;
    ttq.track('Purchase', data);
  };

  return {
    identify,
    trackViewContent,
    trackAddToWishlist,
    trackSearch,
    trackAddPaymentInfo,
    trackAddToCart,
    trackInitiateCheckout,
    trackPlaceAnOrder,
    trackCompleteRegistration,
    trackPurchase,
  };
};

// Standalone functions for use outside React components
export const tiktokPixel = {
  identify: async (data: { email?: string; phone?: string; externalId?: string }) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;

    const identifyData: TikTokIdentifyData = {};
    
    if (data.email) {
      identifyData.email = await hashSHA256(data.email);
    }
    if (data.phone) {
      identifyData.phone_number = await hashSHA256(data.phone);
    }
    if (data.externalId) {
      identifyData.external_id = await hashSHA256(data.externalId);
    }

    ttq.identify(identifyData);
  },

  trackViewContent: (data: TikTokEventDataFull) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('ViewContent', data);
  },

  trackAddToWishlist: (data: TikTokEventDataBasic) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('AddToWishlist', data);
  },

  trackSearch: (data: TikTokSearchData) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('Search', data);
  },

  trackAddPaymentInfo: (data: TikTokEventDataBasic) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('AddPaymentInfo', data);
  },

  trackAddToCart: (data: TikTokEventDataBasic) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('AddToCart', data);
  },

  trackInitiateCheckout: (data: TikTokEventDataFull) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('InitiateCheckout', data);
  },

  trackPlaceAnOrder: (data: TikTokEventDataBasic) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('PlaceAnOrder', data);
  },

  trackCompleteRegistration: (data: TikTokEventDataBasic) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('CompleteRegistration', data);
  },

  trackPurchase: (data: TikTokEventDataFull) => {
    const ttq = typeof window !== 'undefined' ? window.ttq : null;
    if (!ttq) return;
    ttq.track('Purchase', data);
  },
};
