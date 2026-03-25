/**
 * Intent keywords for classifying user queries.
 */
const INTENT_PATTERNS = {
  job_search: [
    'job', 'jobs', 'match', 'matches', 'top', 'find', 'search', 'role',
    'roles', 'position', 'positions', 'opening', 'openings', 'opportunity',
    'hiring', 'company', 'companies', 'apply', 'remote', 'onsite', 'hybrid',
    'salary', 'engineer', 'developer', 'architect', 'manager', 'google',
    'stripe', 'netflix', 'shopify', 'vercel', 'figma', 'full stack',
    'frontend', 'backend', 'fullstack'
  ],
  skill_analysis: [
    'skill', 'skills', 'gap', 'gaps', 'analysis', 'analyze', 'strength',
    'strengths', 'weakness', 'weaknesses', 'improve', 'learn', 'level',
    'proficiency', 'competency', 'react', 'typescript', 'python', 'node',
    'kubernetes', 'docker', 'aws', 'graphql', 'go', 'rust', 'ml',
    'machine learning', 'devops', 'cloud'
  ],
  profile_improvement: [
    'profile', 'improve', 'boost', 'enhance', 'optimize', 'update',
    'suggestion', 'suggestions', 'recommendation', 'better', 'increase',
    'completion', 'portfolio', 'resume', 'summary', 'education', 'experience'
  ],
  career_advice: [
    'career', 'path', 'trajectory', 'growth', 'advice', 'guidance',
    'next', 'step', 'future', 'promotion', 'lead', 'staff', 'senior',
    'principal', 'manager', 'director', 'mentor', 'leadership'
  ],
  learning: [
    'learn', 'learning', 'course', 'courses', 'training', 'study',
    'certification', 'tutorial', 'resource', 'resources', 'udemy',
    'coursera', 'educative', 'fast.ai', 'path', 'upskill'
  ],
  greeting: [
    'hi', 'hello', 'hey', 'greetings', 'sup', 'yo', 'good morning',
    'good afternoon', 'good evening', 'howdy', 'thanks', 'thank'
  ]
};

/**
 * Classify intent from the query text.
 * Returns the intent with the highest keyword match count.
 */
function classifyIntent(query) {
  const lower = query.toLowerCase();
  const scores = {};

  for (const [intent, keywords] of Object.entries(INTENT_PATTERNS)) {
    scores[intent] = 0;
    for (const keyword of keywords) {
      if (lower.includes(keyword)) {
        scores[intent] += keyword.includes(' ') ? 3 : 1; // Boost multi-word matches
      }
    }
  }

  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return best[1] > 0 ? best[0] : 'general';
}

/**
 * Build a job search response with inline job cards.
 */
function buildJobResponse(context) {
  const topJobs = context.jobs.slice(0, 3);
  const { name } = context.user;
  const firstName = name.split(' ')[0];

  return {
    type: 'job_list',
    content: `Great news, ${firstName}! 🎯 Based on your profile and skills, here are your top job matches:`,
    jobs: topJobs.map(job => ({
      id: job.id,
      title: job.title,
      company: job.company,
      companyLogo: job.companyLogo,
      matchScore: job.matchScore,
      salary: job.salary,
      location: job.location,
      remote: job.remote,
      matchedSkills: job.matchedSkills,
      missingSkills: job.missingSkills,
      whyMatch: job.whyMatch
    }))
  };
}

/**
 * Build a skill gap analysis response with insight cards.
 */
function buildSkillResponse(context) {
  const { skills, user } = context;
  const firstName = user.name.split(' ')[0];

  const strong = skills.filter(s => s.level >= 80);
  const growing = skills.filter(s => s.level >= 50 && s.level < 80);
  const toDevelop = skills.filter(s => s.level < 50);

  return {
    type: 'insight',
    content: `Here's your skill analysis, ${firstName}! 📊`,
    insight: {
      title: 'Skill Gap Analysis',
      sections: [
        {
          label: '✅ Strong',
          items: strong.map(s => `${s.skill} (${s.level}%)`)
        },
        {
          label: '⚡ Growing',
          items: growing.map(s => `${s.skill} (${s.level}%)`)
        },
        {
          label: '📈 To Develop',
          items: toDevelop.map(s => `${s.skill} (${s.level}%)`)
        }
      ],
      recommendation: `Focus on **${toDevelop[0]?.skill || 'new skills'}** first — it's the highest-impact skill for your target roles.`
    }
  };
}

/**
 * Build a profile improvement response.
 */
function buildProfileResponse(context) {
  const { user } = context;
  const firstName = user.name.split(' ')[0];
  const tips = [];

  if (user.missingSkills.length > 0) {
    tips.push(`**Add ${user.missingSkills[0]} skills** — this could increase your matches by 15%`);
  }
  if (user.profileCompletion < 100) {
    tips.push(`**Complete your profile** (currently ${user.profileCompletion}%) — improves credibility scoring`);
  }
  if (user.education.length <= 1) {
    tips.push('**Expand your education section** — adds depth to your profile');
  }
  tips.push('**Add a portfolio link** — companies love seeing your work');
  tips.push('**Write a compelling summary** — helps our AI match you better');

  return {
    type: 'insight',
    content: `Here are my top suggestions to boost your profile, ${firstName}! 📈`,
    insight: {
      title: 'Profile Improvement Plan',
      sections: [
        {
          label: '🎯 Action Items',
          items: tips
        }
      ],
      recommendation: `Your profile is at **${user.profileCompletion}%** completion. Completing these items could push it to 95%+!`
    }
  };
}

/**
 * Build a career advice response.
 */
function buildCareerResponse(context) {
  const { user, careerTrajectory } = context;
  const firstName = user.name.split(' ')[0];

  const current = careerTrajectory.find(t => !t.projected);
  const projected = careerTrajectory.filter(t => t.projected);

  const steps = [
    'Gain system design experience',
    'Lead a cross-team project',
    'Mentor junior developers',
    'Build expertise in cloud architecture'
  ];

  return {
    type: 'insight',
    content: `Based on your trajectory, here's my career guidance, ${firstName}! 🚀`,
    insight: {
      title: 'Career Trajectory',
      sections: [
        {
          label: `📍 Current: ${user.title}`,
          items: [`Overall Match Score: **${user.matchScore}%**`]
        },
        {
          label: '🔮 Projected Next Steps',
          items: projected.map(p => `**${p.role}** (by ${p.year})`)
        },
        {
          label: '🗺️ Path to Get There',
          items: steps
        }
      ],
      recommendation: "You're on a great trajectory! Focus on leadership opportunities and system-level thinking."
    }
  };
}

/**
 * Build a learning resources response.
 */
function buildLearningResponse(context) {
  const { learningPaths, user } = context;
  const firstName = user.name.split(' ')[0];

  return {
    type: 'insight',
    content: `Here are the best learning paths for you, ${firstName}! 📚`,
    insight: {
      title: 'Recommended Learning Paths',
      sections: [
        {
          label: '🎓 Top Courses',
          items: learningPaths.map(p =>
            `**${p.title}** (${p.provider}, ${p.duration}) — ${p.impact}`
          )
        }
      ],
      recommendation: `Start with **${learningPaths[0]?.title || 'the top course'}** for the biggest impact on your job matches.`
    }
  };
}

/**
 * Build a greeting response.
 */
function buildGreetingResponse(context) {
  const firstName = context.user.name.split(' ')[0];

  return {
    type: 'text',
    content: `Hey ${firstName}! 👋 Great to see you! I'm here to help with your career journey.\n\nHere's what I can help you with:\n\n🎯 **Find top job matches** — tailored to your skills\n📊 **Skill gap analysis** — know where you stand\n📈 **Profile improvement** — boost your visibility\n🚀 **Career advice** — plan your next move\n📚 **Learning resources** — upskill strategically\n\nWhat would you like to explore?`
  };
}

/**
 * Build a general/fallback response.
 */
function buildGeneralResponse(context) {
  const firstName = context.user.name.split(' ')[0];

  return {
    type: 'text',
    content: `That's a great question, ${firstName}! 🤔 Let me think about that.\n\nBased on your profile as a **${context.user.title}**, here's what I'd suggest exploring:\n\n• **Job matches** — I found ${context.jobs.length} relevant roles for you\n• **Skill analysis** — See where you excel and where to grow\n• **Career path** — Map your trajectory to the next level\n\nTry asking about any of these topics, and I'll give you personalized insights!`
  };
}

/**
 * Generate a structured response given a query and retrieved context.
 *
 * @param {string} query - The user's message.
 * @param {Object} context - Context from the retrieval layer.
 * @returns {{ type: string, content: string, jobs?: Array, insight?: Object }}
 */
export function generateResponse(query, context) {
  const intent = classifyIntent(query);

  switch (intent) {
    case 'job_search':
      return buildJobResponse(context);

    case 'skill_analysis':
      return buildSkillResponse(context);

    case 'profile_improvement':
      return buildProfileResponse(context);

    case 'career_advice':
      return buildCareerResponse(context);

    case 'learning':
      return buildLearningResponse(context);

    case 'greeting':
      return buildGreetingResponse(context);

    default:
      return buildGeneralResponse(context);
  }
}
