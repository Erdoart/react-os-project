interface GalleryItemProps {
  title: string;
  thumbnailUrl: string;
}

export const GalleryItem = ({ title, thumbnailUrl }: GalleryItemProps) => {
  return (
    <div className="flex flex-col overflow-hidden border-2 rounded-xl border-slate-400">
      <img
        src={thumbnailUrl}
        alt={title}
        onError={(e) => {
          e.currentTarget.src = `https://picsum.photos/150?random=${Math.random()}`;
        }}
      />
      <div className="p-2">
        <p className="text-sm font-medium">{title}</p>
      </div>
    </div>
  );
};
