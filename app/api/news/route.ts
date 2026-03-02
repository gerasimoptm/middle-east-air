import { NextResponse } from 'next/server';

export async function GET() {
  const BRAVE_API_KEY = process.env.BRAVE_SEARCH_API_KEY;
  const query = 'Middle East airspace flight status';
  
  if (!BRAVE_API_KEY) {
    return NextResponse.json({ error: 'BRAVE_SEARCH_API_KEY is not set' }, { status: 500 });
  }

  try {
    const response = await fetch(
      `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}&freshness=pd&count=10`,
      {
        headers: {
          'Accept': 'application/json',
          'Accept-Encoding': 'gzip',
          'X-Subscription-Token': BRAVE_API_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Brave API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Extract news results
    const results = data.web?.results?.map((item: any) => ({
      title: item.title,
      description: item.description,
      url: item.url,
      source: item.meta_url?.hostname || 'Unknown',
      age: item.page_age || 'Just now',
    })) || [];

    return NextResponse.json({ results });
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
