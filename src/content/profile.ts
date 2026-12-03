import type { Profile } from './schema'

export const profile: Profile = {
  name: 'Zack Kouba',
  // TODO(zack): your headline as you'd want it on a résumé.
  headline: 'Software developer',
  // TODO(zack): one plain sentence on what you build and for whom.
  oneLiner:
    'I build web apps and the APIs behind them, and I like shipping things people use every day.',
  // TODO(zack): city and state.
  location: 'City, ST',
  timezone: 'America/Chicago',
  // TODO(zack): what you're working on or learning right now.
  currently: 'Rebuilding this site and training for my first Ironman.',
  // TODO(zack): the public address you want people to use.
  email: 'hello@zackkouba.com',
  githubUser: 'zackkouba',
  linkedinUrl: 'https://www.linkedin.com/in/zack-kouba/',
  // TODO(zack): two or three short paragraphs about you.
  bio: [
    'I’m a software developer who likes the whole path from an idea to something running in production: the interface, the API, the database, and the deploy.',
    'Outside of work I’m training for an Ironman, which has taught me more about steady, measurable progress than any sprint retro.',
  ],
  // TODO(zack): how you like to work, in your own words.
  howIWork: [
    'Start with the smallest version that someone can actually use.',
    'Write the test that proves it works before calling it done.',
    'Leave the codebase easier to change than I found it.',
  ],
}
