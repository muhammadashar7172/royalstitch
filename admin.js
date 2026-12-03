const SITE_KEY='royalstitch_site_content_v1';
const ADMIN_EMAIL='admin@gmail.com';
const DEMO_PASSWORD='ChangeMe123!';
const defaults={
 brand:'RoyalStitch',announcement:'Premium lace & embroidery manufacturing • Custom and bulk orders welcome',
 heroEyebrow:'PREMIUM LACE & EMBROIDERY',heroTitle:'Beautiful Details.',heroEmphasis:'Exceptional Craft.',
 heroCopy:'Premium-quality laces, intricate embroidery and custom textile designs, crafted with precision in our own manufacturing setup.',
 heroNote:'Your design|our craft.',heroImage:'assets/embroidery-hero.jpg',
 collectionsTitle:'Made to make you stand out.',collectionsIntro:'Explore fine details, rich textures and designs for your next creation.',
 manufacturingTitle:'Made with care.|Finished with precision.',manufacturingCopy:'See how our machines and experienced team turn thread and fabric into beautiful details.',
 customTitle:"Let's create something|beautiful together.",customCopy:'Tell us what you need, share a reference image, and ask for a custom or wholesale quote.',
 collections:[
 {title:'Lace Collection',category:'01 / LACE',desc:'Elegant trims for every style',image:'assets/collection-1.jpg'},
 {title:'Embroidery',category:'02 / DETAIL',desc:'Intricate designs, rich finish',image:'assets/collection-2.jpg'},
 {title:'Trims & Borders',category:'03 / FINISHING',desc:'The finishing touch',image:'assets/collection-3.jpg'},
 {title:'Custom Designs',category:'04 / MADE FOR YOU',desc:'Your idea, brought to life',image:'assets/collection-4.jpg'}]};
let content; let heroUploadData=null;
const $=id=>document.getElementById(id);
function getContent(){try{const saved=JSON.parse(localStorage.getItem(SITE_KEY)||'{}');return {...defaults,...saved,collections:Array.isArray(saved.collections)?saved.collections.map(x=>({...x})):defaults.collections.map(x=>({...x}))}}catch(e){return JSON.parse(JSON.stringify(defaults))}}
function setValue(id,val){$(id).value=val??''}
function fillForm(){
 content=getContent();
 ['brand','announcement','heroEyebrow','heroTitle','heroEmphasis','heroCopy','heroNote','collectionsTitle','collectionsIntro','manufacturingTitle','manufacturingCopy','customTitle','customCopy'].forEach(k=>setValue(k,content[k]));
 $('heroImagePreview').style.backgroundImage=`url("${content.heroImage}")`;
 renderCollections(); $('saveStatus').textContent='Loaded saved content for this browser.';
}
function renderCollections(){
 const host=$('collectionsEditor');host.innerHTML='';
 content.collections.forEach((item,index)=>{
  const card=document.createElement('div');card.className='collection-edit';
  const fields=document.createElement('div');fields.className='collection-edit-fields';
  const definitions=[['title','Collection title'],['category','Small label'],['desc','Short description']];
  definitions.forEach(([key,label])=>{const lab=document.createElement('label');lab.textContent=label;const input=document.createElement('input');input.value=item[key]||'';input.addEventListener('input',()=>{content.collections[index][key]=input.value});lab.appendChild(input);if(key==='desc')lab.classList.add('full');fields.appendChild(lab)});
  const full=document.createElement('label');full.className='full';full.textContent='Image path (or upload below)';const path=document.createElement('input');path.value=item.image||'';path.addEventListener('input',()=>{content.collections[index].image=path.value;preview.src=path.value});full.appendChild(path);fields.appendChild(full);
  const upload=document.createElement('label');upload.className='full';upload.textContent='Upload replacement image';const file=document.createElement('input');file.type='file';file.accept='image/*';file.addEventListener('change',()=>{const f=file.files&&file.files[0];if(!f)return;if(f.size>1_500_000){alert('Please choose an image smaller than 1.5 MB for this browser demo.');file.value='';return}const reader=new FileReader();reader.onload=()=>{content.collections[index].image=reader.result;path.value=reader.result;preview.src=reader.result};reader.readAsDataURL(f)});upload.appendChild(file);fields.appendChild(upload);
  const side=document.createElement('div');const preview=document.createElement('img');preview.className='collection-edit-preview';preview.src=item.image||'';preview.alt='Collection preview';const remove=document.createElement('button');remove.type='button';remove.className='remove-collection';remove.textContent='Remove collection';remove.style.marginTop='10px';remove.addEventListener('click',()=>{content.collections.splice(index,1);renderCollections()});side.append(preview,remove);card.append(fields,side);host.appendChild(card);
 });
}
function bindImageUpload(inputId,onData){$(inputId).addEventListener('change',()=>{const file=$(inputId).files&&$(inputId).files[0];if(!file)return;if(file.size>1_500_000){alert('Please choose an image smaller than 1.5 MB for this browser demo.');$(inputId).value='';return}const reader=new FileReader();reader.onload=()=>onData(reader.result);reader.readAsDataURL(file)})}
$('loginForm').addEventListener('submit',e=>{e.preventDefault();const email=$('adminEmail').value.trim().toLowerCase();const password=$('adminPassword').value;if(email===ADMIN_EMAIL&&password===DEMO_PASSWORD){sessionStorage.setItem('royalstitch_admin_demo','yes');$('loginPanel').hidden=true;$('dashboard').hidden=false;fillForm()}else{$('loginError').textContent='Email or password is incorrect.'}});
function showDashboard(){if(sessionStorage.getItem('royalstitch_admin_demo')==='yes'){$('loginPanel').hidden=true;$('dashboard').hidden=false;fillForm()}}
$('logoutBtn').addEventListener('click',()=>{sessionStorage.removeItem('royalstitch_admin_demo');$('dashboard').hidden=true;$('loginPanel').hidden=false;$('adminPassword').value=''});
bindImageUpload('heroImageUpload',data=>{heroUploadData=data;$('heroImagePreview').style.backgroundImage=`url("${data}")`;content.heroImage=data;$('saveStatus').textContent='Hero image selected — save to apply.'});
$('addCollection').addEventListener('click',()=>{content.collections.push({title:'New Collection',category:String(content.collections.length+1).padStart(2,'0')+' / NEW',desc:'Add a short description',image:'assets/collection-1.jpg'});renderCollections()});
$('contentForm').addEventListener('submit',e=>{e.preventDefault();const next={...content};['brand','announcement','heroEyebrow','heroTitle','heroEmphasis','heroCopy','heroNote','collectionsTitle','collectionsIntro','manufacturingTitle','manufacturingCopy','customTitle','customCopy'].forEach(k=>next[k]=$(k).value);if(heroUploadData)next.heroImage=heroUploadData;next.collections=content.collections;try{localStorage.setItem(SITE_KEY,JSON.stringify(next));content=next;heroUploadData=null;$('saveStatus').textContent='Saved! Open the website in this same browser to see the changes.';alert('Changes saved in this browser. Open index.html in the same browser to preview them.')}catch(err){$('saveStatus').textContent='Could not save — the uploaded images may be too large.';alert('Browser storage is full. Try smaller images and save again.')}});
$('resetBtn').addEventListener('click',()=>{if(confirm('Reset all saved demo content to the original sample?')){localStorage.removeItem(SITE_KEY);content=JSON.parse(JSON.stringify(defaults));fillForm();$('saveStatus').textContent='Demo content reset. Click Save website changes to store it.'}});
showDashboard();
