import re
f=open('/home/claude/des-repo/index.html').read() if False else ''
css=open('stilus.css').read(); js=open('app.js').read()+open('mozog.js').read()+open('feltunt.js').read()+open('napok.js').read()+open('tortenet.js').read()+open('utmutato.js').read()+open('jatek.js').read()
import hashlib
valt=hashlib.sha256((css+js).encode()).hexdigest()[:10]; js="const VALT = '"+valt+"';\n"+js; open('../valtozat.txt','w').write(valt)
html=f'''<!doctype html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<meta name="apple-mobile-web-app-title" content="Des">
<meta name="theme-color" content="#171717">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self' https://script.google.com https://script.googleusercontent.com">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<title>Des</title>
<style>
{css}</style>
</head>
<body>
<div id="oldal"></div>
<script>
{js}</script>
</body>
</html>
'''
open('../index.html','w').write(html); print(len(html))
