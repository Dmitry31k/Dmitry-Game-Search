import imageNotFound from "../assets/Event-Image-Not-Found.jpg";

export const getCroppedImageUrl = (url: string) => {
  if (!url) return imageNotFound;

  const index = url.indexOf("media/") + "media/".length;

  return url.slice(0, index) + "crop/600/400/" + url.slice(index);
};
