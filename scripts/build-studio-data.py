"""Build the /studio storefront data from the storefront works.json.

Reads docs/storefront-mockups/data/works.json (built from the ai-video-hustle
POSTING-LEDGER, docs/cpp/domo-cep-views.md and a yt-dlp read of @ramz_ai_short)
and writes src/data/studio-works.json with only the fields the /studio pages use.
Thumbnails in data/thumbs/ are copied to public/studio/thumbs/.

Usage: python -X utf8 scripts/build-studio-data.py [path/to/works.json]
Rerun after the SNS pane refreshes the numbers in works.json.
"""
import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'docs/storefront-mockups/data/works.json'
OUT = ROOT / 'src/data/studio-works.json'
THUMBS_OUT = ROOT / 'public/studio/thumbs'


def main() -> None:
    data = json.loads(SRC.read_text(encoding='utf-8'))
    THUMBS_OUT.mkdir(parents=True, exist_ok=True)
    works = []
    for w in data['works']:
        thumb = None
        if w.get('thumb'):
            src = SRC.parent / w['thumb']
            if src.is_file():
                shutil.copyfile(src, THUMBS_OUT / src.name)
                thumb = f'/studio/thumbs/{src.name}'
        works.append({
            'id': w['v_id'],
            'title': w['title'],
            'series': w['series'],
            'episode': w['episode'],
            'tool': w['tool'],
            'date': w['first_post_date'],
            'total': w['total_views'],
            'thumb': thumb,
            'posts': [{'ch': p['channel'], 'url': p['url'], 'views': p['views']} for p in w['posts']],
        })
    channels = {
        code: {'account': c['account'], 'views': c['views_sum'], 'followers': c['followers']}
        for code, c in data['channels'].items()
    }
    out = {'generated': data['generated'], 'channels': channels, 'works': works}
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    print(f'{len(works)} works, {sum(1 for w in works if w["thumb"])} thumbs -> {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
