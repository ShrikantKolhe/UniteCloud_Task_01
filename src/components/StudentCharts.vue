<template>
  <div class="p-4">
    <div class="flex gap-3 items-center mb-4">
      <label class="font-medium">Timeframe:</label>
      <select v-model="selectedTimeframe" class="px-2 py-1 border rounded">
        <option value="year">Full Year</option>
        <option value="half">Last 6 Months</option>
      </select>

      <label class="font-medium">Grade View:</label>
      <select v-model="selectedGradeView" class="px-2 py-1 border rounded">
        <option value="all">All Students</option>
        <option value="top3">Top 3</option>
      </select>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div class="bg-white rounded-xl border border-[#e2e6eb] p-3 h-80 overflow-hidden">
      <h3 class="text-lg font-semibold mb-2">Grade Distribution</h3>
      <div class="relative w-full h-full"><canvas ref="gradeChart" class="w-full h-full max-h-full max-w-full"></canvas></div>
    </div>

    <div class="bg-white rounded-xl border border-[#e2e6eb] p-3 h-80 overflow-hidden">
      <h3 class="text-lg font-semibold mb-2">Gender Breakdown</h3>
      <div class="relative w-full h-full"><canvas ref="genderChart" class="w-full h-full max-h-full max-w-full"></canvas></div>
    </div>

    <div class="bg-white rounded-xl border border-[#e2e6eb] p-3 h-80 overflow-hidden">
      <h3 class="text-lg font-semibold mb-2">Skill Radar (sample)</h3>
      <div class="relative w-full h-full"><canvas ref="radarChart" class="w-full h-full max-h-full max-w-full"></canvas></div>
    </div>

    <div class="bg-white rounded-xl border border-[#e2e6eb] p-3 h-80 overflow-hidden">
      <h3 class="text-lg font-semibold mb-2">Participation Bubble</h3>
      <div class="relative w-full h-full"><canvas ref="bubbleChart" class="w-full h-full max-h-full max-w-full"></canvas></div>
    </div>

    <div class="bg-white rounded-xl border border-[#e2e6eb] md:col-span-2 p-3 overflow-hidden">
      <h3 class="text-lg font-semibold mb-2">Average Scores Over Time</h3>
      <div class="relative w-full overflow-hidden" style="height:320px;"><canvas ref="scoreChart" class="w-full h-full max-h-full max-w-full"></canvas></div>
    </div>

    <div class="bg-white rounded-xl border border-[#e2e6eb] md:col-span-2 p-3 overflow-hidden">
      <h3 class="text-lg font-semibold mb-2">Polar Area: Subject Strengths</h3>
      <div class="relative w-full overflow-hidden" style="height:300px;"><canvas ref="polarChart" class="w-full h-full max-h-full max-w-full"></canvas></div>
    </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import Chart from 'chart.js/auto';

// receive centralized student data via prop
const { studentData } = defineProps({
  studentData: {
    type: Object,
    default: () => ({
      grades: { Shrikant: 40, Akanksha: 55, Shreya: 30, Sanket: 10, Shyam: 5 },
      genders: { Male: 80, Female: 60, Other: 5 },
      months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      scores: [72,78,81,85,88,90,92,95,97,99,100,98],
      radarLabels: ['Math','Science','English','Arts','Sports','Coding'],
      radarData: [80,75,85,60,90,70],
      bubbleData: [
        { x: 65, y: 80, r: 8 },
        { x: 72, y: 85, r: 12 },
        { x: 88, y: 90, r: 18 },
        { x: 55, y: 60, r: 6 },
        { x: 95, y: 98, r: 22 }
      ],
      polarLabels: ['Math','Science','English','History','PE','Art'],
      polarData: [75,82,78,65,90,70]
    })
  }
});

const gradeChart = ref(null);
const genderChart = ref(null);
const radarChart = ref(null);
const bubbleChart = ref(null);
const scoreChart = ref(null);
const polarChart = ref(null);

// store Chart instances so we can update them
const gradeInstance = ref(null);
const genderInstance = ref(null);
const radarInstance = ref(null);
const bubbleInstance = ref(null);
const scoreInstance = ref(null);
const polarInstance = ref(null);

const selectedTimeframe = ref('year');
const selectedGradeView = ref('all');

function buildGradeData() {
  let labels = Object.keys(studentData.grades);
  let values = Object.values(studentData.grades);
  if (selectedGradeView.value === 'top3') {
    const pairs = labels.map((l,i)=>({k:l,v:values[i]})).sort((a,b)=>b.v-a.v).slice(0,3);
    labels = pairs.map(p=>p.k);
    values = pairs.map(p=>p.v);
  }
  return { labels, values };
}

function timeframeScores() {
  if (selectedTimeframe.value === 'half') {
    const len = Math.min(6, studentData.scores.length);
    const labels = studentData.months.slice(-len);
    const vals = studentData.scores.slice(-len);
    return { labels, vals };
  }
  return { labels: studentData.months, vals: studentData.scores };
}

onMounted(()=> {
  // Grade
  const gd = buildGradeData();
  gradeInstance.value = new Chart(gradeChart.value.getContext('2d'), {
    type: 'bar',
    data: { labels: gd.labels, datasets: [{ label: 'Students', data: gd.values, backgroundColor: ['#60a5fa','#34d399','#f59e0b','#f97316','#ef4444'] }] },
    options: { responsive: true, maintainAspectRatio: false, layout: { padding: 20 }, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
  });
  gradeInstance.value.resize();

  // Gender
  genderInstance.value = new Chart(genderChart.value.getContext('2d'), {
    type: 'pie',
    data: { labels: Object.keys(studentData.genders), datasets: [{ data: Object.values(studentData.genders), backgroundColor: ['#3b82f6','#ec4899','#a78bfa'] }] },
    options: { responsive: true, maintainAspectRatio: false, layout: { padding: 8 }, plugins: { legend: { position: 'top', labels: { boxWidth: 12 } } }, radius: '60%' }
  });
  genderInstance.value.resize();

  // Radar
  radarInstance.value = new Chart(radarChart.value.getContext('2d'), {
    type: 'radar',
    data: { labels: studentData.radarLabels, datasets: [{ label: 'Average Skill', data: studentData.radarData, backgroundColor: 'rgba(59,130,246,0.2)', borderColor: '#3b82f6', pointBackgroundColor: '#1e3a8a' }] },
    options: { responsive: true, maintainAspectRatio: false, layout: { padding: 20 }, plugins: { legend: { position: 'bottom' } } }
  });
  radarInstance.value.resize();

  // Bubble
  bubbleInstance.value = new Chart(bubbleChart.value.getContext('2d'), {
    type: 'bubble',
    data: { datasets: [{ label: 'Students (score vs participation)', data: studentData.bubbleData, backgroundColor: 'rgba(37,99,235,0.6)' }] },
    options: { responsive: true, maintainAspectRatio: false, layout: { padding: 20 }, scales: { x: { title: { display: true, text: 'Score' } }, y: { title: { display: true, text: 'Participation' } } }, plugins: { legend: { display: false } } }
  });
  bubbleInstance.value.resize();

  // Score line
  const tf = timeframeScores();
  scoreInstance.value = new Chart(scoreChart.value.getContext('2d'), {
    type: 'line',
    data: { labels: tf.labels, datasets: [{ label: 'Avg Score', data: tf.vals, fill: false, borderColor: '#2563eb', tension: 0.3, pointRadius: 4 }] },
    options: { responsive: true, maintainAspectRatio: false, layout: { padding: 12 } }
  });
  // ensure proper initial sizing
  scoreInstance.value.resize();

  // Polar
  polarInstance.value = new Chart(polarChart.value.getContext('2d'), {
    type: 'polarArea',
    data: { labels: studentData.polarLabels, datasets: [{ data: studentData.polarData, backgroundColor: ['#60a5fa','#34d399','#f59e0b','#f97316','#ef4444','#a78bfa'] }] },
    options: { responsive: true, maintainAspectRatio: false, layout: { padding: 20 } }
  });
  polarInstance.value.resize();
});

// watches to update charts when controls change
watch([selectedGradeView], ()=>{
  if (gradeInstance.value) {
    const gd = buildGradeData();
    gradeInstance.value.data.labels = gd.labels;
    gradeInstance.value.data.datasets[0].data = gd.values;
    gradeInstance.value.update();
  }
});

watch([selectedTimeframe], ()=>{
  if (scoreInstance.value) {
    const tf = timeframeScores();
    scoreInstance.value.data.labels = tf.labels;
    scoreInstance.value.data.datasets[0].data = tf.vals;
    scoreInstance.value.update();
  }
});

// if underlying studentData changes, refresh all
watch(()=>studentData, (nv, ov)=>{
  if (!ov) return;
  if (gradeInstance.value) { const gd = buildGradeData(); gradeInstance.value.data.labels = gd.labels; gradeInstance.value.data.datasets[0].data = gd.values; gradeInstance.value.update(); }
  if (genderInstance.value) { genderInstance.value.data.labels = Object.keys(studentData.genders); genderInstance.value.data.datasets[0].data = Object.values(studentData.genders); genderInstance.value.update(); }
  if (radarInstance.value) { radarInstance.value.data.labels = studentData.radarLabels; radarInstance.value.data.datasets[0].data = studentData.radarData; radarInstance.value.update(); }
  if (bubbleInstance.value) { bubbleInstance.value.data.datasets[0].data = studentData.bubbleData; bubbleInstance.value.update(); }
  if (scoreInstance.value) { const tf = timeframeScores(); scoreInstance.value.data.labels = tf.labels; scoreInstance.value.data.datasets[0].data = tf.vals; scoreInstance.value.update(); }
  if (polarInstance.value) { polarInstance.value.data.labels = studentData.polarLabels; polarInstance.value.data.datasets[0].data = studentData.polarData; polarInstance.value.update(); }
}, { deep: true });
</script>
