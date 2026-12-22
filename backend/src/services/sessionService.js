// ==========================================
// SESSION SERVICE
// ==========================================

const sessions = new Map();


// ==========================================
// CREATE OR GET SESSION
// ==========================================

const getOrCreateSession = (
  sessionId
) => {

  if (!sessionId) {
    throw new Error(
      "Session ID is required."
    );
  }


  if (!sessions.has(sessionId)) {

    sessions.set(
      sessionId,
      {
        sessionId,
        createdAt:
          new Date().toISOString(),
        lastActivity:
          new Date().toISOString(),
      }
    );

    console.log(
      "New session created:",
      sessionId
    );

  } else {

    const session =
      sessions.get(sessionId);

    session.lastActivity =
      new Date().toISOString();

  }


  return sessions.get(
    sessionId
  );
};


// ==========================================
// CHECK SESSION
// ==========================================

const hasSession = (
  sessionId
) => {

  return sessions.has(
    sessionId
  );
};


// ==========================================
// DELETE SESSION
// ==========================================

const deleteSession = (
  sessionId
) => {

  return sessions.delete(
    sessionId
  );
};


// ==========================================
// GET ALL SESSIONS
// ==========================================

const getAllSessions = () => {

  return Array.from(
    sessions.values()
  );
};


// ==========================================
// EXPORT
// ==========================================

module.exports = {
  getOrCreateSession,
  hasSession,
  deleteSession,
  getAllSessions,
};