import { baseUrl } from "@/config/constants";

const getImageUrl = (src: string, isBanner: boolean = false) => {
  // If src already starts with 'public/', don't add it again
  if (src.startsWith('public/')) {
    return `${baseUrl}/${src}`;
  }
  
  if (isBanner) {
    return `${baseUrl}/public/${src}`;
  }
  return `${baseUrl}/${src}`;
};

// Custom loader for Next.js Image component to handle query parameters
export const customImageLoader = ({ src, width, quality }: { src: string; width: number; quality?: number }) => {
  // If src already has a full URL, return it as is
  if (src.startsWith('http')) {
    return src;
  }
  
  // For relative paths, construct the full URL
  const fullUrl = getImageUrl(src);
  
  // Return the URL without Next.js optimization parameters
  // since the backend doesn't support them
  return fullUrl;
};

export default getImageUrl;
