import Anthropic from '@anthropic-ai/sdk';
import { userData, budgetAllocation, opportunities } from './mockData';

const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

const anthropic = new Anthropic({
  apiKey: apiKey,
  dangerouslyAllowBrowser: true // Note: In production, use a backend proxy
});

// Create context about the user's financial situation
const getFinancialContext = () => {
  const loanPercentage = ((userData.loanCleared / userData.totalLoanBalance) * 100).toFixed(1);
  const remainingLoan = userData.totalLoanBalance - userData.loanCleared;

  return `
User Financial Profile:
- Name: ${userData.name}
- Monthly Income: $${userData.incomeMonthly}
- Student Loan Balance: $${remainingLoan} (${loanPercentage}% paid off)
- Monthly Payment: $${userData.monthlyPayment}
- Financial Wellness Score: ${userData.financialScore}/100

Budget Allocation (50/30/20 Rule):
- Needs: $${budgetAllocation.needs.spent}/$${budgetAllocation.needs.allocated} (${((budgetAllocation.needs.spent/budgetAllocation.needs.allocated)*100).toFixed(0)}% used)
- Wants: $${budgetAllocation.wants.spent}/$${budgetAllocation.wants.allocated} (${((budgetAllocation.wants.spent/budgetAllocation.wants.allocated)*100).toFixed(0)}% used)
- Savings: $${budgetAllocation.savings.spent}/$${budgetAllocation.savings.allocated} (${((budgetAllocation.savings.spent/budgetAllocation.savings.allocated)*100).toFixed(0)}% used)

Available Opportunities: ${opportunities.length} scholarships/grants/jobs
Top Match: ${opportunities[0].title} (${opportunities[0].matchScore}% match, $${opportunities[0].amount})
`;
};

export const getChatResponse = async (userMessage, conversationHistory = []) => {
  try {
    // Build conversation with context
    const messages = [
      {
        role: 'user',
        content: `You are an AI Financial Coach helping a student manage their finances. Here's the user's current situation:\n\n${getFinancialContext()}\n\nProvide helpful, personalized financial advice based on this data. Keep responses concise (2-4 sentences) and actionable.`
      },
      {
        role: 'assistant',
        content: "I understand. I'm your AI Financial Coach and I have access to your financial profile. I'll provide personalized advice based on your current situation. How can I help you today?"
      },
      ...conversationHistory.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      {
        role: 'user',
        content: userMessage
      }
    ];

    const response = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 300,
      messages: messages
    });

    return response.content[0].text;
  } catch (error) {
    console.error('Claude API Error:', error);

    // Fallback to mock responses if API fails
    return getFallbackResponse(userMessage);
  }
};

// Fallback function in case API fails
const getFallbackResponse = (userMessage) => {
  const message = userMessage.toLowerCase();

  if (message.includes('budget') || message.includes('spending')) {
    return "Based on your current spending, you're doing well with the 50/30/20 rule! Your 'Needs' category is at 78% usage. Consider reviewing your discretionary spending to save more this month.";
  } else if (message.includes('loan') || message.includes('debt')) {
    return `You've paid off 26.7% of your student loan! At your current rate of $450/month, you're on track to be debt-free by 2027. Making extra payments could reduce this timeline significantly.`;
  } else if (message.includes('save') || message.includes('saving')) {
    return "Great question! I recommend setting up automatic transfers to your savings account. You're currently saving $450/month. Increasing this by just $50 could add $600 to your emergency fund annually!";
  } else if (message.includes('opportunity') || message.includes('scholarship')) {
    return "I've found 3 high-match opportunities for you! The STEM Excellence Scholarship (95% match, $5,000) has a deadline on Nov 30. Would you like help preparing your application?";
  } else {
    return "I'm here to help with budgeting, debt management, savings strategies, and finding financial opportunities. What would you like to know more about?";
  }
};
