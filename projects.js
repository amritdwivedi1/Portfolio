// Project cards and links. Leave demo empty until available.
const projects = [
 {name:"Multi-Agent Debate System", category:"Generative AI", description:"An experiment in how AI agents reason together. Give them a topic and follow the arguments and counterarguments from different perspectives.",github:"https://github.com/amritdwivedi1/multi-agent-debate",demo:"https://multi-agent-debate-zeta.vercel.app/"},
 {name:"HireSync", category:"AI & Full Stack",description:"Upload a résumé once to build a candidate profile. HireSync ranks open roles and explains which skills contributed to each match.",github:"https://github.com/amritdwivedi1/hiresync",demo:"https://hiresync-pi.vercel.app/"},
 {name:"AnonyFeed",category:"Privacy & Web Development",description:"Students verify their university email, then use an anonymous token to report campus issues. Classmates can vote and administrators can respond without seeing the reporter’s identity.",github:"https://github.com/amritdwivedi1/AnonyFeed",demo:"https://anony-feed.vercel.app"},
 {name:"HerSentinel",category:"Mobile App & Research",description:"A mobile safety companion with voice commands, motion detection and SOS alerts. Guardians can follow a shared location in real time.",github:"https://github.com/amritdwivedi1/Her-Sentinel",demo:""}
]

const cases = [
 {
  overview:"Two AI debaters examine the same question from different angles. One looks at evidence and practical outcomes. The other asks who benefits, who bears the risks and what values are at stake. A third agent judges their arguments.",
  steps:["Enter a question and add context, such as a budget, time limit or affected audience.","Start the debate. Both agents make opening statements, respond to each other through two rebuttal rounds and give closing arguments.","Read the judge’s decision alongside the transcript. Check which objections changed the outcome and which questions remain open."],
  example:["Should a university record every lecture? Consider access and privacy.","One agent argues that recordings help students catch up. The other raises consent concerns. A possible judgment favors recording lectures while leaving personal discussions off camera."],
  features:["Distinct agent roles keep evidence and ethics in the discussion.","The transcript groups messages by speaker and round.","The result includes a reasoned judgment and a confidence score. The score reflects the model’s assessment, not a verified probability."],
  concepts:["Role prompts give each agent a different task. LangGraph controls turn order and carries the debate history into later rounds.","The judge evaluates the completed discussion. A structured JSON response separates the transcript, judgment and confidence so the interface can display them independently."],
  stack:"Python · LangGraph · FastAPI · React · Groq API",
  api:"The React interface sends the question and context to POST /api/debate. FastAPI starts the LangGraph workflow, which calls the Groq API for language model responses."
 },
 {
  overview:"HireSync reads a PDF résumé, creates a candidate profile and ranks jobs by fit. Each recommendation shows where the candidate meets the requirements and which skills are missing.",
  steps:["Upload a text-based PDF and review your extracted profile. Scanned images need a text layer before the app can read them.","Open a recommended job to compare required and preferred skills with your profile.","Confirm your application. Uploading a newer résumé recalculates matches while keeping the original version on earlier applications."],
  example:["A résumé lists Python, Flask and PostgreSQL. A backend opening requires Python and Flask and prefers Docker.","The match shows Python and Flask as required skills you have. Docker appears as a missing preference. You can still see how experience and education affect the overall ranking."],
  features:["Candidates can reuse one profile across applications.","Recruiters manage openings and administrators verify companies.","Résumé versions preserve what each recruiter received."],
  concepts:["PyMuPDF extracts text. Pydantic validates the structured fields and skill normalization groups different spellings of the same skill.","The ranking formula weights required skills at 45%, preferred skills at 15%, text similarity at 25%, experience at 10% and education at 5%. Cosine similarity compares individual words and two-word phrases."],
  stack:"Python · Flask · PostgreSQL · PyMuPDF · Pydantic",
  api:"With consent, HireSync redacts personal identifiers locally before sending text to the configured Gemini API or Groq API for extraction. A local parser can extract fields using dictionaries and patterns when external AI is unavailable."
 },
 {
  overview:"AnonyFeed lets students report campus problems without attaching their university email to a complaint. Students can check whether others share a concern, and administrators can track it through resolution.",
  steps:["Enter a university email address and verify it with the six-digit one-time code.","Choose a category and severity, describe the issue and submit. Leave identifying details out of the message.","Find the report in the feed. Other verified students vote yes or no, and administrators mark the issue resolved or reopen it."],
  example:["A student reports that the second-floor library lights have been out for three evenings.","The feed shows the issue and its voting results without the reporter’s email. Once the lights are repaired, an administrator can change the status from open to resolved."],
  features:["University-domain checks restrict participation.","A student can update an existing vote without adding another vote.","The admin dashboard separates open and resolved reports."],
  concepts:["After verification, a keyed hash (HMAC) produces a token for the student session. Feedback records store neither the email nor that token.","Votes use the token to distinguish voters on each report. Separating votes from feedback keeps the author’s identity out of the report itself."],
  stack:"Python · Flask · SQLite · HMAC · SMTP",
  api:"Flask handles verification, submissions, voting and admin actions. The app sends one-time codes through a configured SMTP mail server. In local development, it can print codes to the server console instead."
 },
 {
  overview:"HerSentinel is a mobile safety app for sharing an emergency alert and live location with trusted guardians. Voice commands and motion detection give users alternatives when reaching the screen is difficult.",
  steps:["Set up a trusted guardian and allow the phone to share location during an alert.","Use the SOS control or a supported voice command to signal that you need help.","The guardian can open the alert and follow location updates as you move."],
  example:["Someone walking home feels unsafe and triggers SOS while moving toward a busy street.","The guardian receives an alert and can follow the changing location. Live updates depend on device permissions, GPS reception and connectivity."],
  features:["SOS alerts and voice controls offer multiple ways to request help.","Motion sensors help detect movement that may indicate danger.","Guardians can follow GPS updates during an emergency."],
  concepts:["The mobile interface combines user actions with sensor events. Location tracking updates the guardian view as the phone moves.","JWT authentication identifies the signed-in user on API requests. HTTPS protects alert and location data in transit."],
  stack:"React Native · Node.js · REST · JWT · HTTPS",
  api:"The mobile app uses device GPS and motion sensors. REST APIs connect the React Native interface to the Node.js backend for authenticated requests."
 }
]
const stories=cases.map(c=>[c.overview,c.steps.join(' '),c.api,c.stack])

const profile={
 name:'Amrit Dwivedi', role:'AI and full stack developer in New Delhi, India. Focus on privacy and security.',
 email:'amritdwivedi001@gmail.com',
 education:'MCA in Cyber Security, SGT University (2026–present). BCA at GGSIPU (2023–2026), CGPA 8.4. GM High School, BSEB: XII 70.2% (2023), X 69.2% (2021).',
 training:'Python training at Tutedude and web development training at Corizo (5 Feb–5 Mar 2024).',
 skills:'Python, C, HTML, CSS, React, React Native, Flask, FastAPI, Django, Django REST Framework, Node.js, PostgreSQL, MySQL, Gemini API, OpenCV, NumPy, Pandas, JWT, HTTPS, socket programming. Coursework includes Selenium, web scraping, SciPy and Tkinter.',
 interests:'AI applications, Python and web development, cyber security and ethical hacking fundamentals. Availability and employment history are unconfirmed.',
 research:'Co-author, HerSentinel – An Intelligent Companion for Women’s Safety, International Journal of Current Research and Techniques, vol 16 issue 2 (2026). DOI 10.5281/ZENODO.21234236.',
 socials:['https://github.com/amritdwivedi1','https://linkedin.com/in/amritdwivedi1','https://www.instagram.com/amritdwivedi1'],
 work:projects.map((p,i)=>({...p,details:cases[i]}))
}
if(typeof module!=='undefined')module.exports=profile
