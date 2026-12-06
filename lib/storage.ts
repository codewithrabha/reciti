const CLOUD_NAME = process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

/**
 * Uploads an image from a local URI to Cloudinary via an unsigned upload preset.
 * `path` is a logical path, e.g. `reports/abc.jpg`; it becomes the Cloudinary
 * public_id (the file extension is dropped — Cloudinary tracks format itself).
 * Returns the public HTTPS URL of the uploaded image.
 *
 * Note: unsigned uploads cannot return a delete token, so an uploaded image
 * cannot be removed from the client. Cleaning up orphaned images needs a
 * server using the Cloudinary API secret (see before-production.md).
 */
export const uploadImage = async (localUri: string, path: string): Promise<string> => {
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error(
      'Cloudinary is not configured. Set EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME and ' +
        'EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET in .env, then restart the dev server.',
    );
  }

  const publicId = path.replace(/\.[^/.]+$/, '');

  const extMatch = localUri.match(/\.([a-zA-Z0-9]+)(\?.*)?$/);
  const ext = (extMatch ? extMatch[1] : path.split('.').pop() || 'jpg').toLowerCase();

  let mimeType = 'image/jpeg';
  let cleanExt = 'jpg';
  if (ext === 'webp') {
    mimeType = 'image/webp';
    cleanExt = 'webp';
  } else if (ext === 'png') {
    mimeType = 'image/png';
    cleanExt = 'png';
  } else if (ext === 'heic' || ext === 'heif') {
    mimeType = 'image/heic';
    cleanExt = 'heic';
  } else if (ext === 'gif') {
    mimeType = 'image/gif';
    cleanExt = 'gif';
  }

  const formData = new FormData();
  // React Native FormData accepts a { uri, type, name } object for file uploads.
  formData.append('file', {
    uri: localUri,
    type: mimeType,
    name: `${publicId.split('/').pop()}.${cleanExt}`,
  } as any);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('public_id', publicId);

  const url = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

  // Expo SDK 57's WinterCG `fetch` rejects React Native `{ uri, type, name }`
  // FormData parts with `Unsupported FormDataPart implementation`. `XMLHttpRequest`
  // delegates directly to React Native's native NetworkingModule and supports them.
  const data = await new Promise<{ secure_url?: string; error?: { message?: string } }>(
    (resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', url);

      xhr.onload = () => {
        let parsed: { secure_url?: string; error?: { message?: string } } | null = null;
        try {
          parsed = xhr.responseText ? JSON.parse(xhr.responseText) : null;
        } catch {
          // Non-JSON response from Cloudinary/proxy
        }

        if (xhr.status >= 200 && xhr.status < 300 && parsed?.secure_url) {
          resolve(parsed);
          return;
        }

        console.error('[uploadImage] Cloudinary upload failed:', {
          status: xhr.status,
          response: parsed ?? xhr.responseText,
        });
        reject(new Error(parsed?.error?.message ?? 'Image upload failed.'));
      };

      xhr.onerror = () => {
        reject(new Error('Network error while uploading image.'));
      };

      xhr.ontimeout = () => {
        reject(new Error('Image upload timed out.'));
      };

      xhr.send(formData);
    },
  );

  return data.secure_url as string;
};
