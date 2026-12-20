import { test, expect } from '@jest/globals';
import data from '../data/cards.json';
import { sessionOrder, markCard, deckStats, Deck } from '../src/review';

const deck = (data.decks as Deck[])[0];

test('review cards come first, known cards last', () => {
  let p = markCard({}, deck.cards[0].id, 'known');
  p = markCard(p, deck.cards[2].id, 'review');
  const order = sessionOrder(deck.cards, p).map((c) => c.id);
  expect(order[0]).toBe(deck.cards[2].id);
  expect(order[order.length - 1]).toBe(deck.cards[0].id);
});

test('markCard does not mutate the previous progress', () => {
  const p0 = {};
  const p1 = markCard(p0, 'x', 'known');
  expect(p0).toEqual({});
  expect(p1).toEqual({ x: 'known' });
});

test('deckStats counts known, review and unseen', () => {
  const p = markCard(markCard({}, deck.cards[0].id, 'known'), deck.cards[1].id, 'review');
  expect(deckStats(deck, p)).toEqual({ total: 4, known: 1, review: 1, unseen: 2 });
});

test('every card has a unique id and non-empty text', () => {
  const all = (data.decks as Deck[]).flatMap((d) => d.cards);
  expect(new Set(all.map((c) => c.id)).size).toBe(all.length);
  all.forEach((c) => { expect(c.q.trim()).not.toBe(''); expect(c.a.trim()).not.toBe(''); });
});
