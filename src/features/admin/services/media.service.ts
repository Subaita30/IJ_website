
import { apiRequest } from "../../../services/api";

export interface UploadedMedia {
  url: string;
  publicId: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
}

interface UploadMediaResponse {
  success: boolean;
  message: string;
  data: UploadedMedia;
}

interface DeleteMediaResponse {
  success: boolean;
  message: string;
}

// Upload an image to Cloudinary through the backend
export async function uploadImage(
  file: File,
  token: string
): Promise<UploadedMedia> {
  const formData = new FormData();
  formData.append("image", file);

  const response = await apiRequest<UploadMediaResponse>(
    "/media/upload",
    {
      method: "POST",
      body: formData,
      token,
    }
  );

  return response.data;
}

// Delete an image from Cloudinary through the backend
export async function deleteImage(
  publicId: string,
  token: string
): Promise<DeleteMediaResponse> {
  return apiRequest<DeleteMediaResponse>("/media/delete", {
    method: "DELETE",
    body: JSON.stringify({ publicId }),
    token,
  });
}
