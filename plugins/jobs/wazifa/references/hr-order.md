# The HR order

What HR looks for first, what goes in each part, and what makes a system or a person stop. Read it before any CV is written.

## Three readers, in this order

1. **The form.** The automatic refusal is usually a question on the application form: nationality, city, years, certificate. The CV cannot fix a wrong answer there.
2. **The system.** It pulls the name, titles, employers, dates and skills out of the file. A person then searches by those words.
3. **The person.** A short first look: target role, last title, employer, dates, degree. Then the points under each job.

## The order by case

| Profile | Who | Order after name and contact |
|---|---|---|
| `graduate` | under two years of full-time work | summary, education, skills, projects, experience, certifications, awards, languages |
| `program` | graduate program, co-op, government | summary, education, experience, projects, skills, certifications, awards, languages |
| `experienced` | two years or more | summary, experience, skills, projects, education, certifications, awards, languages |
| `switcher` | moving to a new field | summary, skills, projects, experience, education, certifications, awards, languages |

- `hr_order.py` picks the profile. For everyone except `experienced`, it puts projects or experience first by which one proves more of the required words.
- The order may change for a job when there is a reason in the post. Write the reason in `why`.
- An empty section is left out. A section that does not help the job goes to `remove`.
- The two-year line is this plugin's rule, not a law. A person can choose another profile.

## What to write in each part

**Name and contact.** The name alone on its line, then the target title, then city and country, phone with 966, a plain email, LinkedIn, GitHub. In the page body, never in a header or footer.
Leave out: ID, date of birth, marital status, photo, religion, full address. When a post or a government form asks for nationality or date of birth, the person decides and writes it on the form.

**Summary.** Two or three lines, 60 words at most:
1. the target role in the post's words, with the degree or the true years
2. the two or three required skills he can prove
3. the strongest proof: a project, a result, a prize

Leave out "hard worker", "passionate", "looking for a challenging opportunity".

**Education.** Full degree name, university, start and end. The grade only when it is strong or the post asks for it. Graduation project in one line when it fits the role. High school is left out after a degree.

**Experience.** Newest first. Full title, never "Sr. Eng.". Full company name with its city. Month and year on both ends, one style. Three to five points for the latest job, one to three for the older ones. Each point: what was done, with what, and what came out of it. An internship says it is an internship.

**Projects.** The nearest to the role first, three at most. One or two lines: the problem, what he built, the tools, the result. The name opens the link.

**Skills.** Grouped, the required ones first, spelled as the post spells them. Only what he can answer questions about. A required skill should also show inside a project or a job, since a list alone proves nothing. No bars or percentages.

**Certifications.** Name and issuer, with the year when known. Only those that help the role.

**Awards.** The place, the event, the year.

**Languages.** Language and a true level.

## What makes a file fail

Columns, complex tables, a picture in place of text, contact details in a header, footer or text box, spaced letters, unclear section names, shortened job titles, a file over 2.5 MB. This list is Greenhouse's. Other systems do not publish theirs, so the same rules are used for all of them.

## Warning signs for a person

- the target role is not clear in the first lines
- a gap or an overlap in the dates with no word about it
- the same duties copied under two jobs
- a skill in the list that shows nowhere else
- a number he cannot explain
- the same CV sent to every job

A gap is never hidden. It gets one true line, or a prepared answer for the interview.

## The plan file

`hr-plan.json`, beside the CV it is for: `wazifa/cv/` for the full CV, the job folder for one job.

```json
{
  "profile": "graduate",
  "target": "Software Engineer",
  "order": ["summary", "education", "skills"],
  "why": ["one line for each choice, tied to the post or the facts"],
  "must": [{"word": "Python", "where": ["skills", "projects"]}],
  "gaps": ["required and not in the full CV"],
  "sections": {"summary": {"write": ["what goes here, from which fact"], "leave_out": []}},
  "remove": ["awards"],
  "ask": ["a fact only the person knows"]
}
```

`write` holds instructions built on facts that are in `cv.json`. It never holds a new fact.

## How sure this is

- The file rules come from Greenhouse's own help page. The rest of the order is advice from university career offices and hiring guides, and they do not agree on everything.
- The order in which eyes move comes from summaries of one company's eye-tracking test. The full study was not read. Treat it as a direction.
- Nobody can promise acceptance. A good order removes the reasons to stop reading; the match with the job decides the rest.

Read in December 2026:

- Greenhouse, unsuccessful resume parse: https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse
- MIT, make your resume ATS-friendly: https://capd.mit.edu/resources/make-your-resume-ats-friendly/
- MIT, resume checklist: https://capd.mit.edu/resources/resume-checklist/
- University at Buffalo, ATS-friendly resumes: https://management.buffalo.edu/career-resource-center/students/preparation/tools/correspondence/resume/electronic.html
- What recruiters scan first, with its limits: https://cvder.app/guides/what-recruiters-scan-first/
