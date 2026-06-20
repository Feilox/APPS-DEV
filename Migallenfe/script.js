document.getElementById("generateBtn").addEventListener("click", () => {
    const topic = document.getElementById("topic").value.trim();

    if (!topic) {
        alert("Please enter a research topic.");
        return;
    }

    const prompt = `
ROLE:
You are an elite research analyst.

OBJECTIVE:
Produce a comprehensive, evidence-based research report on: ${topic}

DELIVERABLES:
1. Executive Summary
2. Background & Context
3. Current Landscape
4. Literature Review
5. Quantitative Analysis
6. Comparative Analysis
7. Opportunities
8. Risks & Challenges
9. Future Outlook
10. Recommendations

REQUIREMENTS:
- Use authoritative sources.
- Verify claims with multiple references.
- Distinguish facts from opinions.
- Include tables and structured analysis.
- Provide actionable insights.

OUTPUT:
Professional consulting-grade report.
`;

    document.getElementById("output").value = prompt;
});