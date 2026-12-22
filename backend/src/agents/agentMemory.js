// ==========================================
// AGENT MEMORY
// ==========================================

const sessions = new Map();


// ==========================================
// GET SESSION MEMORY
// ==========================================

const getMemory = (sessionId) => {

  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, []);
  }

  return sessions.get(sessionId);
};


// ==========================================
// ADD MESSAGE TO MEMORY
// ==========================================

const addToMemory = (
  sessionId,
  message
) => {

  const memory =
    getMemory(sessionId);

  memory.push(message);
};


// ==========================================
// CLEAR MEMORY
// ==========================================

const clearMemory = (
  sessionId
) => {

  sessions.delete(sessionId);
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  getMemory,
  addToMemory,
  clearMemory,
};