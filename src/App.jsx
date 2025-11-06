import React, { useState } from 'react'

const QUESTIONS = [
"Has poor eye contact","Lacks social smile","Remains aloof","Does not reach out to others","Unable to relate to people",
"Unable to respond to social/environmental cues","Engages in solitary and repetitive play activities","Unable to take turns in social interaction","Does not maintain peer relationships",
"Shows inappropriate emotional response","Shows exaggerated emotions","Engages in self-stimulating emotions","Lacks fear of danger","Excited or agitated for no apparent reason",
"Acquired speech and lost it","Has difficulty using gestures","Stereotyped repetitive language","Echolalia","Produces unusual noises","Unable to sustain conversation",
"Uses jargon or meaningless words","Pronoun reversals","Unable to grasp pragmatics of communication","Stereotyped motor mannerisms","Attachment to inanimate objects",
"Hyperactivity or restlessness","Aggressive behavior","Temper tantrums","Self-injurious behavior","Insists on sameness/rituals",
"Unusually sensitive to sensory stimuli","Stares into space for long periods","Difficulty tracking objects","Unusual vision or fascination","Insensitive to pain",
"Responds unusually by smelling/tasting","Inconsistent attention and concentration","Delay in responding","Has unusual memory of some kind","Has savant ability"
]

export default function App(){
  const [patient, setPatient] = useState({
    patientName:'', age:'', gender:'', dateOfAssessment:'', guardianName:'',
    socioeconomicStatus:'Middle', address:'', assessorName:'', consent:false
  })
  const [scores, setScores] = useState(Array(40).fill(''))
  const [summaryHtml, setSummaryHtml] = useState('')

  function handlePatientChange(e){
    const { id, value, type, checked } = e.target
    setPatient(p => ({ ...p, [id]: type==='checkbox' ? checked : value }))
  }

  function handleScoreChange(i, val){
    const next = [...scores]; next[i]= val; setScores(next)
  }

  function validateInputs() {
    // Ensure all required patient fields are filled
    const requiredPatientFields = [
      'patientName','age','gender','dateOfAssessment','guardianName','socioeconomicStatus','address','assessorName'
    ]
    for (let field of requiredPatientFields) {
      if (!patient[field]) return false
    }
    // Ensure all questions answered
    if (scores.some(s => s === '')) return false
    return true
  }

  function calculateScore(){
    if (!validateInputs()) {
      alert("⚠️ Please fill all patient details and answer all questions before submitting.")
      return
    }

    const total = scores.reduce((a,b)=> a + Number(b||0), 0)
    let classification = ''
    if (total < 80) classification='Low likelihood of autism spectrum'
    else if (total <= 140) classification='Moderate likelihood'
    else classification='High likelihood - recommend detailed evaluation'

    // Only show total and classification
    const html = `
      <h3>Cube Autism — Final Report</h3>
      <p><strong>Total Score:</strong> ${total}</p>
      <p><strong>Classification:</strong> ${classification}</p>
    `
    setSummaryHtml(html)
    window.__cubeAutismReport = { total, classification }
    return window.__cubeAutismReport
  }

  function downloadPDF(){
    const report = calculateScore()
    if (!report) return
    const element = document.getElementById('reportContent')
    const opt = { margin:0.5, filename:'cube_autism_report.pdf', html2canvas:{scale:2}, jsPDF:{unit:'in', format:'a4', orientation:'portrait'} }
    // eslint-disable-next-line no-undef
    html2pdf().set(opt).from(element).save()
  }

  return (
    <div className="gradient-bg min-h-screen p-6">
      <div id="reportContent" className="container bg-white/90 rounded-2xl p-6 shadow-lg">
        <h1 className="text-3xl text-center font-bold text-indigo-700 mb-4">Cube Autism Assessment</h1>

        <h2 className="text-xl text-purple-600 mb-3">Patient Demographics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-sm">Patient’s Full Name <span className="text-red-500">*</span></label>
            <input id="patientName" value={patient.patientName} onChange={handlePatientChange} className="w-full p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm">Age <span className="text-red-500">*</span></label>
            <input id="age" type="number" value={patient.age} onChange={handlePatientChange} className="w-full p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm">Gender <span className="text-red-500">*</span></label>
            <select id="gender" value={patient.gender} onChange={handlePatientChange} className="w-full p-2 border rounded" required>
              <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm">Date of Assessment <span className="text-red-500">*</span></label>
            <input id="dateOfAssessment" type="date" value={patient.dateOfAssessment} onChange={handlePatientChange} className="w-full p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm">Parent / Guardian’s Name <span className="text-red-500">*</span></label>
            <input id="guardianName" value={patient.guardianName} onChange={handlePatientChange} className="w-full p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm">Socioeconomic Status <span className="text-red-500">*</span></label>
            <select id="socioeconomicStatus" value={patient.socioeconomicStatus} onChange={handlePatientChange} className="w-full p-2 border rounded" required>
              <option>Low</option><option>Middle</option><option>High</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm">Complete Address <span className="text-red-500">*</span></label>
            <textarea id="address" value={patient.address} onChange={handlePatientChange} className="w-full p-2 border rounded" required></textarea>
          </div>
          <div>
            <label className="block text-sm">Assessor's Name <span className="text-red-500">*</span></label>
            <input id="assessorName" value={patient.assessorName} onChange={handlePatientChange} className="w-full p-2 border rounded" required />
          </div>
          <div className="flex items-center">
            <input id="consent" type="checkbox" checked={patient.consent} onChange={handlePatientChange} className="mr-2" required />
            <label>I consent to forward my results via Email</label>
          </div>
        </div>

        <h2 className="text-xl text-purple-600 mb-3">Assessment (1-5) <span className="text-red-500">*</span></h2>
        <div className="space-y-3 mb-4">
          {QUESTIONS.map((q,i)=> (
            <div key={i} className="p-3 bg-gradient-to-tr from-indigo-50 to-purple-50 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="md:w-3/4">
                <strong>{i+1}.</strong> {q} <span className="text-red-500">*</span>
              </div>
              <div className="md:w-1/4 mt-2 md:mt-0">
                <select value={scores[i]} onChange={e=>handleScoreChange(i,e.target.value)} className="w-full p-2 border rounded bg-white" required>
                  <option value="">Select</option>
                  <option value="1">1 - Never</option>
                  <option value="2">2 - Rarely</option>
                  <option value="3">3 - Sometimes</option>
                  <option value="4">4 - Often</option>
                  <option value="5">5 - Always</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button onClick={calculateScore} className="bg-indigo-600 text-white px-4 py-2 rounded mr-2">Submit & Generate Report</button>
          <button onClick={downloadPDF} className="bg-purple-600 text-white px-4 py-2 rounded">Download PDF</button>
        </div>

        <div className="mt-6 bg-white p-4 rounded shadow" dangerouslySetInnerHTML={{ __html: summaryHtml }} />
      </div>
    </div>
  )
}