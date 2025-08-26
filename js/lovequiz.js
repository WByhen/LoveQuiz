const quizData = [
    {
        page: 1,
        questions: [
            {text:"Seberapa mudah kamu berinteraksi dengan orang baru?", name:"social", options:["Sangat Sulit","Sulit","Biasa","Mudah","Sangat Mudah"]},
            {text:"Seberapa sering kamu ikut kegiatan sosial?", name:"social", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Apakah kamu nyaman berbicara di depan umum?", name:"social", options:["Sangat Tidak Nyaman","Tidak Nyaman","Biasa","Nyaman","Sangat Nyaman"]},
            {text:"Seberapa mudah kamu membuat teman baru?", name:"social", options:["Sangat Sulit","Sulit","Biasa","Mudah","Sangat Mudah"]},
            {text:"Seberapa besar kamu menikmati pesta atau pertemuan sosial?", name:"social", options:["Tidak Sama Sekali","Sedikit","Cukup","Banyak","Sangat Banyak"]},
            {text:"Seberapa penting opini orang lain buatmu?", name:"social", options:["Sangat Tidak Penting","Tidak Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa sering kamu menolong orang lain tanpa diminta?", name:"social", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Apakah kamu nyaman bekerja dalam tim?", name:"social", options:["Sangat Tidak Nyaman","Tidak Nyaman","Biasa","Nyaman","Sangat Nyaman"]},
            {text:"Seberapa percaya diri kamu di lingkungan sosial?", name:"social", options:["Sangat Rendah","Rendah","Sedang","Tinggi","Sangat Tinggi"]},
            {text:"Seberapa cepat kamu menyesuaikan diri di lingkungan baru?", name:"social", options:["Sangat Lambat","Lambat","Biasa","Cepat","Sangat Cepat"]}
        ]
    },
    {
        page: 2,
        questions: [
            {text:"Seberapa mudah kamu jatuh cinta?", name:"romantic", options:["Sangat Sulit","Sulit","Biasa","Mudah","Sangat Mudah"]},
            {text:"Seberapa ekspresif kamu terhadap pasangan?", name:"romantic", options:["Tidak Sama Sekali","Sedikit","Biasa","Banyak","Sangat Banyak"]},
            {text:"Seberapa penting romantisme dalam hubungan?", name:"romantic", options:["Sangat Tidak Penting","Tidak Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa sering kamu menunjukkan perhatian pada pasangan?", name:"romantic", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa cepat kamu nyaman dengan pasangan baru?", name:"romantic", options:["Sangat Lambat","Lambat","Biasa","Cepat","Sangat Cepat"]},
            {text:"Seberapa sering kamu berpikir tentang pasanganmu?", name:"romantic", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa mudah kamu memaafkan kesalahan pasangan?", name:"romantic", options:["Sangat Sulit","Sulit","Biasa","Mudah","Sangat Mudah"]},
            {text:"Seberapa penting komunikasi dalam hubungan?", name:"romantic", options:["Sangat Tidak Penting","Tidak Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa sering kamu melakukan hal romantis untuk pasangan?", name:"romantic", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa nyaman kamu berbicara tentang perasaan?", name:"romantic", options:["Sangat Tidak Nyaman","Tidak Nyaman","Biasa","Nyaman","Sangat Nyaman"]}
        ]
    },
    {
        page: 3,
        questions: [
            {text:"Seberapa penting komitmen buatmu?", name:"commitment", options:["Tidak Penting","Kurang Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa sering kamu menepati janji?", name:"commitment", options:["Tidak Pernah","Jarang","Kadang","Sering","Selalu"]},
            {text:"Seberapa siap kamu menghadapi hubungan jangka panjang?", name:"commitment", options:["Sangat Tidak Siap","Tidak Siap","Netral","Siap","Sangat Siap"]},
            {text:"Seberapa sering kamu konsisten dalam keputusan hidup?", name:"commitment", options:["Tidak Pernah","Jarang","Kadang","Sering","Selalu"]},
            {text:"Seberapa besar tanggung jawab dalam pekerjaan atau tugas?", name:"commitment", options:["Sangat Rendah","Rendah","Sedang","Tinggi","Sangat Tinggi"]},
            {text:"Seberapa penting stabilitas dalam hidupmu?", name:"commitment", options:["Sangat Tidak Penting","Tidak Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa cepat kamu menyerah dalam menghadapi masalah?", name:"commitment", options:["Sangat Cepat","Cepat","Biasa","Lambat","Sangat Lambat"]},
            {text:"Seberapa penting integritas bagi dirimu?", name:"commitment", options:["Sangat Tidak Penting","Tidak Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa sering kamu menyelesaikan apa yang kamu mulai?", name:"commitment", options:["Tidak Pernah","Jarang","Kadang","Sering","Selalu"]},
            {text:"Seberapa besar kamu menghargai komitmen orang lain?", name:"commitment", options:["Sangat Rendah","Rendah","Sedang","Tinggi","Sangat Tinggi"]}
        ]
    },
    {
        page: 4,
        questions: [
            {text:"Seberapa mudah kamu mengontrol emosi?", name:"emotion", options:["Sangat Sulit","Sulit","Biasa","Mudah","Sangat Mudah"]},
            {text:"Seberapa sering kamu merasa cemas?", name:"emotion", options:["Selalu","Sering","Kadang","Jarang","Tidak Pernah"]},
            {text:"Seberapa mudah kamu tersinggung?", name:"emotion", options:["Sangat Mudah","Mudah","Biasa","Sulit","Sangat Sulit"]},
            {text:"Seberapa sering kamu merasa empati pada orang lain?", name:"emotion", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa stabil moodmu sehari-hari?", name:"emotion", options:["Sangat Tidak Stabil","Tidak Stabil","Netral","Stabil","Sangat Stabil"]},
            {text:"Seberapa sering kamu mengekspresikan perasaan secara verbal?", name:"emotion", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa cepat kamu pulih dari kekecewaan?", name:"emotion", options:["Sangat Lambat","Lambat","Biasa","Cepat","Sangat Cepat"]},
            {text:"Seberapa penting perasaan orang lain bagimu?", name:"emotion", options:["Sangat Tidak Penting","Tidak Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa sering kamu marah tanpa alasan jelas?", name:"emotion", options:["Sangat Sering","Sering","Kadang","Jarang","Tidak Pernah"]},
            {text:"Seberapa nyaman kamu berbagi perasaan dengan teman?", name:"emotion", options:["Sangat Tidak Nyaman","Tidak Nyaman","Biasa","Nyaman","Sangat Nyaman"]}
        ]
    },
    {
        page: 5,
        questions: [
            {text:"Seberapa sering kamu mengikuti hobi favorit?", name:"hobby", options:["Tidak Pernah","Jarang","Kadang","Sering","Setiap Hari"]},
            {text:"Seberapa mudah kamu menemukan hobi baru?", name:"hobby", options:["Sangat Sulit","Sulit","Biasa","Mudah","Sangat Mudah"]},
            {text:"Seberapa penting aktivitas fisik dalam hidupmu?", name:"hobby", options:["Sangat Tidak Penting","Tidak Penting","Netral","Penting","Sangat Penting"]},
            {text:"Seberapa sering kamu mencoba aktivitas kreatif?", name:"hobby", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa besar waktu yang kamu luangkan untuk bersantai?", name:"hobby", options:["Sangat Sedikit","Sedikit","Cukup","Banyak","Sangat Banyak"]},
            {text:"Seberapa sering kamu melakukan kegiatan sosial sebagai hobi?", name:"hobby", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa puas kamu dengan aktivitas sehari-hari?", name:"hobby", options:["Sangat Tidak Puas","Tidak Puas","Biasa","Puas","Sangat Puas"]},
            {text:"Seberapa sering kamu mengekspresikan diri melalui seni?", name:"hobby", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]},
            {text:"Seberapa besar kamu mengikuti tren baru?", name:"hobby", options:["Sangat Rendah","Rendah","Sedang","Tinggi","Sangat Tinggi"]},
            {text:"Seberapa sering kamu melakukan aktivitas yang menantang?", name:"hobby", options:["Tidak Pernah","Jarang","Kadang","Sering","Sangat Sering"]}
        ]
    }
];

const resultsData = [
    {label:"Social", key:"social"},
    {label:"Romantic", key:"romantic"},
    {label:"Commitment", key:"commitment"}
];

const personalityData = {
    social: {
        1: "Pendiam, lebih suka sendiri. “Sesungguhnya orang mukmin itu bersaudara” (QS. Al-Hujurat: 10) - mengingatkan untuk menjaga silaturahmi walaupun pemalu",
        2: "Agak pemalu, tapi bisa berinteraksi jika perlu. - Ibnu Qayyim: 'Orang bijak tahu kapan berbicara dan kapan diam'",
        3: "Cukup sosial, punya beberapa teman dekat. - Hadits: 'Orang yang paling baik adalah yang paling bermanfaat bagi orang lain' (HR. Thabrani)",
        4: "Ramah, mudah bergaul dengan banyak orang. - Imam Al-Ghazali: 'Senyummu untuk saudaramu adalah sedekah'",
        5: "Energik, selalu mencari kesempatan bersosialisasi. - Nabi Muhammad SAW: 'Sampaikan salam di antara kamu, itu menyebarkan kasih sayang' (HR. Muslim)"
    },
    romantic: {
        1: "Sulit jatuh cinta, hati tertutup. - QS. An-Nur: 26, menekankan menjaga hati dan kehormatan",
        2: "Hati-hati dalam memilih pasangan. - Hadits: 'Pilihlah istri karena agamanya' (HR. Bukhari & Muslim)",
        3: "Terbuka, tapi selektif. - Al-Ghazali: ‘Cinta yang benar adalah yang menuntun pada ketaatan kepada Allah’",
        4: "Mudah jatuh cinta dan ekspresif. - Imam Al-Ghazali: 'Hati yang lembut adalah tanda iman yang hidup'",
        5: "Romantis, menunjukkan perhatian dan kasih sayang. - Hadits: 'Sebaik-baik kalian adalah yang paling baik terhadap keluarganya' (HR. Tirmidzi)"
    },
    commitment: {
        1: "Tidak penting, cenderung menghindari tanggung jawab. - QS. Al-Maidah: 1, mengingatkan pentingnya memegang janji",
        2: "Agak ragu dalam komitmen jangka panjang. - Hadits: 'Sesungguhnya Allah mencintai orang yang tegas dalam urusannya' (HR. Ahmad)",
        3: "Bisa berkomitmen, tapi butuh waktu. - Imam Syafi'i: 'Kesabaran dalam komitmen adalah tanda kebijaksanaan'",
        4: "Menghargai komitmen, setia dan bertanggung jawab. - Al-Ghazali: 'Ketaatan adalah fondasi semua amal yang baik'",
        5: "Sangat penting, selalu menepati janji dan menjaga hubungan. - QS. Al-Isra: 34, menekankan menepati janji dengan sungguh-sungguh"
    }
};

let currentPage = 0;
let answers = {};

const regContainer = document.getElementById("registration-container");
const startBtn = document.getElementById("start-btn");
const loadingContainer = document.getElementById("loading-container");
const loadingQuote = document.getElementById("loading-quote");
const quizContainer = document.querySelector(".quiz-container");
const pageContainer = document.getElementById("quiz-page-container");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const progressBar = document.getElementById("progress-bar");
const resultContainer = document.getElementById("result-container");
const resultPageContainer = document.getElementById("result-page-container");

const musicOption = document.getElementById("music-option");
const bgm = new Audio("bgm.mp3");
bgm.loop = true;
bgm.volume = 0.0;

function fadeIn(audio, targetVolume = 0.4, duration = 4000) {
  audio.volume = 0;
  audio.play();
  let step = targetVolume / (duration / 100);
  let fade = setInterval(() => {
    if (audio.volume < targetVolume) {
      audio.volume = Math.min(audio.volume + step, targetVolume);
    } else {
      clearInterval(fade);
    }
  }, 100);
}

function fadeOut(audio, step, interval) {
    if (!audio) return;
    let fadeAudio = setInterval(() => {
        if (audio.volume > step) {
            audio.volume = Math.max(0, audio.volume - step);
        } else {
            audio.pause();
            audio.currentTime = 0;
            clearInterval(fadeAudio);
        }
    }, interval);
}

startBtn.addEventListener("click", ()=>{
    const username = document.getElementById("username").value.trim();
    const useMusic = document.getElementById("music-option").checked;

    if(!username) return alert("Masukkan nama dulu!");
    sessionStorage.setItem("username", username);
    sessionStorage.setItem("useMusic", useMusic ? "yes" : "no");

    regContainer.style.display = "none";
    loadingContainer.style.display = "block";

    const quotes = [
        "Sesungguhnya amal yang paling dicintai oleh Allah adalah yang paling konsisten meskipun sedikit. - HR. Bukhari & Muslim",
        "Orang yang paling baik di antara kalian adalah yang paling bermanfaat bagi orang lain. - HR. Thabrani",
        "Janganlah kalian saling membenci, saling iri, dan saling memutuskan hubungan. - HR. Muslim",
        "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya. (QS. Al-Baqarah: 286)",
        "Sesungguhnya bersama kesulitan ada kemudahan. (QS. Al-Insyirah: 6)",
        "Dan tolong-menolonglah kamu dalam (mengerjakan) kebaikan dan takwa. (QS. Al-Maidah: 2)",
        "Menuntut ilmu itu wajib bagi setiap Muslim. - Imam Syafi'i",
        "Orang yang mengenal dirinya, mengenal Tuhannya. - Al-Ghazali",
        "Hati yang tenang adalah dengan dzikir kepada Allah. - Ibnu Qayyim Al-Jawziyyah",
        "Ketahuilah, sesungguhnya Allah bersama orang-orang yang sabar. - QS. Al-Baqarah: 153"
    ];
    loadingQuote.textContent = quotes[Math.floor(Math.random()*quotes.length)];
    if (useMusic) {
        fadeIn(bgm, 0.4, 4000);
    }
    setTimeout(()=>{
        loadingContainer.style.display = "none";
        quizContainer.style.display = "block";
        renderPage();
    }, 5000);
});


function updateFooter(currentPage, totalPages) {
    let footer = document.getElementById("footer");
    if (!footer) {
        footer = document.createElement("footer");
        footer.id = "footer";
        footer.style.textAlign = "center";
        footer.style.fontSize = "0.8rem";
        footer.style.color = "#666";
        footer.style.padding = "10px";
        footer.style.borderTop = "1px solid #ddd";
        footer.style.marginTop = "20px";
        document.body.appendChild(footer);
    }
    footer.textContent = `Halaman ${currentPage + 1} dari ${totalPages} © 2025 WByhen`;
}

function renderPage() {
    pageContainer.innerHTML = "";
    const page = quizData[currentPage];

    page.questions.forEach((q, idx) => {
        const qKey = q.name + "-" + idx;
        const card = document.createElement("div");
        card.classList.add("question-card");

        let content = `<p>${q.text}</p><div class="answer-buttons">`;
        q.options.forEach((opt, i) => {
            content += `<button data-value="${i+1}" data-qkey="${qKey}">${opt}</button>`;
        });
        content += `</div>`;
        card.innerHTML = content;
        pageContainer.appendChild(card);

        const buttons = card.querySelectorAll("button");
        buttons.forEach(btn => {
            btn.addEventListener("click", () => {
                answers[qKey] = parseInt(btn.dataset.value);
                buttons.forEach(b => b.classList.remove("selected"));
                btn.classList.add("selected");
                checkNext();
            });
        });

        if (answers[qKey]) {
            buttons.forEach(b => {
                if (parseInt(b.dataset.value) === answers[qKey]) b.classList.add("selected");
            });
        }
    });

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = !allAnswered();
    nextBtn.textContent = currentPage === quizData.length - 1 ? "Finish" : "Next";
    updateProgress();
    updateFooter(currentPage, quizData.length);
}

function allAnswered(){
    const page = quizData[currentPage];
    return page.questions.every((q,idx)=>answers[q.name+"-"+idx]);
}

function checkNext(){
    nextBtn.disabled = !allAnswered();
}

nextBtn.addEventListener("click",()=>{
    if(currentPage<quizData.length-1){
        currentPage++;
        renderPage();
    }else{
        showResults();
    }
});
prevBtn.addEventListener("click",()=>{
    if(currentPage>0){
        currentPage--;
        renderPage();
    }
});

function updateProgress(){
    const percent = Math.round(((currentPage+1)/quizData.length)*100);
    progressBar.style.width = percent+"%";
}

function showResults(){
    const username = sessionStorage.getItem("username") || "Peserta";
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    resultContainer.querySelector(".result-title").textContent = `Hasil Quiz untuk ${username}`;
    resultPageContainer.innerHTML="";
    if (sessionStorage.getItem("useMusic") === "yes") {
        fadeOut(bgm, 0.01, 200);
    }

    const chartColors = {
        social: "#2196f3",
        romantic: "#e91e63",
        commitment: "#ff9800"
    };

    resultsData.forEach(r=>{
    const vals = Object.keys(answers)
        .filter(k => k.startsWith(r.key))
        .map(k => parseInt(answers[k] || 0, 10));
    let rawVal = 0;
    if(vals.length > 0){
        rawVal = vals.reduce((a,b)=>a+b,0) / vals.length;
    }

        const percent = Math.round((rawVal / 5) * 100);
        const chart = createCircularChart(
            percent, 
            r.label, 
            chartColors[r.key] || "#4caf50"
        );

        const wrapper = document.createElement('div');
        wrapper.classList.add('result-chart-circular');
        wrapper.appendChild(chart);
        const descDiv = document.createElement('div');
        descDiv.classList.add('personality-desc');
        descDiv.textContent = personalityData[r.key][Math.round(rawVal)] || "Deskripsi tidak tersedia.";
        wrapper.appendChild(descDiv);
        resultPageContainer.appendChild(wrapper);
    });
}

function createCircularChart(percent, label, color="#4caf50"){
    const chartDiv=document.createElement('div'); 
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS,'svg');
    svg.setAttribute('viewBox','0 0 36 36');
    svg.classList.add('circular-chart');

    const circleBg = document.createElementNS(svgNS,'path');
    circleBg.setAttribute('d','M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831');
    circleBg.setAttribute('class','circle-bg');
    svg.appendChild(circleBg);

    const circle = document.createElementNS(svgNS,'path');
    circle.setAttribute('d','M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831');
    circle.setAttribute('stroke', color); // <<< warna pakai argumen
    circle.setAttribute('stroke-dasharray','0,100');
    circle.setAttribute('class','circle');
    svg.appendChild(circle);

    const text = document.createElementNS(svgNS,'text');
    text.setAttribute('x','18');
    text.setAttribute('y','20.35');
    text.setAttribute('class','percentage');
    text.setAttribute('text-anchor','middle');
    text.textContent = "0%";
    svg.appendChild(text);

    chartDiv.appendChild(svg);
    const pLabel = document.createElement('p');
    pLabel.textContent = label;
    chartDiv.appendChild(pLabel);

    let dash=0;
    const interval=setInterval(()=>{
        if(dash<=percent){
            circle.setAttribute('stroke-dasharray',`${dash},100`);
            text.textContent=dash+'%';
            dash++;
        } else clearInterval(interval);
    },10);

    return chartDiv;
}