from pathlib import Path
import json,csv,re,base64,zipfile,xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
name='豆包工作使用说明白皮书'
def read(n):return (root/n).read_text(encoding='utf-8-sig')
def rows(n):return list(csv.DictReader(read('practice/'+n).splitlines()))
html=read('index.html')
assert html==read(name+'.html')
book=json.loads(read('book.json'))
manifest=json.loads(read('manifest.json'))
md=read(name+'.md')
assert len(book['chapters'])==manifest['chapters']==20
assert manifest['coverIcon']=='assets/brand.svg'
icon=(root/manifest['coverIcon']).read_bytes()
assert base64.b64encode(icon).decode() in html and 'assets/brand.svg' in md
assert manifest['figures']==20 and manifest['prompts']==html.count('class="prompt"')
assert '<!--FIG-->' not in html+md and '/Users/' not in html+md
assert not re.search(r'(?:src|href)="(?:file:|assets/|practice/)',html)
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.ids=set();self.local=[];self.downloads=[];self.urls=set()
 def handle_starttag(self,tag,attrs):
  kv=dict(attrs)
  if 'id' in kv:
   assert kv['id'] not in self.ids
   self.ids.add(kv['id'])
  if tag!='a':return
  u=kv.get('href','')
  if u.startswith('#'):self.local.append(u[1:])
  assert not u.startswith('http:'),u
  if u.startswith('https://'):self.urls.add(u)
  if 'download' in kv:
   f=kv['download']
   p=root/'可编辑稿与配图.zip' if f.endswith('.zip') else root/'practice'/f
   assert base64.b64decode(u.split(',',1)[1],validate=True)==p.read_bytes()
   self.downloads.append(f)
parser=Parser();parser.feed(html)
assert not set(parser.local)-parser.ids
assert len(set(parser.downloads))==5
assert parser.urls==set(json.loads(read('sources.json'))['urls'])
for i,c in enumerate(book['chapters'],1):
 s=read('chapters/'+c['file'])
 assert s.count('<!--FIG-->')==1 and s.count('## 官方参考')==1 and '```text' in s
 assert c['title'] in html and c['title'] in md and 'task-'+str(i) in parser.ids
 ET.parse(root/f'assets/guide-{i:02}.svg')
for path in re.findall(r'\]\(((?:assets|practice)/[^)]+)\)',md):assert (root/path).is_file(),path
with zipfile.ZipFile(root/'可编辑稿与配图.zip') as z:
 assert z.testzip() is None and len(z.namelist())==26
 assert all(z.read(n)==(root/n).read_bytes() for n in z.namelist())
assert manifest['prompts']==23 and 'class="prompt example"' not in html
assert all(s in read('practice/06-口述摘记.txt') for s in ['右侧旋钮','出借人','晚饭后','只可匿名','未核实'])
def paper(row):
 count=int(row['已审件数'])*int(row['每件用签'])+int(row['备用签数'])
 n=int(row['每纸可排'])
 if n<=0:raise ValueError('每纸可排须为正数')
 sheets=(count+n-1)//n
 return count,sheets,sheets*n-count
data=rows('07-印制清单.csv')
result=[paper(row) for row in data]
assert result==[(9,3,3),(11,3,1),(5,2,3)]
assert list(map(sum,zip(*result)))==[25,8,7]
assert [sum(int(r[k]) for r in data) for k in ['已审件数','待审件数']]==[17,3]
for n in ['0','-1']:
 try:paper({**data[0],'每纸可排':n})
 except ValueError:pass
 else:raise AssertionError('未拒绝无效排版数量')
assert read('assets/guide-08.svg')==read('assets/proof.svg')
assert (root/'practice/08-展品图版.png').read_bytes()[:8]==bytes.fromhex('89504e470d0a1a0a')
assert re.findall(r'>(S0[1-6])<',read('assets/proof.svg'))==['S01','S03','S02','S04','S04','S06']
assert all(x in read('practice/答案与复算.md') for x in ['25 张展签','8 张纸','余 7 格','S04 重复','S05 缺失'])
print('通过网页、练习与可编辑包核验',len(parser.urls),'个官方链接')
