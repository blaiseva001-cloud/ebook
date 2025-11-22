// app/api/payment/webhook/route.js
export async function POST(request) {
  try {
    const body = await request.json();
    // Process the webhook payload here
    console.log('Webhook received:', body);
    
    // ... your webhook logic

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
    });
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(JSON.stringify({ error: 'Webhook processing failed' }), {
      status: 400,
    });
  }
}