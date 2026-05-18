import { cleanContent } from './cleanContent';

describe('cleanContent', () => {
  it('returns null when content is null', () => {
    expect(cleanContent(null)).toBeNull();
  });

  it('returns null when content is an empty string', () => {
    expect(cleanContent('')).toBeNull();
  });

  it('strips the NewsAPI chars suffix', () => {
    expect(cleanContent('Article content here. [+500 chars]')).toBe(
      'Article content here.',
    );
  });

  it('returns the content unchanged when there is no suffix', () => {
    expect(cleanContent('Article content here.')).toBe('Article content here.');
  });

  it('returns null when content is only a suffix', () => {
    expect(cleanContent('[+500 chars]')).toBeNull();
  });
});
