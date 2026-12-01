let orders = [
    { id: 'ORD-001', customer: 'Jean Dupont', product: 'MacBook Pro M2', amount: 2499, status: 'Livré', date: '2023-10-25' },
    { id: 'ORD-002', customer: 'Marie Curie', product: 'iPhone 15 Pro', amount: 1299, status: 'En attente', date: '2023-10-26' },
    { id: 'ORD-003', customer: 'Paul Martin', product: 'AirPods Max', amount: 549, status: 'Annulé', date: '2023-10-27' },
    { id: 'ORD-004', customer: 'Alice Vasseur', product: 'iPad Air', amount: 769, status: 'En attente', date: '2023-10-28' }
];

const orderList = document.getElementById('order-list');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const statusFilter = document.getElementById('status-filter');
const modal = document.getElementById('modal');
const orderForm = document.getElementById('order-form');

function renderOrders() {
    const searchTerm = searchInput.value.toLowerCase();
    const filterValue = statusFilter.value;

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.customer.toLowerCase().includes(searchTerm) || 
                            order.product.toLowerCase().includes(searchTerm) ||
                            order.id.toLowerCase().includes(searchTerm);
        const matchesStatus = filterValue === 'all' || order.status === filterValue;
        return matchesSearch && matchesStatus;
    });

    orderList.innerHTML = '';
    
    if (filteredOrders.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        filteredOrders.forEach(order => {
            const tr = document.createElement('tr');
            tr.className = 'hover:bg-gray-50 transition-colors';
            
            const statusColors = {
                'En attente': 'bg-yellow-100 text-yellow-700',
                'Livré': 'bg-green-100 text-green-700',
                'Annulé': 'bg-red-100 text-red-700'
            };

            tr.innerHTML = `
                <td class="px-6 py-4 text-sm font-mono text-gray-500">${order.id}</td>
                <td class="px-6 py-4 text-sm font-semibold text-gray-900">${order.customer}</td>
                <td class="px-6 py-4 text-sm text-gray-600">${order.product}</td>
                <td class="px-6 py-4 text-sm font-medium text-gray-900">${order.amount.toLocaleString('fr-FR')} €</td>
                <td class="px-6 py-4">
                    <span class="status-badge ${statusColors[order.status]}">${order.status}</span>
                </td>
                <td class="px-6 py-4 text-right">
                    <button onclick="deleteOrder('${order.id}')" class="text-red-400 hover:text-red-600 transition-colors">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            `;
            orderList.appendChild(tr);
        });
    }
    updateStats();
}

function updateStats() {
    document.getElementById('stat-total').textContent = orders.length;
    document.getElementById('stat-pending').textContent = orders.filter(o => o.status === 'En attente').length;
    document.getElementById('stat-delivered').textContent = orders.filter(o => o.status === 'Livré').length;
    document.getElementById('stat-cancelled').textContent = orders.filter(o => o.status === 'Annulé').length;
}

function openModal() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    orderForm.reset();
}

function deleteOrder(id) {
    if (confirm('Supprimer cette commande ?')) {
        orders = orders.filter(o => o.id !== id);
        renderOrders();
    }
}

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newOrder = {
        id: `ORD-${Math.floor(100 + Math.random() * 900)}`,
        customer: document.getElementById('form-customer').value,
        product: document.getElementById('form-product').value,
        amount: parseFloat(document.getElementById('form-amount').value),
        status: document.getElementById('form-status').value,
        date: new Date().toISOString().split('T')[0]
    };
    
    orders.unshift(newOrder);
    renderOrders();
    closeModal();
});

searchInput.addEventListener('input', renderOrders);
statusFilter.addEventListener('change', renderOrders);

// Initial render
renderOrders();