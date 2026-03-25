import { currentUser, jobs, skillGapData, learningPaths, careerTrajectory } from '@/data/mockData';

/**
 * Tokenize a string into lowercase keywords, removing stop words and short tokens.
 */
const STOP_WORDS = new Set([
  'i', 'me', 'my', 'we', 'our', 'you', 'your', 'he', 'she', 'it', 'they',
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'can', 'shall', 'to', 'of', 'in', 'for',
  'on', 'with', 'at', 'by', 'from', 'as', 'into', 'about', 'between',
  'through', 'after', 'before', 'above', 'below', 'and', 'but', 'or',
  'nor', 'not', 'so', 'if', 'then', 'that', 'this', 'what', 'which',
  'who', 'how', 'where', 'when', 'why', 'all', 'any', 'some', 'no',
  'up', 'out', 'just', 'also', 'than', 'very', 'too', 'more', 'most',
  'want', 'need', 'like', 'help', 'please', 'tell', 'show', 'give',
  'get', 'find', 'know', 'think', 'make', 'let', 'try', 'see', 'look'
]);

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1 && !STOP_WORDS.has(t));
}

/**
 * Compute a relevance score between query tokens and a document string.
 * Returns a score from 0–100.
 */
function scoreDocument(queryTokens, docText) {
  const docLower = docText.toLowerCase();
  const docTokens = new Set(tokenize(docText));

  let score = 0;
  let matches = 0;

  for (const token of queryTokens) {
    // Exact token match
    if (docTokens.has(token)) {
      score += 10;
      matches++;
    }
    // Substring/partial match
    else if (docLower.includes(token)) {
      score += 5;
      matches++;
    }
    // Fuzzy: check if any doc token starts with the query token or vice versa
    else {
      for (const dt of docTokens) {
        if (dt.startsWith(token) || token.startsWith(dt)) {
          score += 3;
          matches++;
          break;
        }
      }
    }
  }

  // Normalize by query length; bonus for high match ratio
  if (queryTokens.length > 0) {
    const matchRatio = matches / queryTokens.length;
    score = score * (0.5 + 0.5 * matchRatio);
  }

  return Math.min(Math.round(score), 100);
}

/**
 * Score a job against the query.
 * Creates a composite text from all searchable job fields.
 */
function scoreJob(queryTokens, job) {
  const fields = [
    job.title,
    job.company,
    job.description,
    job.location,
    job.type,
    job.remote,
    (job.skills || []).join(' '),
    job.whyMatch || ''
  ].join(' ');

  return scoreDocument(queryTokens, fields);
}

/**
 * Score a skill gap entry against the query.
 */
function scoreSkill(queryTokens, skill) {
  const text = `${skill.skill} ${skill.category}`;
  return scoreDocument(queryTokens, text);
}

/**
 * Score a learning path against the query.
 */
function scoreLearningPath(queryTokens, path) {
  const text = `${path.title} ${path.description} ${path.provider}`;
  return scoreDocument(queryTokens, text);
}

/**
 * Retrieve relevant context from all data sources given a user query.
 *
 * @param {string} query - The user's natural language query.
 * @returns {{ jobs: Array, skills: Array, user: Object, learningPaths: Array, careerTrajectory: Array }}
 */
export function retrieveContext(query) {
  const queryTokens = tokenize(query);

  // Score and rank jobs
  const scoredJobs = jobs
    .map(job => ({ ...job, relevanceScore: scoreJob(queryTokens, job) }))
    .sort((a, b) => {
      // Primary: relevance score, secondary: match score
      if (b.relevanceScore !== a.relevanceScore) return b.relevanceScore - a.relevanceScore;
      return b.matchScore - a.matchScore;
    });

  // Score and rank skills
  const scoredSkills = skillGapData
    .map(skill => ({ ...skill, relevanceScore: scoreSkill(queryTokens, skill) }))
    .sort((a, b) => b.relevanceScore - a.relevanceScore);

  // Score and rank learning paths
  const scoredPaths = learningPaths
    .map(path => ({ ...path, relevanceScore: scoreLearningPath(queryTokens, path) }))
    .sort((a, b) => b.relevanceScore - a.relevanceScore);

  // Extract the most relevant user profile info
  const userContext = {
    name: currentUser.name,
    title: currentUser.title,
    location: currentUser.location,
    matchScore: currentUser.matchScore,
    profileCompletion: currentUser.profileCompletion,
    skills: currentUser.skills,
    missingSkills: currentUser.missingSkills,
    experience: currentUser.experience,
    education: currentUser.education
  };

  return {
    jobs: scoredJobs.slice(0, 5),
    skills: scoredSkills,
    user: userContext,
    learningPaths: scoredPaths.slice(0, 3),
    careerTrajectory
  };
}
