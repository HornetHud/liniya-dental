const $=s=>document.querySelector(s)
const menu=$('#menu'),burger=$('#burger'),modal=$('dialog'),content=$('#body')
$('footer .bar').append($('.logo').cloneNode(true),menu.cloneNode(true))
$('footer nav').removeAttribute('id')
function toggle(on){
 menu.classList.toggle('open',on)
 burger.setAttribute('aria-expanded',on)
}
burger.onclick=()=>toggle(!menu.matches('.open'))
document.addEventListener('click',e=>{if(!burger.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.matches('.open')){toggle(false);burger.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)})
const servicePrices=['Лечение кариеса от 5 000 ₽','от 4 500 ₽','Консультация 2 000 ₽','По итогам консультации','По итогам консультации','По итогам консультации']
const services=[
 ['Терапия','Диагностика и лечение зубов.','На приёме обсудим, что вас беспокоит, проведём осмотр и объясним возможные варианты лечения.'],
 ['Профессиональная гигиена','Уход за полостью рта.','Обсудим привычный уход, этапы профессиональной чистки и выбор средств для домашней гигиены.'],
 ['Ортодонтия','Консультации по исправлению прикуса.','Врач оценит положение зубов, расскажет о диагностике и ответит на вопросы о брекетах и элайнерах.'],
 ['Имплантация','Консультации по восстановлению зубов.','Обсудим возможные способы восстановления зубов, необходимые обследования и последовательность визитов.'],
 ['Эстетическая стоматология','Индивидуальный подход к эстетике улыбки.','Поговорим о ваших пожеланиях к форме и оттенку зубов, возможностях и ограничениях разных методов.'],
 ['Детская стоматология','Внимательное знакомство ребёнка со стоматологией.','Покажем ребёнку кабинет, познакомим с инструментами и обсудим с родителями уход за зубами.']
]
function openModal(title,...nodes){
 $('#modalTitle').textContent=title
 content.replaceChildren(...nodes)
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>content.replaceChildren()
function init(form){
 const [name,phone]=form.querySelectorAll('input')
 const output=form.querySelector('output')
 form.oninput=()=>{
 output.textContent=''
 name.setCustomValidity(/\p{L}/u.test(name.value)?'':'Введите имя')
 phone.setCustomValidity(/^[+\d ()-]+$/.test(phone.value)&&/^\d{10,15}$/.test(phone.value.replace(/\D/g,''))?'':'Введите от 10 до 15 цифр номера телефона')
 }
 form.onsubmit=e=>{
 e.preventDefault()
 form.reset()
 name.setCustomValidity('')
 phone.setCustomValidity('')
 output.textContent='Демо: заявка не отправлена'
 output.scrollIntoView({block:'nearest'})
 }
}
function book(service=''){
 const form=$('#contacts form').cloneNode(true)
 form.reset()
 form.querySelector('output').textContent=''
 form.querySelector('select').value=service
 init(form)
 openModal('Запись на консультацию',form)
 form.querySelector('input').focus()
}
services.forEach(([title,desc,more],i)=>{
 $('select').add(new Option(title))
 const card=document.createElement('button')
 card.innerHTML='<img loading="lazy" src="care'+i+'.webp" alt=""><b>'+title+'</b><span class="service-desc">'+desc+'</span><span class="service-meta"><strong>'+servicePrices[i]+'</strong><span>Подробнее</span></span>'
 card.onclick=()=>{
 const p=document.createElement('p'),btn=$('.actions button').cloneNode(true)
 p.textContent=desc+' '+more
 btn.onclick=()=>book(title)
 openModal(title,p,btn)
 btn.focus()
 }
 $('#services .grid').append(card)
})
init($('form'))
document.querySelectorAll('[data-book]').forEach(btn=>btn.onclick=()=>book(btn.dataset.service||'Первичная консультация'))
document.querySelectorAll('#faq button').forEach(btn=>{
 const panel=btn.nextElementSibling
 panel.inert=true
 btn.onclick=()=>{
 btn.setAttribute('aria-expanded',panel.inert)
 panel.inert=!panel.inert
 }
})
const photo=$('figure img'),caption=$('figcaption span')
const slides=[[photo.src,photo.alt,caption.innerHTML],['room.webp',$('#about img').alt,'Пространство для<br>спокойного знакомства'],['care1.webp','Щётка с зубной пастой','Внимание к деталям<br>каждый день']]
let current=0
document.querySelectorAll('figcaption button').forEach((btn,i)=>btn.onclick=()=>{
 current=(current+(i?1:-1)+slides.length)%slides.length
 const [src,alt,label]=slides[current]
 photo.src=src
 photo.alt=alt
 caption.innerHTML=label
})
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&window.IntersectionObserver){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.remove('wait');observer.unobserve(entry.target)}
 }),{rootMargin:'60px'})
 document.querySelectorAll('section:not(.hero)').forEach(section=>{
 if(section.getBoundingClientRect().top>innerHeight){section.classList.add('wait');observer.observe(section)}
 })
}
