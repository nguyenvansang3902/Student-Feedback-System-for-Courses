import { editorialFilm } from "@/lib/editorial-film";

export function EditorialFilm({ className }: { className: string }) {
  return (
    <video
      className={`editorial-film ${className}`}
      src={editorialFilm.src}
      poster={editorialFilm.poster}
      width={960}
      height={540}
      autoPlay
      muted
      loop
      playsInline
      controls={false}
      disablePictureInPicture
      disableRemotePlayback
      draggable={false}
      inert
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
