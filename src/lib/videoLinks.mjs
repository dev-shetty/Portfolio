const isVideo = (href) => /^https:\/\/dev\.shetty\.me\/videos\/[\w-]+\.mp4$/.test(href ?? "");

const element = (tagName, properties, children = []) => ({
  type: "element",
  tagName,
  properties,
  children,
});

const closeButton = () =>
  element(
    "button",
    { type: "button", className: ["video-close"], ariaLabel: "Close video" },
    [
      element(
        "svg",
        { viewBox: "0 0 24 24", width: 16, height: 16, ariaHidden: "true" },
        [element("path", { d: "M18 6 6 18M6 6l12 12" })],
      ),
    ],
  );

function playerOf(paragraph) {
  const [link, ...others] = paragraph.children;
  if (others.length > 0 || link?.tagName !== "a") return paragraph;
  const { href } = link.properties;
  if (!isVideo(href)) return paragraph;
  const src = new URL(href).pathname;
  const video = element("video", {
    src,
    width: 1920,
    height: 1080,
    poster: src.replace(/mp4$/, "jpg"),
    controls: true,
    playsInline: true,
    preload: "none",
  });
  return element("div", { className: ["video-frame"] }, [
    element("div", { className: ["video-player"] }, [video, closeButton()]),
  ]);
}

export const videoLinks = () => (tree) => {
  tree.children = tree.children.map((node) =>
    node.tagName === "p" ? playerOf(node) : node,
  );
};
