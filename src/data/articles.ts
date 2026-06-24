export interface ArticleSection {
  heading: string;
  paragraph: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  videoTitle: string;
  videoEmbedUrl: string;
  scripture: string;
  quote: string;
  sections: ArticleSection[];
}

export const articles: Article[] = [
  {
    id: "1",
    title: "The Power of Morning Devotion: Starting Your Day with God",
    excerpt:
      "Discover how a consistent morning devotion can transform your spiritual life and set the tone for a victorious day ahead.",
    subtitle:
      "Build a daily rhythm with Scripture, prayer, and reflection so your mornings begin with clarity, peace, and purpose.",
    author: "Pastor Emmanuel Okolo",
    date: "February 5, 2026",
    readTime: "5 min read",
    category: "Devotional",
    image:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1400&h=900&fit=crop",
    videoTitle: "Morning Devotion Teaching",
    videoEmbedUrl: "https://www.youtube.com/embed/4JjBo5X61tY",
    scripture: "Lamentations 3:22-23",
    quote: "\"His mercies are new every morning; great is Your faithfulness.\"",
    sections: [
      {
        heading: "Start With Intention",
        paragraph:
          "A consistent morning devotion can transform your spiritual life and set the tone for a victorious day ahead. When the first part of your day belongs to God, your perspective shifts from pressure to purpose.",
      },
      {
        heading: "Build a Practical Rhythm",
        paragraph:
          "Begin by setting aside a quiet time each morning, free from distractions. Read a passage of Scripture, meditate on its meaning, and spend time in prayer. Journaling your thoughts and prayers can also deepen your connection with God.",
      },
      {
        heading: "Choose Consistency Over Perfection",
        paragraph:
          "Even on busy days, a few focused moments with God can make a significant difference. Let your morning devotion become a daily wellspring of strength, wisdom, and peace.",
      },
    ],
  },
  {
    id: "2",
    title: "Understanding the Prophetic: Hearing God's Voice Today",
    excerpt:
      "Learn how to position yourself to hear from God in a world full of distractions and competing voices.",
    subtitle:
      "Spiritual sensitivity grows when you cultivate Scripture, stillness, and obedience in everyday life.",
    author: "Pastor Emmanuel Okolo",
    date: "January 28, 2026",
    readTime: "7 min read",
    category: "Teaching",
    image:
      "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1400&h=900&fit=crop",
    videoTitle: "Hearing God's Voice Clearly",
    videoEmbedUrl: "https://www.youtube.com/embed/Gchf0wB4s6Y",
    scripture: "John 10:27",
    quote: "\"My sheep hear My voice, and I know them, and they follow Me.\"",
    sections: [
      {
        heading: "Discernment Begins in Scripture",
        paragraph:
          "God never contradicts His Word. If you desire clarity in hearing Him, anchor your heart in the Bible daily. Scripture becomes your filter for every impression and instruction.",
      },
      {
        heading: "Create Space for Stillness",
        paragraph:
          "Noise is one of the biggest barriers to spiritual hearing. Develop moments of silence where your mind settles and your heart is attentive. A listening posture often reveals what rushing conceals.",
      },
      {
        heading: "Confirm Through Obedience",
        paragraph:
          "Spiritual confidence grows as you obey what God has already made clear. Faithful response to small promptings prepares you for weightier assignments.",
      },
    ],
  },
  {
    id: "3",
    title: "Raising Godly Children in a Digital Age",
    excerpt:
      "Practical biblical principles for nurturing your children's faith in an increasingly tech-driven world.",
    subtitle:
      "Discipleship at home requires intentional conversations, healthy boundaries, and consistent modeling.",
    author: "Ministry Team",
    date: "January 21, 2026",
    readTime: "6 min read",
    category: "Family",
    image:
      "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=1400&h=900&fit=crop",
    videoTitle: "Parenting With Biblical Wisdom",
    videoEmbedUrl: "https://www.youtube.com/embed/pR6E3v3YhQ8",
    scripture: "Deuteronomy 6:6-7",
    quote:
      "\"Teach them diligently to your children, and shall talk of them when you sit in your house.\"",
    sections: [
      {
        heading: "Model the Faith You Teach",
        paragraph:
          "Children often imitate before they understand. Let your prayer life, speech, and decisions reflect Christ consistently at home.",
      },
      {
        heading: "Set Digital Boundaries With Wisdom",
        paragraph:
          "Technology is a tool, not a master. Establish screen rhythms, content standards, and open dialogue so your children can grow in discernment, not fear.",
      },
      {
        heading: "Make Discipleship Daily",
        paragraph:
          "Use ordinary moments like meals, school runs, and bedtime to teach biblical truth. Small, regular conversations shape a lasting spiritual foundation.",
      },
    ],
  },
  {
    id: "4",
    title: "The Art of Spiritual Warfare: Strategies for Victory",
    excerpt:
      "Equip yourself with biblical strategies to stand firm against the schemes of the enemy and walk in victory.",
    subtitle:
      "Victory is not accidental. It comes through identity in Christ, disciplined prayer, and the authority of God's Word.",
    author: "Pastor Emmanuel Okolo",
    date: "January 14, 2026",
    readTime: "8 min read",
    category: "Spiritual Growth",
    image:
      "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1400&h=900&fit=crop",
    videoTitle: "Spiritual Warfare Strategies",
    videoEmbedUrl: "https://www.youtube.com/embed/6WZOxnYi4Cs",
    scripture: "Ephesians 6:11",
    quote: "\"Put on the whole armor of God, that you may stand.\"",
    sections: [
      {
        heading: "Know Your Position in Christ",
        paragraph:
          "Spiritual warfare starts with identity. You fight from victory, not for victory, because Jesus has already triumphed over darkness.",
      },
      {
        heading: "Pray With Precision",
        paragraph:
          "General prayers can be sincere, but targeted prayers are strategic. Pray with Scripture, address specific battles, and remain persistent in intercession.",
      },
      {
        heading: "Guard Your Mind and Mouth",
        paragraph:
          "Your thoughts and words shape spiritual atmosphere. Reject agreement with fear and declare what God has said over your life and family.",
      },
    ],
  },
  {
    id: "5",
    title: "Stewardship: Managing God's Resources Wisely",
    excerpt:
      "A comprehensive look at what the Bible says about managing our finances, time, and talents for God's glory.",
    subtitle:
      "Stewardship is worship in action: faithfully managing what belongs to God with excellence and integrity.",
    author: "Ministry Team",
    date: "January 7, 2026",
    readTime: "6 min read",
    category: "Finance",
    image:
      "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=1400&h=900&fit=crop",
    videoTitle: "Biblical Stewardship Guide",
    videoEmbedUrl: "https://www.youtube.com/embed/v6jN2Q7iS3M",
    scripture: "1 Corinthians 4:2",
    quote: "\"It is required in stewards that one be found faithful.\"",
    sections: [
      {
        heading: "Everything Starts With Ownership",
        paragraph:
          "Biblical stewardship begins by recognizing that all we have comes from God. This mindset shifts us from entitlement to gratitude and responsibility.",
      },
      {
        heading: "Budget With Purpose",
        paragraph:
          "A plan for your money reflects a plan for your mission. Prioritize generosity, essentials, and long-term faithfulness over impulsive spending.",
      },
      {
        heading: "Invest Your Time and Gifts",
        paragraph:
          "Stewardship extends beyond money. Use your schedule and abilities to serve people, build the local church, and advance God's kingdom.",
      },
    ],
  },
  {
    id: "6",
    title: "Community: Why the Local Church Still Matters",
    excerpt:
      "Exploring the vital role of the local church in every believer's spiritual growth and community impact.",
    subtitle:
      "Healthy church community provides discipleship, accountability, mission, and belonging for every generation.",
    author: "Pastor Emmanuel Okolo",
    date: "December 31, 2025",
    readTime: "5 min read",
    category: "Church Life",
    image:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1400&h=900&fit=crop",
    videoTitle: "Why Church Community Matters",
    videoEmbedUrl: "https://www.youtube.com/embed/nY2VxAq2vks",
    scripture: "Hebrews 10:24-25",
    quote: "\"Do not neglect meeting together, as is the habit of some.\"",
    sections: [
      {
        heading: "We Grow Better Together",
        paragraph:
          "Spiritual maturity was never meant to be a solo journey. In community, believers are encouraged, corrected, and strengthened in love.",
      },
      {
        heading: "The Church Forms Mission",
        paragraph:
          "Local church life equips people for ministry inside and outside the building. As we gather and scatter, the gospel reaches neighborhoods and nations.",
      },
      {
        heading: "Belonging Creates Resilience",
        paragraph:
          "In difficult seasons, committed community keeps faith alive. Shared prayer, practical support, and biblical fellowship help believers endure with hope.",
      },
    ],
  },
];
