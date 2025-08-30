// بيانات الطالب (عادةً ما تأتي من قاعدة البيانات)
const studentData = {
    name: "محمد أحمد",
    email: "mohamed@example.com",
    phone: "+20 123 456 7890",
    level: "متقدم",
    progress: 65,
    completedClasses: 13,
    totalClasses: 20,
    nextLevel: "الخبير",
    nextLevelProgress: 35,
    badges: [
        { name: "الطالب المثالي", description: "إكمال 10 حصص بنجاح", unlocked: true, icon: "star" },
        { name: "الحافظ المتميز", description: "حفظ 3 أجزاء", unlocked: true, icon: "medal" },
        { name: "خبير التجويد", description: "إتقان جميع أحكام التجويد", unlocked: false, icon: "crown" },
        { name: "الطالب المثالي", description: "إكمال جميع المستويات", unlocked: false, icon: "trophy" }
    ],
    upcomingClasses: [
        { date: "السبت 15 أكتوبر - 5:00 مساءً", status: "قادمة" },
        { date: "الإثنين 17 أكتوبر - 5:00 مساءً", status: "قادمة" },
        { date: "الأربعاء 19 أكتوبر - 5:00 مساءً", status: "قادمة" }
    ]
};

// أسعار الباقات بالعملات المختلفة
const currencyRates = {
    SAR: { young: [100, 160, 240], youth: [100, 160, 240], adult: [100, 160, 240], symbol: "ريال سعودي" },
    AED: { young: [100, 160, 240], youth: [100, 160, 240], adult: [100, 160, 240], symbol: "درهم إماراتي" },
    QAR: { young: [100, 160, 240], youth: [100, 160, 240], adult: [100, 160, 240], symbol: "ريال قطري" },
    KWD: { young: [16, 24, 30], youth: [16, 24, 30], adult: [16, 24, 30], symbol: "دينار كويتي" },
    BHD: { young: [10, 16, 24], youth: [10, 16, 24], adult: [10, 16, 24], symbol: "دينار بحريني" },
    OMR: { young: [10, 16, 24], youth: [10, 16, 24], adult: [10, 16, 24], symbol: "ريال عماني" }
};

// حالة التطبيق
const state = {
    selectedPackage: '',
    selectedPackageName: '',
    selectedPackageSessions: '',
    selectedPackagePrice: '',
    selectedPackageCurrency: '',
    selectedPackageCurrencyName: '',
    selectedPaymentMethod: '',
    referenceNumber: '',
    currentUser: null
};

// تهيئة صفحة الطالب
function initStudentPage() {
    // تعبئة بيانات الطالب
    document.getElementById('studentName').textContent = studentData.name;
    document.getElementById('studentEmail').textContent = studentData.email;
    document.getElementById('studentPhone').textContent = studentData.phone;
    document.getElementById('studentLevel').textContent = `المستوى: ${studentData.level}`;
    
    // تحديث شريط التقدم
    document.querySelector('.progress-fill').style.width = `${studentData.progress}%`;
    document.querySelector('.progress-fill').textContent = `${studentData.progress}%`;
    document.querySelector('.progress-info span:last-child').textContent = 
        `${studentData.completedClasses}/${studentData.totalClasses} حصة`;
}

// تحديث صورة الملف الشخصي
function updateProfileImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('profileImage').src = e.target.result;
            // هنا يمكنك إضافة كود لحفظ الصورة في قاعدة البيانات
            showAlert('تم تحديث صورة الملف الشخصي بنجاح!', 'success');
        };
        reader.readAsDataURL(file);
    }
}

// إرسال رسالة في الدردشة
function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const messageText = messageInput.value.trim();
    
    if (messageText) {
        const chatMessages = document.getElementById('chatMessages');
        const now = new Date();
        const timeString = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
        
        const messageElement = document.createElement('div');
        messageElement.className = 'message sent';
        messageElement.innerHTML = `
            <div class="message-text">${messageText}</div>
            <div class="message-time">${timeString}</div>
        `;
        
        chatMessages.appendChild(messageElement);
        messageInput.value = '';
        
        // تمرير إلى آخر رسالة
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // محاكاة رد المشرف بعد ثوانٍ
        setTimeout(() => {
            const responseElement = document.createElement('div');
            responseElement.className = 'message received';
            responseElement.innerHTML = `
                <div class="message-text">شكراً على رسالتك، سنرد عليك قريباً.</div>
                <div class="message-time">${new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>
            `;
            
            chatMessages.appendChild(responseElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 2000);
    }
}

// إظهار قسم معين وإخفاء الآخرين
function showSection(id) {
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// تسجيل الخروج
function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        // مسح بيانات الجلسة (في تطبيق حقيقي)
        localStorage.removeItem('currentUser');
        // إعادة التوجيه إلى صفحة التسجيل
        showSection('auth');
    }
}

// عرض تنبيه
function showAlert(message, type) {
    // إنشاء عنصر التنبيه
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    
    let icon = '';
    switch(type) {
        case 'success':
            icon = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            icon = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'warning':
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        case 'info':
            icon = '<i class="fas fa-info-circle"></i>';
            break;
    }
    
    alertDiv.innerHTML = `${icon} ${message}`;
    
    // إضافة التنبيه إلى أعلى الصفحة
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    // إزالة التنبيه بعد 5 ثوان
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// وظائف إدارة الباقات والدفع
function selectPackage(packageName, sessions, price, currency) {
    state.selectedPackage = packageName;
    state.selectedPackageName = packageName;
    state.selectedPackageSessions = sessions;
    state.selectedPackagePrice = price;
    state.selectedPackageCurrency = currency;
    state.selectedPackageCurrencyName = currency === 'EGP' ? 'جنيه مصري' : '';
    
    document.getElementById('selectedPackage').value = packageName;
    document.getElementById('selectedPackageName').value = packageName;
    document.getElementById('selectedPackageSessions').value = sessions;
    document.getElementById('selectedPackagePrice').value = price;
    document.getElementById('selectedPackageCurrency').value = currency;
    document.getElementById('selectedPackageCurrencyName').value = currency === 'EGP' ? 'جنيه مصري' : '';
}

function selectGulfPackage(packageName, sessions, price, currency, currencyName) {
    state.selectedPackage = packageName;
    state.selectedPackageName = packageName;
    state.selectedPackageSessions = sessions;
    state.selectedPackagePrice = price;
    state.selectedPackageCurrency = currency;
    state.selectedPackageCurrencyName = currencyName;
    
    document.getElementById('selectedPackage').value = packageName;
    document.getElementById('selectedPackageName').value = packageName;
    document.getElementById('selectedPackageSessions').value = sessions;
    document.getElementById('selectedPackagePrice').value = price;
    document.getElementById('selectedPackageCurrency').value = currency;
    document.getElementById('selectedPackageCurrencyName').value = currencyName;
}

function changeCurrency(currencyCode, currencyName) {
    // تحديث الأزرار النشطة
    document.querySelectorAll('.currency-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');
    
    // تحديث الأسعار حسب العملة المختارة
    const rates = currencyRates[currencyCode];
    const symbol = currencyRates[currencyCode].symbol;
    
    // تحديث أسعار برنامج الناشئين
    document.getElementById('gulf-young-1').textContent = `${rates.young[0]} ${symbol} / 8 حصة`;
    document.getElementById('gulf-young-2').textContent = `${rates.young[1]} ${symbol} / 12 حصة`;
    document.getElementById('gulf-young-3').textContent = `${rates.young[2]} ${symbol} / 16 حصة`;
    
    // تحديث أسعار برنامج الشباب
    document.getElementById('gulf-youth-1').textContent = `${rates.youth[0]} ${symbol} / 8 حصة`;
    document.getElementById('gulf-youth-2').textContent = `${rates.youth[1]} ${symbol} / 12 حصة`;
    document.getElementById('gulf-youth-3').textContent = `${rates.youth[2]} ${symbol} / 16 حصة`;
    
    // تحديث أسعار برنامج الكبار
    document.getElementById('gulf-adult-1').textContent = `${rates.adult[0]} ${symbol} / 8 حصة`;
    document.getElementById('gulf-adult-2').textContent = `${rates.adult[1]} ${symbol} / 12 حصة`;
    document.getElementById('gulf-adult-3').textContent = `${rates.adult[2]} ${symbol} / 16 حصة`;
    
    // تحديث أزرار الاشتراك
    document.querySelectorAll('.gulf-programs .btn').forEach((btn, index) => {
        const programType = index === 0 ? 'young' : (index === 1 ? 'youth' : 'adult');
        const sessionType = index === 0 ? '8 حصة' : (index === 1 ? '12 حصة' : '16 حصة');
        const price = rates[programType][index];
        btn.setAttribute('onclick', `selectGulfPackage('${btn.parentNode.querySelector('h3').textContent}', '${sessionType}', '${price}', '${currencyCode}', '${symbol}'); showSection('payment')`);
    });
}

function selectPaymentMethod(method) {
    state.selectedPaymentMethod = method;
    document.getElementById('selectedMethod').value = method;
    
    // إعادة تعيين التحديد
    document.querySelectorAll('.pay-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // تحديد البطاقة المختارة
    event.currentTarget.classList.add('selected');
    
    // إظهار تفاصيل الدفع
    document.getElementById('paymentDetails').classList.add('active');
    
    // إخفاء جميع تفاصيل الدفع أولاً
    document.getElementById('bankDetails').style.display = 'none';
    document.getElementById('vodafoneDetails').style.display = 'none';
    document.getElementById('etisalatDetails').style.display = 'none';
    document.getElementById('orangeDetails').style.display = 'none';
    
    // إظهار التفاصيل المناسبة لطريقة الدفع المختارة
    if (method === 'الحساب البنكي') {
        document.getElementById('bankDetails').style.display = 'block';
    } else if (method === 'فودافون كاش') {
        document.getElementById('vodafoneDetails').style.display = 'block';
    } else if (method === 'اتصالات كاش') {
        document.getElementById('etisalatDetails').style.display = 'block';
    } else if (method === 'أورنج كاش') {
        document.getElementById('orangeDetails').style.display = 'block';
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showAlert('تم نسخ النص: ' + text, 'success');
    }).catch(err => {
        console.error('Failed to copy: ', err);
        showAlert('فشل في نسخ النص', 'error');
    });
}

function confirmPayment(event) {
    event.preventDefault();
    
    // إنشاء رقم مرجع عشوائي
    state.referenceNumber = 'REF-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('referenceNumber').textContent = state.referenceNumber;
    
    // إخفاء نموذج التأكيد وإظهار رسالة النجاح
    document.getElementById('paymentDetails').style.display = 'none';
    document.getElementById('successMessage').classList.add('active');
    
    return false;
}

function showSubscriptionDetails() {
    // تعبئة بيانات الاشتراك
    document.getElementById('subPackageName').textContent = state.selectedPackageName;
    document.getElementById('subSessions').textContent = state.selectedPackageSessions;
    document.getElementById('subPrice').textContent = `${state.selectedPackagePrice} ${state.selectedPackageCurrencyName || state.selectedPackageCurrency}`;
    document.getElementById('subCurrency').textContent = state.selectedPackageCurrencyName || state.selectedPackageCurrency;
    
    // استخدام بيانات المستخدم إذا كان مسجلاً
    if (state.currentUser) {
        document.getElementById('subStudentName').textContent = `${state.currentUser.firstName} ${state.currentUser.lastName}`;
        document.getElementById('subStudentPhone').textContent = state.currentUser.phone;
    } else {
        document.getElementById('subStudentName').textContent = document.getElementById('name').value;
        document.getElementById('subStudentPhone').textContent = document.getElementById('phone').value;
    }
    
    document.getElementById('subPaymentMethod').textContent = state.selectedPaymentMethod;
    document.getElementById('subReference').textContent = state.referenceNumber;
    
    // تعيين تواريخ البدء والانتهاء
    const startDate = new Date();
    document.getElementById('subStartDate').textContent = startDate.toLocaleDateString('ar-EG');
    
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + 30); // إضافة 30 يوم
    document.getElementById('subEndDate').textContent = endDate.toLocaleDateString('ar-EG');
    
    // إنشاء جدول الحصص
    const sessionsList = document.getElementById('classesList');
    sessionsList.innerHTML = '';
    
    const sessionCount = parseInt(state.selectedPackageSessions);
    for (let i = 1; i <= sessionCount; i++) {
        const classDate = new Date();
        classDate.setDate(startDate.getDate() + (i * 2)); // كل حصة كل يومين
        
        const classItem = document.createElement('div');
        classItem.className = 'class-item';
        
        const status = i <= 2 ? 'completed' : (i === 3 ? 'pending' : 'upcoming');
        const statusText = i <= 2 ? 'مكتملة' : (i === 3 ? 'قيد الانتظار' : 'قادمة');
        
        classItem.innerHTML = `
            <div class="class-date">الحصة ${i} - ${classDate.toLocaleDateString('ar-EG')}</div>
            <div class="class-status status-${status}">${statusText}</div>
        `;
        
        sessionsList.appendChild(classItem);
    }
    
    // إظهار قسم التفاصيل
    document.getElementById('subscriptionDetails').classList.add('active');
    showSection('subscription');
}

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    initStudentPage();
    
    // السماح بإرسال الرسالة بالضغط على Enter
    document.getElementById('messageInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // تحميل بيانات المستخدم إذا كان مسجلاً
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
    }
});
// تحسين تجربة المستخدم على الأجهزة المحمولة
function initTouchEvents() {
    // تحسين تجربة اللمس للأزرار
    const buttons = document.querySelectorAll('button, .btn');
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.classList.add('active');
        });
        
        button.addEventListener('touchend', function() {
            this.classList.remove('active');
        });
    });
    
    // منع缩放 على المدخلات
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('touchstart', function(e) {
            if (window.innerWidth < 768) {
                document.documentElement.style.zoom = "100%";
            }
        });
    });
}

// تحميل الصور بشكل متقطع لتحسين الأداء
function lazyLoadImages() {
    const images = document.querySelectorAll('img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            if (img.classList.contains('lazy')) {
                imageObserver.observe(img);
            }
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        images.forEach(img => {
            if (img.classList.contains('lazy')) {
                img.src = img.dataset.src;
            }
        });
    }
}

// تحسين أداء الرسائل
function optimizeChat() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages && chatMessages.children.length > 50) {
        // حذف الرسائل القديمة للحفاظ على الأداء
        while (chatMessages.children.length > 30) {
            chatMessages.removeChild(chatMessages.firstChild);
        }
    }
}

// تحديث حالة الاتصال
function updateConnectionStatus() {
    const statusElement = document.createElement('div');
    statusElement.id = 'connection-status';
    statusElement.style.position = 'fixed';
    statusElement.style.bottom = '10px';
    statusElement.style.left = '10px';
    statusElement.style.padding = '5px 10px';
    statusElement.style.borderRadius = '3px';
    statusElement.style.fontSize = '12px';
    statusElement.style.zIndex = '1000';
    statusElement.textContent = '🟢 متصل';
    
    document.body.appendChild(statusElement);
    
    // محاكاة تغيير حالة الاتصال
    window.addEventListener('online', function() {
        statusElement.textContent = '🟢 متصل';
        statusElement.style.background = '#10B981';
        statusElement.style.color = 'white';
    });
    
    window.addEventListener('offline', function() {
        statusElement.textContent = '🔴 غير متصل';
        statusElement.style.background = '#EF4444';
        statusElement.style.color = 'white';
    });
}

// تحسين أداء التمرير
function enableSmoothScroll() {
    const scrollElements = document.querySelectorAll('a[href^="#"]');
    scrollElements.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// إضافة تحسينات الأداء إلى حدث تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initStudentPage();
    initTouchEvents();
    lazyLoadImages();
    updateConnectionStatus();
    enableSmoothScroll();
    
    // تحميل المكونات غير الأساسية بعد تحميل الصفحة
    setTimeout(() => {
        optimizeChat();
    }, 1000);
    
    // السماح بإرسال الرسالة بالضغط على Enter
    const messageInput = document.getElementById('messageInput');
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // تحميل بيانات المستخدم إذا كان مسجلاً
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
    }
});