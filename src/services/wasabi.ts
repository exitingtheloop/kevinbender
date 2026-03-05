import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';

const WASABI_REGION = 'us-west-1';
const WASABI_BUCKET = 'kevinbender';
const WASABI_ENDPOINT = `https://s3.${WASABI_REGION}.wasabisys.com`;
const WASABI_BASE_URL = `${WASABI_ENDPOINT}/${WASABI_BUCKET}`;

const s3Client = new S3Client({
  region: WASABI_REGION,
  endpoint: WASABI_ENDPOINT,
  credentials: {
    accessKeyId: import.meta.env.VITE_WASABI_ACCESS_KEY || '',
    secretAccessKey: import.meta.env.VITE_WASABI_SECRET_KEY || '',
  },
  forcePathStyle: true,
});

function generateFileName(file: File, listingSlug: string, prefix = 'listings'): string {
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}/${listingSlug}/${timestamp}-${random}.${ext}`;
}

async function fileToUint8Array(file: File): Promise<Uint8Array> {
  const arrayBuffer = await file.arrayBuffer();
  return new Uint8Array(arrayBuffer);
}

export async function uploadFile(file: File, listingSlug: string, prefix = 'listings'): Promise<string> {
  const key = generateFileName(file, listingSlug, prefix);
  const body = await fileToUint8Array(file);

  const command = new PutObjectCommand({
    Bucket: WASABI_BUCKET,
    Key: key,
    Body: body,
    ContentType: file.type,
    ACL: 'public-read',
  });

  await s3Client.send(command);
  return `${WASABI_BASE_URL}/${key}`;
}

// Alias for backward compat
export const uploadImage = (file: File, listingSlug: string) => uploadFile(file, listingSlug, 'listings');

export async function uploadVideo(file: File, listingSlug: string): Promise<string> {
  return uploadFile(file, listingSlug, 'videos');
}

export async function deleteFile(fileUrl: string): Promise<void> {
  const key = fileUrl.replace(`${WASABI_BASE_URL}/`, '');
  if (!key || key === fileUrl) return;

  const command = new DeleteObjectCommand({
    Bucket: WASABI_BUCKET,
    Key: key,
  });

  await s3Client.send(command);
}

// Alias for backward compat
export const deleteImage = deleteFile;

export function isWasabiUrl(url: string): boolean {
  return url.includes('wasabisys.com/kevinbender/');
}
