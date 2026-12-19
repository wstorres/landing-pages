interface Env {
  GOOGLE_PLACE_ID?: string;
  GOOGLE_API_KEY?: string;
}

interface GoogleReview {
  author_name?: string;
  rating?: number;
  text?: string;
  time?: number;
  relative_time_description?: string;
}

interface GooglePlaceDetailsResponse {
  status?: string;
  result?: {
    reviews?: GoogleReview[];
  };
}

export const onRequestGet = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  const { GOOGLE_PLACE_ID, GOOGLE_API_KEY } = context.env;

  if (!GOOGLE_PLACE_ID || !GOOGLE_API_KEY) {
    return new Response(JSON.stringify({ ok: false, itens: [] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  const cacheUrl = new URL(context.request.url);
  const cacheKey = new Request(cacheUrl.toString(), { method: 'GET' });
  const cache = (caches as unknown as { default?: Cache }).default;

  if (cache) {
    const cachedResponse = await cache.match(cacheKey);
    if (cachedResponse) {
      return cachedResponse;
    }
  }

  try {
    const endpoint =
      `https://maps.googleapis.com/maps/api/place/details/json` +
      `?place_id=${encodeURIComponent(GOOGLE_PLACE_ID)}` +
      `&fields=reviews` +
      `&reviews_sort=newest` +
      `&language=pt-BR` +
      `&key=${encodeURIComponent(GOOGLE_API_KEY)}`;

    const googleRes = await fetch(endpoint);
    if (!googleRes.ok) {
      throw new Error(`Google API HTTP ${googleRes.status}`);
    }

    const payload = (await googleRes.json()) as GooglePlaceDetailsResponse;
    const rawReviews = payload.result?.reviews ?? [];

    const itens = rawReviews
      .filter((review) => Boolean(review.text && review.author_name))
      .map((review) => ({
        nome: review.author_name as string,
        texto: review.text as string,
        nota: typeof review.rating === 'number' ? review.rating : undefined,
        data: review.time
          ? new Date(review.time * 1000).toISOString().slice(0, 10)
          : review.relative_time_description || '',
        origem: 'Google',
      }));

    const response = new Response(JSON.stringify({ ok: true, itens }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
    });

    if (cache && itens.length > 0) {
      await cache.put(cacheKey, response.clone());
    }

    return response;
  } catch {
    return new Response(JSON.stringify({ ok: false, itens: [] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }
};
