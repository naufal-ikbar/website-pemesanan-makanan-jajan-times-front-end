import { useState } from 'react';

// Data riwayat transaksi realistis menggunakan menu asli Jajan Times
const INITIAL_ORDERS = [
    {
        id: 'JT-2610-012',
        time: '14:35 WIB',
        customer: 'Meja 3',
        type: 'Dine-In',
        paymentMethod: 'QRIS',
        status: 'Selesai',
        items: [
            { name: 'Mie Mentai Toping (Lvl 2)', qty: 2, price: 14000 },
            { name: 'Dimsum Keju Chili Oil', qty: 1, price: 10000 },
            { name: 'Chewy Dubai', qty: 1, price: 17000 },
        ],
        total: 55000,
        cashReceived: 55000,
        cashChange: 0,
    },
    {
        id: 'JT-2610-011',
        time: '14:15 WIB',
        customer: 'Kak Siska (Online)',
        type: 'Takeaway',
        paymentMethod: 'Cash',
        status: 'Selesai',
        items: [
            { name: 'Miehuy (Lvl 1)', qty: 1, price: 10000 },
            { name: 'CheeseCake Brownies', qty: 2, price: 11000 },
        ],
        total: 32000,
        cashReceived: 50000,
        cashChange: 18000,
    },
    {
        id: 'JT-2610-010',
        time: '13:50 WIB',
        customer: 'Meja 1',
        type: 'Dine-In',
        paymentMethod: 'QRIS',
        status: 'Selesai',
        items: [
            { name: 'Pangsit Tulang Rangu (Lvl 3)', qty: 1, price: 10000 },
            { name: 'Cireng Chili Oil Keju & Ayam', qty: 1, price: 10000 },
            { name: 'Dimsum Keju Mentai', qty: 1, price: 12000 },
        ],
        total: 32000,
        cashReceived: 32000,
        cashChange: 0,
    },
    {
        id: 'JT-2610-009',
        time: '13:20 WIB',
        customer: 'Ibu Rina (Pesanan Brownies)',
        type: 'Takeaway',
        paymentMethod: 'Cash',
        status: 'Selesai',
        items: [
            { name: 'Fudgy Brownies Sedang (20x10)', qty: 1, price: 38000 },
            { name: 'Mango Sticky Rice', qty: 1, price: 15000 },
        ],
        total: 53000,
        cashReceived: 60000,
        cashChange: 7000,
    },
    {
        id: 'JT-2610-008',
        time: '12:45 WIB',
        customer: 'Meja 5',
        type: 'Dine-In',
        paymentMethod: 'Cash',
        status: 'Selesai',
        items: [
            { name: 'Kebab Ayammix Pedas', qty: 2, price: 10000 },
            { name: 'Sebring Jaat Gurih', qty: 1, price: 5000 },
        ],
        total: 25000,
        cashReceived: 30000,
        cashChange: 5000,
    },
];

export default function CompletedOrders() {
    const [orders] = useState(INITIAL_ORDERS);
    const [selectedOrder, setSelectedOrder] = useState(null); // Menyimpan order yang struknya sedang dilihat
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPayment, setFilterPayment] = useState('ALL');

    // Filter pencarian dan metode bayar
    const filteredOrders = orders.filter((order) => {
        const matchesSearch =
            order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.customer.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPayment =
            filterPayment === 'ALL' || order.paymentMethod === filterPayment;
        return matchesSearch && matchesPayment;
    });

    // Hitung ringkasan kas hari ini
    const totalIncome = orders.reduce((acc, curr) => acc + curr.total, 0);
    const totalCash = orders
        .filter((o) => o.paymentMethod === 'Cash')
        .reduce((acc, curr) => acc + curr.total, 0);
    const totalQRIS = orders
        .filter((o) => o.paymentMethod === 'QRIS')
        .reduce((acc, curr) => acc + curr.total, 0);

    // Fungsi Cetak Struk
    const handlePrintReceipt = () => {
        window.print();
    };

    return (
        <div className="space-y-6">

            {/* 1. KARTU RINGKASAN KEUANGAN HARI INI */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Order Selesai</p>
                    <div className="flex items-baseline justify-between mt-2">
                        <span className="text-2xl font-black text-gray-800">{orders.length} Pesanan</span>
                        <span className="text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">Hari Ini</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Pendapatan</p>
                    <div className="flex items-baseline justify-between mt-2">
                        <span className="text-2xl font-black text-[#9B1B1E]">Rp{totalIncome.toLocaleString('id-ID')}</span>
                        <span className="text-xs font-bold text-gray-500">Lunas</span>
                    </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-around">
                    <div className="text-center">
                        <span className="text-xs font-bold text-gray-400 block">Uang Fisik (Cash)</span>
                        <span className="text-base font-black text-emerald-600">Rp{totalCash.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="h-8 w-px bg-gray-200"></div>
                    <div className="text-center">
                        <span className="text-xs font-bold text-gray-400 block">Non-Tunai (QRIS)</span>
                        <span className="text-base font-black text-blue-600">Rp{totalQRIS.toLocaleString('id-ID')}</span>
                    </div>
                </div>
            </div>

            {/* 2. FILTER & PENCARIAN */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-3 justify-between items-center">
                {/* Kolom Cari */}
                <div className="relative w-full md:w-80">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Cari ID Struk atau nama pembeli..."
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#9B1B1E]"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>

                {/* Filter Tombol Pembayaran */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <span className="text-xs font-bold text-gray-400 uppercase mr-1">Metode:</span>
                    {['ALL', 'Cash', 'QRIS'].map((method) => (
                        <button
                            key={method}
                            onClick={() => setFilterPayment(method)}
                            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition ${filterPayment === method
                                ? 'bg-[#9B1B1E] text-white shadow-sm'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {method === 'ALL' ? 'Semua' : method}
                        </button>
                    ))}
                </div>
            </div>

            {/* 3. TABEL KASIR MODERN */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-[#FAF8F5] text-xs font-bold uppercase text-gray-500 border-b border-gray-200 tracking-wider">
                            <tr>
                                <th className="py-4 px-6">ID Order</th>
                                <th className="py-4 px-6">Waktu</th>
                                <th className="py-4 px-6">Pelanggan</th>
                                <th className="py-4 px-6">Ringkasan Item</th>
                                <th className="py-4 px-6">Metode</th>
                                <th className="py-4 px-6">Total Bayar</th>
                                <th className="py-4 px-6 text-center">Status</th>
                                <th className="py-4 px-6 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 font-medium">
                            {filteredOrders.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="text-center py-10 text-gray-400 font-medium">
                                        Tidak ada transaksi selesai yang cocok.
                                    </td>
                                </tr>
                            ) : (
                                filteredOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-red-50/20 transition-colors">
                                        <td className="py-4 px-6 font-bold text-gray-900">{order.id}</td>
                                        <td className="py-4 px-6 text-gray-500 text-xs">{order.time}</td>
                                        <td className="py-4 px-6">
                                            <div className="font-bold text-gray-800">{order.customer}</div>
                                            <span className="text-[10px] text-gray-400 font-semibold uppercase">{order.type}</span>
                                        </td>
                                        <td className="py-4 px-6 text-xs text-gray-600 max-w-xs truncate">
                                            {order.items.map((it) => `${it.qty}x ${it.name}`).join(', ')}
                                        </td>
                                        <td className="py-4 px-6">
                                            <span
                                                className={`text-[11px] font-bold px-2.5 py-1 rounded-md ${order.paymentMethod === 'Cash'
                                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                                                    }`}
                                            >
                                                {order.paymentMethod}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 font-black text-gray-900">
                                            Rp{order.total.toLocaleString('id-ID')}
                                        </td>
                                        <td className="py-4 px-6 text-center">
                                            <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                className="px-3.5 py-2 bg-gray-100 hover:bg-[#9B1B1E] hover:text-white text-gray-700 text-xs font-bold rounded-xl transition duration-150 inline-flex items-center gap-1.5 shadow-sm"
                                            >
                                                <span>🧾</span>
                                                <span>Struk</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 4. MODAL POP-UP STRUK RETAIL (SESUAI WIREFRAME DETAIL #12) */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">

                        {/* Area Struk Fisik (Bisa Dicetak) */}
                        <div id="printable-receipt" className="p-6 font-mono text-xs text-gray-800 bg-white">

                            {/* Header Toko */}
                            <div className="text-center pb-4 border-b border-dashed border-gray-300">
                                <h2 className="text-lg font-black tracking-wider text-gray-900 font-sans">
                                    JAJAN TIMES
                                </h2>
                                <p className="text-[11px] text-gray-500 font-sans mt-0.5">
                                    Komp. Tirta Regency D-2, Pameungpeuk, Kab. Bandung
                                </p>
                                <p className="text-[10px] text-gray-400 font-sans">
                                    WA: 0896-6772-3845 | IG: @jajantimes
                                </p>
                            </div>

                            {/* Rincian Struk */}
                            <div className="py-3 border-b border-dashed border-gray-300 space-y-1 text-[11px]">
                                <div className="flex justify-between">
                                    <span>No. Struk:</span>
                                    <span className="font-bold">{selectedOrder.id}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Waktu:</span>
                                    <span>{selectedOrder.time}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Pelanggan:</span>
                                    <span className="font-bold">{selectedOrder.customer} ({selectedOrder.type})</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Kasir:</span>
                                    <span>Nurul Azkia</span>
                                </div>
                            </div>

                            {/* Daftar Menu Pesanan */}
                            <div className="py-3 border-b border-dashed border-gray-300 space-y-2">
                                {selectedOrder.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-start">
                                        <div>
                                            <div className="font-bold text-gray-900">{item.name}</div>
                                            <span className="text-gray-400 text-[10px]">
                                                {item.qty} x Rp{item.price.toLocaleString('id-ID')}
                                            </span>
                                        </div>
                                        <span className="font-bold text-gray-900">
                                            Rp{(item.qty * item.price).toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Total & Pembayaran */}
                            <div className="py-3 border-b border-dashed border-gray-300 space-y-1.5 text-xs">
                                <div className="flex justify-between text-sm font-black text-gray-900">
                                    <span>TOTAL AKHIR:</span>
                                    <span>Rp{selectedOrder.total.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Metode Bayar:</span>
                                    <span className="font-bold">{selectedOrder.paymentMethod}</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Uang Diterima:</span>
                                    <span>Rp{selectedOrder.cashReceived.toLocaleString('id-ID')}</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Kembalian:</span>
                                    <span>Rp{selectedOrder.cashChange.toLocaleString('id-ID')}</span>
                                </div>
                            </div>

                            {/* Footer Struk */}
                            <div className="text-center pt-4 text-[10px] text-gray-400 font-sans">
                                <p className="font-bold text-gray-700">*** TERIMA KASIH ***</p>
                                <p>Selamat menikmati jajanan khas Jajan Times!</p>
                            </div>
                        </div>

                        {/* Tombol Aksi di Bawah Struk */}
                        <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-2">
                            <button
                                onClick={handlePrintReceipt}
                                className="flex-1 py-2.5 bg-[#9B1B1E] hover:bg-[#801417] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition"
                            >
                                <span>🖨️</span>
                                <span>Cetak Struk</span>
                            </button>
                            <button
                                onClick={() => setSelectedOrder(null)}
                                className="py-2.5 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl text-xs transition"
                            >
                                Tutup
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}