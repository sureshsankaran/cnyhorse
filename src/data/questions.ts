/**
 * Quiz Questions Data
 * 
 * Contains 5 personality questions for the Chinese zodiac quiz.
 * Each question has 4 options with personality weights that map to zodiac animals.
 */

import { Question } from '../types';

export const questions: Question[] = [
  {
    id: 1,
    text: 'How do you typically approach new challenges?',
    options: [
      {
        text: 'I carefully analyze and plan before taking action',
        weights: { wisdom: 3, loyalty: 1, adaptability: 1 }
      },
      {
        text: 'I observe others first, then find my own creative solution',
        weights: { creativity: 3, wisdom: 1, adaptability: 1 }
      },
      {
        text: 'I dive in headfirst with confidence and energy',
        weights: { courage: 3, leadership: 2 }
      },
      {
        text: 'I take charge and lead others through the challenge',
        weights: { leadership: 3, courage: 2 }
      }
    ]
  },
  {
    id: 2,
    text: 'At a social gathering, you are most likely to:',
    options: [
      {
        text: 'Stay in the background and observe the conversations',
        weights: { wisdom: 2, adaptability: 2, creativity: 1 }
      },
      {
        text: 'Have deep conversations with a few close friends',
        weights: { loyalty: 3, wisdom: 1, creativity: 1 }
      },
      {
        text: 'Be the life of the party, making everyone laugh',
        weights: { creativity: 2, courage: 2, leadership: 1 }
      },
      {
        text: 'Organize activities and make sure everyone is included',
        weights: { leadership: 3, loyalty: 2 }
      }
    ]
  },
  {
    id: 3,
    text: 'When making important decisions, you rely most on:',
    options: [
      {
        text: 'Logic and careful analysis of all the facts',
        weights: { wisdom: 3, adaptability: 1, loyalty: 1 }
      },
      {
        text: 'My intuition and gut feelings',
        weights: { creativity: 2, wisdom: 2, courage: 1 }
      },
      {
        text: 'The advice and input from people I trust',
        weights: { loyalty: 3, wisdom: 1, adaptability: 1 }
      },
      {
        text: 'My own instincts and past experiences',
        weights: { courage: 2, leadership: 2, adaptability: 1 }
      }
    ]
  },
  {
    id: 4,
    text: 'What quality do you value most in yourself?',
    options: [
      {
        text: 'My reliability and dedication to those I care about',
        weights: { loyalty: 3, wisdom: 1, courage: 1 }
      },
      {
        text: 'My creativity and ability to see things differently',
        weights: { creativity: 3, adaptability: 2 }
      },
      {
        text: 'My ability to adapt and thrive in any situation',
        weights: { adaptability: 3, creativity: 1, courage: 1 }
      },
      {
        text: 'My courage and willingness to take bold action',
        weights: { courage: 3, leadership: 2 }
      }
    ]
  },
  {
    id: 5,
    text: 'When working in a team, you prefer to:',
    options: [
      {
        text: 'Support others quietly and ensure harmony',
        weights: { loyalty: 2, wisdom: 2, adaptability: 1 }
      },
      {
        text: 'Contribute unique ideas and creative solutions',
        weights: { creativity: 3, adaptability: 1, wisdom: 1 }
      },
      {
        text: 'Take the lead and coordinate the efforts',
        weights: { leadership: 3, courage: 2 }
      },
      {
        text: 'Work independently but stay committed to the goal',
        weights: { courage: 2, loyalty: 2, adaptability: 1 }
      }
    ]
  }
];
