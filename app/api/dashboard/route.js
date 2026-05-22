const FALLBACK_API_BASE = 'http://147.93.27.100:5005/api';
const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || '';

function backendApiBase() {
  if (!BACKEND_BASE_URL) return '';
  return BACKEND_BASE_URL.endsWith('/api')
    ? BACKEND_BASE_URL
    : `${BACKEND_BASE_URL.replace(/\/$/, '')}/api`;
}

function candidateUrls(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return [backendApiBase(), FALLBACK_API_BASE]
    .filter(Boolean)
    .map((base) => `${base.replace(/\/$/, '')}${normalized}`);
}

async function readJsonSafe(response) {
  const text = await response.text();
  if (!text?.trim()) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function unwrapArray(raw) {
  if (Array.isArray(raw)) return raw;
  if (!raw || typeof raw !== 'object') return [];

  const candidates = [
    raw.data,
    raw.items,
    raw.posts,
    raw.feed,
    raw.teachers,
    raw.results,
    raw.payload,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate;
  }

  return [];
}

function unwrapObject(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const nested = raw.data ?? raw.user ?? raw.profile ?? raw.payload ?? raw.result;
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    return { ...raw, ...nested };
  }
  return raw;
}

async function fetchFirstJson(path, request, fallback = null) {
  const auth = request.headers.get('authorization');

  for (const url of candidateUrls(path)) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: auth ? { Authorization: auth } : {},
        cache: 'no-store',
      });

      if (!response.ok) {
        if (response.status === 404 || response.status === 405) continue;
        continue;
      }

      const json = await readJsonSafe(response);
      if (json !== null) return json;
    } catch {
      // Try the next backend/base URL.
    }
  }

  return fallback;
}

function numberFrom(...values) {
  for (const value of values) {
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (typeof value === 'string') {
      const parsed = Number(value.replace(/,/g, ''));
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return 0;
}

function textFrom(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function formatCompact(value) {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value || 0);
}

function buildTeacherCards(teachers) {
  return teachers.slice(0, 2).map((teacher, index) => {
    const name = textFrom(teacher.name, teacher.fullName, teacher.displayName, `Teacher ${index + 1}`);
    const subject = textFrom(teacher.subject, teacher.specialization, teacher.category, 'Expert Teacher');
    const price = numberFrom(teacher.price, teacher.solCoinsPerMinute, teacher.coins, teacher.rate);
    const rating = numberFrom(teacher.rating, teacher.averageRating, teacher.reviewsAverage);

    return {
      id: teacher.id ?? teacher._id ?? name,
      title: name,
      meta: `${subject}${price ? ` | ${price} SolCoins/min` : ''}`,
      image:
        teacher.image ||
        teacher.avatar ||
        teacher.photoURL ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3A86FF&color=fff&size=300`,
      progress: `${Math.max(35, Math.min(100, Math.round((rating || 4) * 20)))}%`,
    };
  });
}

function buildDiscussionCards(posts) {
  return posts.slice(0, 3).map((post, index) => {
    const title = textFrom(
      post.title,
      post.question,
      post.content,
      post.text,
      `Recent doubt ${index + 1}`
    );
    const subject = textFrom(post.subject, post.category, post.tag, post.className, 'Community');
    const answers = numberFrom(post.answersCount, post.answerCount, post.commentsCount, post.replies);

    return {
      id: post.id ?? post._id ?? title,
      title,
      meta: answers ? `${answers} answers | ${subject}` : subject,
    };
  });
}

function buildStats(user, posts, teachers) {
  const xp = numberFrom(user.xp, user.experience, user.points, user.totalXp);
  const coins = numberFrom(user.coins, user.solCoins, user.wallet, user.balance);
  const explicitLevel = numberFrom(user.level, user.currentLevel);
  const level = explicitLevel || Math.max(1, Math.floor(xp / 500) + 1);
  const targetXp = Math.max(500, level * 500);
  const progress = targetXp ? Math.min(100, Math.round((xp / targetXp) * 100)) : 0;

  return {
    level,
    xp,
    coins,
    posts: posts.length,
    teachers: teachers.length,
    answers: posts.reduce(
      (total, post) =>
        total + numberFrom(post.answersCount, post.answerCount, post.commentsCount, post.replies),
      0
    ),
    progress,
    nextLevelXp: Math.max(0, targetXp - xp),
  };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId') || '';

  const [feedRaw, teachersRaw, userRaw] = await Promise.all([
    fetchFirstJson('/feed?filter=latest', request, []),
    fetchFirstJson('/teachers', request, []),
    userId ? fetchFirstJson(`/users/${encodeURIComponent(userId)}`, request, {}) : Promise.resolve({}),
  ]);

  const posts = unwrapArray(feedRaw);
  const teachers = unwrapArray(teachersRaw);
  const user = unwrapObject(userRaw);
  const stats = buildStats(user, posts, teachers);
  const arenas = buildTeacherCards(teachers);
  const discussions = buildDiscussionCards(posts);
  const featuredPost = posts[0] || null;

  return Response.json({
    stats: {
      ...stats,
      xpLabel: formatCompact(stats.xp),
      coinsLabel: formatCompact(stats.coins),
    },
    arenas,
    discussions,
    featured: featuredPost
      ? {
          title: textFrom(featuredPost.title, featuredPost.question, featuredPost.content, 'Latest doubt'),
          author: textFrom(featuredPost.authorName, featuredPost.userName, featuredPost.name, 'Sol7 Community'),
          image:
            featuredPost.image ||
            featuredPost.thumbnail ||
            'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?q=80&w=1200',
        }
      : null,
  });
}
