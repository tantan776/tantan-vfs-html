(() => {
  'use strict';
  const body=document.body, page=body.dataset.page, front=['front','approval','portal','memo'].includes(page);
  body.classList.add('vfs-shell');
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.vfsEscape=esc;
  window.vfsToast=(message,warn=false)=>{document.querySelector('.shell-toast')?.remove();const t=document.createElement('div');t.className='shell-toast'+(warn?' warn':'');t.setAttribute('role','status');t.textContent=message;body.append(t);setTimeout(()=>t.remove(),2500)};
  const icon=(s)=>'<span class="menu-glyph" aria-hidden="true">'+s+'</span>';
  const row=(name,glyph,href,active=false,children=false)=> {
    const tag=href?'a':children?'button':'div';
    return '<'+tag+' class="shell-menu-row'+(active?' active':'')+'" '+(href?'href="'+href+'"':children?'type="button" data-expand aria-expanded="true"':'aria-disabled="true"')+' title="'+name+'">'+icon(glyph)+'<span class="menu-text">'+name+'</span>'+(children?'<span class="menu-chevron">⌄</span>':'')+'</'+tag+'>';
  };
  const sub=(name,href,active=false,level=1)=>'<'+(href?'a':'div')+' class="shell-subrow'+(level===2?' level2':'')+(active?' active':'')+'" '+(href?'href="'+href+'"':'aria-disabled="true"')+'>'+esc(name)+'</'+(href?'a':'div')+'>';
  const group=(label,content)=>'<div class="shell-menu-group"><div class="shell-menu-label">'+label+'</div>'+content+'</div>';
  const children=(content)=>'<div class="shell-menu-children">'+content+'</div>';
  const sidebar=document.querySelector('.sidebar'), layout=document.querySelector('.layout');
  if(!sidebar||!layout)return;
  const q=new URLSearchParams(location.search), form=q.get('form')==='test2'?'测试驳回2':'驳回测试';
  const menus=front?
    group('工作台',row('门户','⌂','front.html?view=portal',page==='portal')+row('审批中心','☑','approval-center.html',page==='approval')+row('备忘录','▤','front.html?view=memo',page==='memo'))+
    group('业务应用',row('审批流程测试','◇',null,false,true)+children(row('二级菜单','',null,false,true)+children(sub('驳回测试','front.html',page==='front'&&form==='驳回测试',2)+sub('测试驳回2','front.html?form=test2',page==='front'&&form==='测试驳回2',2)))) :
    group('企业管理',row('系统管理','⚙',null,false,true)+children(sub('管理首页','index.html',page==='dashboard')+sub('基本信息','index.html#basic')+sub('安全设置','index.html#security'))+row('组织管理','♧','approval-matrix.html'))+
    group('平台配置',row('应用管理','▦',null,false,true)+children(sub('定制应用','applications.html',['applications','vfs'].includes(page)&&q.get('type')!=='basic')+sub('基础应用','applications.html?type=basic',page==='applications'&&q.get('type')==='basic'))+row('数据中心','▱',null,false,true)+children(sub('回收站',null)+sub('待办数据',null)+sub('自动化任务监控',null))+row('接口集成','♧',null)+row('业务模型','♧','business-model.html',page==='business-model')+row('后台菜单','☷',null));
  sidebar.innerHTML=menus;
  const header=document.createElement('header');header.className='shell-header';
  header.innerHTML='<div class="shell-brand"><a href="index.html" class="vfs-mark" aria-label="VFS 首页"></a><strong class="vfs-word">VFS</strong><span class="brand-divider"></span><span class="brand-org">长久VFS <small>⌄</small></span><button class="shell-icon-btn" id="toggle-rail" title="折叠侧栏" aria-label="折叠侧栏">≡</button></div>'+
    '<nav class="shell-topnav"><a href="front.html" class="'+(front?'current':'')+'">业务前台</a><a href="applications.html" class="'+(!front?'current':'')+'">管理后台</a><span class="top-divider"></span>'+
    '<div class="nav-pop-anchor"><button class="shell-nav-toggle" id="app-nav-btn" aria-expanded="false">▦　应用导航　⌄</button><div class="shell-popover" id="app-nav-pop" hidden>'+
    '<div class="shell-pop-section"><div class="shell-pop-head">常用设置 <small>设置</small></div><div class="shell-pop-items"><a class="shell-pop-item" href="front.html?view=portal"><span class="app-icon blue">▥</span>门户</a></div></div>'+
    '<div class="shell-pop-section"><div class="shell-pop-head">运营</div><div class="shell-pop-items"><a class="shell-pop-item" href="approval-center.html"><span class="app-icon amber">♙</span>审批中心</a><a class="shell-pop-item" href="front.html?view=memo"><span class="app-icon cyan">▤</span>备忘录</a><a class="shell-pop-item" href="front.html"><span class="app-icon blue">▣</span>审批流程测试</a></div></div>'+
    (front?'':'<div class="shell-pop-section"><div class="shell-pop-head">管理后台</div><div class="shell-pop-items"><a class="shell-pop-item" href="applications.html"><span class="app-icon blue">▦</span>定制应用</a><a class="shell-pop-item" href="business-model.html"><span class="app-icon green">◇</span>业务模型</a><a class="shell-pop-item" href="vfs.html"><span class="app-icon orange">▣</span>VFS</a></div></div>')+'</div></div><button class="shell-add" title="新增" aria-label="新增">＋</button></nav>'+
    '<div class="header-search"><span aria-hidden="true">⌕</span><input id="header-search" placeholder="搜索应用或模块" aria-label="搜索应用或模块" autocomplete="off"><div class="shell-search-results" id="header-results" hidden></div></div>'+
    '<div class="shell-header-right"><span class="shell-icon-btn" title="通知">♧</span><span class="shell-icon-btn" title="组织">♧</span><span class="shell-icon-btn" title="备忘录">▤</span><span class="shell-icon-btn" title="语言">中</span><span class="brand-divider"></span><div class="user-token"><span class="user-bubble">演示</span>演示用户　⌄</div></div>';
  layout.prepend(header);
  const nav=document.getElementById('app-nav-btn'),pop=document.getElementById('app-nav-pop');
  const closePop=()=>{pop.hidden=true;nav.setAttribute('aria-expanded','false')};
  nav.onclick=()=>{pop.hidden=!pop.hidden;nav.setAttribute('aria-expanded',String(!pop.hidden))};
  document.querySelector('#toggle-rail').onclick=()=>body.classList.toggle('is-collapsed');
  document.querySelectorAll('[data-expand]').forEach(el=>el.onclick=()=>{const c=el.nextElementSibling;if(c?.classList.contains('shell-menu-children')){c.hidden=!c.hidden;el.setAttribute('aria-expanded',String(!c.hidden));el.querySelector('.menu-chevron').textContent=c.hidden?'›':'⌄'}});
  const search=document.getElementById('header-search'),res=document.getElementById('header-results');
  const items=[['定制应用','applications.html'],['基础应用','applications.html?type=basic'],['业务模型','business-model.html'],['VFS','vfs.html'],['银行管理','bank-designer.html'],['审批中心','approval-center.html'],['审批流程测试','front.html'],['驳回测试','front.html'],['测试驳回2','front.html?form=test2'],['审批矩阵','approval-matrix.html']];
  search.oninput=()=>{const key=search.value.trim().toLowerCase();res.hidden=!key;const matches=items.filter(([n])=>n.toLowerCase().includes(key));res.innerHTML=matches.length?matches.map(([n,h])=>'<a href="'+h+'">'+esc(n)+'</a>').join(''):'<span>暂无匹配模块</span>'};
  search.onkeydown=e=>{if(e.key==='Enter'){res.querySelector('a')?.click()}};
  document.addEventListener('click',e=>{if(!e.target.closest('.nav-pop-anchor'))closePop();if(!e.target.closest('.header-search'))res.hidden=true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePop();res.hidden=true}});
  header.querySelector('.shell-add').onclick=()=>{if(front){location.href='front.html?new=1'}else{location.href='applications.html?new=1'}};
})();
