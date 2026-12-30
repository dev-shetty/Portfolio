import booksFile from "@/data/books.json";

export const GENRES = [
  "Psychology",
  "Finance",
  "Self-help",
  "Business",
  "Tech",
  "Productivity",
  "Science",
  "Biography",
  "Cooking",
  "Fiction",
  "Dystopian",
  "Indian History",
  "Mythological Fiction",
  "Astronomy",
  "Science Fiction",
  "Political Satire",
  "Thriller",
  "Mystery",
] as const;

export type Genre = (typeof GENRES)[number];

export const tagColors: Record<Genre, string> = {
  "Psychology": "bg-purple-500/20 text-purple-300",
  "Finance": "bg-green-500/20 text-green-300",
  "Self-help": "bg-blue-500/20 text-blue-300",
  "Business": "bg-orange-500/20 text-orange-300",
  "Tech": "bg-cyan-500/20 text-cyan-300",
  "Productivity": "bg-pink-500/20 text-pink-300",
  "Science": "bg-indigo-500/20 text-indigo-300",
  "Biography": "bg-yellow-500/20 text-yellow-300",
  "Fiction": "bg-teal-500/20 text-teal-300",
  "Cooking": "bg-orange-500/20 text-orange-300",
  "Dystopian": "bg-gray-600/20 text-gray-300",
  "Indian History": "bg-red-500/20 text-red-300",
  "Mythological Fiction": "bg-violet-500/20 text-violet-300",
  "Astronomy": "bg-blue-600/20 text-blue-300",
  "Science Fiction": "bg-emerald-500/20 text-emerald-300",
  "Political Satire": "bg-red-600/20 text-red-300",
  "Thriller": "bg-rose-500/20 text-rose-300",
  "Mystery": "bg-amber-500/20 text-amber-300",
};

export const tagSpineColors: Record<Genre, string> = {
  "Psychology": "#5b3a6e",
  "Finance": "#3a5f4a",
  "Self-help": "#3a4f6e",
  "Business": "#6e4f2a",
  "Tech": "#2a5560",
  "Productivity": "#6e3a55",
  "Science": "#3a3f6e",
  "Biography": "#5f5530",
  "Fiction": "#2a6e5a",
  "Cooking": "#6e4a20",
  "Dystopian": "#3a3a3a",
  "Indian History": "#6e3535",
  "Mythological Fiction": "#4a3a6e",
  "Astronomy": "#2a3f6e",
  "Science Fiction": "#2a5e4a",
  "Political Satire": "#6e1515",
  "Thriller": "#6e2a3f",
  "Mystery": "#5e4520",
};

export interface Book {
  name: string
  author: string
  thoughts?: string
  isRecommended: boolean
  isRecommendedComments?: string
  willReRead: boolean
  willReReadComments?: string
  status: "reading" | "completed"
  completedYear: number | null
  notionLink?: string
  tags: Genre[]
}

export const TOP_READS: Book["name"][] = [
  "Thinking, Fast and Slow",
  "The Martian",
  "Investing 101",
  "The Power of Your Subconscious Mind",
  "Shiva Trilogy: Part 1 - The Immortals of Meluha",
  "The Art of Thinking Clearly",
];

const notionLinks: Record<Book["name"], string> = {
  "Animal Farm":
    "https://devshetty.notion.site/Animal-Farm-32c5e52c1e198090a6dce278fe1b5196",
  "Project Hail Mary":
    "https://devshetty.notion.site/Project-Hail-Mary-37a5e52c1e19807e8d4cf2c5a7dee9d2",
  "Phantoms in the Brain":
    "https://devshetty.notion.site/Phantoms-in-the-brain-2d15e52c1e1980b09036dccd9947c48c",
  "The Flavor Bible":
    "https://devshetty.notion.site/The-Flavor-Bible-36d5e52c1e19807a8a0ec4d1c7d99632",
  "Don't Believe Everything You Think":
    "https://devshetty.notion.site/Don-t-believe-everything-you-think-1a35e52c1e1980678745d20f7dfbe991",
  "Rich Dad Poor Dad":
    "https://devshetty.notion.site/Rich-Dad-Poor-Dad-21a5e52c1e1980a889e8e77c8e246fb8",
  "Attitude Is Everything":
    "https://devshetty.notion.site/Attitude-is-Everything-21a5e52c1e1980eea754cdd32f05cba4",
  "Drive":
    "https://devshetty.notion.site/Drive-21a5e52c1e1980418328df1a89134d1a",
  "Transform Your Self Talk":
    "https://devshetty.notion.site/Transform-your-Self-Talk-21a5e52c1e198012b09bf9a77f3aa614",
  "Rework":
    "https://devshetty.notion.site/Rework-21a5e52c1e1980bb92a2e2c89ce4028a",
  "Eat That Frog":
    "https://devshetty.notion.site/Eat-that-Frog-21a5e52c1e198080a866da32fe7305ed",
  "Do Epic Shit":
    "https://devshetty.notion.site/Do-Epic-Shit-21a5e52c1e198088885dcdcb1086f802",
  "Ikigai":
    "https://devshetty.notion.site/Ikigai-21a5e52c1e19807791c9cdf3d04978c4",
  "The Power of Your Subconscious Mind":
    "https://devshetty.notion.site/The-Power-of-Your-Subconscious-Mind-21a5e52c1e198014b887ea60a667b15f",
  "Who Moved My Cheese":
    "https://devshetty.notion.site/Who-Moved-My-Cheese-21a5e52c1e1980c59de9f115f31f0f18",
  "Start with Why":
    "https://devshetty.notion.site/Start-with-Why-21a5e52c1e1980c9a1c1e0f5469e1f3c",
};

const recommendedComments: Record<Book["name"], string> = {
  "Proof: The Uncertain Science of Certainty":
    "Skim read the last few chapters, worth if you're curious about maths origins, and probability.",
};

export const books: Book[] = (booksFile.books as Book[]).map((book) => ({
  ...book,
  isRecommendedComments: recommendedComments[book.name],
  ...(notionLinks[book.name] && {
    thoughts: "Available on Notion",
    notionLink: notionLinks[book.name],
  }),
}));

export const topReads = TOP_READS
  .map((name) => books.find((b) => b.name === name)!)
  .filter(Boolean);
