export const API_ENDPOINTS = {
  AGENT_1_EXTRACT: process.env.NEXT_PUBLIC_AGENT_1_URL || '',
  AGENT_2_VALIDATE: process.env.NEXT_PUBLIC_AGENT_2_URL || '',
  AGENT_3_POST: process.env.NEXT_PUBLIC_AGENT_3_URL || '',
  AGENT_4_FOLLOWUP: process.env.NEXT_PUBLIC_AGENT_4_URL || '',
  AGENT_5_REPORT: process.env.NEXT_PUBLIC_AGENT_5_URL || ''
};

export const callAgent = async (endpoint: string, data?: any) => {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: data ? { 'Content-Type': 'application/json' } : {},
      body: data ? JSON.stringify(data) : undefined
    });
    if (!response.ok) throw new Error('API call failed');
    return response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
