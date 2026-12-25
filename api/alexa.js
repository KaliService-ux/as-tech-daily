const SKILL_ID = 'amzn1.ask.skill.afaf8b46-7e44-4ddc-9eff-8987cc95b479';
const SPEECH = {
  TechTools: 'AS Tech Daily tech tools: try Orca for accessible AI workflows, Freefall for fast experiments, and Cinetic for motion and creative coding.',
  TrendingRepos: 'AS Tech Daily trending repos: watch projects inspired by Orca, Freefall, and Cinetic for fresh open source ideas today.',
  ContentIdeas: 'AS Tech Daily content ideas: make a short comparing Orca, Freefall, and Cinetic, then show one practical workflow for each.',
  YouTubeUpdate: 'AS Tech Daily YouTube update: plan a video featuring Orca, Freefall, and Cinetic with a clear demo and one takeaway for viewers.',
  InstagramUpdate: 'AS Tech Daily Instagram update: post a carousel on Orca, Freefall, and Cinetic, ending with a question to spark comments.',
  'AMAZON.HelpIntent': 'You can ask AS Tech Daily for tech tools, trending repos, content ideas, a YouTube update, or an Instagram update.',
  'AMAZON.StopIntent': 'Goodbye from AS Tech Daily.',
  'AMAZON.CancelIntent': 'Goodbye from AS Tech Daily.'
};
function reply(text, end = true) {
  return { version: '1.0', response: { outputSpeech: { type: 'PlainText', text }, card: { type: 'Simple', title: 'AS Tech Daily', content: text }, shouldEndSession: end } };
}
module.exports = async (req, res) => {
  if (req.method === 'GET') return res.status(200).json({ ok: true, service: 'AS Tech Daily Alexa endpoint', intents: Object.keys(SPEECH) });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const appId = body.context && body.context.System && body.context.System.application && body.context.System.application.applicationId;
  if (appId && appId !== SKILL_ID) return res.status(400).json({ error: 'Invalid applicationId' });
  const request = body.request || {};
  if (request.type === 'LaunchRequest') return res.status(200).json(reply('Welcome to AS Tech Daily. Ask me for tech tools, trending repos, content ideas, a YouTube update, or an Instagram update.', false));
  if (request.type === 'SessionEndedRequest') return res.status(200).json(reply('Goodbye from AS Tech Daily.'));
  const intent = request.intent && request.intent.name;
  const text = SPEECH[intent] || 'Sorry, AS Tech Daily did not understand that. Ask for tech tools, trending repos, content ideas, a YouTube update, or an Instagram update.';
  return res.status(200).json(reply(text, intent !== 'AMAZON.HelpIntent'));
};
