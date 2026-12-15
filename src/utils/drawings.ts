// My line drawings (src/assets/drawings), ready to use with <Image>.
import type { ImageMetadata } from 'astro';
import beetle from '../assets/drawings/beetle.png';
import board from '../assets/drawings/board.png';
import cyberdeck from '../assets/drawings/cyberdeck.png';
import cyberdeckDock from '../assets/drawings/cyberdeck_dock.png';
import fern from '../assets/drawings/fern.png';
import mushroom from '../assets/drawings/mushroom.png';
import trees from '../assets/drawings/trees.png';
import watch from '../assets/drawings/watch.png';

export const drawings = {
  beetle,
  board,
  cyberdeck,
  cyberdeckDock,
  fern,
  mushroom,
  trees,
  watch,
};

// A post without a heroImage gets a drawing that matches its first known tag
const drawingPerTag: Record<string, ImageMetadata> = {
  concept: board,
  cyberdeck: cyberdeck,
  hardware: cyberdeckDock,
  watch: watch,
  ai: beetle,
  web: board,
  feedback: mushroom,
};

// ...or, without a matching tag, one of these (based on the post number)
const otherDrawings = [fern, mushroom, beetle, watch, cyberdeck, board];

export function drawingForPost(tags: string[], number: number): ImageMetadata {
  const tag = tags.find((t) => t in drawingPerTag);
  return tag ? drawingPerTag[tag] : otherDrawings[number % otherDrawings.length];
}
