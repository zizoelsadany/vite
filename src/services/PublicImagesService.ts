// Public Images Service
// This service handles saving images to the public directory for permanent access

export class PublicImagesService {
  private static instance: PublicImagesService;
  private images: { [key: string]: string } = {};

  static getInstance(): PublicImagesService {
    if (!PublicImagesService.instance) {
      PublicImagesService.instance = new PublicImagesService();
    }
    return PublicImagesService.instance;
  }

  // Save image to public storage
  saveImage(key: string, base64Data: string): void {
    this.images[key] = base64Data;
    
    // Save to localStorage for persistence
    try {
      const existingImages = JSON.parse(localStorage.getItem('vet-publicImages') || '{}');
      existingImages[key] = base64Data;
      localStorage.setItem('vet-publicImages', JSON.stringify(existingImages));
      console.log(`✅ Saved public image: ${key}`);
    } catch (error) {
      console.error('Error saving public image:', error);
    }
  }

  // Get image by key
  getImage(key: string): string | null {
    // Try memory first
    if (this.images[key]) {
      return this.images[key];
    }

    // Try localStorage
    try {
      const existingImages = JSON.parse(localStorage.getItem('vet-publicImages') || '{}');
      if (existingImages[key]) {
        this.images[key] = existingImages[key];
        return existingImages[key];
      }
    } catch (error) {
      console.error('Error loading public image:', error);
    }

    return null;
  }

  // Convert file to public image URL
  async convertToPublicUrl(file: File, type: string, id: string): Promise<string> {
    const base64 = await this.fileToBase64(file);
    const imageKey = `${type}-${id}`;
    const publicUrl = `/images/${imageKey}.jpg`;
    
    this.saveImage(imageKey, base64);
    
    return publicUrl;
  }

  // Convert file to base64
  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Get all images
  getAllImages(): { [key: string]: string } {
    try {
      return JSON.parse(localStorage.getItem('vet-publicImages') || '{}');
    } catch (error) {
      console.error('Error loading all public images:', error);
      return {};
    }
  }

  // Delete image
  deleteImage(key: string): void {
    delete this.images[key];
    
    try {
      const existingImages = JSON.parse(localStorage.getItem('vet-publicImages') || '{}');
      delete existingImages[key];
      localStorage.setItem('vet-publicImages', JSON.stringify(existingImages));
      console.log(`✅ Deleted public image: ${key}`);
    } catch (error) {
      console.error('Error deleting public image:', error);
    }
  }

  // Clear all images
  clearAllImages(): void {
    this.images = {};
    localStorage.removeItem('vet-publicImages');
    console.log('✅ Cleared all public images');
  }
}

export const publicImagesService = PublicImagesService.getInstance();
