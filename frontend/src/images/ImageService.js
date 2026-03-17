export class ImageService {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  getUrl(path) {
    return `${this.baseURL}/${path}`;
  }

  async fetch(path) {
    const response = await fetch(this.getUrl(path));
    if (!response.ok) throw new Error(`Image fetch failed: ${response.status}`);
    return response.blob();
  }
}
