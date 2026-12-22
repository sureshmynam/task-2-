export type QuoteCategory =
  | 'Motivational'
  | 'Inspirational'
  | 'Success'
  | 'Happiness'
  | 'Life';

export interface Quote {
  text: string;
  author: string;
  category: QuoteCategory;
}

export const QUOTES: Quote[] = [
  // Motivational (11)
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', category: 'Motivational' },
  { text: "Don't watch the clock; do what it does. Keep going.", author: 'Sam Levenson', category: 'Motivational' },
  { text: 'The future depends on what you do today.', author: 'Mahatma Gandhi', category: 'Motivational' },
  { text: 'Start where you are. Use what you have. Do what you can.', author: 'Arthur Ashe', category: 'Motivational' },
  { text: "It always seems impossible until it's done.", author: 'Nelson Mandela', category: 'Motivational' },
  { text: 'Push yourself, because no one else is going to do it for you.', author: 'Unknown', category: 'Motivational' },
  { text: 'Great things never come from comfort zones.', author: 'Roy T. Bennett', category: 'Motivational' },
  { text: 'Dream it. Wish it. Do it.', author: 'Unknown', category: 'Motivational' },
  { text: "Believe you can and you're halfway there.", author: 'Theodore Roosevelt', category: 'Motivational' },
  { text: 'Action is the foundational key to all success.', author: 'Pablo Picasso', category: 'Motivational' },
  { text: "Your limitation—it's only your imagination.", author: 'Unknown', category: 'Motivational' },

  // Inspirational (11)
  { text: 'In the middle of every difficulty lies opportunity.', author: 'Albert Einstein', category: 'Inspirational' },
  { text: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.', author: 'Ralph Waldo Emerson', category: 'Inspirational' },
  { text: 'Be the change that you wish to see in the world.', author: 'Mahatma Gandhi', category: 'Inspirational' },
  { text: "Everything you've ever wanted is on the other side of fear.", author: 'George Addair', category: 'Inspirational' },
  { text: 'Light tomorrow with today.', author: 'Elizabeth Barrett Browning', category: 'Inspirational' },
  { text: 'Turn your wounds into wisdom.', author: 'Oprah Winfrey', category: 'Inspirational' },
  { text: 'You are never too old to set another goal or to dream a new dream.', author: 'C.S. Lewis', category: 'Inspirational' },
  { text: 'Act as if what you do makes a difference. It does.', author: 'William James', category: 'Inspirational' },
  { text: 'Keep your face always toward the sunshine—and shadows will fall behind you.', author: 'Walt Whitman', category: 'Inspirational' },
  { text: "Nothing is impossible. The word itself says 'I'm possible!'", author: 'Audrey Hepburn', category: 'Inspirational' },
  { text: "Stars can't shine without darkness.", author: 'D.H. Sidebottom', category: 'Inspirational' },

  // Success (11)
  { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill', category: 'Success' },
  { text: 'Success usually comes to those who are too busy to be looking for it.', author: 'Henry David Thoreau', category: 'Success' },
  { text: "Don't be afraid to give up the good to go for the great.", author: 'John D. Rockefeller', category: 'Success' },
  { text: "Opportunities don't happen. You create them.", author: 'Chris Grosser', category: 'Success' },
  { text: 'I find that the harder I work, the more luck I seem to have.', author: 'Thomas Jefferson', category: 'Success' },
  { text: 'Success is walking from failure to failure with no loss of enthusiasm.', author: 'Winston Churchill', category: 'Success' },
  { text: 'The secret of success is to do the common thing uncommonly well.', author: 'John D. Rockefeller Jr.', category: 'Success' },
  { text: 'Fall seven times and stand up eight.', author: 'Japanese Proverb', category: 'Success' },
  { text: 'Quality is not an act, it is a habit.', author: 'Aristotle', category: 'Success' },
  { text: 'If you want to achieve greatness stop asking for permission.', author: 'Unknown', category: 'Success' },
  { text: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney', category: 'Success' },

  // Happiness (11)
  { text: 'Happiness is not something ready made. It comes from your own actions.', author: 'Dalai Lama', category: 'Happiness' },
  { text: 'For every minute you are angry you lose sixty seconds of happiness.', author: 'Ralph Waldo Emerson', category: 'Happiness' },
  { text: 'The purpose of our lives is to be happy.', author: 'Dalai Lama', category: 'Happiness' },
  { text: 'Happiness depends upon ourselves.', author: 'Aristotle', category: 'Happiness' },
  { text: 'Joy is not in things; it is in us.', author: 'Richard Wagner', category: 'Happiness' },
  { text: 'Count your age by friends, not years. Count your life by smiles, not tears.', author: 'John Lennon', category: 'Happiness' },
  { text: 'The most wasted of days is one without laughter.', author: 'E.E. Cummings', category: 'Happiness' },
  { text: 'Enjoy the little things, for one day you may look back and realize they were the big things.', author: 'Robert Brault', category: 'Happiness' },
  { text: 'Gratitude turns what we have into enough.', author: 'Aesop', category: 'Happiness' },
  { text: 'Smile, breathe, and go slowly.', author: 'Thich Nhat Hanh', category: 'Happiness' },
  { text: 'Happiness is a warm puppy and a quiet mind.', author: 'Charles M. Schulz', category: 'Happiness' },

  // Life (11)
  { text: "Life is what happens when you're busy making other plans.", author: 'John Lennon', category: 'Life' },
  { text: 'Get busy living or get busy dying.', author: 'Stephen King', category: 'Life' },
  { text: 'You only live once, but if you do it right, once is enough.', author: 'Mae West', category: 'Life' },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: 'Robert Frost', category: 'Life' },
  { text: 'Life is really simple, but we insist on making it complicated.', author: 'Confucius', category: 'Life' },
  { text: 'Life is either a daring adventure or nothing at all.', author: 'Helen Keller', category: 'Life' },
  { text: 'To live is the rarest thing in the world. Most people exist, that is all.', author: 'Oscar Wilde', category: 'Life' },
  { text: 'The unexamined life is not worth living.', author: 'Socrates', category: 'Life' },
  { text: 'Live in the sunshine, swim the sea, drink the wild air.', author: 'Ralph Waldo Emerson', category: 'Life' },
  { text: "Life shrinks or expands in proportion to one's courage.", author: 'Anais Nin', category: 'Life' },
  { text: 'Every moment is a fresh beginning.', author: 'T.S. Eliot', category: 'Life' },
];
