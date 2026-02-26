// Public Images Service
// This service handles saving images to browser storage and returns data URLs.

export class PublicImagesService {
  private static instance: PublicImagesService;
  private images: { [key: string]: string } = {};
  private readonly storageKey = 'vet-publicImages';
  private readonly legacyStorageKey = 'publicImages';

  static getInstance(): PublicImagesService {
    if (!PublicImagesService.instance) {
      PublicImagesService.instance = new PublicImagesService();
    }
    return PublicImagesService.instance;
  }

  // Save image to localStorage for persistence
  saveImage(key: string, base64Data: string): void {
    this.images[key] = base64Data;

    try {
      const existingImages = this.getAllImages();
      existingImages[key] = base64Data;
      const serialized = JSON.stringify(existingImages);

      // Keep both keys for backward compatibility.
      localStorage.setItem(this.storageKey, serialized);
      localStorage.setItem(this.legacyStorageKey, serialized);
    } catch (error) {
      console.error('Error saving public image:', error);
    }
  }

  // Get image by key
  getImage(key: string): string | null {
    if (this.images[key]) {
      return this.images[key];
    }

    try {
      const existingImages = this.getAllImages();
      if (existingImages[key]) {
        this.images[key] = existingImages[key];
        return existingImages[key];
      }
    } catch (error) {
      console.error('Error loading public image:', error);
    }

    return null;
  }

  // Convert file to base64. Returning base64 allows syncing image in project/course payload.
  async convertToPublicUrl(file: File, type: string, id: string): Promise<string> {
    const base64 = await this.fileToBase64(file);
    const imageKey = `${type}-${id}`;

    this.saveImage(imageKey, base64);
    return base64;
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Get all images with fallback from legacy key
  getAllImages(): { [key: string]: string } {
    try {
      const currentImages = localStorage.getItem(this.storageKey);
      if (currentImages) {
        return JSON.parse(currentImages);
      }

      const legacyImages = localStorage.getItem(this.legacyStorageKey);
      if (legacyImages) {
        const parsedLegacy = JSON.parse(legacyImages);
        localStorage.setItem(this.storageKey, JSON.stringify(parsedLegacy));
        return parsedLegacy;
      }

      return {};
    } catch (error) {
      console.error('Error loading all public images:', error);
      return {};
    }
  }

  // Delete image
  deleteImage(key: string): void {
    delete this.images[key];

    try {
      const existingImages = this.getAllImages();
      delete existingImages[key];
      const serialized = JSON.stringify(existingImages);
      localStorage.setItem(this.storageKey, serialized);
      localStorage.setItem(this.legacyStorageKey, serialized);
    } catch (error) {
      console.error('Error deleting public image:', error);
    }
  }

  // Clear all images
  clearAllImages(): void {
    this.images = {};
    localStorage.removeItem(this.storageKey);
    localStorage.removeItem(this.legacyStorageKey);
  }
}

export const publicImagesService = PublicImagesService.getInstance();
