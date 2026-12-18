/**
 * Gate.js — Data & Logic for the Antrian Reward SEA page.
 * 
 * ============================================================
 * 📌 CARA MEMASUKKAN DATA:
 * ============================================================
 * Ubah isi array di bawah ini untuk menambah/menghapus/mengedit
 * data pada masing-masing Gate.
 * 
 * Format setiap entri:
 *   { nama: "Nama Orang", jp: "Nilai JP" }
 * 
 * Nomor urut (NO) akan dihasilkan secara otomatis.
 * 
 * 📌 PENGATURAN PAGINATION:
 * Ubah nilai ROWS_PER_PAGE di bawah untuk mengatur
 * jumlah baris per halaman (default: 10).
 * ============================================================
 */

const DEFAULT_ROWS_PER_PAGE = 10;

const gateData = {
    // ===== GATE 1 =====
    1: [
        { nama: "L.M. Iwan Ashadi", jp: "20" },
        { nama: "Suparman", jp: "12" },
        { nama: "Dhiana adi", jp: "10" },
        { nama: "Ismail Bica", jp: "7" },
        { nama: "Triyono", jp: "7" },
        { nama: "Nurhasan Andi", jp: "3" },
        { nama: "Hery cristianto", jp: "2" },
        { nama: "Ai Muflihah", jp: "2" },
        { nama: "Dwi Sediono", jp: "1" },
        { nama: "Eka Gunawan", jp: "1" },
        { nama: "Abdul Salam", jp: "1" },
        { nama: "Irwansyah Panggabean", jp: "1" },
        { nama: "Ichsan Azhary", jp: "1" },
        { nama: "Respati Ferdyantony", jp: "1" },
        { nama: "Hana", jp: "1" },
        { nama: "R. Lilis Liswat", jp: "1" },
        { nama: "Anwar halim", jp: "" },
        { nama: "Ani Sri rahayu", jp: "" },
        { nama: "Sopyan", jp: "" },
        { nama: "Hendrieatna", jp: "" },
        { nama: "Rudi Iskandar", jp: "" },
        { nama: "Aris Malewa", jp: "" },
        { nama: "Mirna Dwikomala ", jp: "" },
        { nama: "Benny Sugiarto", jp: "" },
        { nama: "Ismawati", jp: "" },
        { nama: "Maria", jp: "" },
        { nama: "Siti Fatimah", jp: "" },
        { nama: "Ria Indramaya", jp: "" },
        { nama: "Sholihin", jp: "" },
        { nama: "Murni Suwarsi", jp: "" },
        { nama: "Suratno", jp: "" },
        { nama: "Achmad ridwan", jp: "" },
        { nama: "Agustiar", jp: "" },
        { nama: "Meta prasasti", jp: "" },
        { nama: "Rosalina", jp: "" },
        { nama: "Sudirman", jp: "" },
        { nama: "Usup", jp: "" },
        { nama: "Novi Badriyah", jp: "" },
        { nama: "Muhamaad Rusli", jp: "" },
        { nama: "Muniroh", jp: "" },
        { nama: "Mercy Anna", jp: "" },
        { nama: "Ani dewi Kania", jp: "" },
        { nama: "Mimid", jp: "" },
        { nama: "Mbadi Lindi", jp: "" },
        { nama: "Asep Hilman", jp: "" },
        { nama: "Maulida fitriani", jp: "" },
        { nama: "Tri Purnomo", jp: "" },
        { nama: "Retri flori", jp: "" },
        { nama: "Thiur", jp: "" },
        { nama: "Milatina", jp: "" },
        { nama: "Mery susanna", jp: "" },
        { nama: "Sabar Hasiholan", jp: "" },
        { nama: "Atik Siti Chadijah", jp: "" },
        { nama: "Andika Attas", jp: "" },
        { nama: "Yeti Komalasari", jp: "" },
        { nama: "Mulya Ningsih", jp: "" },
        { nama: "Deden Hidayat", jp: "" },
        { nama: "Ida Widaningsih", jp: "" },
        { nama: "Nur Kumalasari", jp: "" },
        { nama: "Rabiatul Adawiyah", jp: "" },
        { nama: "Mulyanto", jp: "" },
        { nama: "Ovie Hendayani", jp: "" },
        { nama: "Rika Erikawati", jp: "" },
        { nama: "Amel zen", jp: "" },
        { nama: "Siti Hoeriah", jp: "" },
        { nama: "Mandy Sumaraw", jp: "" },
        { nama: "Fariq Muhammad Alghani", jp: "" },
        { nama: "Lutfi", jp: "" },
        { nama: "Peny Yudawati", jp: "" },
        { nama: "Liya novi Yanti", jp: "" },
        { nama: "Tajuddin", jp: "" },
        { nama: "India Prasetio", jp: "" },
        { nama: "Zarleni", jp: "" },
        { nama: "Aswinsyah", jp: "" },
        { nama: "Tin ramayanti", jp: "" },
        { nama: "Evi Zakkiyyah", jp: "" },
        { nama: "H. Zainal Abidin", jp: "" },
        { nama: "Liah Rahmawati", jp: "" },
        { nama: "Sutaryono", jp: "" },
        { nama: "Ida Farida", jp: "" },
        { nama: "Putut Adi Nugroho", jp: "" },
        { nama: "jojo", jp: "" },
        { nama: "Marhaena", jp: "" },
        { nama: "Furqon munir", jp: "" },
        { nama: "Dadang Safaat", jp: "" },
        { nama: "Dede Sodikin", jp: "" },
        { nama: "Bambang Irawan", jp: "" },
        { nama: "Nasrudin", jp: "" },
        { nama: "harry afandi", jp: "" },
        { nama: "Tyas M", jp: "" },
        { nama: "Warum", jp: "" },
        { nama: "Rahmat hidayat", jp: "" },
        { nama: "Drajat", jp: "" },
        { nama: "Pagi", jp: "" },
        { nama: "I kadek Jemi", jp: "" },
        { nama: "Usman", jp: "" },
        { nama: "Utami Pratamasari", jp: "" },
        { nama: "Isti Wahyuni", jp: "" },
        { nama: "Sri henianti", jp: "" },
        { nama: "Suharno", jp: "" },
        { nama: "Herlina sulistiyani", jp: "" },
        { nama: "Nurhayati", jp: "" },
        { nama: "Sugiyanto", jp: "" },
        { nama: "Imam Zamroni", jp: "" },
        { nama: "Siti Aminatuz", jp: "" },
        { nama: "TinTin Rohaeni", jp: "" },
        { nama: "Syaifullah Mawengkang", jp: "" },
        { nama: "Titi Pratiwi", jp: "" },
        { nama: "Reni Kartika", jp: "" },
        { nama: "Eka Ayu", jp: "" },
        { nama: "Neni Rosyana", jp: "" },
        { nama: "Dindin", jp: "" },
        { nama: "H. Musatafa", jp: "" },
        { nama: "Yunita Sophia", jp: "" },
        { nama: "Suciani", jp: "" },
        { nama: "Suciani", jp: "" },
        { nama: "Ahmad Salihin", jp: "" },
        { nama: "satiri", jp: "" },
        { nama: "Sofyan setya", jp: "" },
        { nama: "Suheri", jp: "" },
        { nama: "Ichwan", jp: "" },
        { nama: "Aulia rachman", jp: "" },
        { nama: "Sudirman", jp: "" },
        { nama: "Rohana", jp: "" },
        { nama: "Rosmiah", jp: "" },
        { nama: "Asyika Fauzia", jp: "" },
        { nama: "Andika", jp: "" },
        { nama: "Moch. Nasrulloh", jp: "" },
        { nama: "Andi Setyono", jp: "" },
        { nama: "Herdian", jp: "" },
        { nama: "Nizwardi Azka", jp: "" },
        { nama: "Waseudin", jp: "" },
        { nama: "Rika Elfianti", jp: "" },
        { nama: "Lidrian Arifan", jp: "" },
        { nama: "Mulyono", jp: "" },
        { nama: "Asep Jaluli", jp: "" },
        { nama: "Ahmad Faturohman", jp: "" },
        { nama: "Wira Chandrawati", jp: "" },
        { nama: "Suroso", jp: "" },
        { nama: "Budiyono", jp: "" },
        { nama: "Indra Hamita", jp: "" },
        { nama: "Mira", jp: "" },
        { nama: "Inggrit", jp: "" },
        { nama: "Baiq Nova", jp: "" },
        { nama: "Dwi Pramono", jp: "" },
        { nama: "Sri lestari", jp: "" },
        { nama: "Resa Turosi", jp: "" },
        { nama: "Vincent", jp: "" },
        { nama: "Agus Tono", jp: "" },
        { nama: "Muhammad Fuad S.", jp: "" },
        { nama: "jafar Shodiq", jp: "" },
        { nama: "Endah tetrarini", jp: "" },
        { nama: "M. Adi Nugroho", jp: "" },
        { nama: "Fitria aurelita Dewi", jp: "" },
        { nama: "Tristan Kurniawan Putra", jp: "" },
        { nama: "Fitria Erina rahayu", jp: "" },
        { nama: "M. Setiawan", jp: "" },
        { nama: "Indah zulfa ruhimat", jp: "" },
        { nama: "Arin", jp: "" },
        { nama: "Sri zakiyya jaelani", jp: "" },
        { nama: "David Wijaya", jp: "" },
        { nama: "Nurul Hidayah", jp: "" },
        { nama: "kevin alexander fernandha", jp: "" },
        { nama: "Yulia Cahaya Utami", jp: "" },
        { nama: "Rian rizal pangestu", jp: "" },
        { nama: "Fajar", jp: "" },
        { nama: "Fajar Ramadhan septianigrat", jp: "" },
        { nama: "Lestari salma aurelia", jp: "" },
        { nama: "Teguh Gustiawan Rohadja", jp: "" },
        { nama: "Maya Irmansyah putri cahaya", jp: "" },
        { nama: "M. Irfan Maulana", jp: "" },
        { nama: "Diandra luna Novitasari", jp: "" },
        { nama: "M. Bayu Muazfa", jp: "" },
        { nama: "Stevan Julian Theodora", jp: "" },
        { nama: "Natalia Clarissa", jp: "" },
        { nama: "Hannah Noviana Salsabila", jp: "" },
        { nama: "M. Deni bagus rahmatullah", jp: "" },
        { nama: "Fauziah az zahra herdia puteri", jp: "" },
        { nama: "Gracelyn dwi athura", jp: "" },
        { nama: "Rinayanti ratu julianti", jp: "" },
        { nama: "Yudi nathanael prakorso", jp: "" },
        { nama: "Qeysha Herdia Nur alifah", jp: "" },
        { nama: "Dimas Joshua putra samuel", jp: "" },
        { nama: "Novianti", jp: "" },
        { nama: "M. Yoga Mahendra Fernandha", jp: "" },
        { nama: "Rachma Siti Layla", jp: "" },
        { nama: "M. Ilham", jp: "" },
        { nama: "Ethan Maharaja", jp: "" },
        { nama: "Galih Permana surya", jp: "" },
        { nama: "Dewi alisia nur putri", jp: "" },
        { nama: "M. Bagus Setiadi akbar", jp: "" },
        { nama: "Lina Marlina Alveena", jp: "" },
        { nama: "Gilang Antonius Wibowo", jp: "" },
        { nama: "Desi Apriliani", jp: "" },
        { nama: "Ferry Nuzfaiz Ginanjar", jp: "" },
        { nama: "Nina Evangeline", jp: "" },
        { nama: "M. Zulfikar Ali sastro", jp: "" },
        { nama: "Elliana Oktaviana", jp: "" },
        { nama: "Chandra surya Kusuma", jp: "" },
        { nama: "imas sri wulandari", jp: "" },
        { nama: "Ridwan Kamiluddin al akbar", jp: "" },
        { nama: "Nita Anggraeni mielina", jp: "" },
        { nama: "Reza Pahlevi junior", jp: "" },
        { nama: "Yanti Hendrayani Rahayu", jp: "" },
        { nama: "M. Asep Taufik Hidayatullah", jp: "" },
        { nama: "Rini puji Astuti", jp: "" },
        { nama: "M. Haryanto Saputro", jp: "" },
        { nama: "Sinta Dewi kurniasih", jp: "" },
        { nama: "Farhan ali umar", jp: "" },
        { nama: "Lia Amelia latania", jp: "" },
        { nama: "M. Restu Gunawan Wibisana", jp: "" },
        { nama: "Mira azkia puspita", jp: "" },
        { nama: "M. hilmi kurniawan", jp: "" },
        { nama: "Mega Utami", jp: "" },
        { nama: "Aditya Fauzi prasetya", jp: "" },
        { nama: "Vivi Mikaela", jp: "" },
        { nama: "M. Syahrul Ramadhan", jp: "" },
        { nama: "Fitriani putri Yusuf", jp: "" },
        { nama: "Tristan jonathan", jp: "" },
        { nama: "Erna ar rayyan", jp: "" },
        { nama: "Bagas Abdul nur insan", jp: "" },
        { nama: "Tari geulis Kusumawati", jp: "" },
        { nama: "M. Herman Susanto", jp: "" },
        { nama: "Ratih kusuma Purwaningsih", jp: "" },
        { nama: "Gilang Riyadh Dirgantara", jp: "" },
        { nama: "Nanda Lutfiyani ramatullah", jp: "" },
        { nama: "Nanda cipta Wibowo", jp: "" },
        { nama: "Kirana", jp: "" },
        { nama: "M. Iwan Syaputra", jp: "" },
        { nama: "Dylan Nicholas putra caleb", jp: "" },
        { nama: "M. Dadang Triyanto", jp: "" },
        { nama: "Vina Panduwinata ari", jp: "" },
        { nama: "Raffa Ardiansyah Putra", jp: "" },
        { nama: "Yuniarti", jp: "" },
        { nama: "Iqbal Fathirahman hidayat", jp: "" },
        { nama: "Rania mahya fathiyyah", jp: "" },
        { nama: "M. Rudi Hartawan", jp: "" },
        { nama: "Shinta permata Maharani", jp: "" },
        { nama: "Fikri aril Alamsyah", jp: "" },
        { nama: "sintia yulia Mulyani", jp: "" },
        { nama: "M. Daffa Munandar", jp: "" },
    ],

    // ===== GATE 2 =====
    2: [
        { nama: "Mukhtar lutfi", jp: "25" },
        { nama: "Agus santoso", jp: "11" },
        { nama: "Tjetjep H.", jp: "10" },
        { nama: "Sari dewi", jp: "8" },
        { nama: "Carna Wiharja", jp: "8" },
        { nama: "Jalaludin", jp: "8" },
        { nama: "Wawan", jp: "6" },
        { nama: "Hamdani", jp: "6" },
        { nama: "Doni Prasetyo", jp: "5" },
        { nama: "Adi Prakoso", jp: "5" },
        { nama: "Nurjaman", jp: "5" },
        { nama: "Usman Achmad Saefullah", jp: "4" },
        { nama: "Endang", jp: "4" },
        { nama: "Hadi permana", jp: "3" },
        { nama: "Budi Irawan", jp: "2" },
    ],

    // ===== GATE 3 =====
    3: [
        { nama: "Herawati", jp: "25" },
    ],
};

// ============================================================
// Logic — Search, Pagination, Rendering
// ============================================================

const gateIcons = {
    1: 'ri-shield-star-line',
    2: 'ri-vip-crown-line',
    3: 'ri-trophy-line',
};

const gateValue = {
    1: "(500.000)",
    2: "(2.000.000)",
    3: "(2.500.000)",
};

let currentGate = 1;
let currentPage = 1;
let rowsPerPage = DEFAULT_ROWS_PER_PAGE;
let searchQuery = '';
let sortBy = 'queue'; // 'queue' | 'nama' | 'jp'
let sortDir = 'asc';  // 'asc' | 'desc'

function buildHighlightedNameNode(name, query) {
    const fragment = document.createDocumentFragment();
    const cleanName = String(name || '').trim();
    if (!query) {
        fragment.appendChild(document.createTextNode(cleanName));
        return fragment;
    }

    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedQuery})`, 'gi');
    const parts = cleanName.split(regex);

    parts.forEach((part, idx) => {
        if (!part) return;
        if (idx % 2 === 1) {
            const mark = document.createElement('mark');
            mark.textContent = part;
            fragment.appendChild(mark);
        } else {
            fragment.appendChild(document.createTextNode(part));
        }
    });

    return fragment;
}

document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.gate-tab');
    const tableBody = document.getElementById('gate-table-body');
    const tableContainer = document.getElementById('gate-table-container');
    const tableTitle = document.getElementById('gate-table-title');
    const entryCount = document.getElementById('gate-entry-count');
    const emptyState = document.getElementById('gate-empty');
    const tableEl = document.querySelector('.table-responsive');
    const paginationEl = document.getElementById('gate-pagination');
    const rangeInfoEl = document.getElementById('gate-range-info');
    const pageNumbers = document.getElementById('page-numbers');
    const firstBtn = document.getElementById('page-first');
    const prevBtn = document.getElementById('page-prev');
    const nextBtn = document.getElementById('page-next');
    const lastBtn = document.getElementById('page-last');
    const searchInput = document.getElementById('gate-search');
    const searchClearBtn = document.getElementById('gate-search-clear');
    const sortBySelect = document.getElementById('gate-sort-by');
    const sortDirBtn = document.getElementById('gate-sort-dir');
    const sortHeaderBtns = document.querySelectorAll('.th-sort-btn');
    const pageSizeSelect = document.getElementById('gate-page-size');
    const gatePanel = document.querySelector('.gate-panel');

    if (!tableBody || !tabs.length) return;

    // Populate tab entry counts from gateData
    document.querySelectorAll('[data-gate-count]').forEach(badge => {
        const gId = parseInt(badge.getAttribute('data-gate-count'), 10);
        badge.textContent = (gateData[gId] || []).length;
    });

    // Read initial gate from URL query parameter (?gate=1/2/3)
    const urlParams = new URLSearchParams(window.location.search);
    const paramGate = parseInt(urlParams.get('gate'), 10);
    if (gateData[paramGate]) {
        currentGate = paramGate;
    }

    function syncActiveGateUI() {
        tabs.forEach(t => {
            const isActive = parseInt(t.getAttribute('data-gate'), 10) === currentGate;
            t.classList.toggle('active', isActive);
            t.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        if (gatePanel) {
            gatePanel.setAttribute('data-gate', currentGate);
        }
    }

    function scrollTableIntoViewIfNeeded() {
        if (!tableContainer) return;
        const rect = tableContainer.getBoundingClientRect();
        if (rect.top < 84) {
            tableContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Preserve original queue number before filtering, then apply sort
    function getFilteredData() {
        const raw = gateData[currentGate] || [];
        const indexed = raw.map((entry, idx) => ({
            nama: String(entry.nama || '').trim(),
            jp: String(entry.jp || '').trim(),
            queueNo: idx + 1,
        }));

        const filtered = searchQuery
            ? indexed.filter(entry => entry.nama.toLowerCase().includes(searchQuery.toLowerCase()))
            : indexed;

        const dir = sortDir === 'desc' ? -1 : 1;

        return [...filtered].sort((a, b) => {
            if (sortBy === 'nama') {
                const cmp = a.nama.localeCompare(b.nama, 'id', { sensitivity: 'base' });
                return cmp !== 0 ? cmp * dir : a.queueNo - b.queueNo;
            }

            if (sortBy === 'jp') {
                const numA = a.jp !== '' && !Number.isNaN(Number(a.jp)) ? Number(a.jp) : null;
                const numB = b.jp !== '' && !Number.isNaN(Number(b.jp)) ? Number(b.jp) : null;

                // Keep entries without JP at the bottom regardless of asc/desc
                if (numA !== null && numB === null) return -1;
                if (numA === null && numB !== null) return 1;
                if (numA === null && numB === null) return a.queueNo - b.queueNo;

                if (numA !== numB) return (numA - numB) * dir;
                return a.queueNo - b.queueNo;
            }

            return (a.queueNo - b.queueNo) * dir;
        });
    }

    function syncSortUI() {
        if (sortBySelect) {
            sortBySelect.value = sortBy;
        }

        if (sortDirBtn) {
            sortDirBtn.setAttribute('data-dir', sortDir);
            const icon = sortDirBtn.querySelector('i');
            const label = sortDirBtn.querySelector('span');
            if (icon) {
                icon.className = sortDir === 'asc' ? 'ri-sort-asc' : 'ri-sort-desc';
            }
            if (label) {
                if (sortBy === 'nama') {
                    label.textContent = sortDir === 'asc' ? 'A → Z' : 'Z → A';
                } else if (sortBy === 'jp') {
                    label.textContent = sortDir === 'asc' ? 'Terkecil' : 'Tertinggi';
                } else {
                    label.textContent = sortDir === 'asc' ? '1 → Akhir' : 'Akhir → 1';
                }
            }
        }

        sortHeaderBtns.forEach(btn => {
            const key = btn.getAttribute('data-sort');
            const isActive = key === sortBy;
            btn.classList.toggle('active', isActive);
            const icon = btn.querySelector('.th-sort-icon');
            if (icon) {
                if (!isActive) {
                    icon.className = 'ri-arrow-up-down-line th-sort-icon';
                } else {
                    icon.className = sortDir === 'asc'
                        ? 'ri-arrow-up-line th-sort-icon'
                        : 'ri-arrow-down-line th-sort-icon';
                }
            }
        });
    }

    // Render the table for the current gate, page, and search
    function render() {
        const allData = getFilteredData();
        const totalPages = Math.max(1, Math.ceil(allData.length / rowsPerPage));

        if (currentPage > totalPages) currentPage = totalPages;
        if (currentPage < 1) currentPage = 1;

        const startIdx = (currentPage - 1) * rowsPerPage;
        const pageData = allData.slice(startIdx, startIdx + rowsPerPage);

        // Update title
        if (tableTitle) {
            tableTitle.innerHTML = `<i class="${gateIcons[currentGate]}"></i> Gate ${currentGate} ${gateValue[currentGate]}`;
        }

        // Update entry count (show filtered vs total)
        if (entryCount) {
            const totalRaw = (gateData[currentGate] || []).length;
            if (searchQuery && allData.length !== totalRaw) {
                entryCount.textContent = `${allData.length} dari ${totalRaw} Entri`;
            } else {
                entryCount.textContent = `${allData.length} Entri`;
            }
        }

        // Update range summary
        if (rangeInfoEl) {
            if (allData.length === 0) {
                rangeInfoEl.textContent = '';
            } else {
                const from = startIdx + 1;
                const to = Math.min(startIdx + pageData.length, allData.length);
                rangeInfoEl.textContent = `Menampilkan ${from}–${to} dari ${allData.length} peserta`;
            }
        }

        // Clear table
        tableBody.innerHTML = '';

        if (allData.length === 0) {
            if (tableEl) tableEl.style.display = 'none';
            if (emptyState) {
                emptyState.style.display = 'flex';
                emptyState.querySelector('p').textContent = searchQuery
                    ? `Tidak ditemukan hasil untuk "${searchQuery}"`
                    : 'Belum ada data untuk gate ini.';
            }
            if (paginationEl) paginationEl.style.display = 'none';
            return;
        }

        if (tableEl) tableEl.style.display = 'block';
        if (emptyState) emptyState.style.display = 'none';

        // Populate rows preserving original queueNo
        pageData.forEach((entry, index) => {
            const row = document.createElement('tr');

            const noCell = document.createElement('td');
            noCell.className = 'cell-no';
            noCell.textContent = entry.queueNo;

            const nameCell = document.createElement('td');
            nameCell.className = 'cell-nama';
            nameCell.appendChild(buildHighlightedNameNode(entry.nama, searchQuery));

            const jpCell = document.createElement('td');
            jpCell.className = 'cell-jp';
            const jpBadge = document.createElement('span');
            if (entry.jp) {
                jpBadge.className = 'jp-badge';
                jpBadge.textContent = entry.jp;
            } else {
                jpBadge.className = 'jp-empty';
                jpBadge.textContent = '–';
            }
            jpCell.appendChild(jpBadge);

            row.appendChild(noCell);
            row.appendChild(nameCell);
            row.appendChild(jpCell);
            row.style.animationDelay = `${Math.min(index, 12) * 0.03}s`;
            tableBody.appendChild(row);
        });

        renderPagination(totalPages);
    }

    // Render pagination buttons
    function renderPagination(totalPages) {
        if (!paginationEl || !pageNumbers) return;

        if (totalPages <= 1) {
            paginationEl.style.display = rangeInfoEl && rangeInfoEl.textContent ? 'flex' : 'none';
            pageNumbers.innerHTML = '';
            const controls = paginationEl.querySelector('.gate-pagination-controls');
            if (controls) controls.style.display = 'none';
            return;
        }

        paginationEl.style.display = 'flex';
        const controls = paginationEl.querySelector('.gate-pagination-controls');
        if (controls) controls.style.display = 'flex';
        pageNumbers.innerHTML = '';

        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, startPage + 4);
        if (endPage - startPage < 4) {
            startPage = Math.max(1, endPage - 4);
        }

        for (let i = startPage; i <= endPage; i++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `page-num${i === currentPage ? ' active' : ''}`;
            btn.textContent = i;
            btn.setAttribute('aria-label', `Halaman ${i}`);
            if (i === currentPage) btn.setAttribute('aria-current', 'page');
            btn.addEventListener('click', () => {
                currentPage = i;
                render();
                scrollTableIntoViewIfNeeded();
            });
            pageNumbers.appendChild(btn);
        }

        if (firstBtn) firstBtn.disabled = currentPage <= 1;
        if (prevBtn) prevBtn.disabled = currentPage <= 1;
        if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
        if (lastBtn) lastBtn.disabled = currentPage >= totalPages;
    }

    // Event: Tab click
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            currentGate = parseInt(tab.getAttribute('data-gate'), 10);
            currentPage = 1;
            syncActiveGateUI();

            try {
                const nextUrl = new URL(window.location.href);
                nextUrl.searchParams.set('gate', String(currentGate));
                window.history.replaceState({}, '', nextUrl);
            } catch (e) { /* ignore on file:// if unsupported */ }

            render();
        });
    });

    // Event: First / Prev / Next / Last
    if (firstBtn) {
        firstBtn.addEventListener('click', () => {
            if (currentPage > 1) { currentPage = 1; render(); scrollTableIntoViewIfNeeded(); }
        });
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) { currentPage--; render(); scrollTableIntoViewIfNeeded(); }
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(getFilteredData().length / rowsPerPage);
            if (currentPage < totalPages) { currentPage++; render(); scrollTableIntoViewIfNeeded(); }
        });
    }
    if (lastBtn) {
        lastBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(getFilteredData().length / rowsPerPage);
            if (currentPage < totalPages) { currentPage = totalPages; render(); scrollTableIntoViewIfNeeded(); }
        });
    }

    // Event: Sort By & Direction Toggle
    if (sortBySelect) {
        sortBySelect.addEventListener('change', (e) => {
            sortBy = e.target.value;
            sortDir = sortBy === 'jp' ? 'desc' : 'asc';
            currentPage = 1;
            syncSortUI();
            render();
        });
    }

    if (sortDirBtn) {
        sortDirBtn.addEventListener('click', () => {
            sortDir = sortDir === 'asc' ? 'desc' : 'asc';
            currentPage = 1;
            syncSortUI();
            render();
        });
    }

    sortHeaderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-sort');
            if (sortBy === key) {
                sortDir = sortDir === 'asc' ? 'desc' : 'asc';
            } else {
                sortBy = key;
                sortDir = sortBy === 'jp' ? 'desc' : 'asc';
            }
            currentPage = 1;
            syncSortUI();
            render();
        });
    });

    // Event: Rows per page
    if (pageSizeSelect) {
        pageSizeSelect.addEventListener('change', (e) => {
            rowsPerPage = parseInt(e.target.value, 10) || DEFAULT_ROWS_PER_PAGE;
            currentPage = 1;
            render();
        });
    }

    // Event: Search (debounced) + Clear button
    let searchTimeout;
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const rawVal = e.target.value;
            if (searchClearBtn) {
                searchClearBtn.hidden = rawVal.length === 0;
            }
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchQuery = rawVal.trim();
                currentPage = 1;
                render();
            }, 200);
        });
    }

    if (searchClearBtn && searchInput) {
        searchClearBtn.addEventListener('click', () => {
            searchInput.value = '';
            searchClearBtn.hidden = true;
            searchQuery = '';
            currentPage = 1;
            render();
            searchInput.focus();
        });
    }

    // Sync initial tab UI, sort UI & render
    syncActiveGateUI();
    syncSortUI();
    render();
});
