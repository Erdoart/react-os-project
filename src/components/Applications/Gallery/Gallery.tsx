import { useEffect, useState } from "react";
import { apiRequest } from "@api/Api";
import { HandleRequestState } from "@components/shared/HandleRequestState/HandleRequestState";
import { GalleryItem } from "./GalleryItem";

export interface Photo {
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export const Gallery = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const getPhotos = async () => {
      try {
        const response = await apiRequest<never, Photo[]>({
          url: "photos?_limit=12",
          method: "GET",
        });
        console.log("PHOTOS:", response.data);
        console.log(response.data[0]);

        setPhotos(response.data);
      } catch (err) {
        console.log("ERROR:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    getPhotos();
  }, []);

  return (
    <div className="flex flex-col flex-1 max-h-full px-6 overflow-y-auto">
      <h1 className="w-full mb-4 text-4xl font-bold text-left">Gallery</h1>

      <HandleRequestState
        state={loading}
        placeholder={<p>Loading gallery...</p>}
      >
        <HandleRequestState
          state={error}
          placeholder={<p>Failed to load gallery.</p>}
        >
          <div className="grid grid-cols-2 gap-4 pb-4 md:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo) => (
              <GalleryItem
                key={photo.id}
                title={photo.title}
                thumbnailUrl={photo.thumbnailUrl}
              />
            ))}
          </div>
        </HandleRequestState>
      </HandleRequestState>
    </div>
  );
};
