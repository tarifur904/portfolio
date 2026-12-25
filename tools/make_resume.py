"""Build the public résumé draft used by the portfolio.
Personal phone, full address, and personal email are omitted intentionally.
Source: user-provided December 2026 résumé; confirm future role dates before publication.
Requires reportlab.
"""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether

target = Path(__file__).resolve().parents[1] / 'website/public/tarifur-rahman-resume.pdf'
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=24, leading=29, textColor=colors.HexColor('#172d36')),
    'headline': ParagraphStyle('headline', fontName='Helvetica', fontSize=11, leading=15, textColor=colors.HexColor('#1e6551')),
    'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=9, leading=13, textColor=colors.HexColor('#445c63')),
    'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=10, leading=14, textColor=colors.HexColor('#1e6551'), spaceBefore=11, spaceAfter=5),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=10, leading=13.5, textColor=colors.HexColor('#21343c'), spaceAfter=4),
    'role': ParagraphStyle('role', fontName='Helvetica-Bold', fontSize=10.5, leading=14, textColor=colors.HexColor('#172d36'), spaceBefore=8, spaceAfter=3),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=9.7, leading=13, leftIndent=11, firstLineIndent=-8, textColor=colors.HexColor('#21343c'), spaceAfter=4),
}
def para(text, style='body'): return Paragraph(text, styles[style])
story = [
    para('Tarifur Rahman', 'name'),
    para('Senior Analytics Engineer', 'headline'),
    para('New York, NY  |  <a href="https://www.linkedin.com/in/tarifur/">linkedin.com/in/tarifur</a>  |  <a href="https://github.com/tarifur904">github.com/tarifur904</a>', 'contact'),
    para('SUMMARY', 'section'),
    para('Senior Analytics Engineer with 8+ years of experience building scalable data models and analytics solutions. Owns the full analytics lifecycle, from transformation pipelines and business metric definitions to governed self-service analytics, stakeholder collaboration and AI-enabled workflows.'),
    para('CORE EXPERTISE', 'section'),
    para('<b>Engineering:</b> SQL, Python, dbt, BigQuery, GCP, AWS, Airflow, dimensional modeling, ELT, CI/CD<br/><b>Analytics:</b> Tableau, Domo, Sigma, Mixpanel, KPI development, experimentation, semantic layers<br/><b>Leadership:</b> Product ownership, roadmap planning, mentorship, stakeholder management, agentic AI and MCP'),
    para('PROFESSIONAL EXPERIENCE', 'section'),
    para('LeoVegas Group (previously Tipico North America)', 'role'),
    para('<b>Senior Analytics Engineer</b> | Mar 2024 - Present<br/><b>Analytics Engineer</b> | Mar 2022 - Mar 2024', 'contact'),
]
bullets = [
    'Led development and optimization of models and pipelines using SQL, dbt, BigQuery and Airflow, owning source-of-truth KPI datasets processing 500M+ records across products and markets.',
    'Owned analytics engineering roadmaps and cross-functional initiatives; prioritized requirements, coordinated delivery and mentored junior engineers through technical guidance and code reviews.',
    'Built reusable agentic SQL/dbt workflows with Claude Code and MCP, reducing manual engineering effort by 10+ hours per week.',
    'Standardized warehouse schemas, KPI definitions and semantic layers for governed AI-powered self-service analytics in Sigma, with human validation.',
    'Analyzed product experiments, customer behavior, revenue trends and promotion performance, partnering with Product and Finance on actionable insights.',
    'Optimized BigQuery models through partitioning and clustering, reducing scanned data from 188 GB to 13 GB (approximately 93%) for the optimized workload.'
]
story.extend(para('• ' + b, 'bullet') for b in bullets)
for company, date, desc in [
    ('Charter Communications', 'Sep 2021 - Mar 2022', 'Developed SQL models, views and stored procedures for Tableau reporting. Partnered across teams on KPIs, automated reporting, operational analysis and data quality.'),
    ('UPS', 'Nov 2019 - Aug 2021', 'Developed SQL and Tableau operational reporting solutions, gathered business requirements and reconciled source data to ensure reporting accuracy.'),
    ('Best Buy', 'Jul 2018 - Nov 2019', 'Designed Tableau and Domo marketing dashboards; monitored campaign performance and validated calculations, data accuracy and reporting functionality.'),
]:
    story.append(KeepTogether([para('Business Intelligence Analyst | ' + company, 'role'), para(date, 'contact'), para(desc, 'body')]))
doc = SimpleDocTemplate(str(target), pagesize=letter, leftMargin=42, rightMargin=42, topMargin=35, bottomMargin=35,
                        title='Tarifur Rahman - Senior Analytics Engineer', author='Tarifur Rahman')
doc.build(story)
print(target)
