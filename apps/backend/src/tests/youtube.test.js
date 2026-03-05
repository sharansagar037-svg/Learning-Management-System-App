const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeYoutubeId } = require('../utils/youtube');

test('normalize youtube short url', () => {
  assert.equal(normalizeYoutubeId('https://youtu.be/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
});

test('normalize youtube watch url', () => {
  assert.equal(normalizeYoutubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
});

test('reject invalid youtube input', () => {
  assert.equal(normalizeYoutubeId('not_a_valid_youtube_link'), null);
});
