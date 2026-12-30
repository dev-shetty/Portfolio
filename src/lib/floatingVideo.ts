const recoverFromClientNavigation = (video: HTMLVideoElement) => {
  if (video.error) video.load();
};

function floatOnScroll(frame: HTMLElement) {
  const player = frame.querySelector<HTMLElement>(".video-player");
  const video = frame.querySelector("video");
  const close = frame.querySelector(".video-close");
  if (!player || !video || !close) return;

  recoverFromClientNavigation(video);

  const setFloating = (floating: boolean) =>
    player.classList.toggle("is-floating", floating);

  new IntersectionObserver(([entry]) => {
    const isPlaying = !video.paused && !video.ended;
    const isInBrowserPip = document.pictureInPictureElement === video;
    setFloating(!entry.isIntersecting && isPlaying && !isInBrowserPip);
  }).observe(frame);

  video.addEventListener("ended", () => setFloating(false));
  close.addEventListener("click", () => {
    video.pause();
    setFloating(false);
  });
}

export const floatVideosOnScroll = () =>
  document.querySelectorAll<HTMLElement>(".video-frame").forEach(floatOnScroll);
