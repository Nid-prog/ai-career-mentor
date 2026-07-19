import { useState, useEffect } from "react";
import { getCareerAdvice } from "../gemini";
import jsPDF from "jspdf";

function AssessmentForm() {

  const [name, setName] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");

  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);

  const [savedReports, setSavedReports] = useState([]);

  const [careerData, setCareerData] = useState({
  topCareers: "",
  bestCareer: "",
  whyCareer: "",
  careerScore: "",
  currentSkills: "",
  skills: "",
  skillGap: "",
  roadmap: "",
  certifications: "",
  projects: "",
  salary: "",
  interviewQuestions: "",
  companies: "",
  motivation: ""
});

  const [loading, setLoading] = useState(false);


  useEffect(() => {

    const reports =
      JSON.parse(localStorage.getItem("careerReports")) || [];

    setSavedReports(reports);

  }, []);



  function extractCareerData(text) {

    const cleanText = text
      .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "")
      .replace(/\*\*/g, "")
      .replace(/#/g, "")
      .trim();


    return {

  topCareers:
    cleanText
      .split("Top 3 Career Recommendations")[1]
      ?.split("Best Career")[0]
      ?.trim(),

  bestCareer:
    cleanText
      .split("Best Career")[1]
      ?.split("Why This Career")[0]
      ?.trim(),

  whyCareer:
    cleanText
      .split("Why This Career")[1]
      ?.split("Career Score")[0]
      ?.trim(),

  careerScore:
    cleanText
      .split("Career Score")[1]
      ?.split("Current Skills")[0]
      ?.trim(),

  currentSkills:
    cleanText
      .split("Current Skills")[1]
      ?.split("Skills To Learn")[0]
      ?.trim(),

  skills:
    cleanText
      .split("Skills To Learn")[1]
      ?.split("Skill Gap Analysis")[0]
      ?.trim(),

  skillGap:
    cleanText
      .split("Skill Gap Analysis")[1]
      ?.split("6 Month Learning Roadmap")[0]
      ?.trim(),

  roadmap:
    cleanText
      .split("6 Month Learning Roadmap")[1]
      ?.split("Recommended Projects")[0]
      ?.trim(),

  certifications:
    cleanText
      .split("Recommended Certifications")[1]
      ?.split("Salary Range")[0]
      ?.trim(),

  projects:
    cleanText
      .split("Recommended Projects")[1]
      ?.split("Recommended Certifications")[0]
      ?.trim(),

  salary:
    cleanText
      .split("Salary Range")[1]
      ?.split("Top 5 Interview Questions")[0]
      ?.trim(),

  interviewQuestions:
    cleanText
      .split("Top 5 Interview Questions")[1]
      ?.split("Companies Hiring")[0]
      ?.trim(),

  companies:
    cleanText
      .split("Companies Hiring")[1]
      ?.split("Motivation")[0]
      ?.trim(),

  motivation:
    cleanText
      .split("Motivation")[1]
      ?.split("Career Readiness Score")[0]
      ?.trim()

};
  }




  function loadReport(report){

    setResult(report);


    const data = extractCareerData(report);

    setCareerData(data);


    const scoreMatch =
      report.match(/Career Readiness Score:\s*(\d+)/)
      ||
      report.match(/Career Score:\s*(\d+)/);


    if(scoreMatch){

      setScore(Number(scoreMatch[1]));

    }


    window.scrollTo({
      top:0,
      behavior:"smooth"
    });

  }





  async function handleGenerate(){

    const prompt = `
Name: ${name}
Education: ${education}
Skills: ${skills}
Interests: ${interests}

Generate a professional AI Career Report.

You MUST include all the headings exactly in this order.

Top 3 Career Recommendations:
- Give exactly 3 career options with match percentage.

Best Career:

Why This Career:

Career Score:
- Score out of 100.

Current Skills:
- List the skills the user already has.

Skills To Learn:
- List only missing skills.

Skill Gap Analysis:
- Explain what skills are missing and why they are important.

6 Month Learning Roadmap:
- Month-wise roadmap.

Recommended Projects:
- Give exactly 3 projects.

Recommended Certifications:
- Give at least 2 certifications.

Salary Range:
- Fresher
- Mid-Level
- Senior

Top 5 Interview Questions:
- Give 5 interview questions for the selected career.

Companies Hiring:
- Give exactly 5 companies.

Motivation:

Career Readiness Score:
- XX/100

Return the report with clear headings only.
Do not skip any section.
Do not use emojis.
`;
    try{

      setLoading(true);


      const response =
      await getCareerAdvice(prompt);


      setResult(response);


      setCareerData(
        extractCareerData(response)
      );


      const scoreMatch =
      response.match(/Career Readiness Score:\s*(\d+)/)
      ||
      response.match(/Career Score:\s*(\d+)/);



      if(scoreMatch){

        setScore(Number(scoreMatch[1]));

      }



      const newReport = {

        date:new Date().toLocaleString(),

        report:response

      };


      const updatedReports=[
        ...savedReports,
        newReport
      ];


      localStorage.setItem(
        "careerReports",
        JSON.stringify(updatedReports)
      );


      setSavedReports(updatedReports);


    }
    catch(error){

      console.log(error);

      setResult(error.message);

    }
    finally{

      setLoading(false);

    }

  }





 function downloadPDF(){

  const doc = new jsPDF();

  let y = 20;


  // Title
  doc.setFontSize(16);

  doc.text(
    "AI Career Report",
    20,
    y
  );


  y += 12;


  // Report content size
  doc.setFontSize(10);


  const cleanText = result
    .replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, "")
    .replace(/[^\x00-\x7F]/g, "");


  const lines = cleanText.split("\n");


  lines.forEach((line)=>{


    if(y > 280){

      doc.addPage();

      y = 20;

      doc.setFontSize(10);

    }


    const wrappedText =
      doc.splitTextToSize(line, 170);


    doc.text(
      wrappedText,
      20,
      y
    );


    y += wrappedText.length * 5;


  });


  doc.save(
    "AI_Career_Report.pdf"
  );

}


return (

<div className="form-container">


<h2>Career Assessment</h2>


<input placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>


<input placeholder="Education"
value={education}
onChange={(e)=>setEducation(e.target.value)}
/>


<input placeholder="Skills"
value={skills}
onChange={(e)=>setSkills(e.target.value)}
/>


<input placeholder="Interests"
value={interests}
onChange={(e)=>setInterests(e.target.value)}
/>



<button onClick={handleGenerate} disabled={loading}>

{loading ? "🤖 AI is Thinking..." :
"Generate AI Career Advice"}

</button>



{result && (

<div className="result-box">


<h3>AI Career Report</h3>


<div className="dashboard">
<div className="card">
<h3>💼 Best Career</h3>
<p>{careerData.bestCareer}</p>
</div>

<div className="card">
<h3>❓ Why This Career</h3>
<p>{careerData.whyCareer}</p>
</div>

<div className="card">
<h3>📊 Career Score</h3>
<p>{careerData.careerScore}</p>
</div>

<div className="card">
<h3>✅ Current Skills</h3>
<p>{careerData.currentSkills}</p>
</div>

<div className="card">
<h3>🛠 Skills To Learn</h3>
<p>{careerData.skills}</p>
</div>

<div className="card">
<h3>📉 Skill Gap Analysis</h3>
<p>{careerData.skillGap}</p>
</div>

<div className="card">
<h3>🗺 6 Month Roadmap</h3>
<p>{careerData.roadmap}</p>
</div>

<div className="card">
<h3>🎓 Certifications</h3>
<p>{careerData.certifications}</p>
</div>

<div className="card">
<h3>🚀 Recommended Projects</h3>
<p>{careerData.projects}</p>
</div>

<div className="card">
<h3>💰 Salary Range</h3>
<p>{careerData.salary}</p>
</div>

<div className="card">
<h3>🎤 Top 5 Interview Questions</h3>
<p style={{ whiteSpace: "pre-line" }}>
  {careerData.interviewQuestions}
</p>
</div>

<div className="card">
<h3>🏢 Companies Hiring</h3>
<p>{careerData.companies}</p>
</div>

<div className="card">
<h3>🌟 Motivation</h3>
<p>{careerData.motivation}</p>
</div>

</div>



<h3>Career Readiness Score</h3>


<div className="progress-bar">
  <div
    className="progress-fill"
    style={{ width: score + "%" }}
  >
    {score}%
  </div>
</div>

<button onClick={downloadPDF}>
Download Career Report PDF
</button>



</div>

)}




<h2>Previous Career Reports</h2>


{
savedReports.map((item,index)=>(

<div className="card" key={index}>

<p>{item.date}</p>


<button
onClick={()=>loadReport(item.report)}
>
View Report
</button>


</div>

))
}


</div>

);


}


export default AssessmentForm;

<footer
  style={{
    textAlign: "center",
    padding: "30px",
    marginTop: "50px",
    background: "#1e3a8a",
    color: "white"
  }}
>
  <p style={{ color: "white", margin: 0 }}>
    © 2026 AI Career Mentor | Built with React & Gemini AI
  </p>
</footer>