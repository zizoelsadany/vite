// Simple Image Upload Service
// This handles image uploads to public storage services with fallback to base64

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

class ImageUploadService {
  // Convert file to base64 (primary method for now)
  convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Upload image with base64 fallback
  async uploadImage(file: File, useCloudStorage: boolean = false): Promise<UploadResult> {
    // For now, we'll use base64 as the primary method
    // Cloud storage can be added later with services like:
    // - Imgur (free, public)
    // - Cloudinary (free tier available)
    // - Firebase Storage (requires setup)
    
    try {
      const base64 = await this.convertToBase64(file);
      return {
        success: true,
        url: base64,
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to process image',
      };
    }
  }

  // Check if URL is base64
  isBase64(url: string): boolean {
    return url.startsWith('data:image/');
  }

  // Get file extension from base64
  getExtensionFromBase64(base64: string): string {
    const match = base64.match(/^data:image\/(\w+);/);
    return match ? match[1] : 'jpg';
  }

  // For future cloud storage implementation
  async uploadToImgur(file: File): Promise<UploadResult> {
    // This would require Imgur API key
    // For now, return base64
    return this.uploadImage(file, false);
  }

  async uploadToCloudinary(file: File): Promise<UploadResult> {
    // This would require Cloudinary setup
    // For now, return base64
    return this.uploadImage(file, false);
  }
}

export const imageUploadService = new ImageUploadService();
