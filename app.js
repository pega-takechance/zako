const DEFAULT_PRODUCTS = [
    "しめじチキンカレー", "鶏肉のグリーンカレー", "牛肉のキーマカレー", "豚肉のレッドカレー",
    "たけのこカレー", "鴨缶", "古今嵯峨米", "コーンスターチ", "ブラックペッパー",
    "鹿背山ペールエール", "小倉山ペールエール", "パックごはん", "たけのこ水煮", "朝掘りたけのこ"
];

const DEFAULT_PRODUCT_UNITS = {
    "古今嵯峨米": "kg", "コーンスターチ": "g", "ブラックペッパー": "g",
    "朝掘りたけのこ": "kg", "鹿背山ペールエール": "本", "小倉山ペールエール": "本"
};

const DESTINATIONS = [
    "ファーマーズ", "マルタカ", "足立病院", "JALUX", "阪急オアシス",
    "ふるさと納税", "イズミセ", "フレンドフーズ", "ELOVE", "サンプル", "販売"
];

const DEFAULT_STAFF = ["増永", "竹入", "原巻", "宮脇", "平井", "荒瀬", "西村"];

// ----- STATE MANAGEMENT -----
let state = {
    records: [],
    productCatalog: {},
    activeStaffList: [],
    destinations: [],
    activeScreen: 'screen-home'
};

function loadState() {
    // 1. Records
    const localRecords = JSON.parse(localStorage.getItem('shipment_records') || '[]');
    const initialRecords = typeof INITIAL_RECORDS !== 'undefined' ? INITIAL_RECORDS : [];
    state.records = localRecords.length > 0 ? localRecords : initialRecords;

    // 2. Staff
    state.activeStaffList = JSON.parse(localStorage.getItem('custom_staff')) || [...DEFAULT_STAFF];

    // 3. Products
    let catalog = JSON.parse(localStorage.getItem('custom_products'));
    if (!catalog) {
        catalog = {};
        DEFAULT_PRODUCTS.forEach(p => {
            catalog[p] = { unit: DEFAULT_PRODUCT_UNITS[p] || "個", memo: "" };
        });
        const oldUnits = JSON.parse(localStorage.getItem('custom_units')) || {};
        Object.keys(oldUnits).forEach(p => {
            if (!catalog[p]) catalog[p] = { unit: oldUnits[p], memo: "" };
            else catalog[p].unit = oldUnits[p];
        });
        localStorage.setItem('custom_products', JSON.stringify(catalog));
    }
    state.productCatalog = catalog;

    // 4. Destinations
    const savedDest = JSON.parse(localStorage.getItem('custom_destinations'));
    if (savedDest) {
        state.destinations = savedDest;
    } else {
        state.destinations = [...DESTINATIONS];
        localStorage.setItem('custom_destinations', JSON.stringify(state.destinations));
    }
}

function saveDestinations() {
    localStorage.setItem('custom_destinations', JSON.stringify(state.destinations));
}

function saveRecords() {
    localStorage.setItem('shipment_records', JSON.stringify(state.records));
}

function saveCatalog() {
    localStorage.setItem('custom_products', JSON.stringify(state.productCatalog));
}

function getUnit(productName) {
    if (state.productCatalog[productName] && state.productCatalog[productName].unit) {
        return state.productCatalog[productName].unit;
    }
    return "個";
}

// ----- INITIALIZATION -----
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    setupRouting();
    initForms();
    renderAll();
    
    document.getElementById('record-date').valueAsDate = new Date();
});

// ----- ROUTING & NAVIGATION -----
function setupRouting() {
    // Basic screen switching
    document.querySelectorAll('[data-target]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.currentTarget.getAttribute('data-target');
            if(targetId) switchScreen(targetId);
        });
    });

    // Special actions (like jumping to entry with pre-selected radio)
    document.querySelectorAll('[data-action="goto-entry"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const type = e.currentTarget.getAttribute('data-type');
            if (type) {
                const radio = document.querySelector(`input[name="record-type"][value="${type}"]`);
                if (radio) radio.checked = true;
            }
            switchScreen('screen-entry');
            window.scrollTo(0, 0);
        });
    });
}

function switchScreen(screenId) {
    // Update Screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) targetScreen.classList.add('active');

    // Update Bottom Nav (if it's a bottom nav target)
    document.querySelectorAll('.bottom-nav .nav-item').forEach(nav => {
        nav.classList.remove('active');
        if (nav.getAttribute('data-target') === screenId) {
            nav.classList.add('active');
        }
    });

    state.activeScreen = screenId;

    // Re-render specific screens on load to ensure fresh data
    if (screenId === 'screen-history') renderHistory();
    if (screenId === 'screen-inventory') renderInventory();
    if (screenId === 'screen-products') renderProducts();
    if (screenId === 'screen-destinations') renderDestinations();
    if (screenId === 'screen-sales') renderSales();
}

// ----- UI RENDERING & FORMS -----
function initForms() {
    const productSelect = document.getElementById('record-product');
    const destinationSelect = document.getElementById('record-destination');
    const staffDatalist = document.getElementById('staff-list');

    // Populate dropdowns
    productSelect.innerHTML = '<option value="" disabled selected>商品を選択してください</option>';
    destinationSelect.innerHTML = '<option value="" disabled selected>選択してください</option>';
    staffDatalist.innerHTML = '';

    Object.keys(state.productCatalog).forEach(p => {
        const opt = document.createElement('option');
        opt.value = p; opt.textContent = p;
        productSelect.appendChild(opt);
    });

    state.destinations.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d; opt.textContent = d;
        destinationSelect.appendChild(opt);
    });

    state.activeStaffList.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        staffDatalist.appendChild(opt);
    });

    // Auto-update unit field when product changes
    productSelect.addEventListener('change', (e) => {
        const unitInput = document.getElementById('record-unit');
        if (unitInput && e.target.value) {
            unitInput.value = getUnit(e.target.value);
        }
    });

    // Main Entry Form Submit
    const entryForm = document.getElementById('entry-form');
    if(entryForm) {
        entryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleEntrySubmit();
        });
    }

    // Product Manage Form
    document.getElementById('btn-add-product').addEventListener('click', () => {
        document.getElementById('product-form').reset();
        document.getElementById('product-original-name').value = '';
        document.getElementById('product-form-title').textContent = '商品の追加';
        document.getElementById('product-form-container').style.display = 'block';
    });

    document.getElementById('btn-cancel-product').addEventListener('click', () => {
        document.getElementById('product-form-container').style.display = 'none';
    });

    document.getElementById('product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        handleProductSubmit();
    });

    // Destination Manage Form
    document.getElementById('btn-add-destination').addEventListener('click', () => {
        document.getElementById('destination-form').reset();
        document.getElementById('destination-original-name').value = '';
        document.getElementById('destination-form-title').textContent = '出荷先の追加';
        document.getElementById('destination-form-container').style.display = 'block';
    });

    document.getElementById('btn-cancel-destination').addEventListener('click', () => {
        document.getElementById('destination-form-container').style.display = 'none';
    });

    document.getElementById('destination-form').addEventListener('submit', (e) => {
        e.preventDefault();
        handleDestinationSubmit();
    });

    // Export button
    document.getElementById('btn-export').addEventListener('click', exportCSV);
}

function handleEntrySubmit() {
    const product = document.getElementById('record-product').value;
    const unit = document.getElementById('record-unit').value.trim() || '個';
    const staff = document.getElementById('record-staff').value.trim();

    // Update catalog unit if changed
    if (product && getUnit(product) !== unit) {
        if (!state.productCatalog[product]) state.productCatalog[product] = { memo: "" };
        state.productCatalog[product].unit = unit;
        saveCatalog();
        initForms(); // Re-render dropdowns
    }

    // Add new staff if unseen
    if (staff && !state.activeStaffList.includes(staff)) {
        state.activeStaffList.push(staff);
        localStorage.setItem('custom_staff', JSON.stringify(state.activeStaffList));
        initForms();
    }

    const record = {
        id: Date.now(),
        type: document.querySelector('input[name="record-type"]:checked').value,
        date: document.getElementById('record-date').value,
        expiry: document.getElementById('record-expiry').value || '',
        product: product,
        destination: document.getElementById('record-destination').value,
        qty: parseFloat(document.getElementById('record-qty').value),
        staff: staff,
        remarks: document.getElementById('record-remarks').value,
        unit: unit
    };

    state.records.unshift(record);
    saveRecords();
    
    showToast('記録を保存しました');
    document.getElementById('entry-form').reset();
    document.getElementById('record-date').valueAsDate = new Date();
}

function handleProductSubmit() {
    const originalName = document.getElementById('product-original-name').value;
    const newName = document.getElementById('product-name').value.trim();
    const unit = document.getElementById('product-unit').value.trim() || '個';
    const cost = parseFloat(document.getElementById('product-cost').value) || 0;
    const price = parseFloat(document.getElementById('product-price').value) || 0;
    const memo = document.getElementById('product-memo').value.trim();

    if (!newName) return;

    if (originalName && originalName !== newName) {
        state.productCatalog[newName] = state.productCatalog[originalName];
        delete state.productCatalog[originalName];
    }
    
    if (!state.productCatalog[newName]) state.productCatalog[newName] = {};
    state.productCatalog[newName].unit = unit;
    state.productCatalog[newName].costPrice = cost;
    state.productCatalog[newName].salesPrice = price;
    state.productCatalog[newName].memo = memo;
    
    saveCatalog();
    initForms(); 
    
    document.getElementById('product-form-container').style.display = 'none';
    renderProducts();
    showToast('商品を保存しました');
}

function handleDestinationSubmit() {
    const originalName = document.getElementById('destination-original-name').value;
    const newName = document.getElementById('destination-name').value.trim();

    if (!newName) return;

    if (originalName && originalName !== newName) {
        const index = state.destinations.indexOf(originalName);
        if (index > -1) {
            state.destinations.splice(index, 1);
        }
    }
    
    if (!state.destinations.includes(newName)) {
        state.destinations.push(newName);
    }
    
    saveDestinations();
    initForms(); 
    
    document.getElementById('destination-form-container').style.display = 'none';
    renderDestinations();
    showToast('出荷先を保存しました');
}

window.editProduct = function(name) {
    const info = state.productCatalog[name];
    if (!info) return;
    document.getElementById('product-original-name').value = name;
    document.getElementById('product-name').value = name;
    document.getElementById('product-unit').value = info.unit;
    document.getElementById('product-cost').value = info.costPrice || '';
    document.getElementById('product-price').value = info.salesPrice || '';
    document.getElementById('product-memo').value = info.memo || '';
    document.getElementById('product-form-title').textContent = '商品の編集';
    document.getElementById('product-form-container').style.display = 'block';
    window.scrollTo(0, 0);
};

window.deleteProduct = function(name) {
    if (confirm(`「${name}」を削除してもよろしいですか？\n※既存の記録データからは消えません。`)) {
        delete state.productCatalog[name];
        saveCatalog();
        initForms();
        renderProducts();
        showToast('商品を削除しました');
    }
};

window.editDestination = function(name) {
    document.getElementById('destination-original-name').value = name;
    document.getElementById('destination-name').value = name;
    document.getElementById('destination-form-title').textContent = '出荷先の編集';
    document.getElementById('destination-form-container').style.display = 'block';
    window.scrollTo(0, 0);
};

window.deleteDestination = function(name) {
    if (confirm(`「${name}」を削除してもよろしいですか？\n※既存の記録データからは消えません。`)) {
        const index = state.destinations.indexOf(name);
        if (index > -1) {
            state.destinations.splice(index, 1);
            saveDestinations();
            initForms();
            renderDestinations();
            showToast('出荷先を削除しました');
        }
    }
};

function renderAll() {
    renderHistory();
    renderInventory();
    renderProducts();
    renderDestinations();
    renderSales();
}

function renderHistory() {
    const container = document.getElementById('history-list');
    const emptyState = document.getElementById('history-empty');
    if (!container || !emptyState) return;

    if (state.records.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = state.records.map(r => `
        <div class="history-card">
            <div class="history-info">
                <h4>${r.product}</h4>
                <p>${r.date} | ${r.destination}</p>
                <p style="font-size: 0.75rem;"><span style="color: ${r.type === '出荷' ? 'var(--primary)' : 'var(--success)'}; font-weight: bold;">[${r.type}]</span> 担当: ${r.staff}</p>
                ${r.expiry ? `<p style="font-size: 0.75rem; color: var(--danger);">期限: ${r.expiry}</p>` : ''}
            </div>
            <div class="history-qty">
                <span class="qty-val">${r.qty}</span>
                <span class="qty-unit">${r.unit || getUnit(r.product)}</span>
            </div>
        </div>
    `).join('');
}

function renderInventory() {
    const container = document.getElementById('inventory-list');
    const emptyState = document.getElementById('inventory-empty');
    const dateLabel = document.getElementById('inventory-date');
    if (!container || !emptyState) return;
    
    if(dateLabel) dateLabel.textContent = `現在 (${new Date().toLocaleDateString('ja-JP')})`;

    if (state.records.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    const inventory = {};
    Object.keys(state.productCatalog).forEach(p => inventory[p] = { total: 0, arrivals: 0, shipments: 0 });

    state.records.forEach(r => {
        if (!inventory[r.product]) inventory[r.product] = { total: 0, arrivals: 0, shipments: 0 };
        const qty = parseFloat(r.qty) || 0;
        if (r.type === '入荷') {
            inventory[r.product].arrivals += qty;
            inventory[r.product].total += qty;
        } else if (r.type === '出荷') {
            inventory[r.product].shipments += qty;
            inventory[r.product].total -= qty;
        }
    });

    const activeProducts = Object.keys(inventory).filter(p => inventory[p].arrivals > 0 || inventory[p].shipments > 0);
    
    if (activeProducts.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = activeProducts.map(p => {
        let stock = inventory[p].total;
        stock = Math.round(stock * 10) / 10; // Handle floats
        const isLow = stock <= 0;
        const catalogInfo = state.productCatalog[p];
        return `
        <div class="inventory-card ${isLow ? 'low-stock' : ''}">
            <div class="inventory-info">
                <h4>${p}</h4>
                <p>総入荷: ${Math.round(inventory[p].arrivals * 10) / 10} | 総出荷: ${Math.round(inventory[p].shipments * 10) / 10}</p>
                ${catalogInfo && catalogInfo.memo ? `<p style="margin-top: 4px; font-size: 0.75rem; color: var(--text-muted); opacity: 0.8;">メモ: ${catalogInfo.memo}</p>` : ''}
            </div>
            <div class="inventory-qty">
                <div class="qty-val ${isLow ? 'low' : ''}">${stock}</div>
                <div class="qty-unit">${getUnit(p)}</div>
            </div>
        </div>
        `;
    }).join('');
}

function renderProducts() {
    const container = document.getElementById('product-list');
    if (!container) return;
    container.innerHTML = Object.keys(state.productCatalog).map(p => {
        const info = state.productCatalog[p];
        const costStr = info.costPrice ? `¥${info.costPrice.toLocaleString()}` : '未設定';
        const priceStr = info.salesPrice ? `¥${info.salesPrice.toLocaleString()}` : '未設定';
        return `
        <div class="product-card">
            <div class="product-card-header">
                <div>
                    <h4>${p}</h4>
                    <p style="margin-bottom: 4px;">基本単位: ${info.unit} | 原価: ${costStr} | 単価: ${priceStr}</p>
                    ${info.memo ? `<p>${info.memo}</p>` : ''}
                </div>
            </div>
            <div class="product-actions">
                <button onclick="editProduct('${p}')">編集</button>
                <button class="btn-danger" onclick="deleteProduct('${p}')">削除</button>
            </div>
        </div>
        `;
    }).join('');
}

function renderDestinations() {
    const container = document.getElementById('destination-list');
    if (!container) return;
    container.innerHTML = state.destinations.map(d => {
        return `
        <div class="product-card">
            <div class="product-card-header">
                <div>
                    <h4>${d}</h4>
                </div>
            </div>
            <div class="product-actions">
                <button onclick="editDestination('${d}')">編集</button>
                <button class="btn-danger" onclick="deleteDestination('${d}')">削除</button>
            </div>
        </div>
        `;
    }).join('');
}

function renderSales() {
    const container = document.getElementById('sales-breakdown-list');
    const emptyState = document.getElementById('sales-empty');
    if (!container) return;

    let totalRevenue = 0;
    let totalCost = 0;
    const salesByProduct = {};

    state.records.forEach(r => {
        if (r.type === '出荷') {
            const qty = parseFloat(r.qty) || 0;
            const info = state.productCatalog[r.product] || {};
            const cost = parseFloat(info.costPrice) || 0;
            const price = parseFloat(info.salesPrice) || 0;

            const revenue = qty * price;
            const itemCost = qty * cost;

            totalRevenue += revenue;
            totalCost += itemCost;

            if (!salesByProduct[r.product]) {
                salesByProduct[r.product] = { qty: 0, revenue: 0, cost: 0 };
            }
            salesByProduct[r.product].qty += qty;
            salesByProduct[r.product].revenue += revenue;
            salesByProduct[r.product].cost += itemCost;
        }
    });

    const totalProfit = totalRevenue - totalCost;

    document.getElementById('sales-total-revenue').textContent = `¥${totalRevenue.toLocaleString()}`;
    document.getElementById('sales-total-cost').textContent = `¥${totalCost.toLocaleString()}`;
    document.getElementById('sales-total-profit').textContent = `¥${totalProfit.toLocaleString()}`;

    const sortedProducts = Object.keys(salesByProduct).sort((a, b) => salesByProduct[b].revenue - salesByProduct[a].revenue);

    if (sortedProducts.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = sortedProducts.map(p => {
        const s = salesByProduct[p];
        const profit = s.revenue - s.cost;
        return `
        <div class="sales-item-card">
            <div class="sales-item-info">
                <h4>${p}</h4>
                <p>出荷数: ${s.qty} ${getUnit(p)}</p>
            </div>
            <div class="sales-item-amounts">
                <div class="revenue">¥${s.revenue.toLocaleString()}</div>
                <div class="profit">粗利 ¥${profit.toLocaleString()}</div>
            </div>
        </div>
        `;
    }).join('');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if(!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function exportCSV() {
    if (state.records.length === 0) {
        showToast('データがありません');
        return;
    }
    if (typeof XLSX === 'undefined') {
        showToast('エクセル出力の準備ができていません。通信環境を確認してください。');
        return;
    }

    const dateStr = new Date().toISOString().split('T')[0];

    // 1. History Sheet
    const historyHeaders = ['日付', '区分', '品名', '賞味・消費期限', '取引先', '数量', '単位', '担当者', '備考', '販売単価', '売上金額(円)'];
    const historyRows = state.records.map(r => {
        const info = state.productCatalog[r.product] || {};
        const price = parseFloat(info.salesPrice) || 0;
        const revenue = (r.type === '出荷') ? (parseFloat(r.qty) * price) : 0;
        
        return [
            r.date, r.type, r.product, r.expiry || '', r.destination, r.qty, r.unit || getUnit(r.product), r.staff, 
            typeof r.remarks === 'object' && r.remarks !== null ? (r.remarks.value ? String(r.remarks.value) : JSON.stringify(r.remarks)) : r.remarks,
            r.type === '出荷' ? price : '',
            r.type === '出荷' ? revenue : ''
        ];
    });
    const historyData = [historyHeaders, ...historyRows];

    // 2. Summary Sheet
    const inventory = {};
    Object.keys(state.productCatalog).forEach(p => inventory[p] = { total: 0, arrivals: 0, shipments: 0, revenue: 0, profit: 0 });
    state.records.forEach(r => {
        if (!inventory[r.product]) inventory[r.product] = { total: 0, arrivals: 0, shipments: 0, revenue: 0, profit: 0 };
        const qty = parseFloat(r.qty) || 0;
        const info = state.productCatalog[r.product] || {};
        const cost = parseFloat(info.costPrice) || 0;
        const price = parseFloat(info.salesPrice) || 0;

        if (r.type === '入荷') {
            inventory[r.product].arrivals += qty;
            inventory[r.product].total += qty;
        } else if (r.type === '出荷') {
            inventory[r.product].shipments += qty;
            inventory[r.product].total -= qty;
            inventory[r.product].revenue += (qty * price);
            inventory[r.product].profit += (qty * (price - cost));
        }
    });

    const activeProducts = Object.keys(inventory).filter(p => inventory[p].arrivals > 0 || inventory[p].shipments > 0);
    const summaryHeaders = ['品名', '総入荷数', '総出荷数', '現在庫数', '総売上金額', '総粗利益'];
    const summaryRows = activeProducts.map(p => [
        p,
        Math.round(inventory[p].arrivals * 10) / 10,
        Math.round(inventory[p].shipments * 10) / 10,
        Math.round(inventory[p].total * 10) / 10,
        inventory[p].revenue,
        inventory[p].profit
    ]);
    const summaryData = [summaryHeaders, ...summaryRows];

    // Create Excel
    const wb = XLSX.utils.book_new();
    const wsHistory = XLSX.utils.aoa_to_sheet(historyData);
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
    
    XLSX.utils.book_append_sheet(wb, wsHistory, "入出荷記録");
    XLSX.utils.book_append_sheet(wb, wsSummary, "在庫集計");
    
    XLSX.writeFile(wb, `出荷管理データ_${dateStr}.xlsx`);
}
