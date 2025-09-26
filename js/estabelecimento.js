  async function carregarEstabelecimento() {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      if (!id) return alert('ID do estabelecimento não informado.');

      try {
        const res = await fetch(`/api/establishments/${id}`);
        if (!res.ok) throw new Error('Erro ao carregar o estabelecimento');
        const data = await res.json();

        document.getElementById('nome').textContent = data.nome || 'Sem nome';
        document.getElementById('descricao').textContent = data.descricao || 'Sem descrição disponível.';
        document.getElementById('endereco').textContent = data.endereco || 'Não informado';
        document.getElementById('telefone').textContent = data.telefone || 'Não informado';
        document.getElementById('whatsapp').textContent = data.whatsapp || 'Não informado';

        // Botões
        document.getElementById('btnCall').onclick = () => {
          if (data.telefone) window.open(`tel:${data.telefone}`, '_blank');
          else alert('Telefone não disponível.');
        };

        document.getElementById('btnWhatsApp').onclick = () => {
          if (data.whatsapp) {
            const msg = 'Olá! Gostaria de mais informações sobre seu estabelecimento.';
            window.open(`https://wa.me/${data.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`, '_blank');
          } else alert('WhatsApp não disponível.');
        };

        document.getElementById('btnMap').onclick = () => {
          if (data.endereco) window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.endereco)}`, '_blank');
          else alert('Endereço não disponível.');
        };

        // Slider de imagens
        const slider = document.getElementById('slider');
        const images = data.images && data.images.length ? data.images : ['https://via.placeholder.com/800x300?text=Sem+Imagem'];
        images.forEach(img => {
          // Garantir barra inicial
          const imgPath = img.startsWith('/') ? img : '/' + img;
          const div = document.createElement('div');
          div.classList.add('swiper-slide');
          div.innerHTML = `<img src="${imgPath}" alt="Imagem do Estabelecimento">`;
          slider.appendChild(div);
        });

        new Swiper('.swiper', {
          loop: true,
          pagination: { el: '.swiper-pagination', clickable: true },
          navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
        });

      } catch (error) {
        alert('Erro ao carregar o estabelecimento.');
        console.error(error);
      }
    }

    carregarEstabelecimento();