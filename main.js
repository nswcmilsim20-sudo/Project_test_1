// ฟังก์ชันคำนวณ Future Value
function calculateFV() {
    // 1. รับค่าจาก Input (แปลงเป็นตัวเลขด้วย parseFloat)
    let pv = parseFloat(document.getElementById('fv_pv').value);
    let r = parseFloat(document.getElementById('fv_r').value) / 100; // แปลง % เป็นทศนิยม
    let n = parseFloat(document.getElementById('fv_n').value);

    // ตรวจสอบว่าใส่ค่าครบไหม
    if (isNaN(pv) || isNaN(r) || isNaN(n)) {
        alert("กรุณากรอกตัวเลขให้ครบทุกช่องครับ");
        return;
    }

    // 2. คำนวณตามสูตร FV = PV * (1+r)^n
    let fv = pv * Math.pow((1 + r), n);

    // 3. แสดงผลลัพธ์ (ทศนิยม 2 ตำแหน่ง)
    document.getElementById('fv_result').innerText = fv.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " บาท";
}

// ฟังก์ชันคำนวณ CAPM
function calculateCAPM() {
    let rf = parseFloat(document.getElementById('capm_rf').value);
    let beta = parseFloat(document.getElementById('capm_beta').value);
    let rm = parseFloat(document.getElementById('capm_rm').value);

    if (isNaN(rf) || isNaN(beta) || isNaN(rm)) {
        alert("กรุณากรอกตัวเลขให้ครบทุกช่องครับ");
        return;
    }

    // สูตร: Rf + Beta * (Rm - Rf)
    let re = rf + (beta * (rm - rf));

    document.getElementById('capm_result').innerText = re.toFixed(2) + " %";
}