const isVideo = (href) => /^https:\/\/dev\.shetty\.me\/videos\/[\w-]+\.mp4$/.test(href ?? "");

function playerOf(paragraph) {
  const [link, ...others] = paragraph.children;
  if (others.length > 0 || link?.tagName !== "a") return paragraph;
  const { href } = link.properties;
  if (!isVideo(href)) return paragraph;
  const src = new URL(href).pathname;
  return {
    type: "element",
    tagName: "video",
    properties: {
      src,
      width: 1920,
      height: 1080,
      poster: src.replace(/mp4$/, "jpg"),
      controls: true,
      playsInline: true,
      preload: "none",
    },
    children: [],
  };
}

export const videoLinks = () => (tree) => {
  tree.children = tree.children.map((node) =>
    node.tagName === "p" ? playerOf(node) : node,
  );
};
