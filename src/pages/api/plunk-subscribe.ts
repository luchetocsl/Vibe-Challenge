// API endpoint for Plunk subscription
// This endpoint will proxy requests to the Plunk API

import type { APIRoute } from 'astro';

export const post: APIRoute = async ({ request }) => {
  try {
    console.log('Received subscription request');
    const data = await request.json();
    console.log('Request data:', data);
    const { email } = data;
    
    if (!email) {
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Email is required'
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    // Prepare the request to Plunk API
    const plunkApiUrl = import.meta.env.PLUNK_API_URL;
    const plunkApiKey = import.meta.env.PLUNK_SECRET_API_KEY;
    
    console.log('Environment variables:', {
      apiUrl: plunkApiUrl ? 'defined' : 'undefined',
      apiKey: plunkApiKey ? 'defined' : 'undefined'
    });
    
    // Ensure API credentials are available
    if (!plunkApiUrl || !plunkApiKey) {
      console.error('Missing Plunk API configuration');
      return new Response(
        JSON.stringify({
          success: false,
          message: 'Server configuration error'
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
    
    console.log(`Sending request to Plunk API: ${plunkApiUrl}/track`);
    const response = await fetch(`${plunkApiUrl}/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${plunkApiKey}`
      },
      body: JSON.stringify({
        event: 'subscription',
        email: email
      })
    });
    
    const plunkResponse = await response.json();
    console.log('Plunk API response:', plunkResponse, 'Status:', response.status);
    
    if (response.ok) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'Successfully subscribed'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    } else {
      return new Response(
        JSON.stringify({
          success: false,
          message: plunkResponse.message || 'Failed to subscribe'
        }),
        { status: response.status, headers: { 'Content-Type': 'application/json' } }
      );
    }
  } catch (error) {
    console.error('Error in Plunk subscription:', error);
    console.error('Error details:', error instanceof Error ? error.message : String(error));
    return new Response(
      JSON.stringify({
        success: false,
        message: 'Server error'
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
