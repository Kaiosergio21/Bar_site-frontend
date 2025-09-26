let sliderImages = []; // URLs
let uploadedFiles = []; // arquivos reais
let currentSlide = 0;

const slideshow = document.getElementById('slideshow');
const slideNav = document.getElementById('slideNav');
const thumbnailsContainer = document.getElementById('thumbnails');
const previewContainer = document.querySelector('.image-preview-container');
const imagesInput = document.getElementById('images');

imagesInput.addEventListener('change', (e) => {
  const newFiles = Array.from(e.target.files);

  // Filtra arquivos duplicados
  newFiles.forEach(file => {
    const exists = uploadedFiles.some(f => f.name === file.name && f.size === file.size);
    if(!exists) uploadedFiles.push(file);
  });

  const newURLs = newFiles.map(file => URL.createObjectURL(file));
  previewContainer.style.display = 'block';
  addImagesToSlider(newURLs);

  imagesInput.value=''; // Limpa input
});

function addImagesToSlider(newImages){
  sliderImages = sliderImages.concat(newImages);
  renderSlider(sliderImages);
  showSlide(currentSlide);
}

function renderSlider(images){
  slideshow.innerHTML='';
  slideNav.innerHTML='';
  thumbnailsContainer.innerHTML='';

  images.forEach((url,index)=>{
    // Slide
    const slide=document.createElement('div');
    slide.className='slide';
    slide.style.backgroundImage=`url(${url})`;
    slideshow.appendChild(slide);

    // Dot com delete
    const dot=document.createElement('div');
    dot.className='slide-dot';
    dot.dataset.index=index;

    const deleteBtnDot = document.createElement('div');
    deleteBtnDot.className='delete-btn';
    deleteBtnDot.textContent='×';
    deleteBtnDot.addEventListener('click',(e)=>{
      e.stopPropagation();
      removeImage(index);
    });
    dot.appendChild(deleteBtnDot);

    dot.addEventListener('click',()=>showSlide(index));
    slideNav.appendChild(dot);

    // Thumbnail
    const thumb=document.createElement('div');
    thumb.className='thumbnail';
    thumb.dataset.index=index;

    const img=document.createElement('img');
    img.src=url;
    thumb.appendChild(img);

    const deleteBtnThumb = document.createElement('div');
    deleteBtnThumb.className='delete-btn';
    deleteBtnThumb.textContent='×';
    deleteBtnThumb.addEventListener('click',(e)=>{
      e.stopPropagation();
      removeImage(index);
    });
    thumb.appendChild(deleteBtnThumb);

    thumb.addEventListener('click',()=>showSlide(index));
    thumbnailsContainer.appendChild(thumb);
  });
}

function showSlide(index){
  if(sliderImages.length===0) return;
  if(index<0) index=sliderImages.length-1;
  if(index>=sliderImages.length) index=0;
  currentSlide=index;

  const slides=document.querySelectorAll('.slide');
  const dots=document.querySelectorAll('.slide-dot');
  const thumbs=document.querySelectorAll('.thumbnail');

  slides.forEach((s,i)=>s.classList.toggle('active',i===index));
  dots.forEach((d,i)=>d.classList.toggle('active',i===index));
  thumbs.forEach((t,i)=>t.classList.toggle('active',i===index));
}

// Remove imagem
function removeImage(index){
  uploadedFiles.splice(index,1);
  sliderImages.splice(index,1);
  if(currentSlide>=sliderImages.length) currentSlide=sliderImages.length-1;
  if(sliderImages.length===0) previewContainer.style.display='none';
  renderSlider(sliderImages);
  showSlide(currentSlide);
}

// Navegação slider
document.getElementById('prevBtn').addEventListener('click',()=>showSlide(currentSlide-1));
document.getElementById('nextBtn').addEventListener('click',()=>showSlide(currentSlide+1));

// Envio do formulário
document.getElementById('establishmentForm').addEventListener('submit',async(e)=>{
  e.preventDefault();
  if(uploadedFiles.length===0){
    showMessage('Selecione pelo menos uma imagem','error');
    return;
  }

  const formData=new FormData();
  Array.from(document.getElementById('establishmentForm').elements).forEach(el=>{
    if(el.name && el.type!=='file') formData.append(el.name,el.value);
  });
  uploadedFiles.forEach(file=>formData.append('images',file));

  try{
    const response=await fetch('/api/establishments',{
      method:'POST',
      body:formData
    });
    const messageDiv=document.getElementById('message');
    if(response.ok){
      showMessage('✅ Estabelecimento cadastrado com sucesso!','success');
      document.getElementById('establishmentForm').reset();
      uploadedFiles=[]; sliderImages=[];
      previewContainer.style.display='none';
    } else {
      const data=await response.json();
      showMessage('❌ '+(data.error||'Erro ao cadastrar'),'error');
    }
  } catch(err){
    showMessage('❌ '+err.message,'error');
  }
});

function showMessage(msg,type){
  const div=document.getElementById('message');
  div.textContent=msg;
  div.className='message '+type;
}