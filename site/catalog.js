/* Товарные фото извлечены только из предоставленных скриншотов официальной группы ВК.
   Названия без кавычек — нейтральные описания видимого мотива, не официальные SKU.
   Цена — показанная в карточке, наличие и окончательные условия уточняются в группе. */
const tavGroup='https://vk.com/kosmetichka_na_molnii';
const mk=(id,type,title,motif,price,photo,extra={})=>({...extra,id,type,title,motif,price,image:photo?'assets/photos/'+photo+'.webp':null,source:extra.source||tavGroup});
window.TAVOLGA_ITEMS=[
 mk('parrot','pouch','Косметичка «Зеленый попугай»','Зеленый попугай',1800,'parrot-front',{featured:true,heroImage:'assets/photos/parrot-hero.webp',heroFocus:[53,56],gallery:['assets/photos/parrot-front.webp','assets/photos/parrot-open.webp','assets/photos/parrot-side.webp'],quality:'detail'}),
 mk('mice-snails','bag','Сумка «Мыши и улитки»','Мыши и улитки',4000,'bag-woodland-mice-snails',{source:'https://vk.ru/market/product/sumka-na-plecho-quotmyshi-i-ulitkiquot-120054454-14069468',quality:'thumbnail'}),
 mk('forest-black','bag','Лесные звери · тёмная сумка','Лесные звери',4000,'bag-forest-black',{descriptive:true,quality:'thumbnail'}),
 mk('fox-brown','bag','Лиса и хвойный лес · коричневая','Лиса и хвойный лес',4000,'bag-fox-forest-brown',{descriptive:true,quality:'thumbnail'}),
 mk('fox-black','bag','Лиса и хвойный лес · тёмная','Лиса и хвойный лес',4000,'bag-fox-forest-black',{descriptive:true,quality:'thumbnail'}),
 mk('oak-forest','bag','Деревья и звери · сумка','Деревья и звери',4000,'bag-oak-forest',{descriptive:true,quality:'thumbnail'}),
 mk('berry','bag','Ягоды и листья · сумка','Ягоды и листья',4000,'bag-strawberry',{descriptive:true,quality:'thumbnail'}),
 mk('hedgehog-black','bag','Ёжики · тёмная сумка','Ёжики',4000,'bag-hedgehog-black',{descriptive:true,quality:'thumbnail'}),
 mk('mice-brown','bag','Мышки и цветы · сумка','Мышки и цветы',4000,'bag-mice-brown',{descriptive:true,quality:'thumbnail'}),
 mk('flowers-brown','bag','Лесные цветы · сумка','Лесные цветы',4000,'bag-flowers-brown',{descriptive:true,quality:'thumbnail'}),
 mk('case-hamster','case','Пенал «Хомячок»','Хомячок',1800,'case-hamster',{quality:'thumbnail'}),
 mk('case-owl','case','Пенал «Сова»','Сова',1800,'case-owl',{quality:'thumbnail'}),
 mk('case-sisters','case','Пенал «Сестрички»','Сестрички',1800,'case-sisters',{quality:'thumbnail'}),
 mk('backpack-ask','backpack','Маленький рюкзак с вышивкой','',4400,null,{descriptive:true})
];
