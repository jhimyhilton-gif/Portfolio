# Jhimy Hilton Castillo — Data Analytics Portfolio

[Visit my portfolio](https://jhimyhilton.com/) · [Español](https://jhimyhilton.com/es/) · [LinkedIn](https://www.linkedin.com/in/jhimy-hilton-castillo-22808a314)

Bilingual Information Systems graduate (GPA 3.91, Summa Cum Laude) based in San Juan, Puerto Rico. I am building a career in data analytics with SQL, PostgreSQL, Excel, data cleaning and reporting. Open to Data Analyst roles and analytics projects in Puerto Rico and remotely.

## Featured work

### [SQL Data Analyst Job Market Analysis](https://jhimyhilton.com/projects/sql-job-market-analysis/)

A PostgreSQL analysis of 2023 job postings answering five questions about salaries and skills. SQL appeared in 92,628 Data Analyst postings; the dataset is historical and the scope varies across queries.

![Demand versus average reported salary by skill in 2023 remote postings](assets/images/project-visualization.webp)

- [Project documentation and SQL source](https://github.com/jhimyhilton-gif/SQL_Project_Data_Job_Analysis)
- [SQL queries](https://github.com/jhimyhilton-gif/SQL_Project_Data_Job_Analysis/tree/main/project_sql)

## Technologies

HTML, CSS and vanilla JavaScript; bilingual static pages, responsive layout, GitHub Pages, Formspree contact form. Project skills include PostgreSQL, SQL joins, CTEs and aggregation. Power BI and Python are in progress.

## Run locally

From the repository root:
```bash
python -m http.server 8000
```

Open http://localhost:8000/ and http://localhost:8000/es/. Project and résumé links are root-relative; serve the site from the root rather than opening the HTML files directly.

## Structure

- `index.html`, `es/index.html`: localized landing pages
- `projects/sql-job-market-analysis/`, `es/proyectos/analisis-mercado-laboral-sql/`: localized case study
- `style.css`, `script.js`: shared dark design and progressive interactions
- `assets/`: existing images, résumé and credentials
- `sitemap.xml`, `robots.txt`, `CNAME`: search and domain configuration

The contact form submits through Formspree; no custom backend is needed. Google Fonts requires internet access. The project and key skills remain visible without JavaScript. Maintain both language pages together.

## Deployment and follow-up

Publish the repository root with GitHub Pages only after reviewing the pull request. After publication, submit the sitemap in Google Search Console and inspect the four URLs. SEO changes do not guarantee indexation or ranking.

Google Analytics 4 uses the consent-gated `/analytics.js` on the four public pages and privacy pages. The web stream measurement ID is `G-WWMQX7G1C1`. Google tags load on the production domain only after opt-in. Advertising signals are disabled; URLs exclude query strings and fragments, and no contact form fields are sent. Events include `project_click`, `resume_download`, `linkedin_click`, `github_click`, `language_change`, `quote_click`, and `generate_lead` (successful Formspree response only). Visitors can withdraw consent from the footer. Privacy notices: `/privacy/` and `/es/privacidad/`. Test in GA4 Realtime after deployment with consent; collection is not verified until a real event arrives.

## Contact

Use the [portfolio contact form](https://jhimyhilton.com/#contact) or LinkedIn.
