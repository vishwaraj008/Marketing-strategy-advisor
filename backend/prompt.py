"""Prompt engineering module for Gemini API."""


def build_strategy_prompt(data: dict) -> str:
    """
    Converts user form inputs into a structured prompt
    that instructs Gemini to return a strict JSON marketing strategy.
    """
    gender_info = f"Target Gender: {data.get('target_gender', 'All')}"
    
    prompt = f"""You are an expert AI marketing strategist for small businesses. 
Based on the following business information, generate a complete, actionable marketing strategy.

=== BUSINESS INFORMATION ===
Business Name: {data['business_name']}
Industry: {data['industry']}
Product/Service Description: {data['product_description']}

=== TARGET AUDIENCE ===
Age Range: {data['target_age_range']}
{gender_info}
Location Scope: {data['target_location']}
Customer Interests / Pain Points: {data['target_interests']}

=== RESOURCE CONSTRAINTS ===
Monthly Marketing Budget: ₹{data['monthly_budget']:.0f}
Weekly Hours Available for Marketing: {data['weekly_hours']} hours

=== INSTRUCTIONS ===
Generate a comprehensive marketing strategy tailored to this specific business. 
The strategy MUST be realistic, actionable, and appropriate for a small business with the stated budget and time constraints.

You MUST return your response as valid JSON with EXACTLY the following structure (no extra text, no markdown, just pure JSON):

{{
  "core_message": "A compelling unique selling proposition / value statement (1-2 sentences)",
  "marketing_mix": [
    {{"name": "Product", "strategy": "Specific product strategy advice"}},
    {{"name": "Price", "strategy": "Specific pricing strategy advice"}},
    {{"name": "Place", "strategy": "Specific distribution/channel strategy"}},
    {{"name": "Promotion", "strategy": "Specific promotion strategy"}},
    {{"name": "People", "strategy": "Specific people/staffing strategy"}},
    {{"name": "Process", "strategy": "Specific process strategy"}},
    {{"name": "Physical Evidence", "strategy": "Specific physical evidence/branding"}}
  ],
  "resource_allocation": [
    {{"category": "Channel Name", "percentage": 40, "amount": "₹X"}},
    {{"category": "Channel Name", "percentage": 30, "amount": "₹X"}},
    {{"category": "Channel Name", "percentage": 20, "amount": "₹X"}},
    {{"category": "Channel Name", "percentage": 10, "amount": "₹X"}}
  ],
  "roadmap_30_60_90": [
    {{
      "phase": "30",
      "title": "Foundation phase title",
      "tasks": ["Task 1", "Task 2", "Task 3"]
    }},
    {{
      "phase": "60",
      "title": "Growth phase title",
      "tasks": ["Task 1", "Task 2", "Task 3"]
    }},
    {{
      "phase": "90",
      "title": "Optimization phase title",
      "tasks": ["Task 1", "Task 2", "Task 3"]
    }}
  ],
  "social_media_content": [
    {{"platform": "Instagram", "type": "Caption", "content": "Ready-to-use Instagram caption"}},
    {{"platform": "Facebook", "type": "Community Post", "content": "Ready-to-use Facebook post"}},
    {{"platform": "Twitter/X", "type": "Tweet", "content": "Ready-to-use tweet"}}
  ],
  "messaging_templates": [
    {{"platform": "WhatsApp/Email", "type": "Template", "content": "Ready-to-use WhatsApp or email template"}},
    {{"platform": "SMS", "type": "Promotional", "content": "Ready-to-use SMS promotional message"}}
  ],
  "recommended_tools": [
    {{"name": "Tool Name", "description": "What it does and why it's useful", "url": "https://example.com"}},
    {{"name": "Tool Name", "description": "Description", "url": "https://example.com"}},
    {{"name": "Tool Name", "description": "Description", "url": "https://example.com"}}
  ],
  "mistakes_to_avoid": [
    "Specific mistake 1 that wastes budget",
    "Specific mistake 2",
    "Specific mistake 3",
    "Specific mistake 4"
  ]
}}

IMPORTANT RULES:
1. All strategies must be specific to the business, NOT generic.
2. Budget allocations must add up to 100% and amounts must be realistic given the stated budget.
3. Content must be ready-to-use, not placeholder text.
4. Tool recommendations should be free or low-cost.
5. Return ONLY valid JSON. No explanations, no markdown code blocks, just the JSON object.
"""
    return prompt
