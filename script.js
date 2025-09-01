let lastSpent = 0;

function loadFromStorage() {
    const savedToday = localStorage.getItem('todayBudget');
    const savedWeek = localStorage.getItem('weeklyBudget');
    const savedDate = localStorage.getItem('lastDate');

    const today = new Date();
    const todayStr = `${today.getFullYear()}-${today.getMonth()+1}-${today.getDate()}`;

    if (savedDate !== todayStr) {
        localStorage.setItem('todayBudget', 1000);
        localStorage.setItem('lastDate', todayStr);
        alert(`☀️ おはよう！今日は ${today.getMonth()+1}月${today.getDate()}日だよ！\n予算を1000円にリセットしたよ🧸`);
    }

    document.getElementById('today-budget').textContent = localStorage.getItem('todayBudget') || 1000;
    document.getElementById('weekly-budget').textContent = localStorage.getItem('weeklyBudget') || 7000;
}

function submitSpent() {
    const spent = parseInt(document.getElementById('spent').value);
    const todayBudgetEl = document.getElementById('today-budget');
    const weeklyBudgetEl = document.getElementById('weekly-budget');
    const messageEl = document.getElementById('message');

    let todayBudget = parseInt(todayBudgetEl.textContent);
    let weeklyBudget = parseInt(weeklyBudgetEl.textContent);

    todayBudget -= spent;
    weeklyBudget -= spent;

    lastSpent = spent; // 保存

    todayBudgetEl.textContent = todayBudget;
    weeklyBudgetEl.textContent = weeklyBudget;

    if (todayBudget >= 0) {
        messageEl.textContent = "がんばっててえらいよ〜☺️";
    } else {
        messageEl.textContent = "明日はちょっとセーブしよっか…！💪";
    }

    localStorage.setItem('todayBudget', todayBudget);
    localStorage.setItem('weeklyBudget', weeklyBudget);

    alert("📌 記録したよ！次もいっしょにがんばろ〜🌷");
}

function undoLast() {
    const todayBudgetEl = document.getElementById('today-budget');
    const weeklyBudgetEl = document.getElementById('weekly-budget');

    let todayBudget = parseInt(todayBudgetEl.textContent);
    let weeklyBudget = parseInt(weeklyBudgetEl.textContent);

    todayBudget += lastSpent;
    weeklyBudget += lastSpent;

    todayBudgetEl.textContent = todayBudget;
    weeklyBudgetEl.textContent = weeklyBudget;

    localStorage.setItem('todayBudget', todayBudget);
    localStorage.setItem('weeklyBudget', weeklyBudget);

    alert("⏪ 直前の記録を取り消したよ！");
}
window.onload = function () {
    loadFromStorage();
};