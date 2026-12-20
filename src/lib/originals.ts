export const originals = [
  {
    slug: 'glow-orchard', name: 'Glow Orchard',
    intro: 'Turn a sleepy orchard into a grid of glowing fruit. Each tap flips a cross of lights. Can you finish all 12 boards in the fewest taps?',
    controls: 'Tap a fruit or move between fruit with Tab and press Enter or Space. A tap changes the selected fruit and its immediate neighbors above, below, left and right. Orange fruit with a star are lit. Purple fruit are asleep. Make the entire orchard glow.',
    example: 'On level 1, tap the right fruit in the middle row (C2), then the middle fruit in the bottom row (B3). The center and bottom right switch twice. They finish exactly as they started. Reverse the order and you still win in two moves.',
    plan: 'Read columns from A on the left and rows from 1 at the top. Once you choose your first row of taps, work downwards. For each dark fruit, tap directly below it. That is the only remaining tap that can fix it without disturbing an earlier row.',
    stuck: 'If dark fruit remain on the last row, change your first row and chase the lights down again. There are only eight possible first rows on a three-column board. Tapping the same fruit twice cancels both taps, even if other moves come between them.',
    alt: 'A partly lit orchard with glowing orange fruit and dim purple fruit'
  },
  {
    slug: 'tide-courier', name: 'Tide Courier',
    intro: 'Deliver the mail across 12 island puzzles. Catch every letter and bring the boat to a stop at the lighthouse in as few crossings as possible.',
    controls: 'Swipe across the water, tap the direction buttons or focus the sea and use the arrow keys. The boat sails in a straight line until an island or a map edge stops it. It collects letters anywhere along that line. To win you must stop on the lighthouse after collecting them all.',
    example: 'On level 1, sail left, right, up, then left. The first turn looks like a detour, but you keep every letter you have crossed. The return trip puts the boat on the line for the approach from the right.',
    plan: 'Work backwards from the lighthouse. A winning arrival must have an island or edge just beyond the tower. Trace that approach in reverse until you find a square where you can stop after a perpendicular move. Look for letters you can collect on the way there.',
    stuck: 'Crossing a lighthouse does not count as docking. If you keep passing it, try another approach. When two routes reach the same square, compare the envelopes that are still visible. The route with fewer envelopes left may save a whole crossing.',
    alt: 'A red sailboat navigating past rocky islands to pick up mail for a lighthouse'
  }
];
