export type Memory = { year: string; title: string; description: string }

export type Sister = {
  id: string
  name: string
  nickname?: string
  profilePhoto: string
  photos: string[]
  shortMessage: string
  longMessage: string
  qualities: string[]
  memories: Memory[]
  finalSurprise: string
}

// Replace the names, messages, and image URLs below with your real memories.
// For local photos, put files in public/photos and use a path such as "/photos/anu-1.jpg".
export const sisters: Sister[] = [
  {
    id: 'amisha', name: 'Amisha Didi',
    profilePhoto: '/photos/1000163941.jpg',
    photos: ['/photos/1000163941.jpg', '/photos/1000163939.jpg', '/photos/1000163937.jpg', '/photos/1000163916.jpg'],
    shortMessage: 'You make every home feel warmer.',
    longMessage: 'No matter how much life changes, you will always be one of my safest places. Thank you for every laugh, every little fight, and every time you quietly made things better.',
    qualities: ['Softest heart', 'My biggest cheerleader', 'Beautifully brave'],
    memories: [{ year: 'Always', title: 'Our secret laughs', description: 'The kind that make our stomachs hurt and nobody else understands.' }, { year: 'Forever', title: 'Home in you', description: 'Every ordinary day felt special because you were in it.' }, { year: 'Today', title: 'A new promise', description: 'I will always stand beside you, just as you have for me.' }],
    finalSurprise: 'Amisha Didi, you are loved more deeply than these words can hold. Happy Raksha Bandhan, meri sunshine. ❤️'
  },
  {
    id: 'anushka', name: 'Anushka Didi',
    profilePhoto: '/photos/anushka-1.jpg',
    photos: ['/photos/anushka-1.jpg', '/photos/anushka-2.jpg', '/photos/anushka-3.jpg', '/photos/anushka-4.jpg'],
    shortMessage: 'Your smile is a little bit of magic.',
    longMessage: 'You bring colour, honesty, and a wonderful kind of chaos everywhere you go. Never forget how capable you are, and how proudly I will always watch you shine.',
    qualities: ['Endlessly joyful', 'Fearlessly herself', 'Full of light'],
    memories: [{ year: 'Then', title: 'Tiny adventures', description: 'Turning the smallest plans into stories we still remember.' }, { year: 'Now', title: 'Your bright ideas', description: 'You remind all of us to dream a little bigger.' }, { year: 'Always', title: 'My promise', description: 'I will be there for every version of your future.' }],
    finalSurprise: 'Anushka Didi, keep lighting up every room you enter. Your brother is always in your corner. ✨'
  },
  {
    id: 'aaratrika', name: 'Aaratrika',
    profilePhoto: '/photos/1000163956.jpg',
    photos: ['/photos/1000163956.jpg', '/photos/1000163951.jpg', '/photos/1000163954.jpg'],
    shortMessage: 'Family is better with your calm, kind presence.',
    longMessage: 'Your warmth, wisdom, and quiet strength are gifts our whole family feels. I am lucky to call you my sister.',
    qualities: ['Thoughtful soul', 'Quiet strength', 'Pure kindness'],
    memories: [{ year: 'Childhood', title: 'Family celebrations', description: 'The house was fuller, louder, and happier with you there.' }, { year: 'Every visit', title: 'Easy conversations', description: 'The best bonds never need a reason to feel close.' }, { year: 'Forever', title: 'Our bond', description: 'A bond of love that will always feel close.' }],
    finalSurprise: 'Aaratrika, may life return to you every ounce of love and goodness you give. Happy Rakhi! 🌸'
  },
  {
    id: 'aishanya', name: 'Aishanya',
    profilePhoto: '/photos/1000163974.jpg',
    photos: ['/photos/1000163974.jpg', '/photos/1000163963.jpg', '/photos/1000163957.jpg'],
    shortMessage: 'Life is more fun with you in the story.',
    longMessage: 'Thank you for bringing your laughter, your big heart, and your beautiful energy to our family. Every shared memory with you is one I want to keep close.',
    qualities: ['Infectious laughter', 'Loyal friend', 'A heart of gold'],
    memories: [{ year: 'Every summer', title: 'Endless talking', description: 'Somehow, time always disappeared when we were together.' }, { year: 'Every festival', title: 'More joy', description: 'You make every celebration feel like a celebration.' }, { year: 'Always', title: 'One family', description: 'Distance cannot make this bond any smaller.' }],
    finalSurprise: 'Aishanya, thank you for being exactly who you are—unforgettable, irreplaceable, and so loved. 💗'
  },
  {
    id: 'adrika', name: 'Adrika', nickname: 'Heera',
    profilePhoto: '/photos/1000163953.jpg',
    photos: ['/photos/1000163953.jpg', '/photos/1000163955.jpg', '/photos/1000163952.jpg', '/photos/1000163949.jpg'],
    shortMessage: 'You are one of the sweetest parts of our family.',
    longMessage: 'Heera, I hope you always see yourself the way we see you: wonderful, capable, deeply loved, and meant for beautiful things. I am grateful for the sisterhood we share.',
    qualities: ['Gentle spirit', 'Wonderfully real', 'So loved'],
    memories: [{ year: 'Growing up', title: 'Little traditions', description: 'The familiar moments became our favourite ones.' }, { year: 'Every Rakhi', title: 'A thread and a promise', description: 'A small ritual carrying a huge amount of love.' }, { year: 'Ahead', title: 'More memories', description: 'The best stories are still waiting for us.' }],
    finalSurprise: 'Heera, wherever you go, remember there is a brother cheering for you with his whole heart. ❤️'
  }
]
