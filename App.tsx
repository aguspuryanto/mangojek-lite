
import React, { useState, useEffect, useRef } from 'react';
import Layout from './components/Layout';
import Map from './components/Map';
import { MOCK_USER, MOCK_LOCATIONS, MOCK_DRIVERS, SERVICES } from './constants';
import { Screen, Location, Order, OrderStatus, Driver, ServiceType, ChatMessage } from './types';
import { Search, ArrowLeft, Send, CheckCircle2, Star, CreditCard, ChevronRight, MapPin, X, Bike, Car, History, User, MessageCircle, Info } from 'lucide-react';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('HOME');
  const [pickup, setPickup] = useState<Location | undefined>(MOCK_LOCATIONS[0]);
  const [destination, setDestination] = useState<Location | undefined>();
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [history, setHistory] = useState<Order[]>([]);
  const [user, setUser] = useState(MOCK_USER);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [userRating, setUserRating] = useState(5);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-matching simulation
  useEffect(() => {
    if (activeOrder?.status === OrderStatus.SEARCHING) {
      const timer = setTimeout(() => {
        const selectedDriver = MOCK_DRIVERS[0];
        setActiveOrder(prev => prev ? { 
          ...prev, 
          status: OrderStatus.ACCEPTED, 
          driver: selectedDriver,
          chat: [{ id: '1', sender: 'driver', text: 'Halo, saya sedang menuju lokasi penjemputan.', timestamp: Date.now() }]
        } : null);
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (activeOrder?.status === OrderStatus.ACCEPTED) {
      const timer = setTimeout(() => {
        setActiveOrder(prev => prev ? { ...prev, status: OrderStatus.ARRIVING } : null);
      }, 7000);
      return () => clearTimeout(timer);
    }

    if (activeOrder?.status === OrderStatus.ARRIVING) {
      const timer = setTimeout(() => {
        setActiveOrder(prev => prev ? { ...prev, status: OrderStatus.ON_WAY } : null);
      }, 7000);
      return () => clearTimeout(timer);
    }

    if (activeOrder?.status === OrderStatus.ON_WAY) {
      const timer = setTimeout(() => {
        setActiveOrder(prev => prev ? { ...prev, status: OrderStatus.COMPLETED } : null);
      }, 12000);
      return () => clearTimeout(timer);
    }
  }, [activeOrder?.status]);

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeOrder?.chat, isChatOpen]);

  const handleCreateOrder = (service: ServiceType) => {
    if (!pickup || !destination) return;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      pickup,
      destination,
      fare: 15000 + Math.floor(Math.random() * 10000),
      status: OrderStatus.SEARCHING,
      service,
      timestamp: Date.now(),
      chat: []
    };
    setActiveOrder(newOrder);
    setActiveScreen('ACTIVE_RIDE');
  };

  const handleSendMessage = () => {
    if (!chatInput.trim() || !activeOrder) return;
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: chatInput,
      timestamp: Date.now()
    };
    
    setActiveOrder(prev => prev ? {
      ...prev,
      chat: [...(prev.chat || []), newMessage]
    } : null);
    setChatInput('');

    // Simulated Driver Response
    setTimeout(() => {
      const responses = [
        "Oke siap!",
        "Ditunggu ya kak.",
        "Saya sudah dekat nih.",
        "Siap, laksanakan.",
        "Posisi di mana pasnya ya?"
      ];
      const driverReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'driver',
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: Date.now()
      };
      setActiveOrder(prev => prev ? {
        ...prev,
        chat: [...(prev.chat || []), driverReply]
      } : null);
    }, 2000);
  };

  const handleCompleteOrder = () => {
    if (activeOrder) {
      const finalOrder = { 
        ...activeOrder, 
        userRatingForDriver: userRating,
        driverRatingForUser: Math.random() > 0.1 ? 5 : 4 // Driver also rates back
      };
      
      setHistory(prev => [finalOrder, ...prev]);
      
      // Update user profile with rating and balance
      setUser(prev => {
        const newTotalRides = prev.totalRides + 1;
        // Simplified rolling average simulation
        const newRating = ((prev.customerRating * prev.totalRides) + finalOrder.driverRatingForUser) / newTotalRides;
        return {
          ...prev,
          walletBalance: prev.walletBalance - finalOrder.fare,
          totalRides: newTotalRides,
          customerRating: Number(newRating.toFixed(1))
        };
      });
      
      setActiveOrder(null);
      setIsChatOpen(false);
      setActiveScreen('HOME');
      setUserRating(5);
    }
  };

  const renderHomeScreen = () => (
    <div className="flex flex-col gap-6 p-4 pb-24">
      {/* Banner */}
      <div className="relative bg-emerald-600 text-white p-6 rounded-3xl overflow-hidden shadow-lg shadow-emerald-100">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-1">Diskon 50%!</h2>
          <p className="text-emerald-100 text-sm mb-4">Khusus pengguna baru OjekGo hari ini.</p>
          <button className="bg-white text-emerald-700 font-bold px-6 py-2.5 rounded-full text-sm shadow-sm hover:bg-emerald-50 transition-colors">
            KLAIM SEKARANG
          </button>
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-20 transform translate-x-4">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 19c.3 0 .5-.2.5-.5V17h2.5c.3 0 .5-.2.5-.5v-2c0-.3-.2-.5-.5-.5H16v-1.5c0-.3-.2-.5-.5-.5s-.5.2-.5.5V14h-2.5c-.3 0-.5.2-.5.5v2c0 .3.2.5.5.5H15v1.5c0 .3.2.5.5.5z"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/></svg>
        </div>
      </div>

      {/* Quick Search */}
      <div 
        onClick={() => setActiveScreen('SEARCH')}
        className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-gray-400 text-sm flex-1">{pickup?.name || 'Lokasi jemput kamu?'}</span>
        </div>
        <div className="h-px bg-gray-100 ml-5" />
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-gray-900 text-sm font-medium flex-1">Mau pergi ke mana?</span>
        </div>
        <button className="mt-2 bg-gray-200 text-gray-400 font-bold py-3 rounded-xl">
          Cek Harga
        </button>
      </div>

      {/* Services */}
      <div>
        <div className="flex items-center justify-between mb-4 px-1">
           <h3 className="font-bold text-gray-800">Layanan Kami</h3>
           <button className="text-xs text-green-600 font-bold">Lihat Semua</button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {SERVICES.map((s) => (
            <button 
              key={s.id} 
              onClick={() => {
                if (s.id === 'GO-RIDE' || s.id === 'GO-CAR') {
                  setActiveScreen('SEARCH');
                }
              }}
              className="flex flex-col items-center gap-2 group"
            >
              <div className={`${s.color} p-4 rounded-2xl group-hover:scale-105 transition-transform shadow-sm`}>
                {s.icon}
              </div>
              <span className="text-[10px] font-bold text-gray-600">{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Wallet Preview */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-2 rounded-lg text-white">
            <CreditCard size={20} />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Saldo OjekPay</p>
            <p className="font-bold text-gray-900">Rp {user.walletBalance.toLocaleString('id-ID')}</p>
          </div>
        </div>
        <ChevronRight className="text-gray-300" />
      </div>
    </div>
  );

  const renderSearchScreen = () => (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-gray-100 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveScreen('HOME')} className="text-gray-600">
            <ArrowLeft />
          </button>
          <h2 className="font-bold text-lg">Setel Tujuan</h2>
        </div>
        
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <input 
              className="bg-transparent flex-1 text-sm outline-none" 
              placeholder="Lokasi jemput"
              value={pickup?.address || ''}
              readOnly
            />
          </div>
          <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl ring-2 ring-green-100">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <input 
              className="bg-transparent flex-1 text-sm outline-none" 
              placeholder="Cari tujuan..."
              autoFocus
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tempat Favorit</p>
        {MOCK_LOCATIONS.map((loc) => (
          <button 
            key={loc.id}
            onClick={() => {
              setDestination(loc);
              setActiveScreen('ORDERING');
            }}
            className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-xl transition-colors text-left"
          >
            <div className="bg-gray-100 p-2 rounded-lg text-gray-500">
              <MapPin size={20} />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm">{loc.name}</p>
              <p className="text-xs text-gray-500 line-clamp-1">{loc.address}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderOrderingScreen = () => (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 relative">
        <Map pickup={pickup} destination={destination} />
        <button 
          onClick={() => setActiveScreen('SEARCH')}
          className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-lg text-gray-600"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      <div className="bg-white rounded-t-[32px] shadow-2xl p-6 -mt-8 relative z-10">
        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6" />
        
        <h2 className="font-bold text-xl mb-6">Pilih Layanan</h2>
        
        <div className="flex flex-col gap-3 mb-6">
          <button 
            onClick={() => handleCreateOrder('GO-RIDE')}
            className="flex items-center justify-between p-4 border-2 border-green-600 bg-green-50 rounded-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="bg-green-600 p-3 rounded-xl text-white">
                <Bike />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">GO-RIDE</p>
                <p className="text-xs text-gray-500">Ojek Motor • 1 Penumpang</p>
              </div>
            </div>
            <p className="font-bold text-gray-900">Rp 12.000</p>
          </button>

          <button 
            onClick={() => handleCreateOrder('GO-CAR')}
            className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl opacity-60"
          >
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-3 rounded-xl text-white">
                <Car />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">GO-CAR</p>
                <p className="text-xs text-gray-500">Mobil Ekonomi • 4 Penumpang</p>
              </div>
            </div>
            <p className="font-bold text-gray-900">Rp 35.000</p>
          </button>
        </div>

        <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl mb-6">
          <div className="flex items-center gap-3">
            <CreditCard size={20} className="text-blue-500" />
            <span className="font-bold text-gray-700">OjekPay</span>
          </div>
          <p className="text-sm font-bold text-green-600">Gunakan Promo <ChevronRight size={16} className="inline" /></p>
        </div>

        <button 
          onClick={() => handleCreateOrder('GO-RIDE')}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-100 text-lg"
        >
          Pesan Sekarang
        </button>
      </div>
    </div>
  );

  const renderActiveRideScreen = () => {
    if (!activeOrder) return null;

    return (
      <div className="flex flex-col h-full bg-white relative">
        <div className="flex-1 relative">
          <Map 
            pickup={activeOrder.pickup} 
            destination={activeOrder.destination} 
            driver={activeOrder.driver}
            status={activeOrder.status}
          />
          
          {/* Chat Overlay */}
          {isChatOpen && (
            <div className="absolute inset-0 bg-white z-[60] flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-4">
                  <button onClick={() => setIsChatOpen(false)} className="text-gray-600">
                    <ArrowLeft />
                  </button>
                  <div>
                    <p className="font-bold text-gray-900">{activeOrder.driver?.name || 'Mencari...'}</p>
                    <p className="text-[10px] text-green-600 font-bold uppercase">Sedang Online</p>
                  </div>
                </div>
                <button className="text-gray-400"><Info size={20} /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-gray-50">
                {activeOrder.chat?.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full opacity-30 text-center px-10">
                    <MessageCircle size={48} className="mb-2" />
                    <p className="text-sm">Mulai obrolan dengan driver untuk memudahkan penjemputan.</p>
                  </div>
                ) : (
                  activeOrder.chat?.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                        msg.sender === 'user' ? 'bg-green-600 text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-gray-400 mt-1">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 border-t border-gray-100 flex items-center gap-3 bg-white">
                <input 
                  className="flex-1 bg-gray-100 px-4 py-3 rounded-full text-sm outline-none focus:ring-2 focus:ring-green-100 transition-all"
                  placeholder="Ketik pesan..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim()}
                  className={`p-3 rounded-full transition-colors ${
                    chatInput.trim() ? 'bg-green-600 text-white shadow-md' : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          )}

          {/* Completion Modal */}
          {activeOrder.status === OrderStatus.COMPLETED && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 z-[70]">
              <div className="bg-white rounded-[32px] p-8 w-full max-w-sm flex flex-col items-center text-center shadow-2xl animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-2xl font-bold mb-2">Sampai Tujuan!</h3>
                <p className="text-gray-500 mb-8 text-sm leading-relaxed">Terima kasih telah menggunakan OjekGo. Driver Anda sangat terbantu jika Anda memberikan nilai.</p>
                
                <div className="w-full mb-8">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Beri Rating Driver</p>
                  <div className="flex justify-center gap-3">
                    {[1, 2, 3, 4, 5].map(i => (
                      <button key={i} onClick={() => setUserRating(i)}>
                        <Star 
                          className={`${i <= userRating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'} transition-colors`} 
                          size={36} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleCompleteOrder}
                  className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-100 active:scale-95 transition-transform"
                >
                  Selesaikan & Bayar
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-t-[32px] shadow-2xl p-6 -mt-8 relative z-10 border-t border-gray-100">
          <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6" />
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg text-gray-800">
              {activeOrder.status === OrderStatus.SEARCHING && 'Mencari Driver...'}
              {activeOrder.status === OrderStatus.ACCEPTED && 'Driver Menuju Lokasi'}
              {activeOrder.status === OrderStatus.ARRIVING && 'Driver Sudah Sampai'}
              {activeOrder.status === OrderStatus.ON_WAY && 'Menuju Tujuan'}
            </h2>
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold animate-pulse">
              LIVE
            </div>
          </div>

          {activeOrder.driver ? (
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl mb-6">
              <img src="https://picsum.photos/seed/driver/100/100" className="w-14 h-14 rounded-full border-2 border-white shadow-sm" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <p className="font-bold text-gray-900">{activeOrder.driver.name}</p>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold">{activeOrder.driver.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">{activeOrder.driver.vehiclePlate} • {activeOrder.driver.vehicleModel}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsChatOpen(true)}
                  className="bg-white p-3 rounded-full text-green-600 shadow-sm border border-gray-100 relative active:scale-90 transition-transform"
                >
                  <MessageCircle size={20} />
                  {(activeOrder.chat?.filter(m => m.sender === 'driver').length || 0) > 0 && !isChatOpen && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold border border-white">
                      1
                    </span>
                  )}
                </button>
                <button className="bg-white p-3 rounded-full text-blue-600 shadow-sm border border-gray-100 active:scale-90 transition-transform">
                  <Send size={20} className="rotate-[-45deg]" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 mb-6">
              <div className="h-20 bg-gray-100 rounded-2xl animate-pulse" />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Metode Pembayaran</p>
              <div className="flex items-center gap-2">
                <CreditCard size={14} className="text-blue-500" />
                <span className="font-bold text-gray-700">OjekPay</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Tarif</p>
              <p className="font-bold text-gray-900 text-lg">Rp {activeOrder.fare.toLocaleString('id-ID')}</p>
            </div>
          </div>

          {activeOrder.status === OrderStatus.SEARCHING && (
            <button 
              onClick={() => {
                setActiveOrder(null);
                setActiveScreen('HOME');
              }}
              className="w-full mt-6 bg-red-50 text-red-600 font-bold py-3 rounded-2xl text-sm"
            >
              Batalkan Pesanan
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderHistoryScreen = () => (
    <div className="p-4 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-800">Riwayat Pesanan</h2>
      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 opacity-30">
          <History size={64} />
          <p className="mt-4 font-bold">Belum ada pesanan</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 pb-24">
          {history.map((order) => (
            <div key={order.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${order.service === 'GO-RIDE' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                    {order.service === 'GO-RIDE' ? <Bike size={16} /> : <Car size={16} />}
                  </div>
                  <span className="font-bold text-gray-800">{order.service}</span>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">
                  {new Date(order.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <div className="flex flex-col items-center gap-1 mt-1 shrink-0">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <div className="w-0.5 h-6 bg-gray-100" />
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                </div>
                <div className="flex-1 flex flex-col gap-2 overflow-hidden">
                  <p className="text-xs text-gray-600 truncate">{order.pickup.name}</p>
                  <p className="text-xs text-gray-600 truncate">{order.destination.name}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-900">Rp {order.fare.toLocaleString('id-ID')}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={10} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-[10px] text-gray-500">Nilai Anda: {order.userRatingForDriver} • Rating Anda: {order.driverRatingForUser}</span>
                  </div>
                </div>
                <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-bold">
                  Selesai
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderProfileScreen = () => (
    <div className="flex flex-col items-center p-6 gap-8 pb-24">
      <div className="relative">
        <div className="relative p-1 bg-gradient-to-tr from-green-500 to-emerald-400 rounded-full shadow-lg">
          <img src={user.photo} className="w-24 h-24 rounded-full border-4 border-white object-cover" />
        </div>
        <div className="absolute bottom-0 right-0 bg-white p-2 rounded-full text-yellow-500 border-2 border-gray-50 shadow-md flex items-center gap-1">
          <Star size={14} fill="currentColor" />
          <span className="text-xs font-bold text-gray-800">{user.customerRating}</span>
        </div>
      </div>
      
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-gray-500 text-sm mb-4">{user.phone}</p>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Member Sejak</p>
            <p className="font-bold text-gray-800">2023</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Pesanan</p>
            <p className="font-bold text-gray-800">{user.totalRides}</p>
          </div>
        </div>
      </div>

      <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {[
          { icon: <User size={20} />, label: 'Ubah Profil', color: 'text-gray-600' },
          { icon: <CreditCard size={20} />, label: 'OjekPay & Pembayaran', color: 'text-gray-600' },
          { icon: <Star size={20} />, label: 'Ulasan & Rating Saya', color: 'text-gray-600', subtitle: 'Nilai dari pengemudi' },
          { icon: <X size={20} />, label: 'Keluar', color: 'text-red-500' }
        ].map((item, idx) => (
          <button 
            key={idx}
            onClick={() => item.label === 'Keluar' && window.location.reload()}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
          >
            <div className="flex items-center gap-4">
              <div className={item.color}>{item.icon}</div>
              <div className="text-left">
                <span className={`font-medium block ${item.color}`}>{item.label}</span>
                {item.subtitle && <span className="text-[10px] text-gray-400">{item.subtitle}</span>}
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300" />
          </button>
        ))}
      </div>

      <div className="bg-green-50 p-4 rounded-2xl w-full border border-green-100 flex items-center gap-4">
         <div className="bg-green-600 text-white p-2 rounded-full shrink-0"><Star size={20} fill="currentColor" /></div>
         <div>
           <p className="text-xs font-bold text-green-800">Pelanggan Teladan</p>
           <p className="text-[10px] text-green-700">Terima kasih atas rating {user.customerRating} yang luar biasa!</p>
         </div>
      </div>

      <p className="text-gray-400 text-xs font-medium">Versi 1.1.0 (Chat & Rating Update)</p>
    </div>
  );

  return (
    <Layout 
      activeScreen={activeScreen} 
      setActiveScreen={setActiveScreen}
      hideNav={activeScreen === 'ORDERING' || (activeScreen === 'ACTIVE_RIDE' && !isChatOpen)}
    >
      {activeScreen === 'HOME' && renderHomeScreen()}
      {activeScreen === 'SEARCH' && renderSearchScreen()}
      {activeScreen === 'ORDERING' && renderOrderingScreen()}
      {activeScreen === 'ACTIVE_RIDE' && renderActiveRideScreen()}
      {activeScreen === 'HISTORY' && renderHistoryScreen()}
      {activeScreen === 'PROFILE' && renderProfileScreen()}
      {activeScreen === 'WALLET' && (
        <div className="p-4 flex flex-col gap-6 pb-24">
          <h2 className="text-2xl font-bold">OjekPay</h2>
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">Saldo Tersedia</p>
              <h3 className="text-3xl font-bold mb-6">Rp {user.walletBalance.toLocaleString('id-ID')}</h3>
              <div className="flex gap-3">
                <button className="flex-1 bg-white/20 backdrop-blur text-white font-bold py-3 rounded-xl hover:bg-white/30 transition-colors">
                  Isi Saldo
                </button>
                <button className="flex-1 bg-white text-blue-700 font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors">
                  Tarik Tunai
                </button>
              </div>
            </div>
            <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          </div>
          <div>
            <h4 className="font-bold text-gray-800 mb-4 px-1">Transaksi Terakhir</h4>
            {history.length === 0 ? (
               <div className="flex flex-col items-center justify-center py-20 opacity-30 italic">
                  <CreditCard size={48} className="mb-2" />
                  <p className="text-sm">Belum ada riwayat transaksi</p>
               </div>
            ) : (
              <div className="flex flex-col gap-3">
                {history.map(h => (
                   <div key={h.id} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                     <div className="flex items-center gap-3">
                        <div className="bg-red-50 text-red-500 p-2 rounded-lg"><Send size={16} className="rotate-[-45deg]" /></div>
                        <div>
                          <p className="font-bold text-gray-800 text-sm">Pembayaran OjekGo</p>
                          <p className="text-[10px] text-gray-400">{new Date(h.timestamp).toLocaleDateString()}</p>
                        </div>
                     </div>
                     <p className="font-bold text-red-600 text-sm">- Rp {h.fare.toLocaleString('id-ID')}</p>
                   </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
