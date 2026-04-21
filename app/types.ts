export interface UnsplashSearchResponse {
  total: number;
  total_pages: number;
  results: UnsplashPhoto[];
}

export interface UnsplashPhoto {
  id: string;
  alt_description: string | null;
  description: string | null;
  created_at:string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  links: {
    html: string;
    download: string;
    download_location: string;
  };
  user: {
    id: string;
    name: string;
    username: string;
    portfolio_url: string | null;
    created_at: string;
    profile_image: {
      small: string;
      medium: string;
      large: string
    }
  };
}