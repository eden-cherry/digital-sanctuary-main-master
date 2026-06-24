export interface Sermon {
  id: string;
  title: string;
  pastor: string;
  date: string;
  duration: string;
  category: string;
  thumbnail: string;
  description: string;
  videoUrl: string;
  videoEmbedUrl: string;
  audioUrl: string;
}

export const sermons: Sermon[] = [
  {
    id: "1",
    title: "Walking in Divine Purpose",
    pastor: "Pastor Emmanuel Okolo",
    date: "February 2, 2026",
    duration: "45 min",
    category: "Faith",
    thumbnail:
      "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600&h=340&fit=crop",
    description:
      "Discover practical steps for aligning your daily life with God's calling and purpose.",
    videoUrl: "https://www.youtube.com/watch?v=4JjBo5X61tY",
    videoEmbedUrl: "https://www.youtube.com/embed/4JjBo5X61tY",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "2",
    title: "The Power of Prayer",
    pastor: "Pastor Emmanuel Okolo",
    date: "January 26, 2026",
    duration: "38 min",
    category: "Prayer",
    thumbnail:
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=600&h=340&fit=crop",
    description:
      "Learn how consistent, faith-filled prayer can transform your life and circumstances.",
    videoUrl: "https://www.youtube.com/watch?v=Gchf0wB4s6Y",
    videoEmbedUrl: "https://www.youtube.com/embed/Gchf0wB4s6Y",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "3",
    title: "Grace That Transforms",
    pastor: "Pastor Emmanuel Okolo",
    date: "January 19, 2026",
    duration: "42 min",
    category: "Grace",
    thumbnail:
      "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=600&h=340&fit=crop",
    description:
      "Understand how God's grace empowers change and sustains growth through every season.",
    videoUrl: "https://www.youtube.com/watch?v=pR6E3v3YhQ8",
    videoEmbedUrl: "https://www.youtube.com/embed/pR6E3v3YhQ8",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: "4",
    title: "Building Strong Families",
    pastor: "Pastor Emmanuel Okolo",
    date: "January 12, 2026",
    duration: "50 min",
    category: "Family",
    thumbnail:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600&h=340&fit=crop",
    description:
      "Biblical principles for healthy family culture, unity, and intentional discipleship at home.",
    videoUrl: "https://www.youtube.com/watch?v=6WZOxnYi4Cs",
    videoEmbedUrl: "https://www.youtube.com/embed/6WZOxnYi4Cs",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    id: "5",
    title: "Overcoming Fear with Faith",
    pastor: "Pastor Emmanuel Okolo",
    date: "January 5, 2026",
    duration: "35 min",
    category: "Faith",
    thumbnail:
      "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=600&h=340&fit=crop",
    description:
      "Break free from anxiety and fear through scriptural truth and confident trust in God.",
    videoUrl: "https://www.youtube.com/watch?v=v6jN2Q7iS3M",
    videoEmbedUrl: "https://www.youtube.com/embed/v6jN2Q7iS3M",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: "6",
    title: "The Holy Spirit: Our Helper",
    pastor: "Pastor Emmanuel Okolo",
    date: "December 29, 2025",
    duration: "40 min",
    category: "Holy Spirit",
    thumbnail:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=340&fit=crop",
    description:
      "Explore the person and ministry of the Holy Spirit in the life of every believer.",
    videoUrl: "https://www.youtube.com/watch?v=nY2VxAq2vks",
    videoEmbedUrl: "https://www.youtube.com/embed/nY2VxAq2vks",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  },
  {
    id: "7",
    title: "Faith Over Feelings",
    pastor: "Pastor Emmanuel Okolo",
    date: "December 22, 2025",
    duration: "41 min",
    category: "Faith",
    thumbnail:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=600&h=340&fit=crop",
    description:
      "How to stand on God's promises when emotions and circumstances say otherwise.",
    videoUrl: "https://www.youtube.com/watch?v=4JjBo5X61tY",
    videoEmbedUrl: "https://www.youtube.com/embed/4JjBo5X61tY",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
  },
  {
    id: "8",
    title: "Kingdom Finances",
    pastor: "Pastor Emmanuel Okolo",
    date: "December 15, 2025",
    duration: "39 min",
    category: "Finance",
    thumbnail:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?w=600&h=340&fit=crop",
    description:
      "Practical stewardship keys for honoring God with finances, generosity, and planning.",
    videoUrl: "https://www.youtube.com/watch?v=Gchf0wB4s6Y",
    videoEmbedUrl: "https://www.youtube.com/embed/Gchf0wB4s6Y",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  },
  {
    id: "9",
    title: "The Power of Thanksgiving",
    pastor: "Pastor Emmanuel Okolo",
    date: "December 8, 2025",
    duration: "37 min",
    category: "Gratitude",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=340&fit=crop",
    description:
      "Understand how thanksgiving unlocks joy, strength, and deeper intimacy with God.",
    videoUrl: "https://www.youtube.com/watch?v=pR6E3v3YhQ8",
    videoEmbedUrl: "https://www.youtube.com/embed/pR6E3v3YhQ8",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
  },
  {
    id: "10",
    title: "Living in the Spirit",
    pastor: "Pastor Emmanuel Okolo",
    date: "December 1, 2025",
    duration: "44 min",
    category: "Holy Spirit",
    thumbnail:
      "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?w=600&h=340&fit=crop",
    description:
      "Daily habits that help believers walk in sensitivity and power of the Holy Spirit.",
    videoUrl: "https://www.youtube.com/watch?v=6WZOxnYi4Cs",
    videoEmbedUrl: "https://www.youtube.com/embed/6WZOxnYi4Cs",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
  },
  {
    id: "11",
    title: "Victory Through Obedience",
    pastor: "Pastor Emmanuel Okolo",
    date: "November 24, 2025",
    duration: "43 min",
    category: "Faith",
    thumbnail:
      "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=600&h=340&fit=crop",
    description:
      "Obedience is a pathway to breakthrough. Learn to trust God beyond convenience.",
    videoUrl: "https://www.youtube.com/watch?v=v6jN2Q7iS3M",
    videoEmbedUrl: "https://www.youtube.com/embed/v6jN2Q7iS3M",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
  },
  {
    id: "12",
    title: "A Life of Worship",
    pastor: "Pastor Emmanuel Okolo",
    date: "November 17, 2025",
    duration: "36 min",
    category: "Worship",
    thumbnail:
      "https://images.unsplash.com/photo-1459180129673-eefb56f79b45?w=600&h=340&fit=crop",
    description:
      "Go beyond songs and discover what it means to live every day as an act of worship.",
    videoUrl: "https://www.youtube.com/watch?v=nY2VxAq2vks",
    videoEmbedUrl: "https://www.youtube.com/embed/nY2VxAq2vks",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
  },
];
