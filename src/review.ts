export type Card = { id: string; q: string; a: string };
export type Deck = { id: string; title: string; cards: Card[] };
export type Mark = 'known' | 'review';
export type Progress = Record<string, Mark>;

/** Order for a study session: "review" cards first, then unseen, then known. */
export function sessionOrder(cards: Card[], progress: Progress): Card[] {
  const rank = (c: Card) =>
    progress[c.id] === 'review' ? 0 : progress[c.id] === undefined ? 1 : 2;
  return cards
    .map((c, i) => ({ c, i }))
    .sort((x, y) => rank(x.c) - rank(y.c) || x.i - y.i)
    .map((x) => x.c);
}

export function markCard(progress: Progress, cardId: string, mark: Mark): Progress {
  return { ...progress, [cardId]: mark };
}

export function deckStats(deck: Deck, progress: Progress) {
  const known = deck.cards.filter((c) => progress[c.id] === 'known').length;
  const review = deck.cards.filter((c) => progress[c.id] === 'review').length;
  return { total: deck.cards.length, known, review, unseen: deck.cards.length - known - review };
}
