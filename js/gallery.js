   let allEstablishments = [];
        
        async function loadEstablishments() {
            try {
              const response = await fetch('/api/establishments');
const json = await response.json();
allEstablishments = json.data; // <- acessar o array "data"
displayEstablishments(allEstablishments);

            } catch (error) {
                console.error('Erro ao carregar estabelecimentos:', error);
                document.getElementById('establishmentsGrid').innerHTML = `
                    <div class="no-results">
                        <h3>❌ Erro ao carregar estabelecimentos</h3>
                        <p>Tente recarregar a página</p>
                    </div>
                `;
            }
        }
        function displayEstablishments(establishments) {
    const grid = document.getElementById('establishmentsGrid');

    if (establishments.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <h3>📭 Nenhum estabelecimento encontrado</h3>
                <p>Seja o primeiro a cadastrar um estabelecimento!</p>
                <a href="/add" style="display: inline-block; margin-top: 15px; padding: 12px 25px; background: #4ecdc4; color: white; text-decoration: none; border-radius: 25px;">➕ Adicionar Estabelecimento</a>
            </div>
        `;
        return;
    }

    grid.innerHTML = establishments.map(est => `
        <div class="establishment-card">
            <div class="card-image">
                ${est.images && est.images.length > 0 ? 
                    `<img src="${est.images[0]}" alt="${est.nome}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9IjAuMzVlbSI+SW1hZ2VtIG7Do28gY2FycmVnYWRhPC90ZXh0Pjwvc3ZnPg=='">` : 
                    `<img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9IjAuMzVlbSI+TmVuaHVtYSBpbWFnZW08L3RleHQ+PC9zdmc+" alt="Sem imagem">`
                }
                <div class="card-badge">${est.tipo || 'Estabelecimento'}</div>
            </div>

            <div class="card-content">
                <h3 class="card-title">${est.nome}</h3>
                
                ${est.descricao ? `<p class="card-description">${est.descricao}</p>` : ''}

                <div class="card-details">
                    <div class="detail-item">
                        <i>📍</i>
                        <span>${est.endereco || 'Endereço não informado'}</span>
                    </div>

                    ${est.horario_funcionamento ? `
                        <div class="detail-item">
                            <i>🕒</i>
                            <span>${est.horario_funcionamento}</span>
                        </div>
                    ` : ''}

                    ${est.telefone ? `
                        <div class="detail-item">
                            <i>📞</i>
                            <span>${est.telefone}</span>
                        </div>
                    ` : ''}

                    ${est.whatsapp ? `
                        <div class="detail-item">
                            <i>💬</i>
                            <span>${est.whatsapp}</span>
                        </div>
                    ` : ''}
                </div>

                <div class="card-actions">
                    ${est.telefone ? `
                        <button class="action-btn btn-call" onclick="call('${est.telefone}')">
                            <i>📞</i> Ligar
                        </button>
                    ` : ''}

                    ${est.whatsapp ? `
                        <button class="action-btn btn-whatsapp" onclick="openWhatsApp('${est.whatsapp}')">
                            <i>💬</i> WhatsApp
                        </button>
                    ` : ''}

                    ${est.endereco ? `
                        <button class="action-btn btn-map" onclick="openMap('${est.endereco}')">
                            <i>🗺️</i> Mapa
                        </button>
                    ` : ''}

                 <a href="estabelecimento.html?id=${est.id}" class="ver-mais">Ver mais</a>


                </div>
            </div>
        </div>
    `).join('');
}

        
        function call(phone) {
            window.open(`tel:${phone}`, '_blank');
        }
        
        function openWhatsApp(phone) {
            const message = 'Olá! Gostaria de mais informações sobre seu estabelecimento.';
            window.open(`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`, '_blank');
        }
        
        function openMap(address) {
            window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
        }
        
        // Filtros e busca
        document.getElementById('searchInput').addEventListener('input', filterEstablishments);
        document.getElementById('typeFilter').addEventListener('change', filterEstablishments);
        document.getElementById('sortFilter').addEventListener('change', filterEstablishments);
        
        function filterEstablishments() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const typeFilter = document.getElementById('typeFilter').value;
            const sortFilter = document.getElementById('sortFilter').value;
            
            let filtered = allEstablishments.filter(est => {
                const matchesSearch = est.nome.toLowerCase().includes(searchTerm) ||
                                    (est.descricao && est.descricao.toLowerCase().includes(searchTerm)) ||
                                    (est.endereco && est.endereco.toLowerCase().includes(searchTerm));
                
                const matchesType = !typeFilter || est.tipo === typeFilter;
                
                return matchesSearch && matchesType;
            });
            
            // Ordenação
            switch(sortFilter) {
                case 'newest':
                    filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
                    break;
                case 'oldest':
                    filtered.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
                    break;
                case 'name':
                    filtered.sort((a, b) => a.nome.localeCompare(b.nome));
                    break;
            }
            
            displayEstablishments(filtered);
        }
        
        // Carregar estabelecimentos ao iniciar
        loadEstablishments();