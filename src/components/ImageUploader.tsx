import { useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { ImagePlus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface ImageUploaderProps {
  onUploadComplete: (urls: string[]) => void;
  maxFiles?: number;
  folder: string;
  existingImages?: string[];
}

const ImageUploader = ({
  onUploadComplete,
  maxFiles = 5,
  folder,
  existingImages = [],
}: ImageUploaderProps) => {
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState<string[]>(existingImages);

  const handleUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      try {
        setUploading(true);
        const files = e.target.files;
        if (!files || files.length === 0) return;

        if (files.length + images.length > maxFiles) {
          toast.error(`You can only upload up to ${maxFiles} images`);
          return;
        }

        const uploadPromises = Array.from(files).map(async (file) => {
          const fileExt = file.name.split(".").pop();
          const fileName = `${Math.random()}.${fileExt}`;
          const filePath = `${folder}/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from("images-napps")
            
            .upload(filePath, file);

          if (uploadError) throw uploadError;

          const { data } = supabase.storage.from("images-napps").getPublicUrl(filePath);
          return data.publicUrl;
        });

 
        const newUrls = await Promise.all(uploadPromises);
        const updatedImages = [...images, ...newUrls];
        setImages(updatedImages);
        onUploadComplete(updatedImages);
      } catch (error) {
        console.error("Error uploading images:", error);
        toast.error("Failed to upload images");
      } finally {
        setUploading(false);
      }
    },
    [folder, images, maxFiles, onUploadComplete]
  );

  const removeImage = (index: number) => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
    onUploadComplete(updatedImages);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((url, index) => (
          <div key={url} className="relative group">
            <img
              src={url}
              alt={`Upload ${index + 1}`}
              className="w-full h-32 object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-2 right-2 p-1 bg-red-500/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X className="h-4 w-4 text-white" />
            </button>
          </div>
        ))}
        {images.length < maxFiles && (
          <div className="border-2 border-dashed border-olive/20 rounded-lg flex items-center justify-center h-32">
            <label className="cursor-pointer p-4">
              {uploading ? (
                <Loader2 className="h-8 w-8 animate-spin text-olive" />
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <ImagePlus className="h-8 w-8 text-olive" />
                  <span className="text-sm text-olive-light">Upload Image</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleUpload}
                className="hidden"
              />
            </label>
          </div>
        )}
      </div>
      <p className="text-sm text-olive-light">
        {images.length}/{maxFiles} images uploaded
      </p>
    </div>
  );
};

export default ImageUploader; 