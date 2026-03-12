from pydantic import BaseModel, Field
from typing import Optional, List


class StrategyRequest(BaseModel):
    """Input model for the strategy generation endpoint."""
    business_name: str = Field(..., min_length=1, max_length=200, description="Name of the business")
    industry: str = Field(..., min_length=1, max_length=100, description="Industry or niche")
    product_description: str = Field(..., min_length=1, max_length=1000, description="Description of product/service")
    target_age_range: str = Field(..., description="Target audience age range, e.g. '25-45'")
    target_gender: Optional[str] = Field(None, description="Target gender (optional)")
    target_location: str = Field(..., description="Target location: 'local' or 'national'")
    target_interests: str = Field(..., description="Customer interests or pain points")
    monthly_budget: float = Field(..., ge=0, le=50000, description="Monthly marketing budget in USD")
    weekly_hours: float = Field(..., ge=0, le=80, description="Weekly hours available for marketing")


class MarketingMixItem(BaseModel):
    """One of the 7Ps."""
    name: str
    strategy: str


class RoadmapPhase(BaseModel):
    """One phase of the 30/60/90 roadmap."""
    phase: str
    title: str
    tasks: List[str]


class ContentItem(BaseModel):
    """A piece of generated marketing content."""
    platform: str
    type: str
    content: str


class ToolRecommendation(BaseModel):
    """A recommended marketing tool."""
    name: str
    description: str
    url: Optional[str] = None


class ResourceAllocation(BaseModel):
    """Budget/time allocation breakdown."""
    category: str
    percentage: float
    amount: Optional[str] = None


class StrategyResponse(BaseModel):
    """Full strategy output from AI."""
    core_message: str
    marketing_mix: List[MarketingMixItem]
    resource_allocation: List[ResourceAllocation]
    roadmap_30_60_90: List[RoadmapPhase]
    social_media_content: List[ContentItem]
    messaging_templates: List[ContentItem]
    recommended_tools: List[ToolRecommendation]
    mistakes_to_avoid: List[str]
