(() => {
  const langs = ['en','bn','hi','es','zh-CN'];
  const labels = [
    'Menu preview|Milk tea|Fruit|Coffee|Matcha|Pastries|Saved|Save on this device|Nothing saved yet. Choose a heart beside a drink.|Recipes are in development. The selection may change.',
    'মেনুর এক ঝলক|দুধ চা|ফল|কফি|মাচা|পেস্ট্রি|পছন্দ|এই ডিভাইসে রাখুন|পছন্দের পানীয়ের পাশে হার্টে চাপুন।|রেসিপি নিয়ে কাজ চলছে। মেনু বদলাতে পারে।',
    'मेन्यू की झलक|दूध की चाय|फल|कॉफ़ी|माचा|पेस्ट्री|पसंद|इस डिवाइस पर सहेजें|पसंदीदा पेय के पास दिल चुनें।|रेसिपी पर काम चल रहा है। मेन्यू बदल सकता है।',
    'Ver menú|Té con leche|Fruta|Café|Matcha|Pastelería|Favoritos|Guardar en este dispositivo|Elige el corazón de una bebida para guardarla.|Estamos probando recetas. La selección puede cambiar.',
    '预览菜单|奶茶|水果|咖啡|抹茶|糕点|收藏|保存在此设备|点击饮品旁的爱心即可收藏。|饮品仍在试制中，菜单可能会调整。'
  ];
  // Working names only. Keep prices, suppliers and recipes out of the public bundle.
  const drinks = [
    [1,'Classic Black Milk Tea','ক্লাসিক ব্ল্যাক মিল্ক টি','क्लासिक ब्लैक मिल्क टी','Té negro con leche','经典红茶奶茶'],
    [1,'Jasmine Pearl Milk Tea','জুঁই পার্ল মিল্ক টি','जैस्मिन पर्ल मिल्क टी','Té de jazmín con leche y perlas','茉莉珍珠奶茶'],
    [1,'Brown Sugar Fresh Milk','ব্রাউন সুগার দুধ','ब्राउन शुगर मिल्क','Leche con azúcar morena','黑糖鲜奶'],
    [1,'Coconut Jasmine Milk Tea','নারকেল জুঁই দুধ চা','नारियल जैस्मिन मिल्क टी','Té de jazmín con coco y leche','椰香茉莉奶茶'],
    [1,'Thai Milk Tea','থাই দুধ চা','थाई मिल्क टी','Té tailandés con leche','泰式奶茶'],
    [1,'Taro Milk Tea','টারো মিল্ক টি','तारो मिल्क टी','Té de taro con leche','芋香奶茶'],
    [1,'Masala Chai Boba','মসলা চা বোবা','मसाला चाय बोबा','Chai especiado con boba','印度香料珍珠奶茶'],
    [2,'Alphonso Mango Cloud','আলফানসো ম্যাঙ্গো ক্লাউড','अल्फांसो मैंगो क्लाउड','Nube de mango Alphonso','阿方索芒果云朵'],
    [2,'Mango Jasmine Tea','আম জুঁই চা','आम और जैस्मिन चाय','Té de jazmín con mango','芒果茉莉茶'],
    [2,'Passionfruit Jasmine','প্যাশন ফ্রুট জুঁই চা','पैशन फ्रूट जैस्मिन','Jazmín con maracuyá','百香果茉莉茶'],
    [2,'Mango Falooda Milk Tea','আম ফালুদা দুধ চা','आम फ़ालूदा मिल्क टी','Té con leche y falooda de mango','芒果法露达奶茶'],
    [3,'Iced Latte','আইসড লাতে','आइस्ड लाटे','Latte helado','冰拿铁'],
    [3,'Vietnamese Iced Coffee','ভিয়েতনামি আইসড কফি','वियतनामी आइस्ड कॉफ़ी','Café helado vietnamita','越式冰咖啡'],
    [4,'Matcha Latte','মাচা লাতে','माचा लाटे','Latte de matcha','抹茶拿铁'],
    [5,'Bakery selection to come','পেস্ট্রির তালিকা শীঘ্রই আসছে','पेस्ट्री की सूची जल्द आएगी','Próximamente elegiremos los pasteles','糕点品种待定']
  ];
  const panel = document.querySelector('#tasting');
  let tab=1, saved=new Set();
  const key='pl-shortlist-v1';
  try { const list=JSON.parse(localStorage.getItem(key)); if(Array.isArray(list)) saved=new Set(drinks.filter(d=>list.includes(d[1])).map(d=>d[1])); } catch {}
  const go=document.createElement('a');
  go.className='button menu-link';go.href='#vision';
  document.querySelector('.hero .actions').prepend(go);
  function render(focus) {
    const lang=Math.max(0,langs.indexOf(document.documentElement.lang));
    const t=labels[lang].split('|');
    go.textContent=t[0]+' ↓';
    const items=drinks.map((d,i)=>{
      const on=saved.has(d[1]);
      if(tab===6 ? !on : tab!==d[0])return '';
      const name=d[1+lang];
      const title='<span class="swatch s'+i+'"></span><span>'+name+'</span>';
      return d[0]===5 ? '<p>'+title+'</p>' : '<button type="button" data-save="'+i+'" aria-pressed="'+on+'" aria-label="'+t[7]+' · '+name+'">'+title+'<span aria-hidden="true">'+(on?'♥':'♡')+'</span></button>';
    }).join('');
    panel.innerHTML='<div class="flavors">'+t.slice(1,7).map((l,i)=>'<button type="button" data-tab="'+(i+1)+'" aria-pressed="'+(i+1===tab)+'">'+l+(i===5?' ('+saved.size+')':'')+'</button>').join('')+'</div><div class="flight" aria-live="polite">'+(items||'<small>'+t[8]+'</small>')+'</div><small>'+t[9]+'</small>';
    if(focus) (panel.querySelector(focus)||panel.querySelector('[data-tab="6"]')).focus({preventScroll:true});
  }
  panel.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.tab){tab=+b.dataset.tab;render('[data-tab="'+tab+'"]');return}
    const id=b.dataset.save, name=drinks[+id][1];
    if(saved.has(name))saved.delete(name);else saved.add(name);
    try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
    render('[data-save="'+id+'"]');
  });
  render();
  panel.hidden=false;
  document.querySelector('.offer-list').hidden=true;
  new MutationObserver(()=>render()).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
