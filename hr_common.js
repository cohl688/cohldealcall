// hr_common.js
let rosterData = [];
let rosterYear = "2026", rosterMonth = "7", daysInMonth = 31;

// 內置 2024 - 2030 香港公眾假期，自動判斷
const HK_HOLIDAYS = [
    '2024-01-01', '2024-02-10', '2024-02-12', '2024-02-13', '2024-03-29', '2024-03-30', '2024-04-01', '2024-04-04', '2024-05-01', '2024-05-15', '2024-06-10', '2024-07-01', '2024-09-18', '2024-10-01', '2024-10-11', '2024-12-25', '2024-12-26',
    '2025-01-01', '2025-01-29', '2025-01-30', '2025-01-31', '2025-04-04', '2025-04-18', '2025-04-19', '2025-04-21', '2025-05-01', '2025-05-05', '2025-05-31', '2025-07-01', '2025-10-01', '2025-10-07', '2025-10-29', '2025-12-25', '2025-12-26',
    '2026-01-01', '2026-02-17', '2026-02-18', '2026-02-19', '2026-04-03', '2026-04-04', '2026-04-06', '2026-04-07', '2026-05-01', '2026-05-24', '2026-05-25', '2026-06-19', '2026-07-01', '2026-09-26', '2026-10-01', '2026-10-19', '2026-12-25', '2026-12-26',
    '2027-01-01', '2027-02-06', '2027-02-08', '2027-02-09', '2027-03-26', '2027-03-27', '2027-03-29', '2027-04-05', '2027-05-01', '2027-05-13', '2027-06-09', '2027-07-01', '2027-09-16', '2027-10-01', '2027-10-08', '2027-12-25', '2027-12-26',
    '2028-01-01', '2028-01-26', '2028-01-27', '2028-01-28', '2028-04-14', '2028-04-15', '2028-04-17', '2028-04-04', '2028-05-01', '2028-05-02', '2028-05-26', '2028-07-01', '2028-10-03', '2028-10-01', '2028-10-26', '2028-12-25', '2028-12-26',
    '2029-01-01', '2029-02-13', '2029-02-14', '2029-02-15', '2029-03-30', '2029-03-31', '2029-04-02', '2029-04-04', '2029-05-01', '2029-05-11', '2029-06-14', '2029-07-01', '2029-09-22', '2029-10-01', '2029-10-15', '2029-12-25', '2029-12-26',
    '2030-01-01', '2030-02-03', '2030-02-04', '2030-02-05', '2030-04-19', '2030-04-20', '2030-04-22', '2030-04-04', '2030-05-01', '2030-05-31', '2030-06-04', '2030-07-01', '2030-09-12', '2030-10-01', '2030-10-04', '2030-12-25', '2030-12-26'
];

function isHKHoliday(dateStr) { return HK_HOLIDAYS.includes(dateStr); }
function isWeekend(dateStr) { const day = new Date(dateStr).getDay(); return day === 0 || day === 6; }

const WORK_LOCATIONS = { 'C': { time: '09:00–17:30', desc: '公司(PP3)' }, 'OV': { time: '10:30–19:00', desc: '維港1號(現樓)' }, 'K': { time: '10:30–19:00', desc: '九龍灣國際交易中心' }, 'F': { time: '10:30–19:00', desc: '飛鵝山道3號(現樓)' }, 'TV': { time: '10:30–19:00', desc: '維港．雙鑽(現樓)' }, 'VV': { time: '10:30–19:00', desc: '維港．灣畔(現樓)' }, 'VW': { time: '10:30–19:00', desc: '維港．灣畔(現樓)' } };

const EXACT_LEAVE_TYPES = { 
    'FL': '喪假', 'Q': '居家隔離', 'ML': '產假', 'PL': '侍產假', 'M': '婚假', 'BL': '生日假', 'CL': '關懷假', 'VL': '義工補假', 'V': '疫苗假', 'WFH': '在家工作', 'JSL': '陪審員假', 'EL': '額外假期', 'SL': '進修假', 'NPL': '無薪假', '/': '半天假' 
};

const SYMBOL_LEAVE_TYPES = { 
    '▲': '例假', '*': '例假 II (即未放之例期)', '●': '超時工作補假', '★': '病假', '■': '年假', '◎': '事假' 
};

async function initRoster() {
    const savedRoster = await loadFromDB("RosterStore", "rosterData");
    if (savedRoster && savedRoster.length > 0) {
        rosterData = savedRoster;

        // M1：手動設定優先。若 localStorage 有 manual_year/month，直接採用，忽略 header
        const manualYear = localStorage.getItem('manual_year');
        const manualMonth = localStorage.getItem('manual_month');

        if (manualYear && manualMonth) {
            rosterYear = manualYear;
            rosterMonth = manualMonth;
        } else {
            let headerText = "";
            if(rosterData[1] && rosterData[1][0]) headerText += rosterData[1][0];
            if(rosterData[2] && rosterData[2][0]) headerText += rosterData[2][0];

            const match = headerText.match(/(\d{4})[年\s]*(\d{1,2})[月\s]*/);
            if (match) {
                rosterYear = match[1]; rosterMonth = match[2];
            }
        }
        daysInMonth = new Date(parseInt(rosterYear), parseInt(rosterMonth), 0).getDate();
        return true;
    }
    return false;
}

async function parsePDF(pdfData) {
    try {
        const pdf = await pdfjsLib.getDocument({ data: pdfData }).promise;
        const numPages = pdf.numPages;
        let allTextItems = [];
        for (let pageNum = 1; pageNum <= numPages; pageNum++) {
            const page = await pdf.getPage(pageNum);
            const viewport = page.getViewport({ scale: 1 });
            const textContent = await page.getTextContent();
            for (let item of textContent.items) {
                let text = item.str.trim();
                if(text === '') continue;
                allTextItems.push({ text: text, x: item.transform[4], y: viewport.height - item.transform[5] });
            }
        }
        if (allTextItems.length === 0) throw new Error("EMPTY_PDF");

        // S2：唔再靠 '30'/'31'，改為：同一 y 行（容差 15px）有 >= 28 個不同日期數字（1–31）就認定係日期行
        let dateY = -1;
        const numericItems = allTextItems.filter(t =>
            /^\d{1,2}$/.test(t.text) &&
            parseInt(t.text, 10) >= 1 &&
            parseInt(t.text, 10) <= 31
        );
        const oneCandidates = numericItems.filter(t => t.text === '1');
        for (const oneItem of oneCandidates) {
            const sameRowDays = new Set(
                numericItems
                    .filter(t => Math.abs(t.y - oneItem.y) < 15)
                    .map(t => parseInt(t.text, 10))
            );
            if (sameRowDays.size >= 28) {
                dateY = oneItem.y;
                break;
            }
        }
        if (dateY === -1) throw new Error("NO_DATE_ROW");

        let pdfYear = new Date().getFullYear().toString(), pdfMonth = (new Date().getMonth() + 1).toString();
        let topTexts = allTextItems.filter(t => t.y < dateY).map(t => t.text).join(' ');
        let match = topTexts.match(/(\d{4})[年\s]*(\d{1,2})[月\s]*/);
        if (match) { 
            pdfYear = match[1]; pdfMonth = match[2]; 
            // M1：新 PDF 有日期 → 自動清除手動設定，讓 PDF 日期生效
            localStorage.removeItem('manual_year');
            localStorage.removeItem('manual_month');
        }
        else {
            pdfYear = localStorage.getItem('manual_year') || pdfYear;
            pdfMonth = localStorage.getItem('manual_month') || pdfMonth;
        }

        let dateXCoords = [];
        for (let d = 1; d <= 31; d++) {
            let dItems = allTextItems.filter(t => t.text === String(d) && Math.abs(t.y - dateY) < 15);
            if (dItems.length > 0) {
                dItems.sort((a,b) => Math.abs(a.y - dateY) - Math.abs(b.y - dateY));
                dateXCoords.push({ day: d, x: dItems[0].x });
            }
        }
        dateXCoords.sort((a, b) => a.x - b.x);
        let firstDateX = dateXCoords[0].x;

        let employeeAnchors = [];
        const excludeKeywords = ['銷售處', '值班', '星期', '姓名', '時間', '公司', '現樓', '當值', '早更', '剪報', '月份'];
        
        const vvSalesStr = document.getElementById('vvSalesPool') ? document.getElementById('vvSalesPool').value : "Moon, Joe, Andrew, Ankie, Eric, Stephen, Peter, Feryl";
        const allPoolNames = vvSalesStr.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

        for (let item of allTextItems) {
            if (item.x < firstDateX - 15) { 
                let isBracketName = item.text.includes('(') || item.text.includes('（');
                let isPoolName = allPoolNames.some(name => item.text.toLowerCase().includes(name));
                if ((isBracketName || isPoolName) && !excludeKeywords.some(kw => item.text.includes(kw))) {
                    let preceding = allTextItems.find(t => Math.abs(t.y - item.y) < 5 && t.x < item.x && t.x > item.x - 80);
                    let fullName = preceding ? preceding.text + ' ' + item.text : item.text;
                    if (!employeeAnchors.some(e => Math.abs(e.y - item.y) < 10)) {
                        employeeAnchors.push({ name: fullName, y: item.y, shifts: new Array(31).fill('') });
                    }
                }
            }
        }

        for (let item of allTextItems) {
            if (item.x >= firstDateX - 15) {
                let closestDay = -1; let minXDiff = Infinity;
                for (let dx of dateXCoords) {
                    let diff = Math.abs(item.x - dx.x);
                    if (diff < minXDiff) { minXDiff = diff; closestDay = dx.day; }
                }
                if (closestDay !== -1 && minXDiff <= 25) { 
                    let closestEmp = null; let minYDiff = Infinity;
                    for (let emp of employeeAnchors) {
                        let diff = Math.abs(item.y - emp.y);
                        if (diff < minYDiff) { minYDiff = diff; closestEmp = emp; }
                    }
                    if (closestEmp && minYDiff <= 12) {
                        let cleanText = item.text.trim();
                        if (!/^\d+$/.test(cleanText)) {
                            if (closestEmp.shifts[closestDay - 1]) closestEmp.shifts[closestDay - 1] += ' ' + cleanText;
                            else closestEmp.shifts[closestDay - 1] = cleanText;
                        }
                    }
                }
            }
        }

        const newRoster = [];
        newRoster.push(['銷售處員工值班表(2D智能定位版)']);
        newRoster.push([`${pdfYear}年${pdfMonth}月份`]);
        const dateRow = ['值班地點', '']; for (let d = 1; d <= 31; d++) dateRow.push(String(d));
        newRoster.push(dateRow);
        newRoster.push(['星期', '', ...new Array(31).fill('')]);
        newRoster.push(['姓名', '', ...new Array(31).fill('')]);
        for (let emp of employeeAnchors) { newRoster.push([emp.name, '', ...emp.shifts]); }

        rosterData = newRoster;
        rosterYear = pdfYear; rosterMonth = pdfMonth;
        daysInMonth = new Date(parseInt(rosterYear), parseInt(rosterMonth), 0).getDate();

        await saveToDB("RosterStore", "rosterData", rosterData);
        return { success: true, count: employeeAnchors.length, year: rosterYear, month: rosterMonth };
    } catch (err) {
        console.error(err);
        throw err;
    }
}

function generateMessage(type) {
    const isVV = type === 'vv';
    const lang = localStorage.getItem('cohl_lang') || 'zh-HK';
    const dateInput = document.getElementById(`${type}DutyDate`) ? document.getElementById(`${type}DutyDate`).value : "";
    if (!dateInput || rosterData.length === 0) return globalTranslations[lang]['msg_loading'];
    
    const parts = dateInput.split('-');
    const day = parts[2], month = parts[1], year = parts[0];
    const weekdayNum = new Date(year, month - 1, day).getDay();
    const formattedDate = `${String(day).padStart(2, '0')}-${String(month).padStart(2, '0')}-${year} (${["日","一","二","三","四","五","六"][weekdayNum]})`;
    
    const customWkAmb = document.getElementById(`${type}WeekdayAmb`) ? document.getElementById(`${type}WeekdayAmb`).value : (isVV ? "15" : "3");
    const customHolAmb = document.getElementById(`${type}HolidayAmb`) ? document.getElementById(`${type}HolidayAmb`).value : (isVV ? "16" : "4");
    const customCleaner = document.getElementById(`${type}Cleaner`) ? document.getElementById(`${type}Cleaner`).value : (isVV ? "3" : "1");
    
    const salesStr = document.getElementById(`${type}SalesPool`) ? document.getElementById(`${type}SalesPool`).value : "";
    const internStr = document.getElementById(`${type}InternPool`) ? document.getElementById(`${type}InternPool`).value : "";
    const salesList = salesStr.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    const internList = internStr.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    
    let isHolidayDay = false;
    if (document.getElementById(`${type}ManualHoliday`)) {
         isHolidayDay = document.getElementById(`${type}ManualHoliday`).checked || isWeekend(dateInput) || isHKHoliday(dateInput);
    }
    let ambassadorCount = isHolidayDay ? customHolAmb : customWkAmb;

    let salesToday = [], internToday = [];
    const targetCol = parseInt(day, 10) + 1; 
    
    for (let i = 5; i < rosterData.length; i++) {
        let row = rosterData[i];
        if (!row || !row[0] || targetCol >= row.length) continue;
        let firstName = String(row[0]).trim().split(' ')[0].split('(')[0].split('（')[0];
        let fnLower = firstName.toLowerCase();
        let shiftValue = String(row[targetCol] || "").trim().toUpperCase().replace(/[\s\d]+$/, '');
        if (isVV && (shiftValue.includes('VV') || shiftValue.includes('VW'))) {
            if (salesList.includes(fnLower) && !salesToday.includes(firstName)) salesToday.push(firstName);
            if (internList.includes(fnLower) && !internToday.includes(firstName)) internToday.push(firstName);
        } else if (!isVV && shiftValue.includes('TV')) {
            if (salesList.includes(fnLower) && !salesToday.includes(firstName)) salesToday.push(firstName);
        }
    }
    
    let showflatText = "";
    const flatsContainer = document.getElementById(`${type}FlatsContainer`);
    if (flatsContainer) {
        flatsContainer.querySelectorAll('.flat-row').forEach(row => {
            const label = row.querySelector('.flat-label').value.trim();
            const val = row.querySelector('.flat-val').value.trim();
            if (label && val) showflatText += `${label}：${val}\n`;
        });
    }
    if(document.getElementById(`${type}_remarks`)) showflatText += `\n${document.getElementById(`${type}_remarks`).value.trim()}`;
    
    let msg = "";
    if (lang === 'en') {
        const projName = isVV ? "Victoria Voyage" : "Twin Victoria";
        msg = `${projName}\n${formattedDate}\n\n⏰Duty Hours：10:30am-7:00pm\n\n👤Duty Staff\n`;
        msg += `Sales：${salesToday.length ? salesToday.join(', ') + ' (' + salesToday.length + ' pax)' : 'None (0 pax)'}\n`;
        if (isVV && internToday.length > 0) msg += `Interns：${internToday.join(', ')} (${internToday.length} pax)\n`;
        msg += `Ambassadors：${ambassadorCount} pax\nCleaners：${customCleaner} pax\n\n「Open Showflats」：\n${showflatText}`;
    } else if (lang === 'zh-CN') {
        const projName = isVV ? "维港湾畔现楼" : "维港双钻现楼";
        msg = `${projName}\n${formattedDate}\n\n⏰当值时间：10:30am-7:00pm\n\n👤当值人员\n`;
        msg += `销售 ：${salesToday.length ? salesToday.join(', ') + ' (' + salesToday.length + '人)' : '无 (0人)'}\n`;
        if (isVV && internToday.length > 0) msg += `实习生：${internToday.join(', ')} (${internToday.length}人)\n`;
        msg += `服务大使：${ambassadorCount}人\n清洁：${customCleaner}人\n\n「开放示范单位」：\n${showflatText}`;
    } else {
        const projName = isVV ? "維港·灣畔現樓" : "維港·雙鑽現樓";
        msg = `${projName}\n${formattedDate}\n\n⏰當值時間：10:30am-7:00pm\n\n👤當值人員\n`;
        msg += `銷售 ：${salesToday.length ? salesToday.join(', ') + ' (' + salesToday.length + '人)' : '無 (0人)'}\n`;
        if (isVV && internToday.length > 0) msg += `實習生：${internToday.join(', ')} (${internToday.length}人)\n`;
        msg += `服務大使：${ambassadorCount}人\n清潔：${customCleaner}人\n\n「開放示範單位」：\n${showflatText}`;
    }
    return msg;
}

function parseShiftToHR(shiftValue) { 
    let val = (shiftValue || "").toString().trim().toUpperCase().replace(/[\s\d]+$/, '');
    if (!val) return { time: '--', desc: '--', hours: '--' }; 
    
    if (EXACT_LEAVE_TYPES[val]) {
        return { time: EXACT_LEAVE_TYPES[val], desc: EXACT_LEAVE_TYPES[val] + '一天', hours: '--' }; 
    }

    for (const [symbol, leaveName] of Object.entries(SYMBOL_LEAVE_TYPES)) { 
        if (val.includes(symbol)) {
            return { time: leaveName, desc: leaveName + '一天', hours: '--' }; 
        }
    } 
    
    if (/^[^\w\s]+$/.test(val)) {
        return { time: '例假', desc: '例假一天', hours: '--' }; 
    }

    let locations = [], timeRange = '', foundWork = false; 
    val.split('/').forEach(p => { 
        const trimmed = p.trim(); 
        if (WORK_LOCATIONS[trimmed]) { 
            foundWork = true; 
            locations.push(WORK_LOCATIONS[trimmed].desc); 
            if (timeRange === '') timeRange = WORK_LOCATIONS[trimmed].time; 
        } 
    }); 
    if (foundWork) return { time: timeRange, desc: locations.join(' / '), hours: 8.5 }; 
    
    return { time: '--', desc: val, hours: '--' }; 
}

function exportEmployeeToWord(empName, position, empId, rowIndex, savedLogoBase64) {
    const rowData = rosterData[rowIndex];
    let totalHours = 0;
    let imgHtml = savedLogoBase64 ? `<img src="${savedLogoBase64}" style="width: 150px; height: auto;" />` : ``;
    
    let htmlContent = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'>
    <style>
        @page { size: A4 portrait; margin: 0.5cm 0.8cm; mso-page-orientation: portrait; }
        body { font-family: 'Microsoft JhengHei', 'PMingLiU', 'Arial Unicode MS', sans-serif; font-size: 8pt; line-height: 1.0; mso-line-height-rule: exactly; color: #333; }
        h2 { text-align: center; font-size: 12pt; font-weight: bold; margin: 2px 0 5px 0; color: #000; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 2px; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        th, td { border: 1px solid #c0c0c0; padding: 1px 2px; text-align: center; font-size: 8pt; }
        th { background-color: #f3f4f6; font-weight: bold; color: #111827; }
        .meta-table td { border: none; text-align: left; padding: 1px 2px; font-size: 8pt; }
        .logo-container { text-align: left; margin-bottom: 2px; }
        .footer { text-align: right; font-weight: bold; margin-top: 2px; font-size: 9pt; color: #000; }
    </style></head><body>
    <div class="logo-container">${imgHtml}</div>
    <h2>出勤記錄表 ( ${rosterYear} )年(${rosterMonth})月份</h2>
    <table class="meta-table"><tr><td style="width: 25%;">姓名：${empName}</td><td style="width: 25%;">職位：${position}</td><td style="width: 25%;">部門/地點：營業部</td><td style="width: 25%;">員工編號：${empId}</td></tr></table>
    <table>
        <tr><th style="width: 10%;">日</th><th style="width: 30%;">工作時間</th><th style="width: 45%;">工作內容</th><th style="width: 15%;">共計</th></tr>`;
    
    for (let day = 1; day <= daysInMonth; day++) {
        const colIndex = day + 1; 
        let shiftVal = (colIndex < rowData.length) ? rowData[colIndex] : '';
        const parsed = parseShiftToHR(shiftVal);
        htmlContent += `<tr><td>${day}</td><td>${parsed.time}</td><td>${parsed.desc}</td><td>${parsed.hours === '--' ? '--' : parsed.hours + '小時'}</td></tr>`;
        if (typeof parsed.hours === 'number') totalHours += parsed.hours;
    }
    
    htmlContent += `</table><div class="footer">總計時數：${totalHours} 小時</div></body></html>`;
    
    const engMonths = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const monthWord = engMonths[parseInt(rosterMonth, 10)] || rosterMonth;
    
    const safeName = empName.replace(/ /g, '_');
    const fileDownload = document.createElement("a");
    document.body.appendChild(fileDownload);
    fileDownload.href = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(htmlContent);
    fileDownload.download = `${safeName}出勤記錄表${monthWord} ${rosterYear}.doc`;
    fileDownload.click();
    document.body.removeChild(fileDownload);
}