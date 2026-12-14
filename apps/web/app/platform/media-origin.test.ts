import { SITE_URL } from '@lumen/domain';
import { afterEach, describe, expect, it } from 'vitest';
import { imageSrc, setBundledMedia } from './media-origin';

const media = { concepts: { concept_x: { discover: 'aaa' } }, topics: { space: 'ttt' } };

describe('imageSrc (D35)', () => {
  afterEach(() => {
    setBundledMedia(null);
  });

  it('loads every picture locally on the website and in an app on its own content', () => {
    expect(
      imageSrc('/media/x/discover.webp?v=new', { conceptId: 'concept_x', slot: 'discover' }, 'new'),
    ).toBe('/media/x/discover.webp?v=new');
  });

  it('loads pictures the app carries from its own files', () => {
    setBundledMedia(media);
    expect(
      imageSrc('/media/x/discover.webp?v=aaa', { conceptId: 'concept_x', slot: 'discover' }, 'aaa'),
    ).toBe('/media/x/discover.webp?v=aaa');
    expect(imageSrc('/media/topics/space.webp?v=ttt', { topicId: 'space' }, 'ttt')).toBe(
      '/media/topics/space.webp?v=ttt',
    );
  });

  it('loads new or replaced pictures from the live site', () => {
    setBundledMedia(media);
    expect(
      imageSrc('/media/x/discover.webp?v=bbb', { conceptId: 'concept_x', slot: 'discover' }, 'bbb'),
    ).toBe(`${SITE_URL}/media/x/discover.webp?v=bbb`);
    expect(
      imageSrc('/media/y/review.webp?v=c', { conceptId: 'concept_y', slot: 'review' }, 'c'),
    ).toBe(`${SITE_URL}/media/y/review.webp?v=c`);
  });
});
