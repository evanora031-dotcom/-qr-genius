import assert from 'node:assert/strict';
import { test } from 'node:test';
import { faqByLanguage } from '../src/content/faq';

test('each supported language has at least twelve distinct FAQ entries', () => {
  for (const [language, items] of Object.entries(faqByLanguage)) {
    assert.ok(items.length >= 12, language + ' should have at least twelve questions');
    assert.equal(new Set(items.map(item => item.id)).size, items.length, language + ' has duplicate FAQ IDs');
    assert.equal(new Set(items.map(item => item.question)).size, items.length, language + ' has duplicate FAQ questions');
    for (const item of items) {
      assert.ok(item.question.trim().length > 10, language + ' has an empty or unclear question');
      assert.ok(item.answer.trim().length > 30, language + ' has an incomplete answer');
      assert.ok(['general', 'print', 'security', 'technical'].includes(item.category));
    }
  }
});
