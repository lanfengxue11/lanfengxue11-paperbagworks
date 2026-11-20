import os, glob, re

blog_dirs = [
    r'C:\Users\MSI\AccioWork\2026-09-04-11-01-23-046-1c20f82a\纸袋AI网站数据\public\blog',
    r'C:\Users\MSI\AccioWork\2026-09-04-11-01-23-046-1c20f82a\纸袋AI网站数据\blog'
]

for bdir in blog_dirs:
    if not os.path.exists(bdir):
        continue
    files = glob.glob(os.path.join(bdir, '*.html'))
    for f in files:
        with open(f, 'r', encoding='utf-8') as fp:
            c = fp.read()
        
        # Unify canonical and OpenGraph/Schema URLs to clean URLs
        c_new = c.replace('.paperbagworks.com/blog/', '.paperbagworks.com/blog/TEMP_PLACEHOLDER_')
        c_new = re.sub(r'\.paperbagworks\.com/blog/TEMP_PLACEHOLDER_([a-zA-Z0-9_\-]+)\.html', r'.paperbagworks.com/blog/\1', c_new)
        c_new = c_new.replace('.paperbagworks.com/blog/TEMP_PLACEHOLDER_', '.paperbagworks.com/blog/')
        
        # For the top-ranking audit checklist post, optimize title and meta description
        if 'china-paper-bag-supplier-audit-checklist' in f:
            c_new = re.sub(
                r'<title>.*?</title>',
                '<title>China Paper Bag Supplier Audit Checklist: 12 Factory Documents to Verify | Paper Bag Works</title>',
                c_new
            )
            c_new = re.sub(
                r'<meta name="description" content=".*?">',
                '<meta name="description" content="Download the 2026 China Paper Bag Supplier Audit Checklist. Verify business licenses, FSC &amp; ISO certificates, bank beneficiary and factory OQC reports before custom wholesale ordering.">',
                c_new
            )
            c_new = re.sub(
                r'<meta name="title" content=".*?">',
                '<meta name="title" content="China Paper Bag Supplier Audit Checklist: 12 Factory Documents to Verify | Paper Bag Works">',
                c_new
            )
            c_new = re.sub(
                r'<meta property="og:title" content=".*?" />',
                '<meta property="og:title" content="China Paper Bag Supplier Audit Checklist: 12 Factory Documents to Verify" />',
                c_new
            )
            c_new = re.sub(
                r'<meta property="og:description" content=".*?" />',
                '<meta property="og:description" content="Download the 2026 China Paper Bag Supplier Audit Checklist. Verify business licenses, FSC &amp; ISO certificates, bank beneficiary and factory OQC reports before custom wholesale ordering." />',
                c_new
            )

        if c != c_new:
            with open(f, 'w', encoding='utf-8') as fp:
                fp.write(c_new)
            print('Successfully optimized:', os.path.basename(f))

print('Blog clean URL and metadata optimization completed.')
