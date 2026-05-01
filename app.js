// AgeCalc — Age & Date Calculator
function calculate() {
    const dob = new Date(document.getElementById('dob').value);
    if (isNaN(dob)) return;
    const now = new Date();
    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();
    if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (months < 0) { years--; months += 12; }

    const totalDays = Math.floor((now - dob) / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    document.getElementById('results').innerHTML = `
        <div class="result-card"><div class="result-val">${years}</div><div class="result-label">Years</div></div>
        <div class="result-card"><div class="result-val">${months}</div><div class="result-label">Months</div></div>
        <div class="result-card"><div class="result-val">${days}</div><div class="result-label">Days</div></div>
    `;

    document.getElementById('breakdown').innerHTML = `
        <div class="break-item"><span class="break-label">Total Months</span><span class="break-val">${totalMonths.toLocaleString()}</span></div>
        <div class="break-item"><span class="break-label">Total Weeks</span><span class="break-val">${totalWeeks.toLocaleString()}</span></div>
        <div class="break-item"><span class="break-label">Total Days</span><span class="break-val">${totalDays.toLocaleString()}</span></div>
        <div class="break-item"><span class="break-label">Total Hours</span><span class="break-val">${totalHours.toLocaleString()}</span></div>
        <div class="break-item"><span class="break-label">Total Minutes</span><span class="break-val">${totalMinutes.toLocaleString()}</span></div>
        <div class="break-item"><span class="break-label">Day of Week Born</span><span class="break-val">${dob.toLocaleDateString('en',{weekday:'long'})}</span></div>
    `;

    // Next birthday
    let nextBday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextBday <= now) nextBday = new Date(now.getFullYear() + 1, dob.getMonth(), dob.getDate());
    const daysUntil = Math.ceil((nextBday - now) / 86400000);
    document.getElementById('next-bday').innerHTML = `
        <div class="bday-title">🎉 Next Birthday</div>
        <div class="bday-val">${nextBday.toLocaleDateString('en',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
        <div style="font-size:13px;color:var(--text2);margin-top:4px">${daysUntil} days away · Turning ${years + 1}</div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('dob').value = '2000-01-01';
    calculate();
});
