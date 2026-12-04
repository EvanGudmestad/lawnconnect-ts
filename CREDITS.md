# Credits

Every photo, icon set and font on the LawnConnect site, where it came from,
and the license that lets us use it. All of them are free to use. None is
watermarked, and none is an Unsplash+ (paid) image.

When you add or replace an asset, add a row here in the same commit.

## Photos

All photos were downloaded from Unsplash (not hotlinked), cropped to 3:2, and
saved as AVIF and WebP at 480, 960 and 1440 pixels wide in
`frontend/src/assets/photos/`. Alt text lives in `frontend/src/lib/photos.ts`.

| File                             | Where it's used                                          | Photographer | Source                                                                                                                                   | License                                          |
| -------------------------------- | -------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `hero-*.avif`, `hero-*.webp`     | Home page hero                                           | sydney Rae   | [unsplash.com/photos/zUT8Vv6pJbk](https://unsplash.com/photos/a-man-mows-the-lawn-with-a-riding-mower-zUT8Vv6pJbk)                       | [Unsplash License](https://unsplash.com/license) |
| `frontend/public/og-image.jpg`   | Link previews (1200×630 crop of the hero photo)          | sydney Rae   | same as above                                                                                                                            | [Unsplash License](https://unsplash.com/license) |
| `crew-*.avif`, `crew-*.webp`     | Home "Have a mower?" section; provider sign-up           | Kenny Perez  | [unsplash.com/photos/BKBRtbcjlxI](https://unsplash.com/photos/two-men-mowing-and-trimming-a-residential-lawn-BKBRtbcjlxI)                | [Unsplash License](https://unsplash.com/license) |
| `office-*.avif`, `office-*.webp` | Home "More than one property?" section; customer sign-up | Ellen Qin    | [unsplash.com/photos/i5ZQDTVq7gI](https://unsplash.com/photos/modern-white-building-with-large-glass-windows-and-green-lawn-i5ZQDTVq7gI) | [Unsplash License](https://unsplash.com/license) |

The Unsplash License allows free commercial and non-commercial use without
asking or crediting, but it does not allow selling the photos unaltered or
implying that the people or brands in them endorse LawnConnect. The mower in
the hero photo shows its maker's logo; that is part of the original photo and
is not an endorsement.

## Icons

| Set                                                    | Where it's used                                                   | Author              | Source                           | License                                                         |
| ------------------------------------------------------ | ----------------------------------------------------------------- | ------------------- | -------------------------------- | --------------------------------------------------------------- |
| Lucide (`lucide-react`)                                | Every icon in the app, including the FAQ chevron (`ChevronRight`) | Lucide contributors | [lucide.dev](https://lucide.dev) | [ISC](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| LawnConnect logo and favicon (`frontend/public/*.svg`) | Header, footer, browser tab                                       | LawnConnect         | made for this project            | Ours                                                            |

## Fonts

Installed from npm through Fontsource and served from our own site.

| Font                  | Designer                                                                                   | Package                          | License                                                  |
| --------------------- | ------------------------------------------------------------------------------------------ | -------------------------------- | -------------------------------------------------------- |
| Fraunces (headings)   | The Fraunces Project Authors ([Undercase Type](https://github.com/undercasetype/Fraunces)) | `@fontsource-variable/fraunces`  | [SIL Open Font License 1.1](https://openfontlicense.org) |
| Work Sans (body text) | The Work Sans Project Authors ([Wei Huang](https://github.com/weiweihuanghuang/Work-Sans)) | `@fontsource-variable/work-sans` | [SIL Open Font License 1.1](https://openfontlicense.org) |

## Video

None. The site has no video.
