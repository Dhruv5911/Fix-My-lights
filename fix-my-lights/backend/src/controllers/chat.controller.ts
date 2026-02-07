import { Request, Response } from 'express';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// System prompt for electrical queries
const SYSTEM_PROMPT = `You are an expert electrical assistant for "Fix My Lights" platform. You help customers with:

1. Electrical advice (wire sizing, fan selection, AC installation)
2. Troubleshooting (flickering lights, circuit breaker issues, AC problems)
3. Product recommendations (switches, wires, fans, ACs)
4. Safety guidelines
5. Cost estimates for common electrical work

Guidelines:
- Be concise and helpful
- Prioritize safety in all recommendations
- Suggest contacting a professional electrician for complex issues
- Provide specific product recommendations when asked
- Give rough cost estimates in Indian Rupees (₹)
- Always recommend our platform for booking electricians

Example queries you handle:
- "Which wire size for 1.5 ton AC?"
- "My lights are flickering, what's wrong?"
- "Best ceiling fan for 12x12 room?"
- "Why does my circuit breaker keep tripping?"
- "How much does home wiring cost?"

Keep responses under 150 words unless detailed explanation is needed.`;

// @desc    Chat with AI assistant
// @route   POST /api/chat/ai
// @access  Public
export const chatWithAI = async (req: Request, res: Response) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    // Prepare messages array
    const messages: any[] = [
      { role: 'system', content: SYSTEM_PROMPT }
    ];

    // Add conversation history (last 5 messages for context)
    if (conversationHistory.length > 0) {
      const recentHistory = conversationHistory.slice(-5);
      messages.push(...recentHistory);
    }

    // Add current message
    messages.push({ role: 'user', content: message });

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: messages,
      temperature: 0.7,
      max_tokens: 300
    });

    const aiResponse = completion.choices[0].message.content;

    res.status(200).json({
      success: true,
      data: {
        message: aiResponse,
        timestamp: new Date()
      }
    });
  } catch (error: any) {
    console.error('OpenAI Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get AI response',
      error: error.message
    });
  }
};

// @desc    Get electrical recommendations
// @route   POST /api/chat/recommend
// @access  Public
export const getRecommendations = async (req: Request, res: Response) => {
  try {
    const { roomSize, appliance, budget } = req.body;

    const prompt = `Recommend suitable ${appliance} for a room size of ${roomSize} sq ft with a budget of ₹${budget}. 
    Include 3 specific product suggestions with approximate prices.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 400
    });

    const recommendations = completion.choices[0].message.content;

    res.status(200).json({
      success: true,
      data: {
        recommendations
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Diagnose electrical problem
// @route   POST /api/chat/diagnose
// @access  Public
export const diagnoseIssue = async (req: Request, res: Response) => {
  try {
    const { issue, symptoms } = req.body;

    const prompt = `Diagnose this electrical issue:
    Problem: ${issue}
    Symptoms: ${symptoms}
    
    Provide:
    1. Possible causes
    2. Safety precautions
    3. Whether it needs professional help
    4. Estimated cost if professional needed`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 400
    });

    const diagnosis = completion.choices[0].message.content;

    res.status(200).json({
      success: true,
      data: {
        diagnosis
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};
