# jiangfan.us

This is Fan Jiang's research homepage. It is hosted for free on **GitHub Pages**. Each time you commit a change on github.com, the site rebuilds itself and the change shows up at https://jiangfan.us within about a minute. You don't need to install anything.

## Adding a publication or patent

1. On github.com, open **`_data/publications.yml`** and click the ✏️ (Edit) button.
2. Copy an existing entry, paste it at the top, and edit it:
   ```yaml
   - year: 2026
     type: paper          # paper  or  patent
     citation: '**F. Jiang**, A. Coauthor, Title of the paper, Conference/Journal'
     pdf: /assets/papers/2026_my_paper.pdf     # optional
     link: https://doi.org/...                 # optional
   ```
   - The `citation` line uses Markdown: `**text**` shows as **bold**.
   - If the citation contains an apostrophe `'`, type it twice: `''`.
   - The page sorts entries by year automatically, so their order in the file doesn't matter.
3. Click **Commit changes**.

To attach a PDF:
1. Open the **`assets/papers/`** folder on github.com.
2. Click **Add file → Upload files**, then commit.
3. Set the entry's `pdf:` to `/assets/papers/<file name>`.

Keep file names free of spaces, for example `2026_jiang_vit.pdf`.

## Adding news

Edit **`_data/news.yml`** and add an entry at the top:
```yaml
- date: "Dec 2026"
  text: "Invited talk at ... [slides](/assets/papers/talk.pdf)"
```
The home page shows the 8 newest items.

## Adding a research highlight (home page cards)

Edit **`_data/highlights.yml`** and add an entry at the top:
```yaml
- title: My new method for ...
  authors: Jiang et al.
  year: 2026
  venue: IMAGE            # optional badge
  pdf: /assets/papers/2026_new.pdf
  images:                 # first image is the card picture; click opens all of them
  - /assets/papers/2026_new_fig1.png
  caption: One or two sentences about the figure.
```
Leave out `images` to get a patterned placeholder, and add `status: In press` for a badge.

## The animated header

The seismic animation at the top of the home page is drawn live by `assets/js/site.js`, so no video is involved. The headline numbers (patents, publications, years) are counted automatically from `_data/publications.yml`.

## Editing a page

Each page is a Markdown file, and you can edit any of them on github.com:

| Page | File |
|---|---|
| Home | `index.md` |
| Projects | `projects.md` |
| Each project | `projects/*.md` |
| Seismic Imaging & Inversion | `imaging.md` |
| Certificates | `certificates.md` |

- **Images:** upload them to `assets/` (any subfolder), then add them to a page with `![caption](/assets/.../image.png)`.
- **Menu:** edit `_data/navigation.yml`.
- **Site title or tagline:** edit `_config.yml`.

## If something goes wrong

- **The site didn't update:** open the repository's **Actions** tab and click the failed (red ❌) build to see which file and line caused it. It's usually a YAML indentation slip or an unmatched quote.
- **Undoing a change:** every commit is saved in the history. Open the file, click **History**, and restore the earlier version.

## How it's built

The site uses Jekyll, the static site generator built into GitHub Pages. The page design is in `_layouts/` and `_includes/`, and the styling is in `assets/css/style.css`. The content was migrated from the old WordPress site in December 2026, and the pages keep their old URLs.
