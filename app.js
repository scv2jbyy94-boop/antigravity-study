// ==========================================
// 1. DATA INITIALIZATION & CONSTANTS
// ==========================================

// 좌석 데이터 모델
// 층별, 구역별로 각 6개씩 총 24개 좌석
const INITIAL_SEATS = [
    // 1층 창가 구역 (Window Zone)
    { id: '1F-W-1', name: 'A-1', floor: 1, zone: 'window', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-W-2', name: 'A-2', floor: 1, zone: 'window', status: 'reserved', reservedBy: '김철수', bookingId: 'BK-20260620-0821' },
    { id: '1F-W-3', name: 'A-3', floor: 1, zone: 'window', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-W-4', name: 'A-4', floor: 1, zone: 'window', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-W-5', name: 'A-5', floor: 1, zone: 'window', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-W-6', name: 'A-6', floor: 1, zone: 'window', status: 'available', reservedBy: null, bookingId: null },

    // 1층 라운지 구역 (Lounge Zone)
    { id: '1F-L-1', name: 'B-1', floor: 1, zone: 'lounge', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-L-2', name: 'B-2', floor: 1, zone: 'lounge', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-L-3', name: 'B-3', floor: 1, zone: 'lounge', status: 'reserved', reservedBy: '이영희', bookingId: 'BK-20260620-0914' },
    { id: '1F-L-4', name: 'B-4', floor: 1, zone: 'lounge', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-L-5', name: 'B-5', floor: 1, zone: 'lounge', status: 'available', reservedBy: null, bookingId: null },
    { id: '1F-L-6', name: 'B-6', floor: 1, zone: 'lounge', status: 'available', reservedBy: null, bookingId: null },

    // 2층 콘센트 구역 (Power Outlet Zone)
    { id: '2F-P-1', name: 'C-1', floor: 2, zone: 'plug', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-P-2', name: 'C-2', floor: 2, zone: 'plug', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-P-3', name: 'C-3', floor: 2, zone: 'plug', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-P-4', name: 'C-4', floor: 2, zone: 'plug', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-P-5', name: 'C-5', floor: 2, zone: 'plug', status: 'reserved', reservedBy: '박민준', bookingId: 'BK-20260620-1011' },
    { id: '2F-P-6', name: 'C-6', floor: 2, zone: 'plug', status: 'available', reservedBy: null, bookingId: null },

    // 2층 포커스 스터디 존 (Focus Study Zone)
    { id: '2F-S-1', name: 'D-1', floor: 2, zone: 'study', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-S-2', name: 'D-2', floor: 2, zone: 'study', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-S-3', name: 'D-3', floor: 2, zone: 'study', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-S-4', name: 'D-4', floor: 2, zone: 'study', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-S-5', name: 'D-5', floor: 2, zone: 'study', status: 'available', reservedBy: null, bookingId: null },
    { id: '2F-S-6', name: 'D-6', floor: 2, zone: 'study', status: 'available', reservedBy: null, bookingId: null }
];

// 메뉴 데이터
const MENU_DATA = {
    coffee: [
        { id: 'm-cof-1', name: '시그니처 아인슈페너', price: 6000, image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-cof-2', name: '에스프레소', price: 4000, image: 'https://images.unsplash.com/photo-1510707577719-fa7c183049d1?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-cof-3', name: '아메리카노', price: 4500, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-cof-4', name: '카페 라떼', price: 5000, image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?w=150&auto=format&fit=crop&q=60' }
    ],
    beverage: [
        { id: 'm-bev-1', name: '수제 자몽 에이드', price: 5800, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-bev-2', name: '제주 청귤 에이드', price: 5800, image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-bev-3', name: '유기농 얼그레이 티', price: 5000, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-bev-4', name: '리얼 벨지안 초코라떼', price: 5500, image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=150&auto=format&fit=crop&q=60' }
    ],
    dessert: [
        { id: 'm-des-1', name: '브라운 치즈 크로플', price: 6500, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-des-2', name: '뉴욕 바스크 치즈 케이크', price: 6000, image: 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-des-3', name: '가나슈 초코 무스', price: 6000, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=150&auto=format&fit=crop&q=60' },
        { id: 'm-des-4', name: '프랑스 고메 버터 소금빵', price: 3500, image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=150&auto=format&fit=crop&q=60' }
    ]
};

// 가상의 로컬 유저 데이터베이스
const USER_DB = [
    { id: 'admin', pw: 'admin123', name: '카페 매니저', phone: '010-0000-0000', role: 'admin' },
    { id: 'customer1', pw: '1234', name: '홍길동', phone: '010-1234-5678', role: 'customer' }
];

// 기등록 예약 리스트
const INITIAL_BOOKINGS = [
    { id: 'BK-20260620-0821', date: '2026-06-20', time: '14:00', duration: '2시간', seatId: '1F-W-2', seatName: 'A-2', userName: '김철수', phone: '010-9999-8888', menuList: [{ name: '아메리카노 (HOT/Regular)', qty: 1 }], price: 4500, status: '이용중' },
    { id: 'BK-20260620-0914', date: '2026-06-20', time: '15:30', duration: '2시간', seatId: '1F-L-3', seatName: 'B-3', userName: '이영희', phone: '010-7777-6666', menuList: [{ name: '시그니처 아인슈페너 (ICE/Regular)', qty: 1 }, { name: '브라운 치즈 크로플', qty: 1 }], price: 12500, status: '이용중' },
    { id: 'BK-20260620-1011', date: '2026-06-20', time: '17:00', duration: '3시간', seatId: '2F-P-5', seatName: 'C-5', userName: '박민준', phone: '010-5555-4444', menuList: [], price: 0, status: '이용중' }
];

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
let seats = [...INITIAL_SEATS];
let bookings = [...INITIAL_BOOKINGS];
let cart = [];
let currentUser = null;
let selectedSeatId = null;
let currentFloor = 1;
let currentCategory = 'coffee';

// 옵션 임시 선택 상태
let tempOptionItem = null;
let tempOptionPrice = 0;

// 동시성 테스트용 가상 충돌 상태 플래그
let isCollisionSimulationActive = false;

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
// Auth
const roleToggleCheckbox = document.getElementById('role-toggle-checkbox');
const btnShowLogin = document.getElementById('btn-show-login');
const btnLogout = document.getElementById('btn-logout');
const userInfoDisplay = document.getElementById('user-info-display');
const txtUsername = document.getElementById('txt-username');
const loginModal = document.getElementById('login-modal');
const btnCloseLoginModal = document.getElementById('btn-close-login-modal');
const formLogin = document.getElementById('form-login');
const formRegister = document.getElementById('form-register');
const tabLoginBtn = document.getElementById('tab-login-btn');
const tabRegisterBtn = document.getElementById('tab-register-btn');
const modalAuthTitle = document.getElementById('modal-auth-title');

// Phone verification
const regPhone = document.getElementById('reg-phone');
const btnSendAuthCode = document.getElementById('btn-send-auth-code');
const authCodeInputGroup = document.getElementById('auth-code-input-group');
const regAuthCode = document.getElementById('reg-auth-code');
const btnVerifyAuthCode = document.getElementById('btn-verify-auth-code');
const authSuccessMsg = document.getElementById('auth-success-msg');
const btnRegisterSubmit = document.getElementById('btn-register-submit');

// Booking Options
const bookingDate = document.getElementById('booking-date');
const bookingTime = document.getElementById('booking-time');
const bookingDuration = document.getElementById('booking-duration');
const congestionBadge = document.getElementById('congestion-badge');
const congestionDescription = document.getElementById('congestion-description');

// Floor & Seats
const floorTabs = document.querySelectorAll('.floor-tab');
const floorLayout1 = document.getElementById('floor-layout-1');
const floorLayout2 = document.getElementById('floor-layout-2');
const selectedSeatSummaryBox = document.getElementById('selected-seat-summary-box');
const selectedSeatNumber = document.getElementById('selected-seat-number');

// Menu
const menuCategoriesTabs = document.getElementById('menu-categories-tabs');
const menuItemsContainer = document.getElementById('menu-items-container');

// Cart & Order
const cartItemsList = document.getElementById('cart-items-list');
const cartTotalQty = document.getElementById('cart-total-qty');
const cartTotalPrice = document.getElementById('cart-total-price');
const btnProceedPayment = document.getElementById('btn-proceed-payment');

// Option Modal
const menuOptionModal = document.getElementById('menu-option-modal');
const btnCloseOptionModal = document.getElementById('btn-close-option-modal');
const formMenuOptions = document.getElementById('form-menu-options');
const optionModalTitle = document.getElementById('option-modal-title');
const optionModalName = document.getElementById('option-modal-name');
const optionModalBasePrice = document.getElementById('option-modal-base-price');
const optionModalImg = document.getElementById('option-modal-img');
const optionTotalPrice = document.getElementById('option-total-price');
const btnAddToCart = document.getElementById('btn-add-to-cart');
const optionQty = document.getElementById('option-qty');
const btnQtyMinus = document.querySelector('.btn-qty-minus');
const btnQtyPlus = document.querySelector('.btn-qty-plus');

// Payment Modal
const paymentModal = document.getElementById('payment-modal');
const btnClosePaymentModal = document.getElementById('btn-close-payment-modal');
const paySeatInfo = document.getElementById('pay-seat-info');
const payTimeInfo = document.getElementById('pay-time-info');
const payAmountInfo = document.getElementById('pay-amount-info');
const btnConfirmPayment = document.getElementById('btn-confirm-payment');
const btnPayText = document.getElementById('btn-pay-text');
const payLoader = document.getElementById('pay-loader');

// Receipt Modal
const receiptModal = document.getElementById('receipt-modal');
const btnCloseReceipt = document.getElementById('btn-close-receipt');
const receiptNo = document.getElementById('receipt-no');
const receiptDate = document.getElementById('receipt-date');
const receiptTime = document.getElementById('receipt-time');
const receiptSeat = document.getElementById('receipt-seat');
const receiptMenuList = document.getElementById('receipt-menu-list');
const receiptTotalPrice = document.getElementById('receipt-total-price');

// Collision Simulator
const btnTriggerCollision = document.getElementById('btn-trigger-collision');
const simStatus = document.getElementById('sim-status');

// Admin View
const adminView = document.getElementById('admin-view');
const customerView = document.getElementById('customer-view');
const statOccupancyRate = document.getElementById('stat-occupancy-rate');
const statOccupancyCount = document.getElementById('stat-occupancy-count');
const statTodayBookings = document.getElementById('stat-today-bookings');
const statTotalRevenue = document.getElementById('stat-total-revenue');
const adminSeatsListContainer = document.getElementById('admin-seats-list-container');
const adminBookingsTableBody = document.getElementById('admin-bookings-table-body');

// ==========================================
// 4. EVENT LISTENERS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 날짜 입력 필드의 기본값 오늘 날짜로 세팅
    const today = new Date();
    bookingDate.value = today.toISOString().split('T')[0];
    // 최소 선택 가능 날짜도 오늘로 지정
    bookingDate.min = today.toISOString().split('T')[0];
    
    // 시간 입력 필드 기본값 세팅 (현재 시간 올림 정렬)
    const hours = String(today.getHours()).padStart(2, '0');
    const minutes = today.getMinutes() < 30 ? '00' : '30';
    bookingTime.value = `${hours}:${minutes}`;

    // 초기 화면 그리기
    renderSeats();
    renderMenuItems();
    updateCartUI();
    updateCongestion();

    // 롤 스위치 (일반고객 / 관리자)
    roleToggleCheckbox.addEventListener('change', handleRoleToggle);

    // 모달 여닫기
    btnShowLogin.addEventListener('click', () => showModal(loginModal));
    btnCloseLoginModal.addEventListener('click', () => hideModal(loginModal));
    btnCloseOptionModal.addEventListener('click', () => hideModal(menuOptionModal));
    btnClosePaymentModal.addEventListener('click', () => hideModal(paymentModal));
    btnCloseReceipt.addEventListener('click', () => hideModal(receiptModal));

    // Auth 탭 전환
    tabLoginBtn.addEventListener('click', () => switchAuthTab('login'));
    tabRegisterBtn.addEventListener('click', () => switchAuthTab('register'));

    // Auth 폼 제출
    formLogin.addEventListener('submit', handleLogin);
    formRegister.addEventListener('submit', handleRegister);
    btnLogout.addEventListener('click', handleLogout);

    // 휴대폰 인증 시뮬레이션
    btnSendAuthCode.addEventListener('click', handleSendAuthCode);
    btnVerifyAuthCode.addEventListener('click', handleVerifyAuthCode);

    // 예약 시간/일정 선택 시
    bookingDate.addEventListener('change', updateCongestion);
    bookingTime.addEventListener('change', updateCongestion);

    // 층 선택 탭
    floorTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            floorTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFloor = parseInt(tab.dataset.floor);
            
            if (currentFloor === 1) {
                floorLayout1.classList.add('active');
                floorLayout2.classList.remove('active');
            } else {
                floorLayout1.classList.remove('active');
                floorLayout2.classList.add('active');
            }
        });
    });

    // 메뉴 카테고리 탭
    const categoryButtons = menuCategoriesTabs.querySelectorAll('.category-tab');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderMenuItems();
        });
    });

    // 옵션 모달 내 수량 증감
    btnQtyMinus.addEventListener('click', () => updateOptionQty(-1));
    btnQtyPlus.addEventListener('click', () => updateOptionQty(1));

    // 옵션 선택 라디오 버튼 리스너 (가격 실시간 변경 감지용)
    formMenuOptions.addEventListener('change', updateOptionTotalPrice);

    // 장바구니 담기 버튼
    btnAddToCart.addEventListener('click', handleAddToCart);

    // 결제 유도 버튼
    btnProceedPayment.addEventListener('click', handleProceedPayment);

    // 가상 결제 확인 버튼
    btnConfirmPayment.addEventListener('click', handleConfirmPayment);

    // 가상 결제수단 선택 토글
    const paymentMethods = document.querySelectorAll('.btn-payment-method');
    paymentMethods.forEach(method => {
        method.addEventListener('click', () => {
            paymentMethods.forEach(m => m.classList.remove('active'));
            method.classList.add('active');
        });
    });

    // 동시성 테스트용 가상 충돌 발생기
    btnTriggerCollision.addEventListener('click', handleTriggerCollision);
});

// ==========================================
// 5. BL LOGIC & FUNCTIONS
// ==========================================

// --- UI Helpers ---
function showModal(modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex-center');
}

function hideModal(modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex-center');
}

// --- Auth Section ---
function switchAuthTab(tab) {
    if (tab === 'login') {
        tabLoginBtn.classList.add('active');
        tabRegisterBtn.classList.remove('active');
        formLogin.classList.remove('hidden');
        formRegister.classList.add('hidden');
        modalAuthTitle.innerText = "로그인";
    } else {
        tabLoginBtn.classList.remove('active');
        tabRegisterBtn.classList.add('active');
        formLogin.classList.add('hidden');
        formRegister.classList.remove('hidden');
        modalAuthTitle.innerText = "회원가입 및 휴대폰 인증";
    }
}

// 휴대폰 인증번호 발송 시뮬레이션
let generatedVerificationCode = '';
function handleSendAuthCode() {
    const phoneVal = regPhone.value.trim();
    if (!phoneVal) {
        alert("휴대폰 번호를 입력해 주세요.");
        return;
    }
    // 임의의 6자리 인증코드 생성
    generatedVerificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    alert(`[라온카페] 본인인증 번호는 [${generatedVerificationCode}] 입니다.\n화면의 인증번호 입력창에 입력해주세요.`);
    authCodeInputGroup.classList.remove('hidden');
}

// 인증번호 확인 시뮬레이션
function handleVerifyAuthCode() {
    const userCode = regAuthCode.value.trim();
    if (!userCode) {
        alert("인증번호를 입력하세요.");
        return;
    }
    if (userCode === generatedVerificationCode) {
        authSuccessMsg.classList.remove('hidden');
        btnRegisterSubmit.disabled = false;
        btnSendAuthCode.disabled = true;
        regPhone.readOnly = true;
        regAuthCode.readOnly = true;
        btnVerifyAuthCode.disabled = true;
    } else {
        alert("인증번호가 일치하지 않습니다. 다시 입력해 주세요.");
    }
}

// 로그인
function handleLogin(e) {
    e.preventDefault();
    const id = document.getElementById('login-id').value.trim();
    const pw = document.getElementById('login-pw').value;

    const user = USER_DB.find(u => u.id === id && u.pw === pw);
    if (user) {
        currentUser = user;
        updateUserSessionUI();
        hideModal(loginModal);
        
        // 만약 관리자 아이디라면 자동으로 역할 전환 스위치를 켜주고 관리자 뷰 로드
        if (user.role === 'admin') {
            roleToggleCheckbox.checked = true;
            handleRoleToggle();
        }
    } else {
        alert("아이디 또는 비밀번호가 일치하지 않습니다.");
    }
}

// 회원가입
function handleRegister(e) {
    e.preventDefault();
    const id = document.getElementById('reg-id').value.trim();
    const pw = document.getElementById('reg-pw').value;
    const name = document.getElementById('reg-name').value.trim();
    const phone = regPhone.value.trim();

    if (USER_DB.some(u => u.id === id)) {
        alert("이미 존재하는 아이디입니다.");
        return;
    }

    const newUser = { id, pw, name, phone, role: 'customer' };
    USER_DB.push(newUser);
    
    alert("회원가입이 완료되었습니다! 자동으로 로그인됩니다.");
    currentUser = newUser;
    updateUserSessionUI();
    hideModal(loginModal);
    
    // 회원가입 폼 리셋
    formRegister.reset();
    authCodeInputGroup.classList.add('hidden');
    authSuccessMsg.classList.add('hidden');
    btnRegisterSubmit.disabled = true;
    btnSendAuthCode.disabled = false;
    regPhone.readOnly = false;
    regAuthCode.readOnly = false;
    btnVerifyAuthCode.disabled = false;
}

// 로그아웃
function handleLogout() {
    currentUser = null;
    roleToggleCheckbox.checked = false;
    handleRoleToggle();
    updateUserSessionUI();
}

// 로그인 세션 상태에 따른 UI 갱신
function updateUserSessionUI() {
    if (currentUser) {
        btnShowLogin.classList.add('hidden');
        userInfoDisplay.classList.remove('hidden');
        txtUsername.innerText = currentUser.name;
    } else {
        btnShowLogin.classList.remove('hidden');
        userInfoDisplay.classList.add('hidden');
    }
}

// 역할 전환 (고객 ↔ 관리자)
function handleRoleToggle() {
    const isAdmin = roleToggleCheckbox.checked;
    
    if (isAdmin) {
        // 관리자로 전환하려 할 때 세션이 없거나 고객 권한이면 관리자 체크인 인증 거침
        if (!currentUser || currentUser.role !== 'admin') {
            alert("관리자 계정 로그인이 필요합니다.");
            roleToggleCheckbox.checked = false;
            switchAuthTab('login');
            showModal(loginModal);
            return;
        }
        
        customerView.classList.add('hidden');
        adminView.classList.remove('hidden');
        renderAdminDashboard();
    } else {
        customerView.classList.remove('hidden');
        adminView.classList.add('hidden');
    }
}


// --- Booking Options Section ---
function updateCongestion() {
    const timeVal = bookingTime.value;
    if (!timeVal) return;

    const hour = parseInt(timeVal.split(':')[0]);
    
    // 특정 혼잡 시간대 시뮬레이션
    if ((hour >= 12 && hour < 14) || (hour >= 18 && hour < 20)) {
        congestionBadge.className = "badge badge-busy";
        congestionBadge.innerText = "매우 혼잡";
        congestionDescription.innerText = "좌석이 조기 선점될 가능성이 높습니다.";
    } else if (hour >= 14 && hour < 18) {
        congestionBadge.className = "badge badge-warning";
        congestionBadge.innerText = "조금 혼잡";
        congestionDescription.innerText = "일부 좌석은 가득 차 있을 수 있습니다.";
    } else {
        congestionBadge.className = "badge badge-normal";
        congestionBadge.innerText = "여유";
        congestionDescription.innerText = "비교적 빈자리가 많아 조용합니다.";
    }
}


// --- Seats Reservation Section ---
function renderSeats() {
    // 구역별 컨테이너 바인딩
    const container1Window = document.getElementById('seats-f1-window');
    const container1Lounge = document.getElementById('seats-f1-lounge');
    const container2Plug = document.getElementById('seats-f2-plug');
    const container2Study = document.getElementById('seats-f2-study');

    container1Window.innerHTML = '';
    container1Lounge.innerHTML = '';
    container2Plug.innerHTML = '';
    container2Study.innerHTML = '';

    seats.forEach(seat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `seat ${seat.status}`;
        if (selectedSeatId === seat.id) {
            btn.classList.add('selected');
        }
        
        // 아이콘 매핑
        let iconClass = 'fa-solid fa-chair';
        if (seat.zone === 'window') iconClass = 'fa-solid fa-cloud-sun';
        else if (seat.zone === 'plug') iconClass = 'fa-solid fa-plug';
        else if (seat.zone === 'study') iconClass = 'fa-solid fa-book-open';

        btn.innerHTML = `<i class="${iconClass}"></i><span>${seat.name}</span>`;
        
        // 예약 상태인 좌석은 클릭 불가
        if (seat.status === 'reserved') {
            btn.disabled = true;
        }

        // 클릭 이벤트
        btn.addEventListener('click', () => handleSeatSelect(seat.id));

        // 구역별 추가
        if (seat.floor === 1) {
            if (seat.zone === 'window') container1Window.appendChild(btn);
            else if (seat.zone === 'lounge') container1Lounge.appendChild(btn);
        } else {
            if (seat.zone === 'plug') container2Plug.appendChild(btn);
            else if (seat.zone === 'study') container2Study.appendChild(btn);
        }
    });

    updateSelectedSeatUI();
}

function handleSeatSelect(seatId) {
    const seat = seats.find(s => s.id === seatId);
    if (!seat || seat.status === 'reserved') return;

    if (selectedSeatId === seatId) {
        selectedSeatId = null; // 취소
    } else {
        selectedSeatId = seatId; // 다른 거 선택
    }

    // 예외 시뮬레이션 상태 복구
    isCollisionSimulationActive = false;
    btnTriggerCollision.disabled = (selectedSeatId === null);
    simStatus.innerText = selectedSeatId ? "충돌 유발 대기 중..." : "좌석을 먼저 선택해 주세요.";
    simStatus.className = "sim-status-text";

    renderSeats();
    checkProceedBtnState();
}

function updateSelectedSeatUI() {
    if (selectedSeatId) {
        const seat = seats.find(s => s.id === selectedSeatId);
        selectedSeatNumber.innerText = `${seat.floor}층 [${getZoneNameKo(seat.zone)}] ${seat.name}`;
        selectedSeatSummaryBox.classList.add('highlight');
    } else {
        selectedSeatNumber.innerText = '없음';
        selectedSeatSummaryBox.classList.remove('highlight');
    }
}

function getZoneNameKo(zone) {
    switch (zone) {
        case 'window': return '창가 구역';
        case 'lounge': return '라운지 구역';
        case 'plug': return '콘센트 구역';
        case 'study': return '스터디 구역';
        default: return '일반';
    }
}


// --- Menu 사전 주문 Section ---
function renderMenuItems() {
    menuItemsContainer.innerHTML = '';
    const items = MENU_DATA[currentCategory] || [];

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-item-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-item-img">
            <div class="menu-item-info">
                <h4 class="menu-item-name">${item.name}</h4>
                <p class="menu-item-price">${item.price.toLocaleString()}원</p>
                <button type="button" class="btn-menu-order btn-sm"><i class="fa-solid fa-plus"></i> 담기</button>
            </div>
        `;

        // 카드 및 담기 버튼 클릭 시 옵션 모달 오픈
        card.addEventListener('click', () => openOptionModal(item));
        menuItemsContainer.appendChild(card);
    });
}

function openOptionModal(item) {
    tempOptionItem = item;
    
    // 디저트 등 특정 품목은 온도/사이즈/샷 옵션이 필요 없으므로 숨김/보여줌
    const isCoffee = item.id.includes('cof');
    const isBeverage = item.id.includes('bev');
    
    document.getElementById('option-sec-temp').style.display = (isCoffee || isBeverage) ? 'block' : 'none';
    document.getElementById('option-sec-size').style.display = (isCoffee || isBeverage) ? 'block' : 'none';
    document.getElementById('option-sec-extra').style.display = isCoffee ? 'block' : 'none';

    // 모달 초기값
    optionModalTitle.innerText = "메뉴 옵션 선택";
    optionModalName.innerText = item.name;
    optionModalBasePrice.innerText = `${item.price.toLocaleString()}원`;
    
    if (item.image) {
        optionModalImg.src = item.image;
        optionModalImg.classList.remove('hidden');
    } else {
        optionModalImg.classList.add('hidden');
    }

    // 기본 라디오 초기화
    document.querySelector('input[name="menu-temp"][value="HOT"]').checked = true;
    document.querySelector('input[name="menu-size"][value="Regular"]').checked = true;
    document.querySelector('input[name="menu-shot"][value="Normal"]').checked = true;
    optionQty.value = 1;

    updateOptionTotalPrice();
    showModal(menuOptionModal);
}

function updateOptionQty(diff) {
    let currentVal = parseInt(optionQty.value) || 1;
    currentVal += diff;
    if (currentVal < 1) currentVal = 1;
    optionQty.value = currentVal;
    updateOptionTotalPrice();
}

function updateOptionTotalPrice() {
    if (!tempOptionItem) return;

    let base = tempOptionItem.price;
    let extraCharge = 0;

    // 만약 옵션 색션이 활성화되어 있을 때만 계산
    const isCoffee = tempOptionItem.id.includes('cof');
    const isBeverage = tempOptionItem.id.includes('bev');

    if (isCoffee || isBeverage) {
        // 사이즈 추가요금
        const selectedSize = document.querySelector('input[name="menu-size"]:checked');
        if (selectedSize) {
            extraCharge += parseInt(selectedSize.dataset.addPrice) || 0;
        }
    }

    if (isCoffee) {
        // 샷 추가요금
        const selectedShot = document.querySelector('input[name="menu-shot"]:checked');
        if (selectedShot) {
            extraCharge += parseInt(selectedShot.dataset.addPrice) || 0;
        }
    }

    const qty = parseInt(optionQty.value) || 1;
    tempOptionPrice = (base + extraCharge) * qty;

    optionTotalPrice.innerText = `${tempOptionPrice.toLocaleString()}원`;
}

function handleAddToCart() {
    if (!tempOptionItem) return;

    const isCoffee = tempOptionItem.id.includes('cof');
    const isBeverage = tempOptionItem.id.includes('bev');
    
    let optionsTextArray = [];
    let nameSuffix = '';

    if (isCoffee || isBeverage) {
        const temp = document.querySelector('input[name="menu-temp"]:checked').value;
        const size = document.querySelector('input[name="menu-size"]:checked').value;
        optionsTextArray.push(temp);
        optionsTextArray.push(size);
    }
    if (isCoffee) {
        const shot = document.querySelector('input[name="menu-shot"]:checked').value;
        if (shot !== 'Normal') {
            optionsTextArray.push(shot === '1 Shot' ? '샷추가(+1)' : '2샷추가(+2)');
        }
    }

    if (optionsTextArray.length > 0) {
        nameSuffix = ` (${optionsTextArray.join('/')})`;
    }

    const cartItemName = tempOptionItem.name + nameSuffix;
    const singlePrice = tempOptionPrice / parseInt(optionQty.value);

    // 장바구니에 중복 아이템이 있는가 검사
    const existingIndex = cart.findIndex(item => item.uniqueName === cartItemName);
    if (existingIndex > -1) {
        cart[existingIndex].qty += parseInt(optionQty.value);
        cart[existingIndex].totalPrice = cart[existingIndex].qty * singlePrice;
    } else {
        cart.push({
            id: tempOptionItem.id,
            uniqueName: cartItemName,
            baseName: tempOptionItem.name,
            qty: parseInt(optionQty.value),
            singlePrice: singlePrice,
            totalPrice: tempOptionPrice
        });
    }

    hideModal(menuOptionModal);
    updateCartUI();
    checkProceedBtnState();
}

function updateCartUI() {
    cartItemsList.innerHTML = '';
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="empty-cart-message">선택된 메뉴가 없습니다.</p>';
        cartTotalQty.innerText = '0개';
        cartTotalPrice.innerText = '0원';
        return;
    }

    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {
        totalQty += item.qty;
        totalPrice += item.totalPrice;

        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <div class="cart-item-detail">
                <span class="cart-item-name">${item.uniqueName}</span>
                <span class="cart-item-price">${item.totalPrice.toLocaleString()}원</span>
            </div>
            <div class="cart-item-actions">
                <div class="qty-btn-group">
                    <button class="btn-cart-qty-minus" data-index="${index}">-</button>
                    <span class="cart-item-qty">${item.qty}</span>
                    <button class="btn-cart-qty-plus" data-index="${index}">+</button>
                </div>
                <button class="btn-cart-delete" data-index="${index}"><i class="fa-regular fa-trash-can"></i></button>
            </div>
        `;
        cartItemsList.appendChild(cartItemEl);
    });

    cartTotalQty.innerText = `${totalQty}개`;
    cartTotalPrice.innerText = `${totalPrice.toLocaleString()}원`;

    // 카트 이벤트 리스너 바인딩
    document.querySelectorAll('.btn-cart-qty-minus').forEach(btn => {
        btn.addEventListener('click', () => updateCartItemQty(parseInt(btn.dataset.index), -1));
    });
    document.querySelectorAll('.btn-cart-qty-plus').forEach(btn => {
        btn.addEventListener('click', () => updateCartItemQty(parseInt(btn.dataset.index), 1));
    });
    document.querySelectorAll('.btn-cart-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteCartItem(parseInt(btn.dataset.index)));
    });
}

function updateCartItemQty(index, diff) {
    if (cart[index]) {
        cart[index].qty += diff;
        if (cart[index].qty < 1) {
            cart.splice(index, 1);
        } else {
            cart[index].totalPrice = cart[index].qty * cart[index].singlePrice;
        }
        updateCartUI();
    }
}

function deleteCartItem(index) {
    if (cart[index]) {
        cart.splice(index, 1);
        updateCartUI();
    }
}

function checkProceedBtnState() {
    // 결제를 진행하려면 좌석 선택이 필수여야 함
    btnProceedPayment.disabled = (selectedSeatId === null);
}


// --- Payment & Receipt Section ---
function handleProceedPayment() {
    if (!selectedSeatId) {
        alert("예약할 좌석을 먼저 선택해 주세요.");
        return;
    }

    if (!currentUser) {
        alert("예약을 진행하려면 로그인이 필요합니다.");
        switchAuthTab('login');
        showModal(loginModal);
        return;
    }

    // 4단계 동시성 선제 체크 (결제 진입 시점)
    const targetSeat = seats.find(s => s.id === selectedSeatId);
    if (targetSeat.status === 'reserved') {
        alert("선택하신 좌석이 결제 진행 중 다른 사용자에 의해 먼저 예약 완료되었습니다. 다른 좌석을 선택해 주십시오.");
        selectedSeatId = null;
        renderSeats();
        checkProceedBtnState();
        return;
    }

    // 가상 결제 모달 띄우기
    const seat = seats.find(s => s.id === selectedSeatId);
    const dateVal = bookingDate.value;
    const timeVal = bookingTime.value;
    const durationText = bookingDuration.options[bookingDuration.selectedIndex].text;
    
    paySeatInfo.innerText = `${seat.floor}층 [${getZoneNameKo(seat.zone)}] ${seat.name}`;
    payTimeInfo.innerText = `${dateVal} ${timeVal} (${durationText})`;
    
    let menuSum = 0;
    cart.forEach(item => menuSum += item.totalPrice);
    payAmountInfo.innerText = `${menuSum.toLocaleString()}원`;

    // 버튼 초기화
    btnConfirmPayment.disabled = false;
    btnPayText.classList.remove('hidden');
    payLoader.classList.add('hidden');
    btnPayText.innerText = "결제 승인하기";

    showModal(paymentModal);
}

function handleConfirmPayment() {
    if (!selectedSeatId) return;

    btnConfirmPayment.disabled = true;
    btnPayText.classList.add('hidden');
    payLoader.classList.remove('hidden');

    // 가상 결제 승인 딜레이(1.5초) 시뮬레이션
    setTimeout(() => {
        // [중요] 4단계 검수: 실제 예약 확정 전에 한번 더 예약 점유 상태를 최종 체크
        const seat = seats.find(s => s.id === selectedSeatId);
        
        // 동시성 테스트용 가상 충돌 트리거 상태이거나, 다른 요인으로 이미 Reserved된 경우
        if (seat.status === 'reserved' || isCollisionSimulationActive) {
            hideModal(paymentModal);
            
            // 시뮬레이터 상태를 위해 가상 충돌 강제 점유
            if (isCollisionSimulationActive) {
                seat.status = 'reserved';
                seat.reservedBy = '가상 동시 접속자';
                seat.bookingId = 'BK-COLLISION-' + Date.now();
            }

            alert("⛔ [결제 실패: 동시 예약 감지]\n\n결제를 승인하는 도중 다른 사용자가 해당 좌석 예약을 완료하였습니다.\n고객님의 결제 요청은 자동 취소되었습니다. 다른 좌석을 이용해 주세요.");
            
            // 상태 롤백
            selectedSeatId = null;
            isCollisionSimulationActive = false;
            btnTriggerCollision.disabled = true;
            simStatus.innerText = "좌석을 먼저 선택해 주세요.";
            simStatus.className = "sim-status-text";

            renderSeats();
            checkProceedBtnState();
            return;
        }

        // 정상 예약 처리
        const bookingNo = 'BK-' + new Date().toISOString().slice(0,10).replace(/-/g,'') + '-' + Math.floor(1000 + Math.random()*9000);
        const dateVal = bookingDate.value;
        const timeVal = bookingTime.value;
        const durationText = bookingDuration.options[bookingDuration.selectedIndex].text;
        
        let menuSum = 0;
        let menuNames = [];
        cart.forEach(item => {
            menuSum += item.totalPrice;
            menuNames.push({ name: item.uniqueName, qty: item.qty });
        });

        // 1. 좌석 상태 전환
        seat.status = 'reserved';
        seat.reservedBy = currentUser.name;
        seat.bookingId = bookingNo;

        // 2. 예약 데이터 생성
        const newBooking = {
            id: bookingNo,
            date: dateVal,
            time: timeVal,
            duration: durationText,
            seatId: seat.id,
            seatName: seat.name,
            userName: currentUser.name,
            phone: currentUser.phone,
            menuList: menuNames,
            price: menuSum,
            status: '이용중'
        };
        bookings.push(newBooking);

        // 3. 영수증 모달 데이터 매핑
        receiptNo.innerText = bookingNo;
        receiptDate.innerText = dateVal;
        receiptTime.innerText = `${timeVal} ~ (이용예정: ${durationText})`;
        receiptSeat.innerText = `${seat.floor}층 [${getZoneNameKo(seat.zone)}] ${seat.name}`;
        receiptTotalPrice.innerText = `${menuSum.toLocaleString()}원`;

        receiptMenuList.innerHTML = '';
        if (menuNames.length === 0) {
            receiptMenuList.innerHTML = '<li>선택한 주문 메뉴 없음</li>';
        } else {
            menuNames.forEach(m => {
                receiptMenuList.innerHTML += `<li><span>${m.name}</span><span>${m.qty}개</span></li>`;
            });
        }

        // 4. 상태 초기화
        cart = [];
        selectedSeatId = null;
        btnTriggerCollision.disabled = true;
        simStatus.innerText = "좌석을 먼저 선택해 주세요.";
        simStatus.className = "sim-status-text";

        // UI 갱신
        updateCartUI();
        renderSeats();
        checkProceedBtnState();

        // 모달 천이
        hideModal(paymentModal);
        showModal(receiptModal);

    }, 1500);
}


// --- 4단계 검수: 동시성 충돌 발생기 시뮬레이션 ---
function handleTriggerCollision() {
    if (!selectedSeatId) return;

    // 가상 충돌 상태 활성화
    isCollisionSimulationActive = true;
    
    // 배치도 데이터에 해당 좌석 강제 덮어쓰기
    const seat = seats.find(s => s.id === selectedSeatId);
    
    // 즉각적으로 다른 사람에 의해 예약된 것처럼 시각화 및 데이터 세팅
    seat.status = 'reserved';
    seat.reservedBy = '가상의 제3자 (동시 예약)';
    seat.bookingId = 'BK-SIMUL-CONFLICT';
    
    // UI 업데이트
    renderSeats();
    
    simStatus.innerText = "🚨 충돌 트리거 활성화! (결제 진행 시 충돌 경고가 발생합니다)";
    simStatus.className = "sim-status-text warning-blink";
    btnTriggerCollision.disabled = true;
}


// --- Admin Dashboard Section ---
function renderAdminDashboard() {
    // 1. 통계 지표 계산
    const reservedCount = seats.filter(s => s.status === 'reserved').length;
    const totalCount = seats.length;
    const occupancyRateVal = totalCount > 0 ? Math.round((reservedCount / totalCount) * 100) : 0;
    
    statOccupancyRate.innerText = `${occupancyRateVal}%`;
    statOccupancyCount.innerText = `${reservedCount} / ${totalCount}석 예약됨`;
    statTodayBookings.innerText = `${bookings.length}건`;

    let totalRevenueSum = 0;
    bookings.forEach(b => totalRevenueSum += b.price);
    statTotalRevenue.innerText = `${totalRevenueSum.toLocaleString()}원`;

    // 2. 실시간 예약 테이블 렌더링
    adminBookingsTableBody.innerHTML = '';
    if (bookings.length === 0) {
        adminBookingsTableBody.innerHTML = `<tr><td colspan="6" class="text-center">현재 등록된 예약이 없습니다.</td></tr>`;
    } else {
        // 최신 예약을 상단으로 정렬
        [...bookings].reverse().forEach(b => {
            let menuDetails = '없음';
            if (b.menuList && b.menuList.length > 0) {
                menuDetails = b.menuList.map(m => `${m.name} x${m.qty}`).join('<br>');
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><small>${b.id}</small></td>
                <td><strong>${b.userName}</strong><br><small>${b.phone}</small></td>
                <td>${b.seatId.split('-')[0]} ${b.seatName}</td>
                <td class="text-left"><small>${menuDetails}</small></td>
                <td><strong>${b.price.toLocaleString()}원</strong></td>
                <td><span class="badge ${b.status === '이용중' ? 'badge-warning' : 'badge-normal'}">${b.status}</span></td>
            `;
            adminBookingsTableBody.appendChild(tr);
        });
    }

    // 3. 실시간 좌석 상태 제어판 리스트 렌더링
    adminSeatsListContainer.innerHTML = '';
    seats.forEach(seat => {
        const itemEl = document.createElement('div');
        itemEl.className = `admin-seat-control-item ${seat.status}`;
        
        let actionButton = '';
        let infoText = `<span class="admin-seat-label available-text">사용 가능 (빈자리)</span>`;

        if (seat.status === 'reserved') {
            infoText = `<span class="admin-seat-label reserved-text">예약자: ${seat.reservedBy || '기등록 고객'}</span>`;
            actionButton = `<button class="btn-secondary btn-sm btn-admin-release" data-seat-id="${seat.id}">이용 완료 (퇴실)</button>`;
        }

        itemEl.innerHTML = `
            <div class="admin-seat-name-box">
                <span class="floor-num">${seat.floor}F</span>
                <strong>${seat.name}</strong>
                <span class="zone-badge">${getZoneNameKo(seat.zone)}</span>
            </div>
            <div class="admin-seat-status-box">
                ${infoText}
                ${actionButton}
            </div>
        `;
        adminSeatsListContainer.appendChild(itemEl);
    });

    // 퇴실 이벤트 바인딩
    document.querySelectorAll('.btn-admin-release').forEach(btn => {
        btn.addEventListener('click', () => {
            const seatId = btn.dataset.seatId;
            handleAdminReleaseSeat(seatId);
        });
    });
}

function handleAdminReleaseSeat(seatId) {
    const seat = seats.find(s => s.id === seatId);
    if (!seat) return;

    if (confirm(`${seat.floor}층 ${seat.name} 좌석을 이용 완료 처리하고 빈자리로 전환하시겠습니까?`)) {
        // 예약 상태 해제
        seat.status = 'available';
        seat.reservedBy = null;
        
        // 기존 예약 내역 상태 변경 (완료 처리)
        if (seat.bookingId) {
            const booking = bookings.find(b => b.id === seat.bookingId);
            if (booking) {
                booking.status = '이용 완료';
            }
            seat.bookingId = null;
        }

        renderSeats();
        renderAdminDashboard();
        alert("성공적으로 빈자리로 전환되었습니다.");
    }
}
