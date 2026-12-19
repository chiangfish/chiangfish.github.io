(() => {
 const box=document.createElement('dialog')
 box.setAttribute('aria-label','搜索文章')
 box.style.cssText='margin:12vh auto;border:1px solid #8886;border-radius:14px;width:min(92vw,38rem);max-height:75dvh;padding:1.3rem;background:var(--search-bg, Canvas);color:CanvasText;box-shadow:0 18px 80px #0003'
 box.innerHTML='<form method="dialog" style="display:flex;gap:1rem"><input autofocus type="search" placeholder="搜索文章…" aria-label="搜索文章" style="flex:1;min-width:0;padding:.5rem;border-bottom:1px solid #8888;background:transparent"><button>关闭</button></form><section aria-live="polite"></section>'
 document.body.append(box)
 const input=box.querySelector('input'), results=box.querySelector('section')
 let posts
 function render(){
  results.replaceChildren()
  const q=input.value.trim().toLowerCase()
  for(const [title,url,body] of posts||[]){
   let i=body.toLowerCase().indexOf(q)
   if(i<0&&!title.toLowerCase().includes(q))continue
   const item=document.createElement('a')
   item.href=url
   item.style.cssText='display:block;margin-top:1rem;line-height:1.5;overflow-wrap:anywhere'
   const name=document.createElement('strong')
   name.textContent=title
   item.append(name,document.createElement('br'),(i>45?'…':'')+body.slice(Math.max(0,i-45),i+115)+'…')
   results.append(item)
  }
  if(!results.children.length)results.textContent='没有找到相关文章。'
 }
 input.oninput=render
 box.onclick=e=>{if(e.target===box && !box.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement) && e.clientY<box.getBoundingClientRect().top)box.close()}
 window.SearchWidget={async open(){
  box.style.colorScheme=document.documentElement.classList.contains('dark')?'dark':'light'
  box.showModal();input.focus()
  try{posts??=await (await fetch('/posts.json')).json();render()}catch{results.textContent='加载失败，请重试。'}
 }}
})()
